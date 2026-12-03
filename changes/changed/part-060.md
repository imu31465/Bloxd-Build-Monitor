# Changed — Bundle Modifications Report (Part 060 / 173)

- **Updated at**: `2026-12-04T02:09 JST`
- **Part**: `60 / 173` (**403** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 059](part-059.md) · [Part 061 →](part-061.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (157 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 111. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L696-L697` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L696-L697) · [Before (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L696-L697)

```diff
-           } else if (yU === tU.X.ConnectionState) {
-             if (NU !== tU.x) return this.crash(MU, `ConnectionState at ${AU} of ${NU} bytes`), XU;
+           } else if (rI === WI.W.ConnectionState) {
+             if (MI !== WI.u) return this.crash(BI, `ConnectionState at ${lI} of ${MI} bytes`), tI;
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L704-L705` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L704-L705) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L704-L705)

```diff
-           } else if (yU === tU.X.EnvLighting || yU === tU.X.SkyImages) {
-             if (NU !== (yU === tU.X.EnvLighting ? tU.S : tU.sd)) return this.crash(MU, `event ${yU} at ${AU} of ${NU} bytes`), XU;
+           } else if (rI === WI.W.EnvLighting || rI === WI.W.SkyImages) {
+             if (MI !== (rI === WI.W.EnvLighting ? WI.R : WI.Gd)) return this.crash(BI, `event ${rI} at ${lI} of ${MI} bytes`), tI;
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L710-L711` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L710-L711) · [Before (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L710-L711)

```diff
-           } else if (yU === tU.X.ReconnectGrace) {
-             if (NU !== tU.sc) return this.crash(MU, `ReconnectGrace at ${AU} of ${NU} bytes`), XU;
+           } else if (rI === WI.W.ReconnectGrace) {
+             if (MI !== WI.Lc) return this.crash(BI, `ReconnectGrace at ${lI} of ${MI} bytes`), tI;
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L716-L717` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L716-L717) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L716-L717)

```diff
-               sessionBased: 0 !== (UU & tU.Oc.SessionBased),
-               replayOffer: 0 !== (UU & tU.Oc.ReplayOffer)
+               sessionBased: 0 !== (II & WI.ad.SessionBased),
+               replayOffer: 0 !== (II & WI.ad.ReplayOffer)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L720)

```diff
-           AU = UU + (0, tU.we)(NU)
+           lI = II + (0, WI.Ge)(MI)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L736-L738` → after: `L736-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L736-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L736-L738) · [Before (L736-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L736-L738)

```diff
-         this.forEachOut(sU, "net-out", tU.kb.NetOutPtr, tU.kb.NetOutLen, tU.Zb, 0, ((uU, FU, aU, gU) => {
-           const pU = (0, tU.oe)(FU);
-           pU === tU.bc.Frame ? UU((0, tU.me)(FU), aU) : this.crash(sU, `net-out record at ${gU} is kind ${pU}, not a frame`)
+         this.forEachOut(SI, "net-out", WI.mb.NetOutPtr, WI.mb.NetOutLen, WI.ec, 0, ((RI, sI, QI, TI) => {
+           const eI = (0, WI.ze)(sI);
+           eI === WI.ic.Frame ? II((0, WI.we)(sI), QI) : this.crash(SI, `net-out record at ${TI} is kind ${eI}, not a frame`)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L742)

```diff
-         this.forEachOut(GU, "worker-out", tU.kb.WorkerOutPtr, tU.kb.WorkerOutLen, tU.Id, 4, ((uU, FU, aU, gU) => {
+         this.forEachOut(HI, "worker-out", WI.mb.WorkerOutPtr, WI.mb.WorkerOutLen, WI.Zd, 4, ((RI, sI, QI, TI) => {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L744)

```diff
-             nU = pU === tU.Zd.Init ? this.initOf(aU, gU) : aU;
+             gI = eI === WI.le.Init ? this.initOf(QI, TI) : QI;
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L750-L751)

```diff
-         if (UU.byteLength !== tU.ob) return this.crash(GU, `worker-out Init record at ${uU} is ${UU.byteLength} bytes, not a view`), null;
-         const aU = new DataView(UU.buffer, UU.byteOffset, tU.ob),
+         if (II.byteLength !== WI.pb) return this.crash(HI, `worker-out Init record at ${RI} is ${II.byteLength} bytes, not a view`), null;
+         const QI = new DataView(II.buffer, II.byteOffset, WI.pb),
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L754` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L754) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L754)

```diff
-         return gU + pU > FU.byteLength ? (this.crash(GU, `worker-out Init record at ${uU} names ${pU} bytes at ${gU} outside ${FU.byteLength} bytes of memory`), null) : new Uint8Array(FU, gU, pU)
+         return TI + eI > sI.byteLength ? (this.crash(HI, `worker-out Init record at ${RI} names ${eI} bytes at ${TI} outside ${sI.byteLength} bytes of memory`), null) : new Uint8Array(sI, TI, eI)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L763)

```diff
-         if (dU % 4 !== 0 || dU + AU > oU.byteLength) return void this.crash(UU, `${uU} of ${AU} bytes at ${dU} outside ${oU.byteLength} bytes of memory`);
+         if (OI % 4 !== 0 || OI + lI > AI.byteLength) return void this.crash(II, `${RI} of ${lI} bytes at ${OI} outside ${AI.byteLength} bytes of memory`);
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L769)

```diff
-           if (aU < 0 || aU > AU - FU) return void this.crash(UU, `${uU} record at ${KU} overruns its ${AU} bytes`);
+           if (QI < 0 || QI > lI - sI) return void this.crash(II, `${RI} record at ${zI} overruns its ${lI} bytes`);
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L771` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L771) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L771)

```diff
-           KU = FU + (0, tU.we)(aU)
+           zI = sI + (0, WI.Ge)(QI)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L777-L778` → after: `L777-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L777-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L777-L778) · [Before (L777-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L777-L778)

```diff
-           FU = uU[tU.kb.EventsPtr],
-           aU = uU[tU.kb.EventsLen];
+           sI = RI[WI.mb.EventsPtr],
+           QI = RI[WI.mb.EventsLen];
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L781)

```diff
-         if (FU % 4 !== 0 || FU + aU > gU.byteLength) return void this.crash(MU, `events of ${aU} bytes at ${FU} outside ${gU.byteLength} bytes of memory`);
+         if (sI % 4 !== 0 || sI + QI > TI.byteLength) return void this.crash(BI, `events of ${QI} bytes at ${sI} outside ${TI.byteLength} bytes of memory`);
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L785)

```diff
-           const uU = nU + tU.W,
+           const RI = gI + WI.V,
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L788-L789` → after: `L788-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L788-L789) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L788-L789)

```diff
-           if (FU < 0 || gU > aU - uU) return void this.crash(MU, `event record at ${nU} overruns its ${aU} bytes`);
-           UU(65535 & FU, pU, uU, gU), nU = uU + (0, tU.we)(gU)
+           if (sI < 0 || TI > QI - RI) return void this.crash(BI, `event record at ${gI} overruns its ${QI} bytes`);
+           II(65535 & sI, eI, RI, TI), gI = RI + (0, WI.Ge)(TI)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L810` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L810) · [Before (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L810)

```diff
-         return null !== uU && (UU.chunksReceived = uU[tU.Pb.ChunksReceived], UU.chunksCancelled = this.headerView()[tU.kb.ChunksCancelled], UU.chunksStored = uU[tU.Pb.ChunksStored], UU.jobsSent = uU[tU.Pb.JobsSent], UU.jobsDone = uU[tU.Pb.JobsDone], UU.jobsInFlight = uU[tU.Pb.Job … [truncated]
+         return null !== RI && (II.chunksReceived = RI[WI.Jb.ChunksReceived], II.chunksCancelled = this.headerView()[WI.mb.ChunksCancelled], II.chunksStored = RI[WI.Jb.ChunksStored], II.jobsSent = RI[WI.Jb.JobsSent], II.jobsDone = RI[WI.Jb.JobsDone], II.jobsInFlight = RI[WI.Jb.Job … [truncated]
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L814)

```diff
-         const FU = null !== (UU = null === (uU = this.loadCountWords()) || void 0 === uU ? void 0 : uU[tU.Pb.ViewQueuedPrograms]) && void 0 !== UU ? UU : 0;
+         const sI = null !== (II = null === (RI = this.loadCountWords()) || void 0 === RI ? void 0 : RI[WI.Jb.ViewQueuedPrograms]) && void 0 !== II ? II : 0;
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L819` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L819) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L819)

```diff
-         return null === FU ? null : [FU[tU.Pb.FirstViewLinkMs], FU[tU.Pb.FirstViewTerrainMs], FU[tU.Pb.FirstViewHeldMs], FU[tU.Pb.FirstViewOtherMs], FU[tU.Pb.FirstViewGaps], FU[tU.Pb.FirstViewGapMs], UU, uU]
+         return null === sI ? null : [sI[WI.Jb.FirstViewLinkMs], sI[WI.Jb.FirstViewTerrainMs], sI[WI.Jb.FirstViewHeldMs], sI[WI.Jb.FirstViewOtherMs], sI[WI.Jb.FirstViewGaps], sI[WI.Jb.FirstViewGapMs], II, RI]
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L823) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L823)

```diff
-         const UU = this.core.Lb();
+         const II = this.core.PX();
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L826)

```diff
-         return uU !== this.loadCountsBuffer && (this.loadCountsBuffer = uU, this.loadCounts = new Uint32Array(uU, UU, tU.Eb)), this.loadCounts
+         return RI !== this.loadCountsBuffer && (this.loadCountsBuffer = RI, this.loadCounts = new Uint32Array(RI, II, WI.Bb)), this.loadCounts
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L830)

```diff
-         return UU !== this.headerBuffer && (this.headerBuffer = UU, this.header = new Uint32Array(UU, this.core.TK(), tU.gb)), this.header
+         return II !== this.headerBuffer && (this.headerBuffer = II, this.header = new Uint32Array(II, this.core.iz(), WI.kb)), this.header
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L834` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L834) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L834)

```diff
-   39362: (UU, uU, FU) => {
+   39238: (II, RI, sI) => {
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L836-L837` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L836-L837) · [Before (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L836-L837)

```diff
-       b: () => pU,
-       e: () => gU
+       e: () => eI,
+       f: () => TI
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L839` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L839) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L839)

```diff
-     var tU = FU(6279);
+     var WI = sI(6280);
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L855-L856) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L855-L856)

```diff
-       if (null === UU) return (0, tU.f)();
-       const uU = (0, tU.f)(!UU.scanned);
+       if (null === II) return (0, WI.g)();
+       const RI = (0, WI.g)(!II.scanned);
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L860)

```diff
-   39453: (UU, uU, FU) => {
+   39306: (II, RI, sI) => {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L862` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L862) · [Before (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L862)

```diff
-       c: () => tU
+       b: () => WI
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L870)

```diff
-   39217: (UU, uU, FU) => {
+   39086: (II, RI, sI) => {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L872) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L872)

```diff
-       return FU(39222)
+       return sI(39088)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L876)

```diff
-       return FU(39226)
+       return sI(39092)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L883` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L883) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L883)

```diff
-       b: () => gU,
+       d: () => TI,
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L885) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L885)

```diff
-       g: () => aU
+       i: () => QI
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L888)

```diff
-   39028: (UU, uU, FU) => {
+   38888: (II, RI, sI) => {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L890` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L890-L891) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L890)

```diff
-       e: () => nU,
+       b: () => gI,
+       d: () => OI,
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L892-L893` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L893) · [Before (L892-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L892-L893)

```diff
-       j: () => pU,
-       m: () => oU
+       k: () => AI
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L895-L896` → after: `L895-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L895-L896) · [Before (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L895-L896)

```diff
-     var tU = FU(39012),
-       aU = FU(10);
+     var WI = sI(38879),
+       QI = sI(16);
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L908-L912` → after: `L908-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L908-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L908-L912) · [Before (L908-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L908-L912)

```diff
-         nU = (UU instanceof Error && null !== (aU = UU.stack) && void 0 !== aU ? aU : "").split("\n").filter((UU => gU.test(UU))).slice(0, 8).map((UU => UU.trim())),
-         NU = null === uU ? "wasm memory unknown" : `wasm memory ${Math.round(uU/2**20)} MB`,
-         dU = null === FU.panic ? "" : `, panic: ${(0,tU.g)(FU.panic)}`,
-         AU = `${pU}: ${UU instanceof Error?UU.message:String(UU)}`;
-       return `${(0,tU.k)(FU.kind,FU.refusedBytes)} ${AU} (${NU})${dU}${nU.length>0?` | ${nU.join(" < ")}`:""}`
+         gI = (II instanceof Error && null !== (QI = II.stack) && void 0 !== QI ? QI : "").split("\n").filter((II => TI.test(II))).slice(0, 8).map((II => II.trim())),
+         MI = null === RI ? "wasm memory unknown" : `wasm memory ${Math.round(RI/2**20)} MB`,
+         OI = null === sI.panic ? "" : `, panic: ${(0,WI.h)(sI.panic)}`,
+         lI = `${eI}: ${II instanceof Error?II.message:String(II)}`;
+       return `${(0,WI.o)(sI.kind,sI.refusedBytes)} ${lI} (${MI})${OI}${gI.length>0?` | ${gI.join(" < ")}`:""}`
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L924)

```diff
-         arrayBufferDetached: (0, aU.P)(null === (uU = (0, aU.L)(FU, "detached")) || void 0 === uU ? void 0 : uU.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+         arrayBufferDetached: (0, QI.Y)(null === (RI = (0, QI.Q)(sI, "detached")) || void 0 === RI ? void 0 : RI.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L937` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L937) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L937)

```diff
-         return null !== (FU = null === (tU = JSON.stringify(UU)) || void 0 === tU ? void 0 : tU.slice(0, AU)) && void 0 !== FU ? FU : uU
+         return null !== (sI = null === (WI = JSON.stringify(II)) || void 0 === WI ? void 0 : WI.slice(0, lI)) && void 0 !== sI ? sI : RI
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L943) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L943)

```diff
-   39222: (UU, uU, FU) => {
+   39088: (II, RI, sI) => {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L946)

```diff
-   39226: (UU, uU, FU) => {
+   39092: (II, RI, sI) => {
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L949) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L949)

```diff
-   39012: (UU, uU, FU) => {
+   38879: (II, RI, sI) => {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L951` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L951) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L951)

```diff
-       b: () => tU,
+       c: () => WI,
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L955` → after: `L954-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L954-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L954-L955) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L955)

```diff
-       k: () => aU
+       k: () => eI,
+       o: () => QI
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L960` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L960) · [Before (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L960)

```diff
-       return gU(UU, uU) ? `trap=alloc_failed ${uU} bytes` : `trap=${UU}`
+       return TI(II, RI) ? `trap=alloc_failed ${RI} bytes` : `trap=${II}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/267.js#L4)

```diff
-   39086: (UU, uU, FU) => {
+   38946: (II, RI, sI) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L4)

```diff
-   44622: (UU, uU, FU) => {
+   44426: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L7)

```diff
-       g: () => gU
+       h: () => TI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L9-L10)

```diff
-     var tU = FU(2769),
-       aU = FU(1299);
+     var WI = sI(2784),
+       QI = sI(1326);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L13)

```diff
-       return null !== UU.gameSource && (0, tU.n)(uU, UU.gameSource)
+       return null !== II.gameSource && (0, WI.l)(RI, II.gameSource)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L18)

```diff
-       const FU = (0, aU.g)(uU) ? (0, aU.o)(uU) : null;
+       const sI = (0, QI.k)(RI) ? (0, QI.o)(RI) : null;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L22)

```diff
-   44601: (UU, uU, FU) => {
+   44407: (II, RI, sI) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L26-L28` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L26-L28) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L26-L28)

```diff
-     var tU = FU(708),
-       aU = FU(44607),
-       gU = FU(39437);
+     var WI = sI(727),
+       QI = sI(44411),
+       TI = sI(39290);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L30-L36` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L30-L36) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L30-L36)

```diff
-       const uU = await (0, aU.i)({
-         Helmet: FU(41291),
-         Chestplate: FU(41299),
-         Gauntlets: FU(41319),
-         Leggings: FU(41306),
-         Boots: FU(41312)
-       } [tU.c[UU]]);
+       const RI = await (0, QI.j)({
+         Helmet: sI(41130),
+         Chestplate: sI(41136),
+         Gauntlets: sI(41156),
+         Leggings: sI(41143),
+         Boots: sI(41148)
+       } [WI.e[II]]);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L46)

```diff
-           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU.q;
+           RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QI.l;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L50-L51) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L50-L51)

```diff
-         for (let UU = 0; UU < tU.c.length; UU++) this.part(UU).catch((uU => {
-           console.warn(`The grayscale armour ${tU.c[UU]} image didn't decode ahead of use`, uU)
+         for (let II = 0; II < WI.e.length; II++) this.part(II).catch((RI => {
+           console.warn(`The grayscale armour ${WI.e[II]} image didn't decode ahead of use`, RI)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L73)

```diff
-           throw new aU.d("decode", `grayscale armour ${tU.c[UU]}`, {
+           throw new QI.e("decode", `grayscale armour ${WI.e[II]}`, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L87)

```diff
-           throw this.decoded.delete(UU), uU instanceof aU.d ? uU : new aU.d("decode", `grayscale armour ${tU.c[UU]}`, {
+           throw this.decoded.delete(II), RI instanceof QI.e ? RI : new QI.e("decode", `grayscale armour ${WI.e[II]}`, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L95)

```diff
-   44599: (UU, uU, FU) => {
+   44398: (II, RI, sI) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L100` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L99-L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L100)

```diff
-       l: () => oU,
+       j: () => lI,
+       n: () => AI,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L103-L105` → after: `L103-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L103-L105) · [Before (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L103-L105)

```diff
-     var tU = FU(39425),
-       aU = FU(44601),
-       gU = FU(44607);
+     var WI = sI(39277),
+       QI = sI(44407),
+       TI = sI(44411);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L130)

```diff
-       const uU = (0, tU.p)();
+       const RI = (0, WI.o)();
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L136)

```diff
-         armourAtlasUrl: async () => (await FU.e(259).then((() => FU(36979)))).armourAtlasUrl,
+         armourAtlasUrl: async () => (await sI.e(259).then((() => sI(36822)))).armourAtlasUrl,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L142)

```diff
-         particleItemUrl: async UU => (aU ??= FU.e(49).then((() => FU(57720))).catch((UU => {
+         particleItemUrl: async II => (QI ??= sI.e(49).then((() => sI(57533))).catch((II => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L151-L153` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L151-L153) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L151-L153)

```diff
-         this.sources = UU, this.onFailure = uU, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-           (0, gU.r)(this, UU)
-         }, this.fetchFile = null !== (nU = dU.fetchFile) && void 0 !== nU ? nU : UU => (0, tU.k)(UU), this.greyscaleArmour = null !== (NU = dU.greyscaleArmour) && void 0 !== NU ? NU : aU.b
+         this.sources = II, this.onFailure = RI, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+           (0, TI.m)(this, II)
+         }, this.fetchFile = null !== (gI = OI.fetchFile) && void 0 !== gI ? gI : II => (0, WI.h)(II), this.greyscaleArmour = null !== (MI = OI.greyscaleArmour) && void 0 !== MI ? MI : QI.b
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L166)

```diff
-         this.glbWrittenImages.delete(UU), uU && this.setGlbImages(UU, void 0 !== FU && FU.length > 0 ? FU : void 0)
+         this.glbWrittenImages.delete(II), RI && this.setGlbImages(II, void 0 !== sI && sI.length > 0 ? sI : void 0)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L170)

```diff
-         this.glbTakenCount.set(UU, (null !== (FU = this.glbTakenCount.get(UU)) && void 0 !== FU ? FU : 0) + 1), void 0 === uU ? this.glbImages.delete(UU) : this.glbImages.set(UU, uU);
+         this.glbTakenCount.set(II, (null !== (sI = this.glbTakenCount.get(II)) && void 0 !== sI ? sI : 0) + 1), void 0 === RI ? this.glbImages.delete(II) : this.glbImages.set(II, RI);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L186)

```diff
-         if (this.Rx) return;
+         if (this.pJ) return;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L223)

```diff
-         this.Rx = !0, this.loading.clear(), this.ready.length = 0;
+         this.pJ = !0, this.loading.clear(), this.ready.length = 0;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L234)

```diff
-           this.Rx || this.loading.get(uU) !== FU ? this.release(tU.id) : (this.loading.delete(uU), this.answered.set(tU.id, UU), this.ready.push({
+           this.pJ || this.loading.get(RI) !== sI ? this.release(WI.id) : (this.loading.delete(RI), this.answered.set(WI.id, II), this.ready.push({
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L240)

```diff
-           if (this.Rx || this.loading.get(uU) !== FU) return;
+           if (this.pJ || this.loading.get(RI) !== sI) return;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L245)

```diff
-           const aU = tU instanceof gU.d && "decode" === tU.stage ? KU : xU;
+           const QI = WI instanceof TI.e && "decode" === WI.stage ? zI : JI;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L276)

```diff
-             throw new gU.d("fetch", `image kind ${UU.kind}`, {
+             throw new TI.e("fetch", `image kind ${II.kind}`, {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L290)

```diff
-             throw new gU.d("fetch", tU, {
+             throw new TI.e("fetch", WI, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L297)

```diff
-         if (!tU) throw new gU.d("decode", `image ${UU.index} of file ${2147483647&UU.word}`, {
+         if (!WI) throw new TI.e("decode", `image ${II.index} of file ${2147483647&II.word}`, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L310)

```diff
-       return `${uU}:${FU}:${tU}`
+       return `${RI}:${sI}:${WI}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L314` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L314) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L314)

```diff
-       if (null === UU) throw new gU.d("fetch", `no URL for image ${bU(uU)}`, {
+       if (null === II) throw new TI.e("fetch", `no URL for image ${wI(RI)}`, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L324)

```diff
-       return nU.setUint8(0, UU.kind), nU.setUint8(1, UU.index), nU.setUint8(2, uU), nU.setUint32(4, UU.word, !0), nU.setUint32(8, null !== (tU = null === FU || void 0 === FU ? void 0 : FU.id) && void 0 !== tU ? tU : 0, !0), nU.setUint16(12, Math.min(null !== (aU = null === FU ||  … [truncated]
+       return gI.setUint8(0, II.kind), gI.setUint8(1, II.index), gI.setUint8(2, RI), gI.setUint32(4, II.word, !0), gI.setUint32(8, null !== (WI = null === sI || void 0 === sI ? void 0 : sI.id) && void 0 !== WI ? WI : 0, !0), gI.setUint16(12, Math.min(null !== (QI = null === sI ||  … [truncated]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L341)

```diff
-       const gU = null !== (uU = tU.images) && void 0 !== uU ? uU : [];
+       const TI = null !== (RI = WI.images) && void 0 !== RI ? RI : [];
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L347-L348` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L347-L348) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L347-L348)

```diff
-         if (!gU || 0 !== (null !== (FU = gU.buffer) && void 0 !== FU ? FU : 0) || void 0 === gU.byteLength) return null;
-         const nU = null !== (aU = gU.byteOffset) && void 0 !== aU ? aU : 0,
+         if (!TI || 0 !== (null !== (sI = TI.buffer) && void 0 !== sI ? sI : 0) || void 0 === TI.byteLength) return null;
+         const gI = null !== (QI = TI.byteOffset) && void 0 !== QI ? QI : 0,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L354)

```diff
-   44615: (UU, uU, FU) => {
+   44417: (II, RI, sI) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L358-L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L359) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L358-L359)

```diff
-       m: () => oU,
-       p: () => pU
+       l: () => eI
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L361-L362` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L361-L362) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L361-L362)

```diff
-     var tU = FU(44599),
-       aU = FU(39425);
+     var WI = sI(44398),
+       QI = sI(39277);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L426)

```diff
-           return null !== (FU = null === (tU = uU()) || void 0 === tU ? void 0 : tU.armourAtlasUrl()) && void 0 !== FU ? FU : UU.armourAtlasUrl()
+           return null !== (sI = null === (WI = RI()) || void 0 === WI ? void 0 : WI.armourAtlasUrl()) && void 0 !== sI ? sI : II.armourAtlasUrl()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L431) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L431)

```diff
-           const UU = await FU.e(49).then((() => FU(57720))).catch((() => null));
+           const II = await sI.e(49).then((() => sI(57533))).catch((() => null));
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L436)

```diff
-           return null !== (UU = null === (uU = await nU()) || void 0 === uU ? void 0 : uU.blockImageName(FU)) && void 0 !== UU ? UU : null
+           return null !== (II = null === (RI = await gI()) || void 0 === RI ? void 0 : RI.blockImageName(sI)) && void 0 !== II ? II : null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L442)

```diff
-       return (0, aU.p)().catch((() => null))
+       return (0, QI.o)().catch((() => null))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L450) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L450)

```diff
-           aU = null !== (UU = null === tU || void 0 === tU ? void 0 : tU.slice(tU.lastIndexOf("/") + 1)) && void 0 !== UU ? UU : null;
+           QI = null !== (II = null === WI || void 0 === WI ? void 0 : WI.slice(WI.lastIndexOf("/") + 1)) && void 0 !== II ? II : null;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L465)

```diff
-       const uU = [tU.i.ArmourAtlas, tU.i.LifeformAtlas, tU.i.GroupAtlas, tU.i.BlockImage, tU.i.Particle];
+       const RI = [WI.j.ArmourAtlas, WI.j.LifeformAtlas, WI.j.GroupAtlas, WI.j.BlockImage, WI.j.Particle];
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L468-L470` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L468-L470) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L468-L470)

```diff
-           case tU.i.Particle:
-             return UU.index === tU.l.Item;
-           case tU.i.LifeformAtlas:
+           case WI.j.Particle:
+             return II.index === WI.n.Item;
+           case WI.j.LifeformAtlas:
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L478)

```diff
-   44531: (UU, uU, FU) => {
+   44331: (II, RI, sI) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L480` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L480-L481) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L480)

```diff
-       c: () => tU,
+       e: () => WI,
+       f: () => gI,
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L482-L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L483) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L482-L483)

```diff
-       h: () => aU,
-       l: () => gU
+       h: () => TI
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L504) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L504)

```diff
-       Promise.resolve().then((() => FU(112))).then((uU => {
+       Promise.resolve().then((() => sI(133))).then((RI => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L515)

```diff
-       null !== window.onbeforeunload ? Promise.resolve().then((() => FU(2155))).then((uU => {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => sI(2200))).then((RI => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L530)

```diff
-   44502: (UU, uU, FU) => {
+   44305: (II, RI, sI) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L532-L533` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L532-L533) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L532-L533)

```diff
-       b: () => NU,
-       c: () => dU
+       e: () => MI,
+       g: () => OI
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L535-L539` → after: `L535-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L535-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L535-L539) · [Before (L535-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L535-L539)

```diff
-     var tU = FU(39061),
-       aU = FU(44484),
-       gU = FU(5891),
-       pU = FU(349),
-       nU = FU(39287);
+     var WI = sI(38924),
+       QI = sI(44287),
+       TI = sI(5847),
+       eI = sI(389),
+       gI = sI(39152);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L541` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L541) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L541)

```diff
-       return await Promise.all([(0, gU.h)(void 0, !0), (0, pU.n)()]), (0, tU.n)(UU, aU.h, {
+       return await Promise.all([(0, TI.g)(void 0, !0), (0, eI.o)()]), (0, WI.o)(II, QI.g, {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L543` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L543) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L543)

```diff
-         memoryMaximumBytes: (0, nU.k)()
+         memoryMaximumBytes: (0, gI.q)()
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L547)

```diff
-       return await (0, gU.h)(void 0, !0), (0, tU.r)((0, nU.k)())
+       return await (0, TI.g)(void 0, !0), (0, WI.q)((0, gI.q)())
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L550` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L550) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L550)

```diff
-   39097: (UU, uU, FU) => {
+   38959: (II, RI, sI) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L552-L554` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L552) · [Before (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L552-L554)

```diff
-       d: () => eU,
-       g: () => AU,
-       h: () => KU,
+       e: () => XI,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L556-L557` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L554-L555) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L556-L557)

```diff
-       j: () => bU,
-       m: () => xU,
+       k: () => zI,
+       o: () => AI,
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L559` → after: `L557-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L557-L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L559)

```diff
-       s: () => WU
+       r: () => JI,
+       u: () => qI,
+       v: () => cI
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L614)

```diff
-   44545: (UU, uU, FU) => {
+   44339: (II, RI, sI) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L617-L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L618) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L617-L618)

```diff
-       e: () => WU,
-       h: () => CU,
+       g: () => kI,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L620-L621` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L620-L621) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L620-L621)

```diff
-       n: () => vU,
-       r: () => GU
+       k: () => bI,
+       o: () => HI
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L623-L631` → after: `L623-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L623-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L623-L631) · [Before (L623-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L623-L631)

```diff
-     var tU = FU(194),
-       aU = FU(22),
-       gU = FU(25),
-       pU = FU(4742),
-       nU = FU(1576),
-       NU = FU(36652),
-       dU = FU(326),
-       AU = FU(101),
-       oU = FU(192);
+     var WI = sI(219),
+       QI = sI(30),
+       TI = sI(35),
+       eI = sI(4649),
+       gI = sI(1605),
+       MI = sI(36510),
+       OI = sI(357),
+       lI = sI(117),
+       AI = sI(210);
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L635)

```diff
-       const uU = (0, pU.K)(),
+       const RI = (0, eI.J)(),
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L639-L640` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L639-L640) · [Before (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L639-L640)

```diff
-             n: (0, pU.D)(UU.pixelScale, uU),
-             pixelated: (0, pU.C)(UU.pixelSmoothing)
+             n: (0, eI.z)(II.pixelScale, RI),
+             pixelated: (0, eI.v)(II.pixelSmoothing)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L642-L643` → after: `L642-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L642-L643) · [Before (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L642-L643)

```diff
-         }(aU.d.get("clientEscMenuOptions"), uU);
-       return FU.sampleCount > 1 && (0, NU.c)() && (FU.sampleCount = 1), FU.n = null !== (UU = (0, NU.v)()) && void 0 !== UU ? UU : FU.n, tU.g.includes((0, AU.getSoftwareRenderer)()) && (FU.sampleCount = 1, FU.n = Math.max(FU.n, (0, pU.D)(oU.u.pixelScale, uU))), FU
+         }(QI.b.get("clientEscMenuOptions"), RI);
+       return sI.sampleCount > 1 && (0, MI.c)() && (sI.sampleCount = 1), sI.n = null !== (II = (0, MI.m)()) && void 0 !== II ? II : sI.n, WI.h.includes((0, lI.getSoftwareRenderer)()) && (sI.sampleCount = 1, sI.n = Math.max(sI.n, (0, eI.z)(AI.s.pixelScale, RI))), sI
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L663)

```diff
-       const uU = (0, pU.r)(),
+       const RI = (0, eI.l)(),
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L665)

```diff
-       return (0, pU.k)(FU, tU, uU, UU.n)
+       return (0, eI.i)(sI, WI, RI, II.n)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L670)

```diff
-       const gU = (0, pU.r)(),
+       const TI = (0, eI.l)(),
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L673-L674` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L673-L674) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L673-L674)

```diff
-       const AU = (0, pU.k)(NU, dU, gU, WU().n);
-       return (0, pU.h)(UU, AU), UU.style.left = `${null!==(uU=null===(FU=eU)||void 0===FU?void 0:FU.rect.left)&&void 0!==uU?uU:0}px`, UU.style.top = `${null!==(tU=null===(aU=eU)||void 0===aU?void 0:aU.rect.top)&&void 0!==tU?tU:0}px`, (0, nU.X)(UU.style, eU), AU
+       const lI = (0, eI.i)(MI, OI, TI, cI().n);
+       return (0, eI.g)(II, lI), II.style.left = `${null!==(RI=null===(sI=XI)||void 0===sI?void 0:sI.rect.left)&&void 0!==RI?RI:0}px`, II.style.top = `${null!==(WI=null===(QI=XI)||void 0===QI?void 0:QI.rect.top)&&void 0!==WI?WI:0}px`, (0, gI.nb)(II.style, XI), lI
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L678)

```diff
-       eU = UU, qU(), (0, nU.Q)(xU.style, UU, ""), bU()
+       XI = II, EI(), (0, gI.eb)(JI.style, II, ""), wI()
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L682)

```diff
-       UU.style.imageRendering = (0, pU.O)(uU.pixelated)
+       II.style.imageRendering = (0, eI.K)(RI.pixelated)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L686) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L686)

```diff
-       const FU = (0, gU.j)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const sI = (0, TI.o)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L689-L690` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L689-L690) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L689-L690)

```diff
-         tU = (0, NU.H)(uU),
-         aU = (0, dU.r)(uU);
+         WI = (0, MI.z)(RI),
+         QI = (0, OI.q)(RI);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L696)

```diff
-   44620: (UU, uU, FU) => {
+   44419: (II, RI, sI) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L700-L701` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L700-L701) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L700-L701)

```diff
-     var tU = FU(44622),
-       aU = FU(44615);
+     var WI = sI(44426),
+       QI = sI(44417);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L745)

```diff
-     }(aU.i)
+     }(QI.e)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L747)

```diff
-   44607: (UU, uU, FU) => {
+   44411: (II, RI, sI) => {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L751` → after: `L750-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L750-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L750-L753) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L751)

```diff
-       i: () => NU,
+       h: () => EI,
+       j: () => MI,
+       k: () => HI,
+       l: () => SI,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L753-L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L755) · [Before (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L753-L755)

```diff
-       q: () => sU,
-       r: () => hU,
-       s: () => EU
+       q: () => KI
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L757` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L757) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L757)

```diff
-     var tU = FU(2869);
+     var WI = sI(2872);
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L763)

```diff
-         super(`${"fetch"===UU?"fetching":"decoding"} ${uU} failed`, FU), this.stage = UU, this.source = uU, this.name = "ShellImageError"
+         super(`${"fetch"===II?"fetching":"decoding"} ${RI} failed`, sI), this.stage = II, this.source = RI, this.name = "ShellImageError"
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L767) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L767)

```diff
-       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.K,
+       let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WI.O,
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L769)

```diff
-       return AU(await dU(UU, uU), "string" === typeof UU ? UU : null, FU)
+       return lI(await OI(II, RI), "string" === typeof II ? II : null, sI)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L792` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L792) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L792)

```diff
-         throw new nU("decode", null !== uU && void 0 !== uU ? uU : `${UU.byteLength} bytes`, {
+         throw new gI("decode", null !== RI && void 0 !== RI ? RI : `${II.byteLength} bytes`, {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L808)

```diff
-         null === (uU = UU.xpU) || void 0 === uU || uU.call(UU, iU);
+         null === (RI = II.JeI) || void 0 === RI || RI.call(II, xI);
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L815) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L815)

```diff
-       xU.has(uU) && void 0 !== UU.bpU ? UU.bpU(uU, FU) : UU.LpU(uU, FU)
+       JI.has(RI) && void 0 !== II.weI ? II.weI(RI, sI) : II.qeI(RI, sI)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L827` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L827) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L827)

```diff
-         uU.decoding = !1, uU.failures++, 1 === uU.failures && console.warn(`shellImages: decoding image ${UU} again failed; trying again until it decodes`, FU), setTimeout((() => {
+         RI.decoding = !1, RI.failures++, 1 === RI.failures && console.warn(`shellImages: decoding image ${II} again failed; trying again until it decodes`, sI), setTimeout((() => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L838` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L838) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L838)

```diff
-       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tU.K,
+       let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WI.O,
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L846) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L846)

```diff
-               uU = null !== (UU = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== UU ? UU : window.localStorage.getItem("labAtlasReuse")
+               RI = null !== (II = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== II ? II : window.localStorage.getItem("labAtlasReuse")
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L853) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L853)

```diff
-           const aU = `${FU} ${UU}`,
+           const QI = `${sI} ${II}`,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L875) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L875)

```diff
-       const gU = "string" === typeof UU ? UU : null,
+       const TI = "string" === typeof II ? II : null,
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L903) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L903)

```diff
-       void 0 !== uU && uU.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${UU} is shared: releaseHeldImage releases it once its last holder does`) : yU(UU)
+       void 0 !== RI && RI.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${II} is shared: releaseHeldImage releases it once its last holder does`) : rI(II)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L912` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L912) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L912)

```diff
-       null === (uU = oU) || void 0 === uU || uU.qpU(UU)
+       null === (RI = AI) || void 0 === RI || RI.EeI(II)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L915-L916` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L915-L916) · [Before (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L915-L916)

```diff
-   44494: (UU, uU, FU) => {
-     UU.exports = FU.p + "static/media/bloxd_wasm_models_bg.d95f50f492cc9c753087.wasm"
+   44303: (II, RI, sI) => {
+     II.exports = sI.p + "static/media/bloxd_wasm_models_bg.674ce96629a770cd76e5.wasm"
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L918-L919` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L918-L919) · [Before (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L918-L919)

```diff
-   44487: (UU, uU, FU) => {
-     UU.exports = FU.p + "static/media/bloxd_wasm_workers_bg.f09d5a15c676a44e9dc7.wasm"
+   44295: (II, RI, sI) => {
+     II.exports = sI.p + "static/media/bloxd_wasm_workers_bg.b1c3d2b81f02d08fa4da.wasm"
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L921` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L921) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L921)

```diff
-   41312: UU => {
+   41148: II => {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L924)

```diff
-   41299: UU => {
+   41136: II => {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L927` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L927) · [Before (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L927)

```diff
-   41319: UU => {
+   41156: II => {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L930` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L930) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L930)

```diff
-   41291: UU => {
+   41130: II => {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L933)

```diff
-   41306: UU => {
+   41143: II => {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L936) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L936)

```diff
-   44484: (UU, uU, FU) => {
+   44287: (II, RI, sI) => {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L938-L939` → after: `L938-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L938-L939) · [Before (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L938-L939)

```diff
-       e: () => aU,
-       h: () => tU
+       c: () => QI,
+       g: () => WI
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L944` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L944) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L944)

```diff
-         return new FU.U(FU(44487))
+         return new sI.U(sI(44295))
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/268.js#L950) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/268.js#L950)

```diff
-         return new FU.U(FU(44494))
+         return new sI.U(sI(44303))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (111 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L4)

```diff
-   39240: (UU, uU, FU) => {
+   39103: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L7)

```diff
-       e: () => pU
+       g: () => eI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L9)

```diff
-     var tU = FU(5300);
+     var WI = sI(5221);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L14)

```diff
-       return gU ??= FU.e(267).then((() => FU(39086))).then((UU => {
+       return TI ??= sI.e(267).then((() => sI(38946))).then((II => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L22)

```diff
-             gU = (0, tU.y)(uU);
+             TI = (0, WI.A)(RI);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L26)

```diff
-             for (const nU of FU.split(tU.s)) aU.add(nU);
+             for (const gI of sI.split(WI.w)) QI.add(gI);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L28)

```diff
-         }(uU.split(tU.s), FU, gU)
+         }(RI.split(WI.w), sI, TI)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L39)

```diff
-   39141: (UU, uU, FU) => {
+   39004: (II, RI, sI) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L42-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L43-L44) · [Before (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L42-L44)

```diff
-       h: () => yU,
-       l: () => cU,
-       p: () => zU
+       f: () => dI,
+       j: () => jI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L46-L63` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L46-L63) · [Before (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L46-L63)

```diff
-     var tU = FU(39144),
-       aU = FU(8594),
-       gU = FU(8696),
-       pU = FU(39150),
-       nU = FU(39152),
-       NU = FU(39159),
-       dU = FU(9042),
-       AU = FU(9179),
-       oU = FU(39165),
-       WU = FU(9396),
-       KU = FU(8449),
-       xU = FU(9646),
-       LU = FU(39170),
-       eU = FU(39177),
-       bU = FU(9675),
-       qU = FU(39179),
- ... (2 more removed lines; see GitHub link above)
+     var WI = sI(39009),
+       QI = sI(8729),
+       TI = sI(8824),
+       eI = sI(39012),
+       gI = sI(39016),
+       MI = sI(39024),
+       OI = sI(9130),
+       lI = sI(9259),
+       AI = sI(39029),
+       cI = sI(9457),
+       zI = sI(8566),
+       JI = sI(9723),
+       qI = sI(39037),
+       XI = sI(39041),
+       wI = sI(9751),
+       EI = sI(39048),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L65-L68` → after: `L65-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L65-L68) · [Before (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L65-L68)

```diff
-         redTeam: gU.g,
-         blueTeam: eU.h,
-         greenTeam: CU.i,
-         yellowTeam: bU.e,
+         redTeam: TI.f,
+         blueTeam: XI.g,
+         greenTeam: kI.h,
+         yellowTeam: wI.i,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L71-L77` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L71-L77) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L71-L77)

```diff
-         pinkTeam: AU.g,
-         grayTeam: oU.g,
-         blackTeam: LU.h,
-         orangeTeam: qU.f,
-         lilacTeam: pU.g,
-         purpleTeam: WU.d,
-         magentaTeam: nU.h,
+         pinkTeam: lI.i,
+         grayTeam: AI.d,
+         blackTeam: qI.f,
+         orangeTeam: EI.e,
+         lilacTeam: eI.c,
+         purpleTeam: cI.c,
+         magentaTeam: gI.f,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L80-L81` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L80-L81) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L80-L81)

```diff
-         lightGrayTeam: dU.e,
-         lightBlueTeam: xU.f
+         lightGrayTeam: OI.g,
+         lightBlueTeam: JI.e
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L86)

```diff
-       return `team-${UU.iconName}`
+       return `team-${II.iconName}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L91)

```diff
-         uU = vU.I[JU];
+         RI = bI.L[nI];
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L115)

```diff
-       return "string" === typeof UU && hU && null !== (uU = PU.get(UU.toLowerCase())) && void 0 !== uU ? uU : null
+       return "string" === typeof II && vI && null !== (RI = pI.get(II.toLowerCase())) && void 0 !== RI ? RI : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L124)

```diff
-   39134: (UU, uU, FU) => {
+   38999: (II, RI, sI) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L126-L127` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L126-L127) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L126-L127)

```diff
-       c: () => aU,
-       f: () => pU
+       b: () => QI,
+       c: () => eI
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L129)

```diff
-     var tU = FU(9759);
+     var WI = sI(9838);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L136)

```diff
-         path: "string" === typeof tU ? tU : tU.join(" ")
+         path: "string" === typeof WI ? WI : WI.join(" ")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L140)

```diff
-       ["trophy", aU(tU.g)]
+       ["trophy", QI(WI.f)]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L145)

```diff
-       return null !== (uU = gU.get(UU)) && void 0 !== uU ? uU : null
+       return null !== (RI = TI.get(II)) && void 0 !== RI ? RI : null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L148)

```diff
-   39209: (UU, uU, FU) => {
+   39083: (II, RI, sI) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L151)

```diff
-       e: () => NU,
+       f: () => MI,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L153)

```diff
-       l: () => dU
+       m: () => OI
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L155)

```diff
-     var tU = FU(2408);
+     var WI = sI(2461);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L177)

```diff
-   39233: (UU, uU, FU) => {
+   39101: (II, RI, sI) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L179-L180` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L179-L180) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L179-L180)

```diff
-       d: () => pU,
-       e: () => nU
+       c: () => eI,
+       d: () => gI
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L182)

```diff
-     var tU = FU(39240);
+     var WI = sI(39103);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L187)

```diff
-       return aU ??= FU.e(81).then((() => FU(44946))).catch((UU => {
+       return QI ??= sI.e(81).then((() => sI(44809))).catch((II => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L193)

```diff
-       return gU ??= Promise.all([pU(), (0, tU.e)()]).then((UU => {
+       return TI ??= Promise.all([eI(), (0, WI.g)()]).then((II => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L201)

```diff
-   39137: (UU, uU, FU) => {
+   39001: (II, RI, sI) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L203)

```diff
-       e: () => iU
+       b: () => xI
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L205-L210` → after: `L205-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L205-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L205-L210) · [Before (L205-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L205-L210)

```diff
-     var tU = FU(5989),
-       aU = FU(1518),
-       gU = FU(703),
-       pU = FU(2467),
-       nU = FU(39141),
-       NU = FU(39129);
+     var WI = sI(5978),
+       QI = sI(1541),
+       TI = sI(724),
+       eI = sI(2506),
+       gI = sI(39004),
+       MI = sI(38997);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L230)

```diff
-     const eU = new Set(tU.c);
+     const XI = new Set(WI.d);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L233)

```diff
-       return "string" === typeof UU ? (0, NU.t)(UU, uU) : uU
+       return "string" === typeof II ? (0, MI.o)(II, RI) : RI
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L242)

```diff
-       const tU = null !== (FU = UU.applyTo) && void 0 !== FU ? FU : "both";
+       const WI = null !== (sI = II.applyTo) && void 0 !== sI ? sI : "both";
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L248)

```diff
-       return "glow" === UU.style ? uU * oU : Math.ceil(uU / 2) + 1
+       return "glow" === II.style ? RI * AI : Math.ceil(RI / 2) + 1
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L253)

```diff
-       const iU = null !== (tU = LU(UU.info)) && void 0 !== tU ? tU : {},
+       const xI = null !== (WI = qI(II.info)) && void 0 !== WI ? WI : {},
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L258)

```diff
-         hU = "" === sU || !0 === UU.mesh ? sU : (0, aU.b)(sU, !FU.canSeeRealPlayerNames, PU);
+         vI = "" === SI || !0 === II.mesh ? SI : (0, QI.b)(SI, !sI.canSeeRealPlayerNames, pI);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L261-L262` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L261-L262) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L261-L262)

```diff
-         yU = Object.hasOwn(gU.A, EU) ? gU.A[EU] : void 0,
-         cU = iU.content ? (0, NU.h)(iU.content, NU.b.DEFAULT_FONT_SIZE, FU, yU) : [{
+         rI = Object.hasOwn(TI.u, KI) ? TI.u[KI] : void 0,
+         dI = xI.content ? (0, MI.i)(xI.content, MI.c.DEFAULT_FONT_SIZE, sI, rI) : [{
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L265)

```diff
-           size: NU.b.DEFAULT_FONT_SIZE,
+           size: MI.c.DEFAULT_FONT_SIZE,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L270)

```diff
-         SU = JU ? (0, nU.l)(iU.backgroundColor) : null;
+         ZI = nI ? (0, gI.f)(xI.backgroundColor) : null;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L276)

```diff
-         const UU = (0, NU.u)(aU);
+         const II = (0, MI.r)(QI);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L286-L287` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L286-L287) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L286-L287)

```diff
-         rank: pU.j[ZU]
-       }), "number" === typeof UU.Zp && zU.push({
+         rank: eI.g[LI]
+       }), "number" === typeof II.Ge && jI.push({
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L289-L290` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L289-L290) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L289-L290)

```diff
-         text: ` ${UU.Zp}m`,
-         size: NU.b.DEFAULT_FONT_SIZE,
+         text: ` ${II.Ge}m`,
+         size: MI.c.DEFAULT_FONT_SIZE,
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L293)

```diff
-       const jU = GU ? (0, NU.h)(GU, NU.b.DEFAULT_SUBTITLE_FONT_SIZE, FU) : null,
+       const CI = HI ? (0, MI.i)(HI, MI.c.DEFAULT_SUBTITLE_FONT_SIZE, sI) : null,
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L300-L301) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L300-L301)

```diff
-         XU = (0, NU.e)(zU, uU, FU),
-         RU = (0, NU.e)(null !== jU && void 0 !== jU ? jU : [], uU, FU),
+         tI = (0, MI.f)(jI, RI, sI),
+         fI = (0, MI.f)(null !== CI && void 0 !== CI ? CI : [], RI, sI),
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L303-L304` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L303-L304) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L303-L304)

```diff
-           width: NU.b.EFFECT_ICON_SIZE * BU.length,
-           height: BU.length > 0 ? NU.b.EFFECT_ICON_SIZE : 0
+           width: MI.c.EFFECT_ICON_SIZE * DI.length,
+           height: DI.length > 0 ? MI.c.EFFECT_ICON_SIZE : 0
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L309)

```diff
-         HU = "never" === (null !== (AU = null === IU || void 0 === IU ? void 0 : IU.display) && void 0 !== AU ? AU : "onDamage") ? 0 : OU + TU,
+         NI = "never" === (null !== (lI = null === mI || void 0 === mI ? void 0 : mI.display) && void 0 !== lI ? lI : "onDamage") ? 0 : GI + uI,
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L311)

```diff
-         wU = Math.max(NU.b.VERTICAL_PADDING, HU, lU);
+         oI = Math.max(MI.c.VERTICAL_PADDING, NI, UI);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L314-L315` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L314-L315) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L314-L315)

```diff
-         const UU = vU(kU) + NU.b.HORIZONTAL_PADDING / 2;
-         YU = Math.max(YU, Math.max(XU.width, RU.width) + NU.b.HORIZONTAL_PADDING + 2 * UU)
+         const II = bI(VI) + MI.c.HORIZONTAL_PADDING / 2;
+         PI = Math.max(PI, Math.max(tI.width, fI.width) + MI.c.HORIZONTAL_PADDING + 2 * II)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L318-L319` → after: `L318-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L318-L319) · [Before (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L318-L319)

```diff
-         DU = XU.width + NU.b.HORIZONTAL_PADDING,
-         Uu = RU.width + NU.b.HORIZONTAL_PADDING,
+         hI = tI.width + MI.c.HORIZONTAL_PADDING,
+         IR = fI.width + MI.c.HORIZONTAL_PADDING,
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L328)

```diff
-           if (UU.fillStyle = QU, UU.fillRect(Fu, tu, uu, XU.height), (0, NU.p)(zU, (YU - DU) / 2 + NU.b.HORIZONTAL_PADDING / 2, tu, XU.height, UU, FU, uU), jU) {
+           if (II.fillStyle = FI, II.fillRect(sR, WR, RR, tI.height), (0, MI.n)(jI, (PI - hI) / 2 + MI.c.HORIZONTAL_PADDING / 2, WR, tI.height, II, sI, RI), CI) {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L330)

```diff
-             UU.fillStyle = rU, UU.fillRect(Fu, tU, uu, RU.height), (0, NU.p)(jU, (YU - Uu) / 2 + NU.b.HORIZONTAL_PADDING / 2, tU, RU.height, UU, FU, uU)
+             II.fillStyle = iI, II.fillRect(sR, WI, RR, fI.height), (0, MI.n)(CI, (PI - IR) / 2 + MI.c.HORIZONTAL_PADDING / 2, WI, fI.height, II, sI, RI)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L338)

```diff
-               const tU = [...Array.isArray(FU) && FU.length > 0 ? FU : WU].sort(((UU, uU) => UU.healthFraction - uU.healthFraction)),
+               const WI = [...Array.isArray(sI) && sI.length > 0 ? sI : cI].sort(((II, RI) => II.healthFraction - RI.healthFraction)),
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L340)

```diff
-               return (null !== aU && void 0 !== aU ? aU : tU[tU.length - 1]).colour
+               return (null !== QI && void 0 !== QI ? QI : WI[WI.length - 1]).colour
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L396)

```diff
-   39129: (UU, uU, FU) => {
+   38997: (II, RI, sI) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L398-L400` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L398-L400) · [Before (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L398-L400)

```diff
-       b: () => nU,
-       e: () => vU,
-       h: () => LU,
+       c: () => gI,
+       f: () => bI,
+       i: () => qI,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L402-L405` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L402-L405) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L402-L405)

```diff
-       l: () => sU,
-       p: () => iU,
-       t: () => oU,
-       u: () => KU
+       k: () => SI,
+       n: () => xI,
+       o: () => AI,
+       r: () => zI
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L407-L410` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L407-L410) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L407-L410)

```diff
-     var tU = FU(703),
-       aU = FU(371),
-       gU = FU(2565),
-       pU = FU(39134);
+     var WI = sI(724),
+       QI = sI(406),
+       TI = sI(2598),
+       eI = sI(38999);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L423)

```diff
-       return `bolder ${UU}px 'Jetbrains Mono'`
+       return `bolder ${II}px 'Jetbrains Mono'`
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L431-L432` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L431-L432) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L431-L432)

```diff
-       const FU = "number" === typeof UU ? UU : "string" === typeof UU ? Number(UU.replace("px", "")) : NaN;
-       return Number.isFinite(FU) && FU > 0 ? FU : uU
+       const sI = "number" === typeof II ? II : "string" === typeof II ? Number(II.replace("px", "")) : NaN;
+       return Number.isFinite(sI) && sI > 0 ? sI : RI
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L436)

```diff
-       return AU(UU) ? UU : void 0
+       return lI(II) ? II : void 0
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L440-L441` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L440-L441) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L440-L441)

```diff
-       const uU = "number" === typeof UU ? tU.E[UU] : UU;
-       return "string" === typeof uU && Object.hasOwn(tU.k, uU) ? tU.k[uU] : void 0
+       const RI = "number" === typeof II ? WI.y[II] : II;
+       return "string" === typeof RI && Object.hasOwn(WI.h, RI) ? WI.h[RI] : void 0
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L445)

```diff
-       return "string" === typeof UU ? UU : AU(UU) ? "string" === typeof UU.translationKey ? uU.translate(UU.translationKey, UU.params).map((UU => "string" === typeof UU ? UU : UU.icon)).join("") : "string" === typeof UU.entityName ? uU.shownPlayerName(UU.entityName) : "" : void 0 … [truncated]
+       return "string" === typeof II ? II : lI(II) ? "string" === typeof II.translationKey ? RI.translate(II.translationKey, II.params).map((II => "string" === typeof II ? II : II.icon)).join("") : "string" === typeof II.entityName ? RI.shownPlayerName(II.entityName) : "" : void 0 … [truncated]
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L466)

```diff
-             colour: (0, aU.jc)(UU)
+             colour: (0, QI.qc)(II)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L470)

```diff
-         if (AU(dU) && (0, aU.Jb)(dU)) {
+         if (lI(OI) && (0, QI.Mb)(OI)) {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L480)

```diff
-         AU(dU) && (0, aU.Hb)(dU) ? (UU = FU.keyBindingText(String(dU.action)), KU = WU(dU.style)) : AU(dU) && "str" in dU ? (UU = dU.str, KU = WU(dU.style)) : UU = dU;
+         lI(OI) && (0, QI.Jb)(OI) ? (II = sI.keyBindingText(String(OI.action)), zI = cI(OI.style)) : lI(OI) && "str" in OI ? (II = OI.str, zI = cI(OI.style)) : II = OI;
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L482) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L482)

```diff
-           eU = null !== (NU = (0, aU.jc)(KU)) && void 0 !== NU ? NU : tU;
+           XI = null !== (MI = (0, QI.qc)(zI)) && void 0 !== MI ? MI : WI;
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L524)

```diff
-       return "icon" === UU.kind ? UU.size : "rank" === UU.kind ? UU.rank.icon === tU.r ? gU.c + nU.HORIZONTAL_PADDING : function(UU, uU) {
+       return "icon" === II.kind ? II.size : "rank" === II.kind ? II.rank.icon === WI.n ? TI.b + gI.HORIZONTAL_PADDING : function(II, RI) {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L565)

```diff
-         const tU = (0, pU.f)(UU.icon);
+         const WI = (0, eI.c)(II.icon);
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L570) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L570)

```diff
-         }(tU, uU, FU + nU.VERTICAL_PADDING / 2, UU.size, null !== (LU = UU.colour) && void 0 !== LU ? LU : "white", AU), UU.size;
+         }(WI, RI, sI + gI.VERTICAL_PADDING / 2, II.size, null !== (qI = II.colour) && void 0 !== qI ? qI : "white", lI), II.size;
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L580) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L580)

```diff
-         const pU = null !== KU && void 0 !== KU ? KU : CU(UU, AU, oU);
+         const eI = null !== zI && void 0 !== zI ? zI : kI(II, lI, AI);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L586) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L586)

```diff
-           if (WU.icon === tU.r) return void(0, gU.h)(nU, uU, FU, aU, pU, ((UU, uU, FU, tU, aU, gU) => {
+           if (cI.icon === WI.n) return void(0, TI.e)(gI, RI, sI, QI, eI, ((II, RI, sI, WI, QI, TI) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L601)

```diff
-       const bU = null !== KU && void 0 !== KU ? KU : AU.measureText(UU.text).width;
+       const wI = null !== zI && void 0 !== zI ? zI : lI.measureText(II.text).width;
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L608)

```diff
-       }(UU.text, uU, FU + aU - nU.VERTICAL_PADDING + 5, eU, null !== (xU = UU.colour) && void 0 !== xU ? xU : "white", AU), bU
+       }(II.text, RI, sI + QI - gI.VERTICAL_PADDING + 5, XI, null !== (JI = II.colour) && void 0 !== JI ? JI : "white", lI), wI
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L632)

```diff
-   39200: (UU, uU, FU) => {
+   39074: (II, RI, sI) => {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L634-L636` → after: `L634-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L634-L635) · [Before (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L634-L636)

```diff
-       b: () => uu,
-       d: () => nu,
-       f: () => wU,
+       e: () => RR,
+       i: () => gR,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L639-L640` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L638-L640) · [Before (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L639-L640)

```diff
-       m: () => Uu,
-       p: () => Au,
+       n: () => hI,
+       r: () => IR,
+       s: () => lR,
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L642)

```diff
-       x: () => HU
+       u: () => NI
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L644-L656` → after: `L644-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L644-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L644-L656) · [Before (L644-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L644-L656)

```diff
-     var tU = FU(5989),
-       aU = FU(6011),
-       gU = FU(36762),
-       pU = FU(5294),
-       nU = FU(5285),
-       NU = FU(1721),
-       dU = FU(39118),
-       AU = FU(101),
-       oU = FU(1512),
-       WU = FU(39141),
-       KU = FU(39209),
-       xU = FU(384),
-       LU = FU(39217);
+     var WI = sI(5978),
+       QI = sI(5996),
+       TI = sI(36625),
+       eI = sI(5214),
+       gI = sI(5211),
+       MI = sI(1759),
+       OI = sI(38984),
+       lI = sI(117),
+       AI = sI(1535),
+       cI = sI(39004),
+       zI = sI(39083),
+       JI = sI(421),
+       qI = sI(39086);
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L671` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L671) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L671)

```diff
-       iU = new RegExp(`[${vU.rest.map((UU=>{let[uU,FU]=UU;return`\\u{${uU.toString(16)}}-\\u{${FU.toString(16)}}`})).join("")}]`, "u");
+       xI = new RegExp(`[${bI.rest.map((II=>{let[RI,sI]=II;return`\\u{${RI.toString(16)}}-\\u{${sI.toString(16)}}`})).join("")}]`, "u");
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L675)

```diff
-         console.warn(`[bloxd-wasm-client] the text font's ${UU} file did not load`, uU)
+         console.warn(`[bloxd-wasm-client] the text font's ${II} file did not load`, RI)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L682-L690` → after: `L682-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L682-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L682-L690) · [Before (L682-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L682-L690)

```diff
-     var yU = FU(39233),
-       cU = FU(10104),
-       zU = FU(9484),
-       JU = FU(9655),
-       SU = FU(9784),
-       ZU = FU(9922),
-       jU = FU(9936),
-       QU = FU(9948),
-       rU = FU(39134);
+     var rI = sI(39101),
+       dI = sI(10154),
+       jI = sI(9553),
+       nI = sI(9733),
+       ZI = sI(9865),
+       LI = sI(10001),
+       CI = sI(10015),
+       FI = sI(10028),
+       iI = sI(38999);
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L692-L695` → after: `L692-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L692-L695) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L692-L695)

```diff
-         youtube: cU.f,
-         "person-military-pointing": zU.f,
-         sparkle: JU.i,
-         user: SU.g,
+         youtube: dI.g,
+         "person-military-pointing": jI.e,
+         sparkle: nI.h,
+         user: ZI.f,
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L697-L699` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L697-L699) · [Before (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L697-L699)

```diff
-         wrench: jU.e,
-         zap: QU.d,
-         ...WU.e
+         wrench: CI.h,
+         zap: FI.c,
+         ...cI.b
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L703` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L703) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L703)

```diff
-         return [uU, (0, rU.c)(FU)]
+         return [RI, (0, iI.b)(sI)]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L734` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L734) · [Before (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L734)

```diff
-     }(0, WU.p)((() => {
+     }(0, cI.j)((() => {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L736` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L736) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L736)

```diff
-     })), (0, NU.r)((() => {
+     })), (0, MI.w)((() => {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L748) · [Before (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L748)

```diff
-           this.latin = new FontFace(eU, `url(${(0,LU.f)()}) format("woff2")`, {
+           this.latin = new FontFace(XI, `url(${(0,qI.f)()}) format("woff2")`, {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L753) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L753)

```diff
-           const UU = new FontFace(eU, `url(${(0,LU.g)()}) format("woff2")`, {
+           const II = new FontFace(XI, `url(${(0,qI.i)()}) format("woff2")`, {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L774)

```diff
-         await this.load(), this.loadFor(UU), await document.fonts.load(`16px '${eU}'`, UU).catch((uU => {
+         await this.load(), this.loadFor(II), await document.fonts.load(`16px '${XI}'`, II).catch((RI => {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L797` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L797) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L797)

```diff
-           const uU = UU.flatMap((UU => null === UU ? [] : [(0, xU.yc)(UU)]));
+           const RI = II.flatMap((II => null === II ? [] : [(0, JI.Kc)(II)]));
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L814)

```diff
-       const aU = FU ? `${UU}#${FU.join(",")}` : UU,
+       const QI = sI ? `${II}#${sI.join(",")}` : II,
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L818) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L818)

```diff
-         image: null !== (tU = tu.get(aU)) && void 0 !== tU ? tU : null
+         image: null !== (WI = WR.get(QI)) && void 0 !== WI ? WI : null
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L829` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L829) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L829)

```diff
-             const gU = (0, dU.d)(UU.width, UU.height),
+             const TI = (0, OI.f)(II.width, II.height),
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L833)

```diff
-             return gU.drawImage(UU, 0, 0), gU.globalCompositeOperation = "multiply", gU.fillStyle = `rgb(${FU}, ${tU}, ${aU})`, gU.fillRect(0, 0, pU.width, pU.height), gU.globalCompositeOperation = "destination-in", gU.drawImage(UU, 0, 0), pU
+             return TI.drawImage(II, 0, 0), TI.globalCompositeOperation = "multiply", TI.fillStyle = `rgb(${sI}, ${WI}, ${QI})`, TI.fillRect(0, 0, eI.width, eI.height), TI.globalCompositeOperation = "destination-in", TI.drawImage(II, 0, 0), eI
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L841) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L841)

```diff
-         console.warn(`[bloxd-wasm-client] text icon ${UU} did not load`, uU), Fu.get(aU) === pU && (Fu.delete(aU), tu.delete(aU), null !== pU.image && YU(!1))
+         console.warn(`[bloxd-wasm-client] text icon ${II} did not load`, RI), sR.get(QI) === eI && (sR.delete(QI), WR.delete(QI), null !== eI.image && PI(!1))
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L850)

```diff
-     const gu = new Set(tU.c),
+     const TR = new Set(WI.d),
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L854` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L854) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L854)

```diff
-       (0, yU.e)().catch((() => {}))
+       (0, rI.d)().catch((() => {}))
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L858) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L858)

```diff
-       return gu.has(UU) ? au(`icon:${UU}`, (async () => {
+       return TR.has(II) ? QR(`icon:${II}`, (async () => {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L860)

```diff
-         return null !== (uU = null === (FU = (0, KU.i)()) || void 0 === FU ? void 0 : FU.textureUrl(UU)) && void 0 !== uU ? uU : (await (0, yU.d)()).ingameIconUrl(UU)
+         return null !== (RI = null === (sI = (0, zI.i)()) || void 0 === sI ? void 0 : sI.textureUrl(II)) && void 0 !== RI ? RI : (await (0, rI.c)()).ingameIconUrl(II)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L874) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L874)

```diff
-       shownPlayerName: UU => (0, oU.g)(UU, fU.hiddenNames),
+       shownPlayerName: II => (0, AI.e)(II, YI.hiddenNames),
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L876-L877` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L876-L877) · [Before (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L876-L877)

```diff
-         const FU = "object" === typeof uU && null !== uU ? uU : void 0;
-         return fU.translate(UU, (0, oU.j)(FU, fU.hiddenNames))
+         const sI = "object" === typeof RI && null !== RI ? RI : void 0;
+         return YI.translate(II, (0, AI.f)(sI, YI.hiddenNames))
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L883` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L883) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L883)

```diff
-         if ("unasked" === du && (du = "loading", (0, nU.g)().then((() => {
+         if ("unasked" === OR && (OR = "loading", (0, gI.f)().then((() => {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L888)

```diff
-         const uU = (0, pU.c)(UU),
+         const RI = (0, eI.d)(II),
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L891) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L891)

```diff
-         const tU = (0, nU.d)(UU),
+         const WI = (0, gI.b)(II),
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L894-L896` → after: `L894-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L894-L896) · [Before (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L894-L896)

```diff
-         const dU = void 0 !== uU && "GrayscaleArmour" === (0, gU.itemTypeOf)(uU) || Object.hasOwn(aU.b, UU),
-           AU = null !== tU && void 0 !== tU ? tU : UU;
-         return au(NU ? `block:${AU}` : `item:${AU}`, (async () => {
+         const OI = void 0 !== RI && "GrayscaleArmour" === (0, TI.itemTypeOf)(RI) || Object.hasOwn(QI.e, II),
+           lI = null !== WI && void 0 !== WI ? WI : II;
+         return QR(MI ? `block:${lI}` : `item:${lI}`, (async () => {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L899-L901` → after: `L899-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L899-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L899-L901) · [Before (L899-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L899-L901)

```diff
-             tU = await (0, yU.e)();
-           return null !== (UU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.textureUrl(AU)) && void 0 !== uU ? uU : tU.itemSpriteUrl(AU)) && void 0 !== UU ? UU : NU ? null : tU.notFoundUrl()
-         }), dU ? (0, aU.e)(UU) : void 0)
+             WI = await (0, rI.d)();
+           return null !== (II = null !== (RI = null === sI || void 0 === sI ? void 0 : sI.textureUrl(lI)) && void 0 !== RI ? RI : WI.itemSpriteUrl(lI)) && void 0 !== II ? II : MI ? null : WI.notFoundUrl()
+         }), OI ? (0, QI.h)(II) : void 0)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L907-L909` → after: `L907-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/269.js#L907-L909) · [Before (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/269.js#L907-L909)

```diff
-         const FU = (0, NU.d)(UU, (0, NU.i)(UU));
-         if (!FU) return (0, NU.h)("brands") && (0, NU.h)("solid") ? MU.has(UU) || (MU.add(UU), console.warn(`[bloxd-wasm-client] unknown rank icon "${UU}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : BU = !0, null;
-         const tU = (0, rU.c)(FU);
+         const sI = (0, MI.e)(II, (0, MI.m)(II));
+         if (!sI) return (0, MI.i)("brands") && (0, MI.i)("solid") ? BI.has(II) || (BI.add(II), console.warn(`[bloxd-wasm-client] unknown rank icon "${II}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : DI = !0, null;
+         const WI = (0, iI.b)(sI);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (754 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L4)

```diff
-   56688: (UU, uU, FU) => {
+   56501: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L6-L8)

```diff
-       d: () => eU,
-       f: () => nU,
-       j: () => pU,
+       e: () => XI,
+       g: () => gI,
+       i: () => eI,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L11-L13` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L11-L13) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L11-L13)

```diff
-     var tU = FU(40512),
-       aU = FU(42080),
-       gU = FU(42078);
+     var WI = sI(40346),
+       QI = sI(41938),
+       TI = sI(41934);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L16)

```diff
-       const aU = gU.w;
+       const QI = TI.s;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L24)

```diff
-         uU[aU.colorPositions + gU] = UU.gradient, UU.color1.toArray(uU, aU.color1 + 4 * gU), (null !== (NU = UU.color2) && void 0 !== NU ? NU : UU.color1).toArray(uU, aU.color2 + 4 * gU)
+         RI[QI.colorPositions + TI] = II.gradient, II.color1.toArray(RI, QI.color1 + 4 * TI), (null !== (MI = II.color2) && void 0 !== MI ? MI : II.color1).toArray(RI, QI.color2 + 4 * TI)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L27)

```diff
-         AU = WU(UU, dU, "Re", tU);
+         lI = cI(II, OI, "qX", WI);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L29)

```diff
-       for (let gU = 0; gU < AU; gU++) qU(uU, aU.Re + 4 * gU, dU[KU(dU, gU)]);
+       for (let TI = 0; TI < lI; TI++) EI(RI, QI.qX + 4 * TI, OI[zI(OI, TI)]);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L46)

```diff
-         for (let FU = 0; FU < gU.k; FU++) aU.m.GetCurrentGradient(FU / gU.k, UU, ((UU, uU, FU) => {
+         for (let sI = 0; sI < TI.k; sI++) QI.k.GetCurrentGradient(sI / TI.k, II, ((II, RI, sI) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L63)

```diff
-       return uU ? uU.length > gU.e ? (tU(`particleStops:${FU}`, `GPU particles use the first 2 and last ${gU.e-2} of more than ${gU.e} ${FU} gradient stops (${UU.name})`), gU.e) : uU.length : 0
+       return RI ? RI.length > TI.c ? (WI(`particleStops:${sI}`, `GPU particles use the first 2 and last ${TI.c-2} of more than ${TI.c} ${sI} gradient stops (${II.name})`), TI.c) : RI.length : 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L67)

```diff
-       return uU < 2 || UU.length <= gU.e ? uU : UU.length - gU.e + uU
+       return RI < 2 || II.length <= TI.c ? RI : II.length - TI.c + RI
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L85)

```diff
-       UU[uU] = FU.gradient, UU[uU + 1] = FU.factor1, UU[uU + 2] = null !== (tU = FU.factor2) && void 0 !== tU ? tU : FU.factor1
+       II[RI] = sI.gradient, II[RI + 1] = sI.factor1, II[RI + 2] = null !== (WI = sI.factor2) && void 0 !== WI ? WI : sI.factor1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L88)

```diff
-   44905: (UU, uU, FU) => {
+   44775: (II, RI, sI) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L114-L115` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L114-L115) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L114-L115)

```diff
-       c: () => tU,
-       d: () => gU
+       d: () => WI,
+       h: () => TI
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L121)

```diff
-       const pU = null !== (tU = aU.get(UU)) && void 0 !== tU ? tU : new Map;
+       const eI = null !== (WI = QI.get(II)) && void 0 !== WI ? WI : new Map;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L123)

```diff
-       const nU = null !== (gU = pU.get(uU[0])) && void 0 !== gU ? gU : [];
+       const gI = null !== (TI = eI.get(RI[0])) && void 0 !== TI ? TI : [];
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L136)

```diff
-   56686: (UU, uU, FU) => {
+   56492: (II, RI, sI) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L145)

```diff
-       e: () => tU
+       d: () => WI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L148)

```diff
-   56737: (UU, uU, FU) => {
+   56547: (II, RI, sI) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L154-L159` → after: `L154-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L154-L159) · [Before (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L154-L159)

```diff
-     var tU = FU(40512),
-       aU = FU(40837),
-       gU = FU(41226),
-       pU = FU(40574),
-       nU = FU(41240);
-     class NU extends nU.b {
+     var WI = sI(40346),
+       QI = sI(40673),
+       TI = sI(41081),
+       eI = sI(40422),
+       gI = sI(41092);
+     class MI extends gI.c {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L164)

```diff
-           uniqueId: uU[0].vY().getUniqueId(),
+           uniqueId: RI[0].rU().getUniqueId(),
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L204-L213` → after: `L204-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L204-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L204-L213) · [Before (L204-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L204-L213)

```diff
-     var CU = FU(41163),
-       vU = FU(40655);
-     var iU = FU(40584),
-       sU = FU(40530),
-       GU = FU(41146),
-       PU = FU(41154),
-       hU = FU(40563),
-       EU = FU(40570),
-       yU = FU(40577);
-     const cU = sU.c.GLSL;
+     var kI = sI(41011),
+       bI = sI(40496);
+     var xI = sI(40432),
+       SI = sI(40378),
+       HI = sI(40998),
+       pI = sI(41008),
+       vI = sI(40412),
+       KI = sI(40415),
+       rI = sI(40430);
+     const dI = SI.d.GLSL;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L216)

```diff
-         this.name = UU, this.de = uU, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.EY = {
+         this.name = II, this.Uq = RI, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.aU = {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L226) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L226)

```diff
-         return this.de
+         return this.Uq
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L242)

```diff
-         return (0, hU.X)(this.model, UU.visibility, UU.hasVertexAlpha)
+         return (0, vI.Q)(this.model, II.visibility, II.hasVertexAlpha)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L245)

```diff
-         return (0, hU.$)(this.model, UU.visibility, UU.hasVertexAlpha)
+         return (0, vI.T)(this.model, II.visibility, II.hasVertexAlpha)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L252)

```diff
-         return (0, hU.jb)(this)
+         return (0, vI.Y)(this)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L265)

```diff
-       create: (UU, uU) => ((0, iU.n)(UU, new zU(UU.name, uU)), EU.d.defines()),
+       create: (II, RI) => ((0, xI.k)(II, new jI(II.name, RI)), KI.c.defines()),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L269-L270` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L269-L270) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L269-L270)

```diff
-         uU.feature === PU.f && uU.state.dirLightCount > 0 && (UU.disableLighting = !0, (0, hU.hb)(UU)), "BLOXD_LIGHTING" in uU.defines && (0, vU.f)(FU), uU.feature === GU.j && ((0, CU.n)(uU.state, cU), function(UU, uU) {
-           const FU = UU.vY().uL();
+         RI.feature === pI.f && RI.state.dirLightCount > 0 && (II.disableLighting = !0, (0, vI.W)(II)), "BLOXD_LIGHTING" in RI.defines && (0, bI.f)(sI), RI.feature === HI.k && ((0, kI.n)(RI.state, dI), function(II, RI) {
+           const sI = II.rU().iJ();
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L289)

```diff
-         (ZU(UU), tU) && (UU.uvSet = null !== (gU = null === aU || void 0 === aU ? void 0 : aU.coordinatesIndex) && void 0 !== gU ? gU : 0, (0, iU.X)(UU.matrix, null !== aU && void 0 !== aU ? aU : {}))
+         (LI(II), WI) && (II.uvSet = null !== (TI = null === QI || void 0 === QI ? void 0 : QI.coordinatesIndex) && void 0 !== TI ? TI : 0, (0, xI.V)(II.matrix, null !== QI && void 0 !== QI ? QI : {}))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L297)

```diff
-           samplingMode: pU = yU.j.trilinear,
+           samplingMode: eI = rI.k.trilinear,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L305-L306` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L305-L306) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L305-L306)

```diff
-           }(UU.uL().createCanvas(tU, aU)),
-           AU = new yU.m("2d", {
+           }(II.iJ().createCanvas(WI, QI)),
+           lI = new rI.l("2d", {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L321-L322` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L321-L322) · [Before (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L321-L322)

```diff
-     var QU = FU(40676),
-       rU = FU(40427);
+     var FI = sI(40513),
+       iI = sI(40266);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L325)

```diff
-         this.engine = UU, this.clearColor = uU, this.ambientColor = FU, this.onBeforeRenderObservable = new rU.c, this.onBeforeCameraRenderObservable = new rU.c, this.onAfterRenderObservable = new rU.c, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = … [truncated]
+         this.engine = II, this.clearColor = RI, this.ambientColor = sI, this.onBeforeRenderObservable = new iI.d, this.onBeforeCameraRenderObservable = new iI.d, this.onAfterRenderObservable = new iI.d, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L363-L366` → after: `L363-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L363-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L363-L366) · [Before (L363-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L363-L366)

```diff
-       egU: kU,
-       PdU: (UU, uU) => {
-         const FU = new IU(UU.engine, tU.d.FromArray(uU.clearColor), tU.Color3.FromArray(uU.ambientColor));
-         (0, pU.b)(jU, FU), UU.de = FU,
+       XTI: VI,
+       pOI: (II, RI) => {
+         const sI = new mI(II.engine, WI.e.FromArray(RI.clearColor), WI.Color3.FromArray(RI.ambientColor));
+         (0, eI.b)(CI, sI), II.Uq = sI,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L368)

```diff
-             const FU = Object.assign((0, QU.h)(UU, "camera"), {
+             const sI = Object.assign((0, FI.g)(II, "camera"), {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L372) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L372)

```diff
-           }(UU, FU), (0, aU.j)(UU, ((UU, uU, FU) => (0, gU.i)(UU, uU, FU, nU.b)))
+           }(II, sI), (0, QI.i)(II, ((II, RI, sI) => (0, TI.h)(II, RI, sI, gI.c)))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L374)

```diff
-       vdU: () => {},
+       bOI: () => {},
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L376-L380` → after: `L376-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L376-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L376-L380) · [Before (L376-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L376-L380)

```diff
-       EdU: kU,
-       SdU: () => {},
-       linesFromArrays: (UU, uU, FU) => (0, gU.i)(UU, uU, FU, NU),
-       Ae: () => {},
-       JdU: kU
+       KOI: VI,
+       nOI: () => {},
+       linesFromArrays: (II, RI, sI) => (0, TI.h)(II, RI, sI, MI),
+       Gq: () => {},
+       jOI: VI
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L382-L384` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L382-L384) · [Before (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L382-L384)

```diff
-     var MU = FU(56789),
-       XU = FU(56795),
-       RU = FU(56807);
+     var BI = sI(56600),
+       tI = sI(56610),
+       fI = sI(56620);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L403)

```diff
-           } = null !== UU && void 0 !== UU ? UU : {};
+           } = null !== II && void 0 !== II ? II : {};
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L412-L413` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L412-L413) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L412-L413)

```diff
-     var lU = FU(44905),
-       OU = FU(42094);
+     var UI = sI(44775),
+       GI = sI(41945);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L499)

```diff
-         return `data:${uU>5?UU.slice(5,uU):""} URL of ${UU.length} characters`
+         return `data:${RI>5?II.slice(5,RI):""} URL of ${II.length} characters`
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L501)

```diff
-       return UU.length > 80 ? `${UU.slice(0,80)}...` : UU
+       return II.length > 80 ? `${II.slice(0,80)}...` : II
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L505)

```diff
-       if (!uU.ok) throw new Error(`${VU(UU)}: ${uU.status} ${uU.statusText}`);
+       if (!RI.ok) throw new Error(`${yI(II)}: ${RI.status} ${RI.statusText}`);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L527)

```diff
-       return (0, lU.d)(UU, uU.urls, (async () => {
+       return (0, UI.h)(II, RI.urls, (async () => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L530)

```diff
-             return null !== (pU = null !== (aU = null === (gU = uU.pixels) || void 0 === gU ? void 0 : gU[FU]) && void 0 !== aU ? aU : null, nU = uU.layerWidth, tU = null !== pU && void 0 !== pU && pU.byteLength && nU && pU.byteLength % (nU * nU * 4) === 0 ? {
+             return null !== (eI = null !== (QI = null === (TI = RI.pixels) || void 0 === TI ? void 0 : TI[sI]) && void 0 !== QI ? QI : null, gI = RI.layerWidth, WI = null !== eI && void 0 !== eI && eI.byteLength && gI && eI.byteLength % (gI * gI * 4) === 0 ? {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L534) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L534)

```diff
-             } : null) && void 0 !== tU ? tU : await async function(UU) {
+             } : null) && void 0 !== WI ? WI : await async function(II) {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L547)

```diff
-         return (0, lU.c)(FU, tU, UU.limits.maxTextureArrayLayers).map(((FU, aU) => {
+         return (0, UI.d)(sI, WI, II.limits.maxTextureArrayLayers).map(((sI, QI) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L553)

```diff
-             texture: wU(UU, gU, tU, tU, pU, `atlas-${aU}-${VU(uU.urls[0])}`),
+             texture: oI(II, TI, WI, WI, eI, `atlas-${QI}-${yI(RI.urls[0])}`),
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L592) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L592)

```diff
-       for (const uU of (0, OU.h)(UU))
+       for (const RI of (0, GI.j)(II))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L630` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L630) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L630)

```diff
-         for (let uU = 0; uU < 4; uU++) this.inputs[`world${uU}`] = new xu(this.matrixKey, 16 * uU, 64, 4)
+         for (let RI = 0; RI < 4; RI++) this.inputs[`world${RI}`] = new JR(this.matrixKey, 16 * RI, 64, 4)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L655` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L655) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L655)

```diff
-         this.rowStride = aU, UU.VuU.set(uU, this);
+         this.rowStride = QI, II.yRI.set(RI, this);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L665-L666` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L665-L666) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L665-L666)

```diff
-       zFU(UU) {
-         this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, UU ? 64 * UU : void 0)
+       ZsI(II) {
+         this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, II ? 64 * II : void 0)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L668) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L668)

```diff
-       JFU() {
+       LsI() {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L688)

```diff
-         super(UU), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (tU = null === FU | … [truncated]
+         super(II), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (WI = null === sI | … [truncated]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L690)

```diff
-         })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), UU.batchUploads.set(uU, this), uU.EY.addOnce((() => {
+         })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), II.batchUploads.set(RI, this), RI.aU.addOnce((() => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L727)

```diff
-         const pU = uU.pD,
+         const eI = RI.lN,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L731)

```diff
-           const uU = null !== (NU = pU[nU[dU]]) && void 0 !== NU ? NU : 0,
+           const RI = null !== (MI = eI[gI[OI]]) && void 0 !== MI ? MI : 0,
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L755) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L755)

```diff
-       eu = `override ${Lu}: bool = false;`,
+       XR = `override ${qR}: bool = false;`,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L766) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L766)

```diff
-       const pU = null !== (tU = uU._colorFormat) && void 0 !== tU ? tU : "bgra8unorm",
+       const eI = null !== (WI = RI._colorFormat) && void 0 !== WI ? WI : "bgra8unorm",
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L801) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L801)

```diff
-       return null !== (uU = null === (FU = UU._frameGraph) || void 0 === FU ? void 0 : FU._tasks) && void 0 !== uU ? uU : []
+       return null !== (RI = null === (sI = II._frameGraph) || void 0 === sI ? void 0 : sI._tasks) && void 0 !== RI ? RI : []
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L842` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L842) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L842)

```diff
-       const tU = `${uU._colorFormat}|${uU._depthStencilFormat}|${uU._sampleCount}`;
+       const WI = `${RI._colorFormat}|${RI._depthStencilFormat}|${RI._sampleCount}`;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L850)

```diff
-           label: `placeholder ${tU}`,
+           label: `placeholder ${WI}`,
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L862` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L862) · [Before (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L862)

```diff
-               format: null !== (gU = uU._colorFormat) && void 0 !== gU ? gU : "bgra8unorm",
+               format: null !== (TI = RI._colorFormat) && void 0 !== TI ? TI : "bgra8unorm",
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L884-L888` → after: `L884-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L884-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L884-L888) · [Before (L884-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L884-L888)

```diff
-     var Ju = FU(41289),
-       Su = FU(56686),
-       Zu = FU(40546),
-       ju = FU(39408),
-       Qu = FU(42126);
+     var nR = sI(41122),
+       ZR = sI(56492),
+       LR = sI(40394),
+       CR = sI(39266),
+       FR = sI(41976);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L905)

```diff
-       } = UU, gU = 1 - fu(1 - Math.exp(uU[1] / 45e4), 0, 1), pU = UU.rayleigh - (1 - gU), nU = Math.hypot(uU[0], uU[1], uU[2]), NU = nU > 0 ? 1 / nU : 0, dU = FU.sunDir;
+       } = II, TI = 1 - YR(1 - Math.exp(RI[1] / 45e4), 0, 1), eI = II.rayleigh - (1 - TI), gI = Math.hypot(RI[0], RI[1], RI[2]), MI = gI > 0 ? 1 / gI : 0, OI = sI.sunDir;
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L943) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L943)

```diff
-       Ou = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH:  … [truncated]
+       GR = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH:  … [truncated]
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L947` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L947) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L947)

```diff
-       return uU ? `${uU}${UU[0].toUpperCase()}${UU.slice(1)}` : UU
+       return RI ? `${RI}${II[0].toUpperCase()}${II.slice(1)}` : II
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L951` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L951) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L951)

```diff
-       return Ou.replace(new RegExp(`\\b(${Tu.join("|")})\\b`, "g"), (uU => Hu(uU, UU)))
+       return GR.replace(new RegExp(`\\b(${uR.join("|")})\\b`, "g"), (RI => NR(RI, II)))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L957-L960` → after: `L957-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L957-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L957-L960) · [Before (L957-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L957-L960)

```diff
-         exposure: `${UU}.exposure`,
-         turbidity: `${UU}.turbidity`,
-         rayleigh: `${UU}.rayleigh`,
-         zenithOffset: `${UU}.zenithOffset`,
+         exposure: `${II}.exposure`,
+         turbidity: `${II}.turbidity`,
+         rayleigh: `${II}.rayleigh`,
+         zenithOffset: `${II}.zenithOffset`,
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L982-L983` → after: `L982-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L982-L983) · [Before (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L982-L983)

```diff
-         WU = `let radiance = ${gU("earthSkyRadiance")}(${gU("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${AU}), ${UU}.sun, ${UU}.up, ${NU}, ${dU}, ${UU}.mieStrength, ${UU}.mieFocus));`;
-       if (!aU) return `\tlet toSky = ${pU} - ${UU}.viewFrom;\n\t${WU}\n\t${FU} = ${gU("earthSkyColour")}(radiance, ${nU}) * ${oU};\n`;
+         cI = `let radiance = ${TI("earthSkyRadiance")}(${TI("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${lI}), ${II}.sun, ${II}.up, ${MI}, ${OI}, ${II}.mieStrength, ${II}.mieFocus));`;
+       if (!QI) return `\tlet toSky = ${eI} - ${II}.viewFrom;\n\t${cI}\n\t${sI} = ${TI("earthSkyColour")}(radiance, ${gI}) * ${AI};\n`;
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L987-L988` → after: `L987-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L987-L988) · [Before (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L987-L988)

```diff
-       } = !0 === aU ? Vu : aU;
-       return `\tlet toSky = ${pU} - ${UU}.viewFrom;\n\tlet cosTheta = dot(toSky, ${UU}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${AU};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${UU}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenit … [truncated]
+       } = !0 === QI ? yR : QI;
+       return `\tlet toSky = ${eI} - ${II}.viewFrom;\n\tlet cosTheta = dot(toSky, ${II}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${lI};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${II}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenit … [truncated]
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L992` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L992) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L992)

```diff
-       return `fn ${UU}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${uU}.y;\n\tlet fogEnd = ${uU}.z;\n\tlet fogDensity = ${uU}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${uU}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if … [truncated]
+       return `fn ${II}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${RI}.y;\n\tlet fogEnd = ${RI}.z;\n\tlet fogDensity = ${RI}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${RI}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if … [truncated]
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L994) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L994)

```diff
-     var uF = FU(8310);
+     var Rs = sI(8410);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1031)

```diff
-         const uU = null !== (nU = dU.type.trim().split(/\s+/).pop()) && void 0 !== nU ? nU : dU.type,
+         const RI = null !== (gI = OI.type.trim().split(/\s+/).pop()) && void 0 !== gI ? gI : OI.type,
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1033-L1034` → after: `L1033-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1033-L1034) · [Before (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1033-L1034)

```diff
-         if (!AU) throw new Error(`Lite: no uniform layout for ${dU.name}: ${dU.type}`);
-         const oU = null !== (NU = dU.arraySize) && void 0 !== NU ? NU : 0,
+         if (!lI) throw new Error(`Lite: no uniform layout for ${OI.name}: ${OI.type}`);
+         const AI = null !== (MI = OI.arraySize) && void 0 !== MI ? MI : 0,
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1044-L1047` → after: `L1044-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1044-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1044-L1047) · [Before (L1044-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1044-L1047)

```diff
-           const uU = `${UU}_${pU.length}_strided`;
-           gU.push(`struct ${uU} {\n\t@size(16) el: ${AU.wgsl},\n}`), pU.push(dU.name), aU.push(`\t@align(16) ${dU.name}: array<${uU}, ${oU}>,`)
-         } else oU ? aU.push(`\t@align(16) ${dU.name}: array<${AU.wgsl}, ${oU}>,`) : aU.push(`\t${dU.name}: ${AU.wgsl},`);
-         tU += oU ? KU * oU : AU.floats
+           const RI = `${II}_${eI.length}_strided`;
+           TI.push(`struct ${RI} {\n\t@size(16) el: ${lI.wgsl},\n}`), eI.push(OI.name), QI.push(`\t@align(16) ${OI.name}: array<${RI}, ${AI}>,`)
+         } else AI ? QI.push(`\t@align(16) ${OI.name}: array<${lI.wgsl}, ${AI}>,`) : QI.push(`\t${OI.name}: ${lI.wgsl},`);
+         WI += AI ? zI * AI : lI.floats
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1052) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1052)

```diff
-         wgsl: `${gU.join("\n")}\nstruct ${UU} {\n${aU.join("\n")}\n}\n`,
+         wgsl: `${TI.join("\n")}\nstruct ${II} {\n${QI.join("\n")}\n}\n`,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1153)

```diff
-       const FU = `${ju.l}.lit != 0u`,
+       const sI = `${CR.j}.lit != 0u`,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1156-L1165` → after: `L1156-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1156-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1156-L1165) · [Before (L1156-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1156-L1165)

```diff
-           luminance: `${UU}.exposure`,
-           turbidity: `${UU}.turbidity`,
-           rayleigh: `${UU}.rayleigh`,
-           yCameraOffset: `${UU}.zenithOffset.y`,
-           fogColour: `${UU}.fogColour`,
-           sunOpacity: `${UU}.sunOpacity`,
-           moonOpacity: `${UU}.moonOpacity`,
-           starOpacity: `${UU}.starOpacity`,
-           skyLightColour: `select(vec3f(1.0), ${UU}.skyLightColour, ${FU})`,
-           ambientLightColour: `select(vec3f(1.0), ${UU}.ambientLightColour, ${FU})`
+           luminance: `${II}.exposure`,
+           turbidity: `${II}.turbidity`,
+           rayleigh: `${II}.rayleigh`,
+           yCameraOffset: `${II}.zenithOffset.y`,
+           fogColour: `${II}.fogColour`,
+           sunOpacity: `${II}.sunOpacity`,
+           moonOpacity: `${II}.moonOpacity`,
+           starOpacity: `${II}.starOpacity`,
+           skyLightColour: `select(vec3f(1.0), ${II}.skyLightColour, ${sI})`,
+           ambientLightColour: `select(vec3f(1.0), ${II}.ambientLightColour, ${sI})`
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1167` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1167) · [Before (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1167)

```diff
-       return `BloxdSkyIn(${xF.map((UU=>tU[UU])).join(", ")})`
+       return `BloxdSkyIn(${qs.map((II=>WI[II])).join(", ")})`
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1173-L1178` → after: `L1173-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1173-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1173-L1178) · [Before (L1173-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1173-L1178)

```diff
-             position: `${UU}.position`,
-             exposure: `${UU}.luminance`,
-             turbidity: `${UU}.turbidity`,
-             rayleigh: `${UU}.rayleigh`,
-             zenithOffset: `vec3f(${uU}.zenithOffset.x, ${UU}.yCameraOffset, ${uU}.zenithOffset.z)`,
-             tint: `${UU}.tint`
+             position: `${II}.position`,
+             exposure: `${II}.luminance`,
+             turbidity: `${II}.turbidity`,
+             rayleigh: `${II}.rayleigh`,
+             zenithOffset: `vec3f(${RI}.zenithOffset.x, ${II}.yCameraOffset, ${RI}.zenithOffset.z)`,
+             tint: `${II}.tint`
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1182` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1182) · [Before (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1182)

```diff
-         gU = Object.keys(tU).filter((UU => tU[UU] !== aU[UU])).map((UU => `all(vec3f(${tU[UU]}) == vec3f(${aU[UU]}))`)),
+         TI = Object.keys(WI).filter((II => WI[II] !== QI[II])).map((II => `all(vec3f(${WI[II]}) == vec3f(${QI[II]}))`)),
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1184` → after: `L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1184) · [Before (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1184)

```diff
-       return `fn ${uF.i}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${gU.join(" && ")}) {\n${pU.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${Du(UU,tU,"let bloxdSpColour",uU)}\treturn BloxdSky(bloxdSpColour);\n}\n`
+       return `fn ${Rs.f}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${TI.join(" && ")}) {\n${eI.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${hR(II,WI,"let bloxdSpColour",RI)}\treturn BloxdSky(bloxdSpColour);\n}\n`
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1189` → after: `L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1189) · [Before (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1189)

```diff
-       return UU ? `\n\t${bF} = ${uU};\n` : ""
+       return II ? `\n\t${Es} = ${RI};\n` : ""
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1191` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1191) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1191)

```diff
-     const CF = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${WF}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${WF}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar  … [truncated]
+     const bs = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${cs}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${cs}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar  … [truncated]
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1196-L1198` → after: `L1196-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1196-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1196-L1198) · [Before (L1196-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1196-L1198)

```diff
-       if (!uU) return `fn ${uF.i}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${uF.f}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${FU}`;
-       const tU = ju.f,
-         aU = ju.B,
+       if (!RI) return `fn ${Rs.f}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${Rs.e}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${sI}`;
+       const WI = CR.g,
+         QI = CR.y,
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1200) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1200)

```diff
-       return `${nF.wgsl}@group(${tU}) @binding(${aU.lookup}) var ${NF.texture}: texture_2d<f32>;\n@group(${tU}) @binding(${aU.lookupSampler}) var ${NF.sampler}: sampler;\n@group(${tU}) @binding(${aU.uniform}) var<uniform> ${gU}: ${gF};\n@group(${tU}) @binding(${aU.cube}) var blox … [truncated]
+       return `${gs.wgsl}@group(${WI}) @binding(${QI.lookup}) var ${Ms.texture}: texture_2d<f32>;\n@group(${WI}) @binding(${QI.lookupSampler}) var ${Ms.sampler}: sampler;\n@group(${WI}) @binding(${QI.uniform}) var<uniform> ${TI}: ${Ts};\n@group(${WI}) @binding(${QI.cube}) var blox … [truncated]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1219)

```diff
-         pU = UU.length ? new RegExp(`\\b(${uU})\\b`, "g") : null
+         eI = II.length ? new RegExp(`\\b(${RI})\\b`, "g") : null
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1240) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1240)

```diff
-           if (!UU) throw new Error(`#${uU} without #if`);
+           if (!II) throw new Error(`#${RI} without #if`);
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1257` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1257) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1257)

```diff
-         return "string" === typeof uU ? uU : UU
+         return "string" === typeof RI ? RI : II
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1263` → after: `L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1263) · [Before (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1263)

```diff
-       const tU = null !== (FU = UU.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== FU ? FU : [];
+       const WI = null !== (sI = II.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== sI ? sI : [];
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1268` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1268) · [Before (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1268)

```diff
-           const FU = /^\d/.test(UU) ? UU : uU.get(UU);
+           const sI = /^\d/.test(II) ? II : RI.get(II);
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1328` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1328) · [Before (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1328)

```diff
-       if (aU !== tU.length) throw new Error(`Cannot evaluate #if ${UU}`);
+       if (QI !== WI.length) throw new Error(`Cannot evaluate #if ${II}`);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1331-L1333` → after: `L1331-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1331-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1331-L1333) · [Before (L1331-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1331-L1333)

```diff
-     var hF = FU(40642),
-       EF = FU(40742),
-       yF = FU(40747);
+     var Ks = sI(40483),
+       rs = sI(40586),
+       ds = sI(40588);
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1352` → after: `L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1352) · [Before (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1352)

```diff
-       return FU < 0 ? FU + uU : FU
+       return sI < 0 ? sI + RI : sI
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1360` → after: `L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1360) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1360)

```diff
-     function TF(UU, uU, FU) {
+     function as(II, RI, sI) {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1570-L1572` → after: `L1570-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1570-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1570-L1572) · [Before (L1570-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1570-L1572)

```diff
-           const xU = 0 === tU ? 0 : 1 === tU ? FU : -uU,
-             LU = 0 === tU ? -FU : 1 === tU ? 0 : UU,
-             eU = 0 === tU ? uU : 1 === tU ? -UU : 0,
+           const JI = 0 === WI ? 0 : 1 === WI ? sI : -RI,
+             qI = 0 === WI ? -sI : 1 === WI ? 0 : II,
+             XI = 0 === WI ? RI : 1 === WI ? -II : 0,
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1584` → after: `L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1584) · [Before (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1584)

```diff
-     var it = FU(42134);
+     var SW = sI(41983);
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1587-L1588` → after: `L1587-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1587-L1588) · [Before (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1587-L1588)

```diff
-       const [uU, FU, tU] = it.n;
-       return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${UU.group}) @binding(${UU.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeT … [truncated]
+       const [RI, sI, WI] = SW.q;
+       return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${II.group}) @binding(${II.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeT … [truncated]
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1596) · [Before (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1596)

```diff
-       return `@group(${UU.group}) @binding(${UU.NK}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${UU.group}) @binding(${UU.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${FU?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${oU}struct BloxdSpBoxE … [truncated]
+       return `@group(${II.group}) @binding(${II.Pc}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${II.group}) @binding(${II.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${sI?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${AI}struct BloxdSpBoxE … [truncated]
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1601` → after: `L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1601) · [Before (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1601)

```diff
-       NK: 1,
+       Pc: 1,
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1609` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1609) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1609)

```diff
-       return `${st(UU)}${Gt(UU,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${it.c}>,\n}\n@group(${UU.group}) @binding(${UU.work}) var<uniform> bloxd … [truncated]
+       return `${HW(II)}${pW(II,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${SW.c}>,\n}\n@group(${II.group}) @binding(${II.work}) var<uniform> bloxd … [truncated]
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1616` → after: `L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1616) · [Before (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1616)

```diff
-       const tU = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${uU.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y … [truncated]
+       const WI = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${RI.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y … [truncated]
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1619-L1622` → after: `L1619-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1619-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1619-L1622) · [Before (L1619-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1619-L1622)

```diff
-         pU = aU ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${uU.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of step … [truncated]
-         nU = UU.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${aU?function(){const[UU,uU,FU]=it.n;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxd … [truncated]
-         NU = UU.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${uU.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${uU.renderOffset} … [truncated]
-       return `${tU}${nU}${NU}`
+         eI = QI ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${RI.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of step … [truncated]
+         gI = II.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${QI?function(){const[II,RI,sI]=SW.q;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxd … [truncated]
+         MI = II.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${RI.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${RI.renderOffset} … [truncated]
+       return `${WI}${gI}${MI}`
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1627` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1627) · [Before (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1627)

```diff
-       return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${UU.texture}) - 1u)))`
+       return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${II.texture}) - 1u)))`
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1630-L1631` → after: `L1630-L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1630-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1630-L1631) · [Before (L1630-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1630-L1631)

```diff
-         const uU = (UU, uU) => 0 === UU ? `-bloxdSpStep.${uU}` : 1 === UU ? "0.0" : `bloxdSpStep.${uU}`;
-         return `vec2f(${uU(UU%3,"x")}, ${uU(Math.floor(UU/3),"y")})`
+         const RI = (II, RI) => 0 === II ? `-bloxdSpStep.${RI}` : 1 === II ? "0.0" : `bloxdSpStep.${RI}`;
+         return `vec2f(${RI(II%3,"x")}, ${RI(Math.floor(II/3),"y")})`
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1634) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1634)

```diff
-     const jt = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${Ju.h.map((UU=>{let[uU,FU]=UU;return`\tbloxdSpOut.${uU} = (bloxdSpWord & ${FU}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;
+     const FW = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${nR.i.map((II=>{let[RI,sI]=II;return`\tbloxdSpOut.${RI} = (bloxdSpWord & ${sI}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1637) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1637)

```diff
-       return `bloxdSpFlags(${UU})`
+       return `bloxdSpFlags(${II})`
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1639) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1639)

```diff
-     const rt = `${ju.l}.eyePosition`;
+     const mW = `${CR.j}.eyePosition`;
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1643)

```diff
-       if (gU < 0 || UU.indexOf(uU, gU + 1) >= 0) throw new Error(`Lite's ${aU} program changed at the shader pack ${tU} hook: ${gU<0?"no":"more than one"} anchor (lite/${aU}ShaderPack.ts)`);
+       if (TI < 0 || II.indexOf(RI, TI + 1) >= 0) throw new Error(`Lite's ${QI} program changed at the shader pack ${WI} hook: ${TI<0?"no":"more than one"} anchor (lite/${QI}ShaderPack.ts)`);
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1655-L1656` → after: `L1655-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1655-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1655-L1656) · [Before (L1655-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1655-L1656)

```diff
-       group: ju.f,
-       ...ju.D
+       group: CR.g,
+       ...CR.z
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1666-L1669` → after: `L1666-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1666-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1666-L1669) · [Before (L1666-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1666-L1669)

```diff
-         UU.sunShadow && (gU = aU ? `${Gt(uU,!0,"lit"===FU)}${tU=uU,`@group(${tU.group}) @binding(${tU.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${tU.group}) @binding(${tU.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn blo … [truncated]
-           const tU = `@group(${UU}) @binding(${uU}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
-           return FU ? `${tU}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${yt}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = text … [truncated]
-         }(uU.group, ju.F, "maskEdge" === FU));
+         II.sunShadow && (TI = QI ? `${pW(RI,!0,"lit"===sI)}${WI=RI,`@group(${WI.group}) @binding(${WI.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${WI.group}) @binding(${WI.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn blo … [truncated]
+           const WI = `@group(${II}) @binding(${RI}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
+           return sI ? `${WI}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${dW}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = text … [truncated]
+         }(RI.group, CR.A, "maskEdge" === sI));
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1671-L1673` → after: `L1671-L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1671-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1671-L1673) · [Before (L1671-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1671-L1673)

```diff
-           shadowDirection: `${ju.l}.shadowDirection`,
-           renderOffset: `${ju.l}.renderOffset`,
-           eyePosition: `${ju.l}.eyePosition`
+           shadowDirection: `${CR.j}.shadowDirection`,
+           renderOffset: `${CR.j}.renderOffset`,
+           eyePosition: `${CR.j}.eyePosition`
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1675` → after: `L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1675) · [Before (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1675)

```diff
-         return `${st(uU)}${gU}${function(UU){const[uU,FU,tU]=it.n;return`@group(${UU.group}) @binding(${UU.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${UU.group}) @binding(${UU.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset … [truncated]
+         return `${HW(RI)}${TI}${function(II){const[RI,sI,WI]=SW.q;return`@group(${II.group}) @binding(${II.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${II.group}) @binding(${II.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset … [truncated]
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1678` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1678) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1678)

```diff
-       return `${UU.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${UU.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
+       return `${II.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${II.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1687` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1687) · [Before (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1687)

```diff
-       } : null, `\n\tbloxdSpShadowPosition = ${pU};\n${nU?`\tbloxdSpShadowNormal = normalize(${nU.normal});\n\tbloxdSpShadowEmissive = (${nU.flags} & ${Ju.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${nU.flags} & ${Ju.l}u) != 0u;\n`:""}`);
+       } : null, `\n\tbloxdSpShadowPosition = ${eI};\n${gI?`\tbloxdSpShadowNormal = normalize(${gI.normal});\n\tbloxdSpShadowEmissive = (${gI.flags} & ${nR.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${gI.flags} & ${nR.j}u) != 0u;\n`:""}`);
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1689` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1689) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1689)

```diff
-       return UU.sunShadow && ("mask" === aU || "maskEdge" === aU) ? `${gU}${NU="fragmentInputs.position",dU="maskEdge"===aU,`\n\tbloxdSpShadowPixel = vec2i(${NU}.xy);\n${dU?`\tbloxdSpShadowZ = ${NU}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${NU}.z), dpdy(${NU}.z));\n`:""}`}` : gU;
+       return II.sunShadow && ("mask" === QI || "maskEdge" === QI) ? `${TI}${MI="fragmentInputs.position",OI="maskEdge"===QI,`\n\tbloxdSpShadowPixel = vec2i(${MI}.xy);\n${OI?`\tbloxdSpShadowZ = ${MI}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${MI}.z), dpdy(${MI}.z));\n`:""}`}` : TI;
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1695` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1695) · [Before (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1695)

```diff
-       Tt = `@group(${ju.f}) @binding(${ju.H}) var<storage, read> ${lt}: array<u32>;\n`;
+       NW = `@group(${CR.g}) @binding(${CR.E}) var<storage, read> ${GW}: array<u32>;\n`;
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1699` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1699) · [Before (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1699)

```diff
-       return `\t${uU} = ${lt}[min(u32(${UU}), arrayLength(&${lt}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${uU} |= select(0u, 0x80000000u, (${uU} & 0xffffu) == u32(${UU}) + 1u);\n`:""}`
+       return `\t${RI} = ${GW}[min(u32(${II}), arrayLength(&${GW}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${RI} |= select(0u, 0x80000000u, (${RI} & 0xffffu) == u32(${II}) + 1u);\n`:""}`
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1715` → after: `L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1715) · [Before (L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1715)

```diff
-           } = UU, aU = `textureDimensions(${uU}, bloxdSpLevel)`, gU = FU ? `max(vec2u(vec2f(${aU}) / ${FU}), vec2u(1u))` : aU, pU = FU ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${gU};\n\tlet bloxdSpIndex = u3 … [truncated]
+           } = II, QI = `textureDimensions(${RI}, bloxdSpLevel)`, TI = sI ? `max(vec2u(vec2f(${QI}) / ${sI}), vec2u(1u))` : QI, eI = sI ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${TI};\n\tlet bloxdSpIndex = u3 … [truncated]
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1718` → after: `L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1718) · [Before (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1718)

```diff
-             if (1 === tU.length) nU = `\treturn bloxdSpOwnTexel(${tU[0]}, bloxdSpUv, bloxdSpLevel);\n`;
+             if (1 === WI.length) gI = `\treturn bloxdSpOwnTexel(${WI[0]}, bloxdSpUv, bloxdSpLevel);\n`;
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1721-L1722` → after: `L1721-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1721-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1721-L1722) · [Before (L1721-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1721-L1722)

```diff
-               nU = `\tvar bloxdSpColour = bloxdSpOwnTexel(${tU[UU]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
-               for (let uU = UU - 1; uU >= 0; uU--) nU += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${tU[uU]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a … [truncated]
+               gI = `\tvar bloxdSpColour = bloxdSpOwnTexel(${WI[II]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
+               for (let RI = II - 1; RI >= 0; RI--) gI += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${WI[RI]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a … [truncated]
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1726` → after: `L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1726) · [Before (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1726)

```diff
-           return `${UU.id?`var<private> ${zt}: u32;\n`:""}${pU}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${Jt(UU)};\n\treturn ${gU};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureI … [truncated]
+           return `${II.id?`var<private> ${nW}: u32;\n`:""}${eI}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${ZW(II)};\n\treturn ${TI};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureI … [truncated]
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1730-L1731` → after: `L1730-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1730-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1730-L1731) · [Before (L1730-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1730-L1731)

```diff
-             const FU = UU > 0 ? `bloxdSpLayer - ${uU.layers*UU}u` : "bloxdSpLayer";
-             return `return textureSampleLevel(textureAtlas${UU}, ${uU.sampler}, bloxdSpTurned, ${FU}, round(bloxdSpMipLevel));`
+             const sI = II > 0 ? `bloxdSpLayer - ${RI.layers*II}u` : "bloxdSpLayer";
+             return `return textureSampleLevel(textureAtlas${II}, ${RI.sampler}, bloxdSpTurned, ${sI}, round(bloxdSpMipLevel));`
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1734-L1736` → after: `L1734-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1734-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1734-L1736) · [Before (L1734-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1734-L1736)

```diff
-         for (let gU = 0; gU < uU.count - 1; gU++) tU += `\tif (bloxdSpLayer < ${uU.layers*(gU+1)}u) {\n\t\t${FU(gU)}\n\t}\n`;
-         const aU = uU.ownLayer ? `var<private> ${zt}: u32;\nvar<private> ${Ot}: f32;\n` : "";
-         return `var<private> ${ft}: u32;\n${aU}${Tt}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdS … [truncated]
+         for (let TI = 0; TI < RI.count - 1; TI++) WI += `\tif (bloxdSpLayer < ${RI.layers*(TI+1)}u) {\n\t\t${sI(TI)}\n\t}\n`;
+         const QI = RI.ownLayer ? `var<private> ${nW}: u32;\nvar<private> ${uW}: f32;\n` : "";
+         return `var<private> ${UW}: u32;\n${QI}${NW}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdS … [truncated]
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1738` → after: `L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1738) · [Before (L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1738)

```diff
-       return uU.includes("bloxdTexelNeighbourhood") ? `${FU}${UU&&!mt(UU)?function(UU,uU,FU){const tU=St.map(((UU,uU)=>`\tlet bloxdSpTurned${uU} = bloxdSpTurn(bloxdSpUv + ${UU});\n`)),aU=(uU,FU)=>{const tU=uU>0?`bloxdSpLayer - ${UU.layers*uU}u`:"bloxdSpLayer",aU=St.map(((aU,gU)=> … [truncated]
+       return RI.includes("bloxdTexelNeighbourhood") ? `${sI}${II&&!oW(II)?function(II,RI,sI){const WI=LW.map(((II,RI)=>`\tlet bloxdSpTurned${RI} = bloxdSpTurn(bloxdSpUv + ${II});\n`)),QI=(RI,sI)=>{const WI=RI>0?`bloxdSpLayer - ${II.layers*RI}u`:"bloxdSpLayer",QI=LW.map(((QI,TI)=> … [truncated]
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1783` → after: `L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1783) · [Before (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1783)

```diff
-     n`}(UU,Yt(UU),ft):function(){const UU=St.map((UU=>`\
+     n`}(II,yW(II),UW):function(){const II=LW.map((II=>`\
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1802` → after: `L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1802) · [Before (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1802)

```diff
-   return UU.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${Ot}));\n\tif (bloxdSpTextureId != ${zt}) {${uU.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${uU}\tlet bloxdSp … [truncated]
+   return II.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${uW}));\n\tif (bloxdSpTextureId != ${nW}) {${RI.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${RI}\tlet bloxdSp … [truncated]
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1812` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1812) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1812)

```diff
-   return UU.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${uU.vertexLocalPosition}, ${Qt(uU.vertexFlags)});\n\t\tlet bloxdSpVertex = ${UU.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` … [truncated]
+   return II.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${RI.vertexLocalPosition}, ${iW(RI.vertexFlags)});\n\t\tlet bloxdSpVertex = ${II.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` … [truncated]
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1817) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1817)

```diff
-   const gU = (UU, uU) => `\n\tlet bloxdSpTexelUV = ${UU};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp( … [truncated]
+   const TI = (II, RI) => `\n\tlet bloxdSpTexelUV = ${II};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp( … [truncated]
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1820-L1821` → after: `L1820-L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1820-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1820-L1821) · [Before (L1820-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1820-L1821)

```diff
-   const NU = tU && mt(tU) ? tU : null,
-     dU = tU && !mt(tU) ? tU : null;
+   const MI = WI && oW(WI) ? WI : null,
+     OI = WI && !oW(WI) ? WI : null;
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1823` → after: `L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1823) · [Before (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1823)

```diff
-     pU = `${NU.id?`\n\tlet bloxdSpTexture = ${NU.id};\n\t${zt} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${NU.uv};${gU(function(UU,uU){var FU;return`${null!==(FU=UU.levelUv)&&void 0!==FU?FU:UU.cells?`${uU} / ${UU.cells}`:uU} * vec2f(textureDimensions(${UU.texture}))`}(N … [truncated]
+     eI = `${MI.id?`\n\tlet bloxdSpTexture = ${MI.id};\n\t${nW} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${MI.uv};${TI(function(II,RI){var sI;return`${null!==(sI=II.levelUv)&&void 0!==sI?sI:II.cells?`${RI} / ${II.cells}`:RI} * vec2f(textureDimensions(${II.texture}))`}(M … [truncated]
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1825` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1825) · [Before (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1825)

```diff
-     pU = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${dU.ownLayer?`\n\t${ft} = (bloxdSpTexture >> 16u) & 3u;\n\t${zt} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${Ot} = ${dU.ownLayer};`:`\n\t${ft} = bloxdSpTexture >> 16u;`}${gU(`fragmentI … [truncated]
+     eI = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${OI.ownLayer?`\n\t${UW} = (bloxdSpTexture >> 16u) & 3u;\n\t${nW} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${uW} = ${OI.ownLayer};`:`\n\t${UW} = bloxdSpTexture >> 16u;`}${TI(`fragmentI … [truncated]
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1829-L1831` → after: `L1829-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1829-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1829-L1831) · [Before (L1829-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1829-L1831)

```diff
-     WU = "bloxdDefaultSurface" !== UU.surface || AU ? `\n\tbaseColor = vec4f(${oU}, baseColor.a);` : "",
-     KU = Vt(UU, uU, FU) ? `\n\t${aU.alphaOut} = bloxdSpSurface.alpha;` : "";
-   return `${pU}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${aU.alpha}, ${aU.enchantTier}, ${aU.enchantColour}, ${aU.enchantSpeed}, ${null!==AU&&void 0!==AU?AU:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${aU.normal}, ${aU.localPosition}, ${Qt(aU.flags)}, ${nU});\n\tle … [truncated]
+     cI = "bloxdDefaultSurface" !== II.surface || lI ? `\n\tbaseColor = vec4f(${AI}, baseColor.a);` : "",
+     zI = hW(II, RI, sI) ? `\n\t${QI.alphaOut} = bloxdSpSurface.alpha;` : "";
+   return `${eI}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${QI.alpha}, ${QI.enchantTier}, ${QI.enchantColour}, ${QI.enchantSpeed}, ${null!==lI&&void 0!==lI?lI:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${QI.normal}, ${QI.localPosition}, ${iW(QI.flags)}, ${gI});\n\tle … [truncated]
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1846` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1846) · [Before (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1846)

```diff
-   } = tU, WU = [`${hF.i}.rgb`, `${hF.i}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", hF.h], KU = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];
+   } = WI, cI = [`${Ks.j}.rgb`, `${Ks.j}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", Ks.f], zI = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1849` → after: `L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1849) · [Before (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1849)

```diff
-     return null === oU ? UU : `mix(${UU}, ${uU}, ${oU})`
+     return null === AI ? II : `mix(${II}, ${RI}, ${AI})`
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1853` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1853) · [Before (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1853)

```diff
-   return `\tvar ${ua} = BloxdLightIn(vec3f(0.0), ${eU}, ${gU}, ${xU(pU,"vec3f(1.0)")}, ${nU}, ${LU}, ${NU}, ${dU}, fragmentInputs.vPositionW, ${AU}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfac … [truncated]
+   return `\tvar ${sQ} = BloxdLightIn(vec3f(0.0), ${XI}, ${TI}, ${JI(eI,"vec3f(1.0)")}, ${gI}, ${qI}, ${MI}, ${OI}, fragmentInputs.vPositionW, ${lI}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfac … [truncated]
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1857` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/270.js#L1857) · [Before (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/270.js#L1857)

```diff
-   return UU.light ? `\n\t{\n\t\tlet bloxdSpLight = ${UU.light}(bloxdSpSurface, ${ua});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
+   return II.light ? `\n\t{\n\t\tlet bloxdSpLight = ${II.light}(bloxdSpSurface, ${sQ});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
```
