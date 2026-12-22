# Changed — Bundle Modifications Report (Part 073 / 088)

- **Updated at**: `2026-12-23T00:39 JST`
- **Part**: `73 / 88` (**414** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 072](part-072.md) · [Part 074 →](part-074.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1295 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1921-L1922` → after: `L2156-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2156-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2156-L2157) · [Before (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1921-L1922)

```diff
-         const XE = oE.s.localId(this.api.apiView, 0);
-         return mE === XE && XE !== oE.fd ? this.viewHeading : this.readEntity(EE) ? this.entityHeading : null
+         const Gk = lk.r.localId(this.api.apiView, 0);
+         return mk === Gk && Gk !== lk._c ? this.viewHeading : this.readEntity(kk) ? this.entityHeading : null
```

#### 216. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1932` → after: `L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2167) · [Before (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1932)

```diff
-         return uE < XE - 1e-6 ? uE : null
+         return Qk < Gk - 1e-6 ? Qk : null
```

#### 217. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1939` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2174) · [Before (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1939)

```diff
-         const mE = this.api.queries.directorDefaultPose() >= oE.nb.BYTES ? this.api.scratchData(oE.nb.BYTES, "the director's default pose") : null;
+         const mk = this.api.queries.directorDefaultPose() >= lk.tb.BYTES ? this.api.scratchData(lk.tb.BYTES, "the director's default pose") : null;
```

#### 218. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1941-L1942` → after: `L2176-L2177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2176-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2176-L2177) · [Before (L1941-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1941-L1942)

```diff
-         for (let XE = 0; XE < 3; XE++) EE.position[XE] = oE.nb.eye(mE, 0, XE);
-         return EE.heading = oE.nb.heading(mE, 0), EE.pitch = oE.nb.pitch(mE, 0), EE
+         for (let Gk = 0; Gk < 3; Gk++) kk.position[Gk] = lk.tb.eye(mk, 0, Gk);
+         return kk.heading = lk.tb.heading(mk, 0), kk.pitch = lk.tb.pitch(mk, 0), kk
```

#### 219. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1956-L1958` → after: `L2191-L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2191-L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2191-L2193) · [Before (L1956-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1956-L1958)

```diff
-         if (mE === this.wO) return this.entityLive;
-         this.wO = mE;
-         const XE = this.api.queries.directorEntity(mE) >= oE.pb.BYTES ? this.api.scratchData(oE.pb.BYTES, "the director's entity") : null;
+         if (mk === this.vc) return this.entityLive;
+         this.vc = mk;
+         const Gk = this.api.queries.directorEntity(mk) >= lk.vb.BYTES ? this.api.scratchData(lk.vb.BYTES, "the director's entity") : null;
```

#### 220. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1960-L1962` → after: `L2195-L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2195-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2195-L2197) · [Before (L1960-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1960-L1962)

```diff
-         for (let pE = 0; pE < 3; pE++) this.entityFeet[pE] = oE.pb.feet(XE, 0, pE), this.entityAim[pE] = this.entityFeet[pE];
-         this.entityAim[1] += oE.pb.eyeHeight(XE, 0), this.entityHeading = oE.pb.heading(XE, 0);
-         const uE = oE.pb.pitch(XE, 0);
+         for (let ck = 0; ck < 3; ck++) this.entityFeet[ck] = lk.vb.feet(Gk, 0, ck), this.entityAim[ck] = this.entityFeet[ck];
+         this.entityAim[1] += lk.vb.eyeHeight(Gk, 0), this.entityHeading = lk.vb.heading(Gk, 0);
+         const Qk = lk.vb.pitch(Gk, 0);
```

#### 221. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1964` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2199) · [Before (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1964)

```diff
-         const OE = oE.pb.lookHeading(XE, 0);
+         const hk = lk.vb.lookHeading(Gk, 0);
```

#### 222. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1981-L1983` → after: `L2216-L2218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2216-L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2216-L2218) · [Before (L1981-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1981-L1983)

```diff
-         this.options = EE, this.NI = void 0, this.director = void 0, this.latest = BX, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
-           Gw: 0,
-           mG: 0
+         this.options = kk, this.hM = void 0, this.director = void 0, this.latest = aG, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
+           mY: 0,
+           ZY: 0
```

#### 223. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1992` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2227) · [Before (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1992)

```diff
-         }, this.lastAnswer = oE.lb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.UW = new Int32Array(3 * oE.Yd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * oE.Yd), this.switchPrediction = void 0, this.NI = new RX(EE.api … [truncated]
+         }, this.lastAnswer = lk.qb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Gw = new Int32Array(3 * lk.Kd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * lk.Kd), this.switchPrediction = void 0, this.hM = new DG(kk.api … [truncated]
```

#### 224. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2002` → after: `L2237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2237) · [Before (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2002)

```diff
-         const XE = this.switchPrediction.click(EE, mE, this.latest, (EE => this.NI.getEntityPosition(EE)));
+         const Gk = this.switchPrediction.click(kk, mk, this.latest, (kk => this.hM.getEntityPosition(kk)));
```

#### 225. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2008` → after: `L2243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2243) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2008)

```diff
-         const DE = this.answeredPose && 0 === (uE & oE.sb.Held);
+         const Jk = this.answeredPose && 0 === (Qk & lk.xb.Held);
```

#### 226. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2014` → after: `L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2249) · [Before (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2014)

```diff
-           qE = !this.threw && this.answeredPose && !DE ? this.sendLastPose() : oE.lb.None, this.threw = !0
+           dk = !this.threw && this.answeredPose && !Jk ? this.sendLastPose() : lk.qb.None, this.threw = !0
```

#### 227. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2016` → after: `L2251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2251) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2016)

```diff
-         return this.answeredPose = qE !== oE.lb.None, this.holding = this.answeredPose && !DE, null === (lE = (UE = this.options).showFacing) || void 0 === lE || lE.call(UE, this.holding ? this.facing : null), qE
+         return this.answeredPose = dk !== lk.qb.None, this.holding = this.answeredPose && !Jk, null === (xk = (Hk = this.options).showFacing) || void 0 === xk || xk.call(Hk, this.holding ? this.facing : null), dk
```

#### 228. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2024` → after: `L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2259) · [Before (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2024)

```diff
-           NI: lE
+           hM: xk
```

#### 229. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2027` → after: `L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2262) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2027)

```diff
-         if (0 !== (uE & oE.sb.Held) || lE.setViewHeading((0, NE.u)(lE.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
+         if (0 !== (Qk & lk.xb.Held) || xk.setViewHeading((0, bk.u)(xk.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
```

#### 230. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2031` → after: `L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2266) · [Before (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2031)

```diff
-         this.readLook((0, zX.c)(mE), (0, zX.c)(XE), uE, (0, zX.c)(OE), (0, zX.c)(pE));
+         this.readLook((0, IG.b)(mk), (0, IG.b)(Gk), Qk, (0, IG.b)(hk), (0, IG.b)(ck));
```

#### 231. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2033` → after: `L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2268) · [Before (L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2033)

```diff
-         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !UE) return oE.lb.None;
+         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Hk) return lk.qb.None;
```

#### 232. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2035` → after: `L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2270) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2035)

```diff
-         return Pm(UE.position, DE.position), DE.heading = (0, NE.u)(UE.heading), DE.pitch = (0, NE.k)(UE.pitch), DE.fovRadians = (0, xE.k)(UE.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
+         return lm(Hk.position, Jk.position), Jk.heading = (0, bk.u)(Hk.heading), Jk.pitch = (0, bk.i)(Hk.pitch), Jk.fovRadians = (0, Kk.j)(Hk.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
```

#### 233. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2038` → after: `L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2273) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2038)

```diff
-         if ("default" === this.director.getSettings().mode) return oE.lb.Pose;
+         if ("default" === this.director.getSettings().mode) return lk.qb.Pose;
```

#### 234. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2041` → after: `L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2276) · [Before (L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2041)

```diff
-             return oE.lb.FaceCamera;
+             return lk.qb.FaceCamera;
```

#### 235. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2043` → after: `L2278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2278) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2043)

```diff
-             return oE.lb.FaceCursor;
+             return lk.qb.FaceCursor;
```

#### 236. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2045` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2280) · [Before (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2045)

```diff
-             return oE.lb.FaceMovement
+             return lk.qb.FaceMovement
```

#### 237. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2055` → after: `L2290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2290) · [Before (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2055)

```diff
-         return 0 === this.options.api.queries.directorPose(EE[0], EE[1], EE[2], mE, XE, uE) ? oE.lb.None : this.lastAnswer
+         return 0 === this.options.api.queries.directorPose(kk[0], kk[1], kk[2], mk, Gk, Qk) ? lk.qb.None : this.lastAnswer
```

#### 238. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2069` → after: `L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2304) · [Before (L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2069)

```diff
-         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new hX(this.NI), this.pending = null !== (EE = this.switchPrediction.shown()) && void 0 !== EE ? EE : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseT … [truncated]
+         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new LG(this.hM), this.pending = null !== (kk = this.switchPrediction.shown()) && void 0 !== kk ? kk : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseT … [truncated]
```

#### 239. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2077` → after: `L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2312) · [Before (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2077)

```diff
-           const XE = "default" === EE.mode ? "movement" : null !== (mE = EE.playerFacing) && void 0 !== mE ? mE : "movement";
+           const Gk = "default" === kk.mode ? "movement" : null !== (mk = kk.playerFacing) && void 0 !== mk ? mk : "movement";
```

#### 240. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2090-L2092` → after: `L2325-L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2325-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2325-L2327) · [Before (L2090-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2090-L2092)

```diff
-         (0, wm.l)(pE);
-         const lE = 0 !== (XE & oE.sb.LookPointed);
-         if (null === this.mouseTurns && !lE) return pE.Gw = 0, pE.mG = 0, void(pE.pointedAt = void 0);
+         (0, Nm.i)(ck);
+         const xk = 0 !== (Gk & lk.xb.LookPointed);
+         if (null === this.mouseTurns && !xk) return ck.mY = 0, ck.ZY = 0, void(ck.pointedAt = void 0);
```

#### 241. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2096` → after: `L2331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2331) · [Before (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2096)

```diff
-           NI: DE
+           hM: Jk
```

#### 242. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2099` → after: `L2334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2334) · [Before (L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2099)

```diff
-           return pE.Gw = 0, pE.mG = 0, pE.pointedAt = void 0, void 0 !== uE ? OE ? (pE.pointedAt = uE, EE) : (0, NE.u)(uE.heading) : OE ? (pE.Gw = mE, pE.mG = XE, EE) : (0, NE.u)(EE + mE)
+           return ck.mY = 0, ck.ZY = 0, ck.pointedAt = void 0, void 0 !== Qk ? hk ? (ck.pointedAt = Qk, kk) : (0, bk.u)(Qk.heading) : hk ? (ck.mY = mk, ck.ZY = Gk, kk) : (0, bk.u)(kk + mk)
```

#### 243. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2104` → after: `L2339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2339) · [Before (L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2104)

```diff
-           XE = Math.min(EE.length, oE.Yd);
+           Gk = Math.min(kk.length, lk.Kd);
```

#### 244. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2106` → after: `L2341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2341) · [Before (L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2106)

```diff
-           for (let XE = 0; XE < 3; XE++) mE[3 * uE + XE] = Math.floor(EE[uE][XE] / oE.D);
+           for (let Gk = 0; Gk < 3; Gk++) mk[3 * Qk + Gk] = Math.floor(kk[Qk][Gk] / lk.E);
```

#### 245. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2111` → after: `L2346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2346) · [Before (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2111)

```diff
-           UW: mE,
+           Gw: mk,
```

#### 246. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2120` → after: `L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2355) · [Before (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2120)

```diff
-         null !== EE && (0, oE.dg)(EE, 0, this.UW, this.centresLen) && (this.centresUnsent = !1)
+         null !== kk && (0, lk.Jf)(kk, 0, this.Gw, this.centresLen) && (this.centresUnsent = !1)
```

#### 247. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2124` → after: `L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2359) · [Before (L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2124)

```diff
-         return null !== (EE = null === (mE = (XE = this.options).screen) || void 0 === mE ? void 0 : mE.call(XE)) && void 0 !== EE ? EE : fX
+         return null !== (kk = null === (mk = (Gk = this.options).screen) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : wG
```

#### 248. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2128` → after: `L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2363) · [Before (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2128)

```diff
-         return (null !== (EE = this.options.isPageHidden) && void 0 !== EE ? EE : KX)()
+         return (null !== (kk = this.options.isPageHidden) && void 0 !== kk ? kk : EG)()
```

#### 249. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2132` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2367) · [Before (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2132)

```diff
-         return null !== (EE = null === (mE = (XE = this.options).now) || void 0 === mE ? void 0 : mE.call(XE)) && void 0 !== EE ? EE : performance.now()
+         return null !== (kk = null === (mk = (Gk = this.options).now) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : performance.now()
```

#### 250. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2135-L2139` → after: `L2370-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2370-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2370-L2374) · [Before (L2135-L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2135-L2139)

```diff
-     var WX = XE(939);
-     var xX = XE(41400);
-     const NX = oE.D * oE.D * oE.D,
-       FX = Math.log2(oE.D),
-       wX = oE.D - 1,
+     var OG = Gk(906);
+     var KG = Gk(41761);
+     const bG = lk.E * lk.E * lk.E,
+       tG = Math.log2(lk.E),
+       BG = lk.E - 1,
```

#### 251. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2141` → after: `L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2376) · [Before (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2141)

```diff
-       vX = oE.N.BYTES / 4,
+       WG = lk.S.BYTES / 4,
```

#### 252. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2145` → after: `L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2380) · [Before (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2145)

```diff
-       return EE * oE.D * oE.D + mE * oE.D + XE
+       return kk * lk.E * lk.E + mk * lk.E + Gk
```

#### 253. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2165` → after: `L2400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2400) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2165)

```diff
-         this.table = EE, this.slot = mE, this.generation = XE, this.epoch = uE, this.dc = new YX(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = nX, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
+         this.table = kk, this.slot = mk, this.generation = Gk, this.epoch = Qk, this.Yn = new AG(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = VG, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
```

#### 254. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2167` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2402) · [Before (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2167)

```diff
-       get xmE() {
+       get Mmk() {
```

#### 255. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2170` → after: `L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2405) · [Before (L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2170)

```diff
-       get gmE() {
+       get Jmk() {
```

#### 256. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2172` → after: `L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2407) · [Before (L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2172)

```diff
-           mE = this.layers ??= new Uint16Array(oE.D);
+           mk = this.layers ??= new Uint16Array(lk.E);
```

#### 257. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2229-L2230` → after: `L2464-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2464-L2465) · [Before (L2229-L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2229-L2230)

```diff
-       const XE = EE[mE * oE.D];
-       for (let uE = 0; uE < oE.D; uE++) {
+       const Gk = kk[mk * lk.E];
+       for (let Qk = 0; Qk < lk.E; Qk++) {
```

#### 258. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2232` → after: `L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2467) · [Before (L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2232)

```diff
-         for (let mE = 0; mE < oE.D; mE++)
+         for (let mk = 0; mk < lk.E; mk++)
```

#### 259. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2247-L2248` → after: `L2482-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2482-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2482-L2483) · [Before (L2247-L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2247-L2248)

```diff
-         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, pE === oE.Q.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
-         if (pE !== oE.Q.Stored && pE !== oE.Q.Unloaded) throw new PE.c(`ChunkSlot flags ${pE}`);
+         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, ck === lk.U.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
+         if (ck !== lk.U.Stored && ck !== lk.U.Unloaded) throw new gk.e(`ChunkSlot flags ${ck}`);
```

#### 260. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2251` → after: `L2486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2486) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2251)

```diff
-         if (pE === oE.Q.Unloaded) return this.chunks.delete(lE), null;
+         if (ck === lk.U.Unloaded) return this.chunks.delete(xk), null;
```

#### 261. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2261-L2262` → after: `L2496-L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2496-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2496-L2497) · [Before (L2261-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2261-L2262)

```diff
-           mE = oE.s.chunkSlotsPtr(EE, 0),
-           XE = oE.s.chunkSlotsLen(EE, 0);
+           mk = lk.r.chunkSlotsPtr(kk, 0),
+           Gk = lk.r.chunkSlotsLen(kk, 0);
```

#### 262. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2267-L2268` → after: `L2502-L2503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2502-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2502-L2503) · [Before (L2267-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2267-L2268)

```diff
-           mE = oE.s.walkThroughPtr(EE, 0),
-           XE = oE.s.walkThroughLen(EE, 0);
+           mk = lk.r.walkThroughPtr(kk, 0),
+           Gk = lk.r.walkThroughLen(kk, 0);
```

#### 263. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2281` → after: `L2516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2516) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2281)

```diff
-         EE !== this.slotsBuffer && (this.slotsBuffer = EE, this.slots = null !== (mE = (0, PE.m)(Uint32Array, EE, this.slotsPtr, this.slotsLen * vX, "the chunk directory")) && void 0 !== mE ? mE : dX);
+         kk !== this.slotsBuffer && (this.slotsBuffer = kk, this.slots = null !== (mk = (0, gk.r)(Uint32Array, kk, this.slotsPtr, this.slotsLen * WG, "the chunk directory")) && void 0 !== mk ? mk : rG);
```

#### 264. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2287` → after: `L2522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2522) · [Before (L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2287)

```diff
-           return null !== (XE = (0, PE.m)(Uint16Array, EE, mE, NX, "a chunk's voxels")) && void 0 !== XE ? XE : nX
+           return null !== (Gk = (0, gk.r)(Uint16Array, kk, mk, bG, "a chunk's voxels")) && void 0 !== Gk ? Gk : VG
```

#### 265. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2289` → after: `L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2524) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2289)

```diff
-           if (!(uE instanceof PE.c)) throw uE;
+           if (!(Qk instanceof gk.e)) throw Qk;
```

#### 266. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2295` → after: `L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2530) · [Before (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2295)

```diff
-         return null !== (uE = this.chunks.get((0, xX.c)(EE, mE, XE))) && void 0 !== uE ? uE : null
+         return null !== (Qk = this.chunks.get((0, KG.c)(kk, mk, Gk))) && void 0 !== Qk ? Qk : null
```

#### 267. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2308` → after: `L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2543) · [Before (L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2308)

```diff
-         return null !== (uE = UE.written(DE)) && void 0 !== uE ? uE : UE.voxelData()[DE]
+         return null !== (Qk = Hk.written(Jk)) && void 0 !== Qk ? Qk : Hk.voxelData()[Jk]
```

#### 268. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2317` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2552) · [Before (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2317)

```diff
-         return null !== (uE = null === (OE = this.chunks.get((0, xX.c)(EE, mE, XE))) || void 0 === OE ? void 0 : OE.xmE) && void 0 !== uE ? uE : null
+         return null !== (Qk = null === (hk = this.chunks.get((0, KG.c)(kk, mk, Gk))) || void 0 === hk ? void 0 : hk.Mmk) && void 0 !== Qk ? Qk : null
```

#### 269. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2320` → after: `L2555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2555) · [Before (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2320)

```diff
-         const DE = oE.D;
+         const Jk = lk.E;
```

#### 270. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2334` → after: `L2569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2569) · [Before (L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2334)

```diff
-                 JE = eE.gmE,
+                 pk = Xk.Jmk,
```

#### 271. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2356` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2591) · [Before (L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2356)

```diff
-           const IE = WX.f.hI,
+           const jk = OG.f.Nj,
```

#### 272. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2373-L2374` → after: `L2608-L2609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2608-L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2608-L2609) · [Before (L2373-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2373-L2374)

```diff
-                   hE = TE.gmE,
-                   jE = TE.dc,
+                   Lk = qk.Jmk,
+                   ik = qk.Yn,
```

#### 273. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2395` → after: `L2630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2630) · [Before (L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2395)

```diff
-           return null !== (uE = this.chunks.get((0, xX.c)(EE, mE, XE))) && void 0 !== uE ? uE : null
+           return null !== (Qk = this.chunks.get((0, KG.c)(kk, mk, Gk))) && void 0 !== Qk ? Qk : null
```

#### 274. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2414` → after: `L2649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2649) · [Before (L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2414)

```diff
-         EE !== this.walkBuffer && (this.walkBuffer = EE, this.walk = null !== (mE = (0, PE.m)(Uint32Array, EE, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== mE ? mE : dX);
+         kk !== this.walkBuffer && (this.walkBuffer = kk, this.walk = null !== (mk = (0, gk.r)(Uint32Array, kk, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== mk ? mk : rG);
```

#### 275. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2423-L2426` → after: `L2658-L2661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2658-L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2658-L2661) · [Before (L2423-L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2423-L2426)

```diff
-     var Eu = XE(44823),
-       mu = XE(53585),
-       Xu = XE(9704),
-       uu = XE(53591);
+     var mQ = Gk(45244),
+       GQ = Gk(54200),
+       QQ = Gk(9761),
+       hQ = Gk(54207);
```

#### 276. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2428` → after: `L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2663) · [Before (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2428)

```diff
-         oC: .25,
+         ZJ: .25,
```

#### 277. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2438` → after: `L2673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2673) · [Before (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2438)

```diff
-         canAutoStepByBlock: Object.fromEntries(lE.$b.map((EE => [EE, !0]))),
+         canAutoStepByBlock: Object.fromEntries(xk.cc.map((kk => [kk, !0]))),
```

#### 278. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2447` → after: `L2682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2682) · [Before (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2447)

```diff
-         speedMultiplierByBlock: Object.fromEntries(lE.$b.map((EE => [EE, 40]))),
+         speedMultiplierByBlock: Object.fromEntries(xk.cc.map((kk => [kk, 40]))),
```

#### 279. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2454-L2455` → after: `L2689-L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2689-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2689-L2690) · [Before (L2454-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2454-L2455)

```diff
-         [sE.f.WOOD]: {},
-         [sE.f.OBSIDIAN]: {
+         [uk.d.WOOD]: {},
+         [uk.d.OBSIDIAN]: {
```

#### 280. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2461` → after: `L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2696) · [Before (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2461)

```diff
-         [sE.f.SPEED]: {
+         [uk.d.SPEED]: {
```

#### 281. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2487` → after: `L2722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2722) · [Before (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2487)

```diff
-         oC: 2.5,
+         ZJ: 2.5,
```

#### 282. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2518` → after: `L2753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2753) · [Before (L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2518)

```diff
-         oC: 3,
+         ZJ: 3,
```

#### 283. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2560` → after: `L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2795) · [Before (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2560)

```diff
-         oC: 2.75,
+         ZJ: 2.75,
```

#### 284. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2590` → after: `L2825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2825) · [Before (L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2590)

```diff
-         oC: 4.5,
+         ZJ: 4.5,
```

#### 285. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2643` → after: `L2878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2878) · [Before (L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2643)

```diff
-           activeMovementType: sE.m.GLIDING,
+           activeMovementType: uk.l.GLIDING,
```

#### 286. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2650-L2651` → after: `L2885-L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2885-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2885-L2886) · [Before (L2650-L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2650-L2651)

```diff
-         [sE.l.WOOD]: {},
-         [sE.l.IRON]: {
+         [uk.j.WOOD]: {},
+         [uk.j.IRON]: {
```

#### 287. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2654` → after: `L2889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2889) · [Before (L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2654)

```diff
-         [sE.l.GOLD]: {
+         [uk.j.GOLD]: {
```

#### 288. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2657` → after: `L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2892) · [Before (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2657)

```diff
-         [sE.l.DIAMOND]: {
+         [uk.j.DIAMOND]: {
```

#### 289. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2666` → after: `L2901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2901) · [Before (L2666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2666)

```diff
-           activeMovementType: sE.m.FLOATING,
+           activeMovementType: uk.l.FLOATING,
```

#### 290. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2680-L2695` → after: `L2915-L2930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2915-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2915-L2930) · [Before (L2680-L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2680-L2695)

```diff
-         [sE.e.YELLOW]: Pu("Yellow"),
-         [sE.e.WHITE]: Pu("White"),
-         [sE.e.RED]: Pu("Red"),
-         [sE.e.PURPLE]: Pu("Purple"),
-         [sE.e.PINK]: Pu("Pink"),
-         [sE.e.ORANGE]: Pu("Orange"),
-         [sE.e.MAGENTA]: Pu("Magenta"),
-         [sE.e.LIME]: Pu("Lime"),
-         [sE.e.LIGHT_GRAY]: Pu("Light Gray"),
-         [sE.e.LIGHT_BLUE]: Pu("Light Blue"),
-         [sE.e.GREEN]: Pu("Green"),
-         [sE.e.GRAY]: Pu("Gray"),
-         [sE.e.CYAN]: Pu("Cyan"),
-         [sE.e.BROWN]: Pu("Brown"),
-         [sE.e.BLUE]: Pu("Blue"),
-         [sE.e.BLACK]: Pu("Black")
+         [uk.b.YELLOW]: lQ("Yellow"),
+         [uk.b.WHITE]: lQ("White"),
+         [uk.b.RED]: lQ("Red"),
+         [uk.b.PURPLE]: lQ("Purple"),
+         [uk.b.PINK]: lQ("Pink"),
+         [uk.b.ORANGE]: lQ("Orange"),
+         [uk.b.MAGENTA]: lQ("Magenta"),
+         [uk.b.LIME]: lQ("Lime"),
+         [uk.b.LIGHT_GRAY]: lQ("Light Gray"),
+         [uk.b.LIGHT_BLUE]: lQ("Light Blue"),
+         [uk.b.GREEN]: lQ("Green"),
+         [uk.b.GRAY]: lQ("Gray"),
+         [uk.b.CYAN]: lQ("Cyan"),
+         [uk.b.BROWN]: lQ("Brown"),
+         [uk.b.BLUE]: lQ("Blue"),
+         [uk.b.BLACK]: lQ("Black")
```

#### 291. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2702` → after: `L2937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2937) · [Before (L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2702)

```diff
-           icon: `${EE} Balloon`,
+           icon: `${kk} Balloon`,
```

#### 292. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2727` → after: `L2962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2962) · [Before (L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2727)

```diff
-           ...uu.d,
+           ...hQ.e,
```

#### 293. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2794` → after: `L3029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3029) · [Before (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2794)

```diff
-           OE[lE] = UE === XE ? uE : mE(UE)
+           hk[xk] = Hk === Gk ? Qk : mk(Hk)
```

#### 294. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2804` → after: `L3039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3039) · [Before (L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2804)

```diff
-       return (0, lE.dc)(EE) ? null : (0, lE.I)(Xu.l, (mE => {
+       return (0, xk.ic)(kk) ? null : (0, xk.P)(QQ.j, (mk => {
```

#### 295. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2806` → after: `L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3041) · [Before (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2806)

```diff
-         return null !== (XE = EE[(0, Xu.d)(mE)]) && void 0 !== XE ? XE : 1
+         return null !== (Gk = kk[(0, QQ.f)(mk)]) && void 0 !== Gk ? Gk : 1
```

#### 296. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2811-L2812` → after: `L3046-L3047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3046-L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3046-L3047) · [Before (L2811-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2811-L2812)

```diff
-       return (0, lE.dc)(EE) ? null : (0, lE.I)(Xu.l, (mE => {
-         const XE = EE[(0, Xu.d)(mE)];
+       return (0, xk.ic)(kk) ? null : (0, xk.P)(QQ.j, (mk => {
+         const Gk = kk[(0, QQ.f)(mk)];
```

#### 297. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2817-L2821` → after: `L3052-L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3052-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3052-L3056) · [Before (L2817-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2817-L2821)

```diff
-       [sE.q.DEFAULT]: new Tu(uu.d, {}),
-       [sE.q.BOAT]: new Tu(Ou, pu),
-       [sE.q.GLIDER]: new Tu(Lu, Mu),
-       [sE.q.BALLOON]: new Tu(eu, Au),
-       [sE.q.SLEEPING]: new Tu({
+       [uk.o.DEFAULT]: new CQ(hQ.e, {}),
+       [uk.o.BOAT]: new CQ(cQ, xQ),
+       [uk.o.GLIDER]: new CQ(eQ, XQ),
+       [uk.o.BALLOON]: new CQ(UQ, gQ),
+       [uk.o.SLEEPING]: new CQ({
```

#### 298. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2833-L2834` → after: `L3068-L3069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3068-L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3068-L3069) · [Before (L2833-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2833-L2834)

```diff
-       [sE.q.RIDING_MOB]: new Tu({
-         oC: 1,
+       [uk.o.RIDING_MOB]: new CQ({
+         ZJ: 1,
```

#### 299. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2849-L2851` → after: `L3084-L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3084-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3084-L3086) · [Before (L2849-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2849-L2851)

```diff
-       [sE.q.CAR]: new Tu(Uu, Iu),
-       [sE.q.HOVERCRAFT]: new Tu({
-         oC: .5,
+       [uk.o.CAR]: new CQ(JQ, MQ),
+       [uk.o.HOVERCRAFT]: new CQ({
+         ZJ: .5,
```

#### 300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2874-L2876` → after: `L3109-L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3109-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3109-L3111) · [Before (L2874-L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2874-L2876)

```diff
-     const hu = (0, Xu.j)("Water"),
-       ju = (0, Xu.j)("Lava"),
-       zu = ((0, Xu.j)("Air"), (0, Xu.j)("River Water"), {
+     const LQ = (0, QQ.h)("Water"),
+       iQ = (0, QQ.h)("Lava"),
+       IQ = ((0, QQ.h)("Air"), (0, QQ.h)("River Water"), {
```

#### 301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2878` → after: `L3113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3113) · [Before (L2878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2878)

```diff
-           type: sE.q.CAR,
+           type: uk.o.CAR,
```

#### 302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2897` → after: `L3132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3132) · [Before (L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2897)

```diff
-         meshItemName: `INTERNAL_MESH_${EE}`,
+         meshItemName: `INTERNAL_MESH_${kk}`,
```

#### 303. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2899` → after: `L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3134) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2899)

```diff
-           type: sE.q.CAR,
+           type: uk.o.CAR,
```

#### 304. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2918` → after: `L3153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3153) · [Before (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2918)

```diff
-     const iu = (su = sE.q.CAR, Ru = sE.h.OFF_ROADER, Hu[su].getAllSettingsForTier(Ru));
+     const SQ = (uQ = uk.o.CAR, DQ = uk.h.OFF_ROADER, PQ[uQ].getAllSettingsForTier(DQ));
```

#### 305. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2924-L2925` → after: `L3159-L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3159-L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3159-L3160) · [Before (L2924-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2924-L2925)

```diff
-           type: sE.q.BOAT,
-           tier: sE.f.WOOD
+           type: uk.o.BOAT,
+           tier: uk.d.WOOD
```

#### 306. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2934-L2935` → after: `L3169-L3170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3169-L3170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3169-L3170) · [Before (L2934-L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2934-L2935)

```diff
-           type: sE.q.BOAT,
-           tier: sE.f.OBSIDIAN
+           type: uk.o.BOAT,
+           tier: uk.d.OBSIDIAN
```

#### 307. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2944-L2945` → after: `L3179-L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3179-L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3179-L3180) · [Before (L2944-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2944-L2945)

```diff
-           type: sE.q.BOAT,
-           tier: sE.f.SPEED
+           type: uk.o.BOAT,
+           tier: uk.d.SPEED
```

#### 308. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2954` → after: `L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3189) · [Before (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2954)

```diff
-           type: sE.q.HOVERCRAFT,
+           type: uk.o.HOVERCRAFT,
```

#### 309. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3028` → after: `L3263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3263) · [Before (L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3028)

```diff
-           type: sE.q.CAR,
+           type: uk.o.CAR,
```

#### 310. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3046` → after: `L3281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3281) · [Before (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3046)

```diff
-           type: sE.q.CAR,
+           type: uk.o.CAR,
```

#### 311. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3054` → after: `L3289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3289) · [Before (L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3054)

```diff
-           type: sE.q.CAR,
+           type: uk.o.CAR,
```

#### 312. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3062` → after: `L3297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3297) · [Before (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3062)

```diff
-           type: sE.q.CAR,
+           type: uk.o.CAR,
```

#### 313. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3070` → after: `L3305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3305) · [Before (L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3070)

```diff
-           type: sE.q.CAR,
+           type: uk.o.CAR,
```

#### 314. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3077` → after: `L3312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3312) · [Before (L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3077)

```diff
-           type: sE.q.CAR,
+           type: uk.o.CAR,
```

#### 315. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3094` → after: `L3329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3329) · [Before (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3094)

```diff
-           type: sE.q.CAR,
+           type: uk.o.CAR,
```

#### 316. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3109-L3110` → after: `L3344-L3345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3344-L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3344-L3345) · [Before (L3109-L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3109-L3110)

```diff
-           oC: .5,
-           jumpMultiplier: .5 * iu.jumpMultiplier / iu.oC,
+           ZJ: .5,
+           jumpMultiplier: .5 * SQ.jumpMultiplier / SQ.ZJ,
```

#### 317. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3139-L3140` → after: `L3374-L3375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3374-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3374-L3375) · [Before (L3139-L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3139-L3140)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.YELLOW
+             type: uk.o.BALLOON,
+             tier: uk.b.YELLOW
```

#### 318. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3146-L3147` → after: `L3381-L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3381-L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3381-L3382) · [Before (L3146-L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3146-L3147)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.WHITE
+             type: uk.o.BALLOON,
+             tier: uk.b.WHITE
```

#### 319. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3153-L3154` → after: `L3388-L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3388-L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3388-L3389) · [Before (L3153-L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3153-L3154)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.RED
+             type: uk.o.BALLOON,
+             tier: uk.b.RED
```

#### 320. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3160-L3161` → after: `L3395-L3396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3395-L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3395-L3396) · [Before (L3160-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3160-L3161)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.PURPLE
+             type: uk.o.BALLOON,
+             tier: uk.b.PURPLE
```

#### 321. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3167-L3168` → after: `L3402-L3403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3402-L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3402-L3403) · [Before (L3167-L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3167-L3168)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.PINK
+             type: uk.o.BALLOON,
+             tier: uk.b.PINK
```

#### 322. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3174-L3175` → after: `L3409-L3410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3409-L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3409-L3410) · [Before (L3174-L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3174-L3175)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.ORANGE
+             type: uk.o.BALLOON,
+             tier: uk.b.ORANGE
```

#### 323. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3181-L3182` → after: `L3416-L3417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3416-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3416-L3417) · [Before (L3181-L3182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3181-L3182)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.MAGENTA
+             type: uk.o.BALLOON,
+             tier: uk.b.MAGENTA
```

#### 324. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3188-L3189` → after: `L3423-L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3423-L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3423-L3424) · [Before (L3188-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3188-L3189)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.LIME
+             type: uk.o.BALLOON,
+             tier: uk.b.LIME
```

#### 325. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3195-L3196` → after: `L3430-L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3430-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3430-L3431) · [Before (L3195-L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3195-L3196)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.LIGHT_GRAY
+             type: uk.o.BALLOON,
+             tier: uk.b.LIGHT_GRAY
```

#### 326. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3202-L3203` → after: `L3437-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3437-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3437-L3438) · [Before (L3202-L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3202-L3203)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.LIGHT_BLUE
+             type: uk.o.BALLOON,
+             tier: uk.b.LIGHT_BLUE
```

#### 327. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3209-L3210` → after: `L3444-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3444-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3444-L3445) · [Before (L3209-L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3209-L3210)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.GREEN
+             type: uk.o.BALLOON,
+             tier: uk.b.GREEN
```

#### 328. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3216-L3217` → after: `L3451-L3452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3451-L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3451-L3452) · [Before (L3216-L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3216-L3217)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.GRAY
+             type: uk.o.BALLOON,
+             tier: uk.b.GRAY
```

#### 329. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3223-L3224` → after: `L3458-L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3458-L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3458-L3459) · [Before (L3223-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3223-L3224)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.CYAN
+             type: uk.o.BALLOON,
+             tier: uk.b.CYAN
```

#### 330. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3230-L3231` → after: `L3465-L3466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3465-L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3465-L3466) · [Before (L3230-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3230-L3231)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.BROWN
+             type: uk.o.BALLOON,
+             tier: uk.b.BROWN
```

#### 331. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3237-L3238` → after: `L3472-L3473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3472-L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3472-L3473) · [Before (L3237-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3237-L3238)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.BLUE
+             type: uk.o.BALLOON,
+             tier: uk.b.BLUE
```

#### 332. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3244-L3245` → after: `L3479-L3480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3479-L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3479-L3480) · [Before (L3244-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3244-L3245)

```diff
-             type: sE.q.BALLOON,
-             tier: sE.e.BLACK
+             type: uk.o.BALLOON,
+             tier: uk.b.BLACK
```

#### 333. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3260-L3261` → after: `L3495-L3496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3495-L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3495-L3496) · [Before (L3260-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3260-L3261)

```diff
-             type: sE.q.GLIDER,
-             tier: sE.l.WOOD
+             type: uk.o.GLIDER,
+             tier: uk.j.WOOD
```

#### 334. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3267-L3268` → after: `L3502-L3503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3502-L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3502-L3503) · [Before (L3267-L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3267-L3268)

```diff
-             type: sE.q.GLIDER,
-             tier: sE.l.IRON
+             type: uk.o.GLIDER,
+             tier: uk.j.IRON
```

#### 335. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3274-L3275` → after: `L3509-L3510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3509-L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3509-L3510) · [Before (L3274-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3274-L3275)

```diff
-             type: sE.q.GLIDER,
-             tier: sE.l.GOLD
+             type: uk.o.GLIDER,
+             tier: uk.j.GOLD
```

#### 336. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3281-L3282` → after: `L3516-L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3516-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3516-L3517) · [Before (L3281-L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3281-L3282)

```diff
-             type: sE.q.GLIDER,
-             tier: sE.l.DIAMOND
+             type: uk.o.GLIDER,
+             tier: uk.j.DIAMOND
```

#### 337. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3290` → after: `L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3525) · [Before (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3290)

```diff
-       return EE === sE.q.DEFAULT || function(EE) {
+       return kk === uk.o.DEFAULT || function(kk) {
```

#### 338. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3294-L3299` → after: `L3529-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3529-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3529-L3533) · [Before (L3294-L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3294-L3299)

```diff
-     var wu = XE(38453),
-       Gu = XE(25),
-       vu = XE(44827),
-       nu = XE(41971),
-       Vu = XE(38760),
-       Yu = XE(44831);
+     var BQ = Gk(19),
+       NQ = Gk(45249),
+       WQ = Gk(42366),
+       VQ = Gk(39059),
+       zQ = Gk(45253);
```

#### 339. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3309` → after: `L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3543) · [Before (L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3309)

```diff
-       ru = Yu.h / Yu.m * 1e3 + 200;
+       yQ = zQ.g / zQ.l * 1e3 + 200;
```

#### 340. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3315-L3316` → after: `L3549-L3550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3549-L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3549-L3550) · [Before (L3315-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3315-L3316)

```diff
-         const XE = (0, Yu.q)(EE, mE);
-         null !== XE && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(EE)}: 100 are already waiting to be sent`) : (this.held.push({
+         const Gk = (0, zQ.n)(kk, mk);
+         null !== Gk && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(kk)}: 100 are already waiting to be sent`) : (this.held.push({
```

#### 341. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3325` → after: `L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3559) · [Before (L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3325)

```diff
-         return this.sentAt.length < Yu.h || this.clock.now() - this.sentAt[0] >= ru
+         return this.sentAt.length < zQ.g || this.clock.now() - this.sentAt[0] >= yQ
```

#### 342. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3328` → after: `L3562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3562) · [Before (L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3328)

```diff
-         this.sentAt.push(this.clock.now()), this.sentAt.length > Yu.h && this.sentAt.shift(), this.send(EE)
+         this.sentAt.push(this.clock.now()), this.sentAt.length > zQ.g && this.sentAt.shift(), this.send(kk)
```

#### 343. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3331` → after: `L3565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3565) · [Before (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3331)

```diff
-         if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= Yu.l) return;
+         if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= zQ.i) return;
```

#### 344. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3336` → after: `L3570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3570) · [Before (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3336)

```diff
-           return mE.mq
+           return mk.YJ
```

#### 345. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3338` → after: `L3572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3572) · [Before (L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3338)

```diff
-         this.held.length = 0, console.warn(`Dropping ${EE.length} game messages, the oldest held over ${Yu.l} ms: ${JSON.stringify(EE)}`)
+         this.held.length = 0, console.warn(`Dropping ${kk.length} game messages, the oldest held over ${zQ.i} ms: ${JSON.stringify(kk)}`)
```

#### 346. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3352` → after: `L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3586) · [Before (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3352)

```diff
-     var du = XE(4321),
+     var fQ = Gk(4338),
```

#### 347. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3362` → after: `L3596-L3649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3596-L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3596-L3649) · [Before (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3362)

```diff
-         return console.warn(`Invalid groundArrowPath colour "${EE}":`, mE), [...tu]
+         return console.warn(`Invalid groundArrowPath colour "${kk}":`, mk), [...sQ]
+       }
+     }
+     var mh = Gk(7847),
+       Gh = Gk(932);
+     const Qh = {
+         underground: {
+           hz: 450,
+           dry: .45,
+           wet: .7
+         },
+         cabin: {
+           hz: 900,
+           dry: .7,
+           wet: 0
+         }
+ ... (38 more added lines; see GitHub link above)
```

#### 348. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3365-L3366` → after: `L3653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3653) · [Before (L3365-L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3365-L3366)

```diff
-     var mO = XE(38448),
-       XO = XE(38439);
+     var Jh = Gk(38871);
```

#### 349. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3897-L3900` → after: `L4184-L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4184-L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4184-L4187) · [Before (L3897-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3897-L3900)

```diff
-     var CO = XE(13256),
-       IO = XE(38410),
-       cO = XE(1726),
-       LO = XE(38446);
+     var Uh = Gk(13473),
+       gh = Gk(38841),
+       lh = Gk(1612),
+       ph = Gk(42387);
```

#### 350. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3909-L3910` → after: `L4196-L4224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4196-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4196-L4224) · [Before (L3909-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3909-L3910)

```diff
-     var bO = XE(38407),
-       HO = XE(962);
+ 
+     function Th(kk, mk) {
+       const Gk = kk.getDurationMs();
+       return Gk > 0 ? kk.loudness * Math.max(0, 1 - (mk - kk.startMs) / Gk) : 0
+     }
+     class vh {
+       constructor() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
+           mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
+         this.maxVoices = kk, this.maxPerGroup = mk, this.voices = []
+       }
+       admit(kk) {
+         if (this.voices = this.voices.filter((kk => kk.isAlive())), null !== kk.group) {
+           const mk = this.voices.filter((mk => mk.group === kk.group));
+           if (mk.length >= this.maxPerGroup && !this.dropLeastWorth(mk, kk)) return !1
+         }
+ ... (13 more added lines; see GitHub link above)
```

#### 351. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3913` → after: `L4227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4227) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3913)

```diff
-         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HO.g;
+         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gh.h;
```

#### 352. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3956` → after: `L4270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4270) · [Before (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3956)

```diff
-     var jO = XE(43720);
+     var uh = Gk(44162);
```

#### 353. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3978` → after: `L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4292) · [Before (L3978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3978)

```diff
-       return 1 === XE ? mE : mE + Math.floor(uE() * XE)
+       return 1 === Gk ? mk : mk + Math.floor(Qk() * Gk)
```

#### 354. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4011` → after: `L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4325) · [Before (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4011)

```diff
-       BO = WX.f.QL * WX.f.playerEyeToHeightRatio,
+       Kh = OG.f.Ze * OG.f.playerEyeToHeightRatio,
```

#### 355. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4040` → after: `L4354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4354) · [Before (L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4040)

```diff
-         this.createHowl = EE, this.listener = mE, this.now = XE, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwate … [truncated]
+         this.createHowl = kk, this.listener = mk, this.now = Gk, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwate … [truncated]
```

#### 356. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4050-L4051` → after: `L4364-L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4364-L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4364-L4365) · [Before (L4050-L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4050-L4051)

```diff
-             const qE = 0 !== (OE & oE.ge.Loop);
-             (0, cO.k)("audio") && pO[uE].startsWith("water") && (0, cO.f)("audio", `water: play ${pO[uE]} volume ${lE.toFixed(2)}${qE?" loop":""}${OE&oE.ge.TwoD?"":" spatial (not the local player's)"}`), OE & oE.ge.TwoD ? this.start(uE, !1, lE, pE, UE, qE, SO(uE)) : this.startSpa … [truncated]
+             const dk = 0 !== (hk & lk.Td.Loop);
+             (0, lh.u)("audio") && jh[Qk].startsWith("water") && (0, lh.m)("audio", `water: play ${jh[Qk]} volume ${xk.toFixed(2)}${dk?" loop":""}${hk&lk.Td.TwoD?"":" spatial (not the local player's)"}`), hk & lk.Td.TwoD ? this.start(Qk, !1, xk, ck, Hk, dk, wh(Qk)) : this.startSpa … [truncated]
```

#### 357. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4067` → after: `L4381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4381) · [Before (L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4067)

```diff
-             void 0 !== OE && this.fade(OE, mE, XE, 0 !== (uE & oE.ee.StopAfter))
+             void 0 !== hk && this.fade(hk, mk, Gk, 0 !== (Qk & lk.Rd.StopAfter))
```

#### 358. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4089` → after: `L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4403) · [Before (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4089)

```diff
-           if (IO.c.has(uO[lO[EE]])) continue;
+           if (gh.b.has(dh[Mh[kk]])) continue;
```

#### 359. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4109` → after: `L4423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4423) · [Before (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4109)

```diff
-               of mE) this.howls.delete(EE), "loaded" === XE.state() ? (0, CO.h)(XE) : XE.unload()
+               of mk) this.howls.delete(kk), "loaded" === Gk.state() ? (0, Uh.g)(Gk) : Gk.unload()
```

#### 360. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4113` → after: `L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4427) · [Before (L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4113)

```diff
-         if (EE < oE.l.PlaySound || EE > oE.l.SoundReset) return !1;
+         if (kk < lk.m.PlaySound || kk > lk.m.SoundReset) return !1;
```

#### 361. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4115` → after: `L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4429) · [Before (L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4115)

```diff
-           return (0, oE.ne)(EE, mE, XE, uE, this.handlers)
+           return (0, lk.ae)(kk, mk, Gk, Qk, this.handlers)
```

#### 362. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4121` → after: `L4435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4435) · [Before (L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4121)

```diff
-         const mE = 0 !== oE.w.underwater(EE, 0);
+         const mk = 0 !== lk.v.underwater(kk, 0);
```

#### 363. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4123` → after: `L4437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4437) · [Before (L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4123)

```diff
-         const XE = 0 !== oE.w.waterNear(EE, 0);
+         const Gk = 0 !== lk.v.waterNear(kk, 0);
```

#### 364. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4133` → after: `L4447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4447) · [Before (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4133)

```diff
-         for (let lE = 0; lE < 3; lE++) uE[2 - lE] = oE.w.listener(EE, 0, lE), uE[5 - lE] = oE.w.forward(EE, 0, lE), uE[8 - lE] = oE.w.up(EE, 0, lE);
+         for (let xk = 0; xk < 3; xk++) Qk[2 - xk] = lk.v.listener(kk, 0, xk), Qk[5 - xk] = lk.v.forward(kk, 0, xk), Qk[8 - xk] = lk.v.up(kk, 0, xk);
```

#### 365. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4147` → after: `L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4461) · [Before (L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4147)

```diff
-         if (null === UE) return jO.c;
+         if (null === Hk) return uh.b;
```

#### 366. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4149` → after: `L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4463) · [Before (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4149)

```diff
-           qE = UE[1] > 1 ? UE : null;
+           dk = Hk[1] > 1 ? Hk : null;
```

#### 367. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4160` → after: `L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4474) · [Before (L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4160)

```diff
-         if (!Number.isFinite(CE) || !Number.isFinite(IE) || !Number.isFinite(cE)) return jO.c;
+         if (!Number.isFinite(Zk) || !Number.isFinite(jk) || !Number.isFinite(Mk)) return uh.b;
```

#### 368. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4166` → after: `L4480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4480) · [Before (L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4166)

```diff
-           if (LE = EE * EE + mE * mE + XE * XE, LE > OE * OE) return jO.c
+           if (nk = kk * kk + mk * mk + Gk * Gk, nk > hk * hk) return uh.b
```

#### 369. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4169` → after: `L4483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4483) · [Before (L4169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4169)

```diff
-         return ME ? this.gameSound(ME.howl, ME.id, !0) : jO.c
+         return ek ? this.gameSound(ek.howl, ek.id, !0) : uh.b
```

#### 370. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4176` → after: `L4490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4490) · [Before (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4176)

```diff
-           for (const [EE, mE] of this.live) mE.fadeMs = 0, mE.gain = mE.rel * this.master, (0, CO.f)(mE.howl, mE.gain, EE)
+           for (const [kk, mk] of this.live) mk.fadeMs = 0, mk.gain = mk.rel * this.master, (0, Uh.e)(mk.howl, mk.gain, kk)
```

#### 371. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4199` → after: `L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4513) · [Before (L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4199)

```diff
-             const UE = this.level > 0 ? XE / this.level : XE > 0 && null !== (pE = null === (lE = this.live.get(mE)) || void 0 === lE ? void 0 : lE.rel) && void 0 !== pE ? pE : 0;
+             const Hk = this.level > 0 ? Gk / this.level : Gk > 0 && null !== (ck = null === (xk = this.live.get(mk)) || void 0 === xk ? void 0 : xk.rel) && void 0 !== ck ? ck : 0;
```

#### 372. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4205` → after: `L4519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4519) · [Before (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4205)

```diff
-               return EE > 0 && EE < 1 / 0 ? EE : 1
+               return kk > 0 && kk < 1 / 0 ? kk : 1
```

#### 373. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4210` → after: `L4524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4524) · [Before (L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4210)

```diff
-             return (null !== (EE = null === (XE = this.live.get(mE)) || void 0 === XE ? void 0 : XE.rel) && void 0 !== EE ? EE : 0) * this.level
+             return (null !== (kk = null === (Gk = this.live.get(mk)) || void 0 === Gk ? void 0 : Gk.rel) && void 0 !== kk ? kk : 0) * this.level
```

#### 374. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4214` → after: `L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4528) · [Before (L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4214)

```diff
-             return null !== (EE = null === (XE = this.live.get(mE)) || void 0 === XE ? void 0 : XE.rel) && void 0 !== EE ? EE : 0
+             return null !== (kk = null === (Gk = this.live.get(mk)) || void 0 === Gk ? void 0 : Gk.rel) && void 0 !== kk ? kk : 0
```

#### 375. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4221` → after: `L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4535) · [Before (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4221)

```diff
-                 refDistance: wu.f
+                 refDistance: 3
```

#### 376. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4240-L4241` → after: `L4554-L4557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4554-L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4554-L4557) · [Before (L4240-L4241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4240-L4241)

```diff
-           const XE = lO[EE] === KO ? null : (0, bO.j)(pO[EE]),
-             uE = (0, bO.f)(gO(mE), Math.sqrt(qE), DE);
+           const Gk = Mh[kk] === th ? null : (nk = jh[kk]).replace(/[_\-\s]*\d+$/, "") || nk,
+             Qk = function(kk, mk, Gk) {
+               return Gk <= 0 ? 0 : kk * Gk / Math.max(mk, Gk)
+             }(Bh(mk), Math.sqrt(dk), Jk);
```

#### 377. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4259` → after: `L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4576) · [Before (L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4259)

```diff
-         }, LE.id), IE.pos(UE, lE, pE, LE.id), !OE && this.posed && (0, LO.i)() && (0, LO.h)(uO[lO[EE]], pO[EE], pE - this.pose[2], UE - this.pose[0]), LE
+         }, ek.id), jk.pos(Hk, xk, ck, ek.id), !hk && this.posed && (0, ph.l)() && (0, ph.h)(dh[Mh[kk]], jh[kk], ck - this.pose[2], Hk - this.pose[0]), ek
```

#### 378. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4279` → after: `L4596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4596) · [Before (L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4279)

```diff
-         const qE = DE.play(CO.b),
+         const dk = Jk.play(Uh.c),
```

#### 379. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4281` → after: `L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4598) · [Before (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4281)

```diff
-         return (0, CO.f)(DE, CE, qE), this.live.set(qE, {
+         return (0, Uh.e)(Jk, Zk, dk), this.live.set(dk, {
```

#### 380. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4330` → after: `L4647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4647) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4330)

```diff
-         XE && (FO(XE), XE.fadeMs = 0, XE.rel = gO(mE), XE.gain = XE.rel * this.master, (0, CO.f)(XE.howl, XE.gain, EE))
+         Gk && (zh(Gk), Gk.fadeMs = 0, Gk.rel = Bh(mk), Gk.gain = Gk.rel * this.master, (0, Uh.e)(Gk.howl, Gk.gain, kk))
```

#### 381. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4343` → after: `L4660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4660) · [Before (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4343)

```diff
-         OE.fadeMs = qE ? 0 : UE, qE ? (0, CO.f)(pE, OE.gain, EE) : (OE.fadeFrom = lE, OE.fadeAt = this.now(), pE.fade(lE, OE.gain, UE, EE)), uE && (qE ? pE.stop(EE) : OE.stopTimer = setTimeout((() => {
+         hk.fadeMs = dk ? 0 : Hk, dk ? (0, Uh.e)(ck, hk.gain, kk) : (hk.fadeFrom = xk, hk.fadeAt = this.now(), ck.fade(xk, hk.gain, Hk, kk)), Qk && (dk ? ck.stop(kk) : hk.stopTimer = setTimeout((() => {
```

#### 382. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4369` → after: `L4686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4686) · [Before (L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4369)

```diff
-     var wO = XE(43542);
+     var Ah = Gk(43988);
```

#### 383. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4376` → after: `L4693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4693) · [Before (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4376)

```diff
-         this.key = EE, this.model = mE, this.host = uE, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.vG = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
+         this.key = kk, this.model = mk, this.host = Qk, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.VY = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
```

#### 384. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4382` → after: `L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4699) · [Before (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4382)

```diff
-         !this.KL && EE >= 0 && EE < this.capacity && EE < oE.vc.Max && this.JF(EE, EE + 1)
+         !this.Xe && kk >= 0 && kk < this.capacity && kk < lk.uc.Max && this.kE(kk, kk + 1)
```

#### 385. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4385-L4386` → after: `L4702-L4703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4702-L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4702-L4703) · [Before (L4385-L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4385-L4386)

```diff
-         if (this.KL) return;
-         (EE = Math.min(Math.max(Math.floor(EE), 0), this.capacity, oE.vc.Max)) > this.count && this.JF(this.count, EE), this.count = EE;
+         if (this.Xe) return;
+         (kk = Math.min(Math.max(Math.floor(kk), 0), this.capacity, lk.uc.Max)) > this.count && this.kE(this.count, kk), this.count = kk;
```

#### 386. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4391` → after: `L4708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4708) · [Before (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4391)

```diff
-         } = this, OE = this.vG !== EE, pE = XE[0] !== mE[0] || XE[1] !== mE[1] || XE[2] !== mE[2];
+         } = this, hk = this.VY !== kk, ck = Gk[0] !== mk[0] || Gk[1] !== mk[1] || Gk[2] !== mk[2];
```

#### 387. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4402-L4404` → after: `L4719-L4721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4719-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4719-L4721) · [Before (L4402-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4402-L4404)

```diff
-             mE = EE * Eu.e,
-             XE = CE * oE.vc.Bytes,
-             OE = 0 !== DE[mE + Eu.h] ? oE.vc.Hidden : 0;
+             mk = kk * mQ.b,
+             Gk = Zk * lk.uc.Bytes,
+             hk = 0 !== Jk[mk + mQ.f] ? lk.uc.Hidden : 0;
```

#### 388. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4407` → after: `L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4724) · [Before (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4407)

```diff
-         if ((0, oE.Ve)(lE, 0, this.key, EE, mE, UE, this.tailOf(UE))) {
+         if ((0, lk.De)(xk, 0, this.key, kk, mk, Hk, this.tailOf(Hk))) {
```

#### 389. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4409` → after: `L4726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4726) · [Before (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4409)

```diff
-           uE.length = 0, this.vG = EE, XE[0] = mE[0], XE[1] = mE[1], XE[2] = mE[2]
+           Qk.length = 0, this.VY = kk, Gk[0] = mk[0], Gk[1] = mk[1], Gk[2] = mk[2]
```

#### 390. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4413` → after: `L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4730) · [Before (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4413)

```diff
-         (EE = Math.ceil(EE)) <= this.capacity || this.KL || (this.records = GO(this.records, new Float32Array(EE * Eu.e)), this.isDirty = GO(this.isDirty, new Uint8Array(EE)), this.tail = new Uint8Array(EE * oE.vc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
+         (kk = Math.ceil(kk)) <= this.capacity || this.Xe || (this.records = yh(this.records, new Float32Array(kk * mQ.b)), this.isDirty = yh(this.isDirty, new Uint8Array(kk)), this.tail = new Uint8Array(kk * lk.uc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
```

#### 391. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4416` → after: `L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4733) · [Before (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4416)

```diff
-         this.KL || (this.KL = !0, this.host.KL(this, this.made ? this.key : null))
+         this.Xe || (this.Xe = !0, this.host.Xe(this, this.made ? this.key : null))
```

#### 392. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4425` → after: `L4742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4742) · [Before (L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4425)

```diff
-           this.made = (0, oE._e)(EE, 0, this.key, mE, XE, uE)
+           this.made = (0, lk.Je)(kk, 0, this.key, mk, Gk, Qk)
```

#### 393. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4430` → after: `L4747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4747) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4430)

```diff
-         const mE = EE * oE.vc.Bytes;
+         const mk = kk * lk.uc.Bytes;
```

#### 394. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4441` → after: `L4758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4758) · [Before (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4441)

```diff
-     var nO = XE(44838);
+     var fh = Gk(45258);
```

#### 395. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4487` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4804) · [Before (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4487)

```diff
-         this.key = EE, this.source = mE, this.scale = XE, this.host = uE, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = YO, this.perch = null, this.opacity = 1, this.owed = 1, this.KL = !1, this.sync()
+         this.key = kk, this.source = mk, this.scale = Gk, this.host = Qk, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = sh, this.perch = null, this.opacity = 1, this.owed = 1, this.Xe = !1, this.sync()
```

#### 396. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4490` → after: `L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4807) · [Before (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4490)

```diff
-         this.KL || (this.feet[0] = EE[0], this.feet[1] = EE[1], this.feet[2] = EE[2], this.yaw = mE, this.owed |= 2, this.sync())
+         this.Xe || (this.feet[0] = kk[0], this.feet[1] = kk[1], this.feet[2] = kk[2], this.yaw = mk, this.owed |= 2, this.sync())
```

#### 397. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4493` → after: `L4810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4810) · [Before (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4493)

```diff
-         this.KL || EE === this.visible || (this.visible = EE, this.owed |= 4, this.sync())
+         this.Xe || kk === this.visible || (this.visible = kk, this.owed |= 4, this.sync())
```

#### 398. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4496` → after: `L4813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4813) · [Before (L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4496)

```diff
-         this.KL || EE === this.clip || (this.clip = EE, this.clipBytes = null === EE ? YO : VO.encode(EE), this.owed |= 16, this.sync())
+         this.Xe || kk === this.clip || (this.clip = kk, this.clipBytes = null === kk ? sh : rh.encode(kk), this.owed |= 16, this.sync())
```

#### 399. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4499` → after: `L4816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4816) · [Before (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4499)

```diff
-         this.KL || (this.perch = EE, this.owed |= 32, this.sync())
+         this.Xe || (this.perch = kk, this.owed |= 32, this.sync())
```

#### 400. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4502` → after: `L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4819) · [Before (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4502)

```diff
-         !this.KL && EE !== this.opacity && Number.isFinite(EE) && (this.opacity = EE, this.owed |= 64, this.sync())
+         !this.Xe && kk !== this.opacity && Number.isFinite(kk) && (this.opacity = kk, this.owed |= 64, this.sync())
```

#### 401. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4505` → after: `L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4822) · [Before (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4505)

```diff
-         this.KL || (this.KL = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
+         this.Xe || (this.Xe = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
```

#### 402. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4509` → after: `L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4826) · [Before (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4509)

```diff
-         return this.write(EE) ? (this.host.settled(this, this.KL), !0) : (this.host.owes(this), !1)
+         return this.write(kk) ? (this.host.settled(this, this.Xe), !0) : (this.host.owes(this), !1)
```

#### 403. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4514` → after: `L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4831) · [Before (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4514)

```diff
-           if (!("lifeform" in this.source ? (0, oE.jf)(EE, 0, this.key, this.source.lifeform, this.scale) : (0, oE.ze)(EE, 0, this.key, this.source.attachment, this.scale))) return !1;
+           if (!("lifeform" in this.source ? (0, lk.Te)(kk, 0, this.key, this.source.lifeform, this.scale) : (0, lk.me)(kk, 0, this.key, this.source.attachment, this.scale))) return !1;
```

#### 404. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4520` → after: `L4837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4837) · [Before (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4520)

```diff
-         } = this, uE = (2 & mE ? oE.Xc.Pose : 0) | (4 & mE ? oE.Xc.Visible : 0) | (16 & mE ? oE.Xc.Clip : 0) | (32 & mE ? oE.Xc.Perch : 0) | (64 & mE ? oE.Xc.Opacity : 0);
+         } = this, Qk = (2 & mk ? lk.Rc.Pose : 0) | (4 & mk ? lk.Rc.Visible : 0) | (16 & mk ? lk.Rc.Clip : 0) | (32 & mk ? lk.Rc.Perch : 0) | (64 & mk ? lk.Rc.Opacity : 0);
```

#### 405. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4523` → after: `L4840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4840) · [Before (L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4523)

```diff
-           if (!(0, oE.ff)(EE, 0, this.key, uE, this.visible ? 1 : 0, XE ? 1 : 0, this.feet, this.yaw, XE ? this.host.serverId(XE.wO) : 0, null !== (OE = null === XE || void 0 === XE ? void 0 : XE.offset) && void 0 !== OE ? OE : kO, null !== (pE = null === XE || void 0 === XE ? vo … [truncated]
+           if (!(0, lk.Pe)(kk, 0, this.key, Qk, this.visible ? 1 : 0, Gk ? 1 : 0, this.feet, this.yaw, Gk ? this.host.serverId(Gk.vc) : 0, null !== (hk = null === Gk || void 0 === Gk ? void 0 : Gk.offset) && void 0 !== hk ? hk : kc, null !== (ck = null === Gk || void 0 === Gk ? vo … [truncated]
```

#### 406. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4527` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4844) · [Before (L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4527)

```diff
-           if (!(0, oE.cf)(EE, 0, this.key)) return !1;
+           if (!(0, lk.Me)(kk, 0, this.key)) return !1;
```

#### 407. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4533` → after: `L4850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4850) · [Before (L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4533)

```diff
-     var dO = XE(43864);
+     var Qc = Gk(44306);
```

#### 408. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4536` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4853) · [Before (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4536)

```diff
-       return (0, dO.c)(), (0, oE.eg)(EE, mE, XE, uE)
+       return (0, Qc.c)(), (0, lk.Kf)(kk, mk, Gk, Qk)
```

#### 409. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4538-L4539` → after: `L4855-L4856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4855-L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4855-L4856) · [Before (L4538-L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4538-L4539)

```diff
-     var tO = XE(43536),
-       Ep = XE(43876);
+     var cc = Gk(43975),
+       xc = Gk(44317);
```

#### 410. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4552` → after: `L4869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4869) · [Before (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4552)

```diff
-     const Ip = mu.g;
+     const Uc = GQ.e;
```

#### 411. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4555-L4556` → after: `L4872-L4873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4872-L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4872-L4873) · [Before (L4555-L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4555-L4556)

```diff
-       const mE = mu.c[EE],
-         XE = mE && mu.g[mE.mainMultiblock];
+       const mk = GQ.d[kk],
+         Gk = mk && GQ.e[mk.mainMultiblock];
```

#### 412. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4566` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4883) · [Before (L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4566)

```diff
-       if (null === EE || void 0 === EE) return oE.fd;
+       if (null === kk || void 0 === kk) return lk._c;
```

#### 413. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4568` → after: `L4885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4885) · [Before (L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4568)

```diff
-       return Number.isInteger(mE) && mE >= -2147483648 && mE <= 2147483647 && String(mE) === String(EE) ? mE : oE.fd
+       return Number.isInteger(mk) && mk >= -2147483648 && mk <= 2147483647 && String(mk) === String(kk) ? mk : lk._c
```

#### 414. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4572` → after: `L4889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4889) · [Before (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4572)

```diff
-       return (0, oE.kg)(EE, 0, mE, null !== XE && void 0 !== XE ? XE : Number.NaN)
+       return (0, lk.Qf)(kk, 0, mk, null !== Gk && void 0 !== Gk ? Gk : Number.NaN)
```

#### 415. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4580` → after: `L4897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4897) · [Before (L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4580)

```diff
-           null !== mE && aO(mE, 0, tO.d.GameCodeMessage, (0, jX.f)((0, tO.B)(EE)))
+           null !== mk && hc(mk, 0, cc.b.GameCodeMessage, (0, iG.h)((0, cc.u)(kk)))
```

#### 416. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4583` → after: `L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4900) · [Before (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4583)

```diff
-           KL: (EE, mE) => {
+           Xe: (kk, mk) => {
```

#### 417. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4592` → after: `L4909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4909) · [Before (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4592)

```diff
-         if (!this.isLocal(EE)) throw new Error(`Attempted to ${mE} for a player that is not the local player`)
+         if (!this.isLocal(kk)) throw new Error(`Attempted to ${mk} for a player that is not the local player`)
```

#### 418. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4595-L4596` → after: `L4912-L4913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4912-L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4912-L4913) · [Before (L4595-L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4595-L4596)

```diff
-         const mE = this.api.Fy(EE);
-         if (!mE) throw new Error(`Entity ${EE} has no replicated position`);
+         const mk = this.api.zC(kk);
+         if (!mk) throw new Error(`Entity ${kk} has no replicated position`);
```

#### 419. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4614` → after: `L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4931) · [Before (L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4614)

```diff
-         this.assertLocal(EE, "open shop"), DE.n.DI("showShopFromServer", {
+         this.assertLocal(kk, "open shop"), Jk.l.Ij("showShopFromServer", {
```

#### 420. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4616` → after: `L4933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4933) · [Before (L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4616)

```diff
-           rp: XE
+           fk: Gk
```

#### 421. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4625` → after: `L4942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4942) · [Before (L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4625)

```diff
-         DE.n.DI("chat", {
+         Jk.l.Ij("chat", {
```

#### 422. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4634` → after: `L4951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4951) · [Before (L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4634)

```diff
-         return mE === oE.fd ? void 0 : (0, wO.h)(this.api, mE)
+         return mk === lk._c ? void 0 : (0, Ah.g)(this.api, mk)
```

#### 423. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4638` → after: `L4955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4955) · [Before (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4638)

```diff
-         return XE !== oE.fd && (0, wO.g)(this.api, XE, mE)
+         return Gk !== lk._c && (0, Ah.f)(this.api, Gk, mk)
```

#### 424. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4654-L4655` → after: `L4971-L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4971-L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4971-L4972) · [Before (L4654-L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4654-L4655)

```diff
-         if (!Object.hasOwn(oE.sd, XE)) throw new Error(`Unknown other-entity setting ${XE}`);
-         const OE = oE.sd[XE],
+         if (!Object.hasOwn(lk.ld, Gk)) throw new Error(`Unknown other-entity setting ${Gk}`);
+         const hk = lk.ld[Gk],
```

#### 425. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4657-L4659` → after: `L4974-L4976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4974-L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4974-L4976) · [Before (L4657-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4657-L4659)

```diff
-         if (pE === oE.fd || !this.deps.beforeWrite()) return;
-         const lE = (0, jX.f)(uE);
-         if (lE.length > 16384) throw new Error(`The other-entity setting ${XE}'s value is over 16384 bytes`);
+         if (ck === lk._c || !this.deps.beforeWrite()) return;
+         const xk = (0, iG.h)(Qk);
+         if (xk.length > 16384) throw new Error(`The other-entity setting ${Gk}'s value is over 16384 bytes`);
```

#### 426. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4672` → after: `L4989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4989) · [Before (L4672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4672)

```diff
-         if (1 === oE.pb.headingIsDrawn(mE, 0)) return oE.pb.heading(mE, 0);
+         if (1 === lk.vb.headingIsDrawn(mk, 0)) return lk.vb.heading(mk, 0);
```

#### 427. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4674` → after: `L4991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4991) · [Before (L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4674)

```diff
-         return this.isLocal(EE) && 0 === (oE.s.playerFlags(XE, 0) & oE.Qd.FreeCam) ? oE.s.heading(XE, 0) : null
+         return this.isLocal(kk) && 0 === (lk.r.playerFlags(Gk, 0) & lk.Dd.FreeCam) ? lk.r.heading(Gk, 0) : null
```

#### 428. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4678-L4679` → after: `L4995-L4996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4995-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4995-L4996) · [Before (L4678-L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4678-L4679)

```diff
-           XE = mE ? oE.pb.eyeHeight(mE, 0) : 0;
-         return XE > 0 ? XE : null
+           Gk = mk ? lk.vb.eyeHeight(mk, 0) : 0;
+         return Gk > 0 ? Gk : null
```

#### 429. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4683` → after: `L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5000) · [Before (L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4683)

```diff
-         return mE ? oE.pb.opacity(mE, 0) : 1
+         return mk ? lk.vb.opacity(mk, 0) : 1
```

#### 430. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4687` → after: `L5004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5004) · [Before (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4687)

```diff
-         return null !== XE && 0 !== (oE.pb.armourWorn(XE, 0) & 1 << cE.e.indexOf(mE))
+         return null !== Gk && 0 !== (lk.vb.armourWorn(Gk, 0) & 1 << Mk.e.indexOf(mk))
```

#### 431. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4691` → after: `L5008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5008) · [Before (L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4691)

```diff
-         return mE === oE.fd || this.api.queries.directorEntity(mE) < oE.pb.BYTES ? null : this.api.scratchData(oE.pb.BYTES, "the drawn DirectorEntity")
+         return mk === lk._c || this.api.queries.directorEntity(mk) < lk.vb.BYTES ? null : this.api.scratchData(lk.vb.BYTES, "the drawn DirectorEntity")
```

#### 432. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4695` → after: `L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5012) · [Before (L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4695)

```diff
-         return mE !== oE.fd && 1 === this.api.queries.entityDrawn(mE)
+         return mk !== lk._c && 1 === this.api.queries.entityDrawn(mk)
```

#### 433. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4702` → after: `L5019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5019) · [Before (L4702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4702)

```diff
-         return null !== (mE = (0, Ep.l)(EE)) && void 0 !== mE ? mE : null
+         return null !== (mk = (0, xc.i)(kk)) && void 0 !== mk ? mk : null
```

#### 434. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4705-L4708` → after: `L5022-L5025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5022-L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5022-L5025) · [Before (L4705-L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4705-L4708)

```diff
-         const EE = oE.s.playerFlags(this.api.apiView, 0);
-         return 0 === (EE & oE.Qd.Replay) && this.api.readDrawnPosition(this.api.localId, Op) ? {
-           onGround: 0 !== (EE & oE.Qd.OnGround),
-           jumpHeld: 0 !== (EE & oE.Qd.JumpHeld)
+         const kk = lk.r.playerFlags(this.api.apiView, 0);
+         return 0 === (kk & lk.Dd.Replay) && this.api.readDrawnPosition(this.api.localId, dc) ? {
+           onGround: 0 !== (kk & lk.Dd.OnGround),
+           jumpHeld: 0 !== (kk & lk.Dd.JumpHeld)
```

#### 435. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4712` → after: `L5029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5029) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4712)

```diff
-         return !Fu(EE = this.deps.localPhysicsType()) && EE !== sE.q.SLEEPING;
+         return !tQ(kk = this.deps.localPhysicsType()) && kk !== uk.o.SLEEPING;
```

#### 436. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4730` → after: `L5047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5047) · [Before (L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4730)

```diff
-         const XE = (0, nu.b)(Gu.e.get("crosshairGameView"), Gu.e.get("crosshairShownOverride"));
+         const Gk = (0, WQ.b)(BQ.b.get("crosshairGameView"), BQ.b.get("crosshairShownOverride"));
```

#### 437. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4735-L4737` → after: `L5052-L5054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5052-L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5052-L5054) · [Before (L4735-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4735-L4737)

```diff
-           lE = 0 === (oE.s.playerFlags(this.api.apiView, 0) & oE.Qd.ZoomFirstPerson),
-           UE = null !== (mE = this.tables.getClientOption("gunshotOrigin")) && void 0 !== mE ? mE : null;
-         return (0, nu.i)({
+           xk = 0 === (lk.r.playerFlags(this.api.apiView, 0) & lk.Dd.ZoomFirstPerson),
+           Hk = null !== (mk = this.tables.getClientOption("gunshotOrigin")) && void 0 !== mk ? mk : null;
+         return (0, WQ.h)({
```

#### 438. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4740` → after: `L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5057) · [Before (L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4740)

```diff
-         }, lE, (0, Vu.c)(), UE)
+         }, xk, (0, VQ.e)(), Hk)
```

#### 439. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4743` → after: `L5060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5060) · [Before (L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4743)

```diff
-         Gu.e.set({
+         BQ.b.set({
```

#### 440. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4760` → after: `L5077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5077) · [Before (L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4760)

```diff
-         if (this.isLocal(EE)) return 0 !== (oE.s.playerFlags(this.api.apiView, 0) & oE.Qd.Crouching);
+         if (this.isLocal(kk)) return 0 !== (lk.r.playerFlags(this.api.apiView, 0) & lk.Dd.Crouching);
```

#### 441. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4762` → after: `L5079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5079) · [Before (L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4762)

```diff
-         return mE !== oE.fd && 1 === this.api.queries.entityCrouching(mE)
+         return mk !== lk._c && 1 === this.api.queries.entityCrouching(mk)
```

#### 442. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4768` → after: `L5085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5085) · [Before (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4768)

```diff
-         return 0 !== (oE.s.playerFlags(this.api.apiView, 0) & oE.Qd.AttemptingBreak)
+         return 0 !== (lk.r.playerFlags(this.api.apiView, 0) & lk.Dd.AttemptingBreak)
```

#### 443. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4771` → after: `L5088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5088) · [Before (L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4771)

```diff
-         return this.live.tV()
+         return this.live.jB()
```

#### 444. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4775` → after: `L5092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5092) · [Before (L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4775)

```diff
-         for (let mE = 0; mE < 3; mE++) lp.origin[mE] = oE.s.FmE(EE, 0, mE), lp.direction[mE] = oE.s.actionDir(EE, 0, mE);
+         for (let mk = 0; mk < 3; mk++) jc.origin[mk] = lk.r.emk(kk, 0, mk), jc.direction[mk] = lk.r.actionDir(kk, 0, mk);
```

#### 445. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4791-L4792` → after: `L5108-L5109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5108-L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5108-L5109) · [Before (L4791-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4791-L4792)

```diff
-       wmE(EE, mE, XE, uE, OE) {
-         return 1 === this.api.queries.terrainBlocked(uE, EE, mE, XE, Lp(null !== OE && void 0 !== OE ? OE : null))
+       Xmk(kk, mk, Gk, Qk, hk) {
+         return 1 === this.api.queries.terrainBlocked(Qk, kk, mk, Gk, lc(null !== hk && void 0 !== hk ? hk : null))
```

#### 446. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4810` → after: `L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5127) · [Before (L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4810)

```diff
-         return this.chunks.TD(EE, mE, XE)
+         return this.chunks.vH(kk, mk, Gk)
```

#### 447. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4816` → after: `L5133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5133) · [Before (L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4816)

```diff
-         return 1 === uE ? lE : lE.rate(uE)
+         return 1 === Qk ? xk : xk.rate(Qk)
```

#### 448. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4823` → after: `L5140-L5150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5140-L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5140-L5150) · [Before (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4823)

```diff
-         (0, mO.f)(EE)
+         ! function(kk) {
+           (0, mh.whenAudioOutput)((() => {
+             (0, Gh.h)((() => {
+               const {
+                 ctx: mk,
+                 masterGain: Gk
+               } = mh.howlerOutput;
+               mk && Gk && Hh(mk, Gk, kk)
+             }))
+           }))
+         }(kk)
```

#### 449. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4826` → after: `L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5153) · [Before (L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4826)

```diff
-         (0, XO.e)(EE)
+         (0, Jh.h)(kk)
```

#### 450. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4831-L4834` → after: `L5158-L5161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5158-L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5158-L5161) · [Before (L4831-L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4831-L4834)

```diff
-         if (!lE) return jO.c;
-         const UE = null === XE || void 0 === XE ? void 0 : XE.Sm,
-           DE = null !== (OE = null === XE || void 0 === XE ? void 0 : XE.maxHearDist) && void 0 !== OE ? OE : wu.d,
-           qE = null !== (pE = null === XE || void 0 === XE ? void 0 : XE.refDistance) && void 0 !== pE ? pE : wu.f;
+         if (!xk) return uh.b;
+         const Hk = null === Gk || void 0 === Gk ? void 0 : Gk.Ek,
+           Jk = null !== (hk = null === Gk || void 0 === Gk ? void 0 : Gk.maxHearDist) && void 0 !== hk ? hk : 15,
+           dk = null !== (ck = null === Gk || void 0 === Gk ? void 0 : Gk.refDistance) && void 0 !== ck ? ck : 3;
```

#### 451. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4840` → after: `L5167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5167) · [Before (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4840)

```diff
-             if (!this.api.readPosition(EE, mp)) return jO.c;
+             if (!this.api.readPosition(kk, Hc)) return uh.b;
```

#### 452. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4850-L4851` → after: `L5177-L5178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5177-L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5177-L5178) · [Before (L4850-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4850-L4851)

```diff
-           if (0 === oE.s.viewProj(EE, 0, 3) && 0 === oE.s.viewProj(EE, 0, 7) && 0 === oE.s.viewProj(EE, 0, 11)) return null;
-           for (let mE = 0; mE < 3; mE++) Xp[mE] = oE.s.eye(EE, 0, mE)
+           if (0 === lk.r.viewProj(kk, 0, 3) && 0 === lk.r.viewProj(kk, 0, 7) && 0 === lk.r.viewProj(kk, 0, 11)) return null;
+           for (let mk = 0; mk < 3; mk++) Jc[mk] = lk.r.eye(kk, 0, mk)
```

#### 453. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4853` → after: `L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5180) · [Before (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4853)

```diff
-         return Number.isFinite(Xp[0] + Xp[1] + Xp[2]) ? Xp : null
+         return Number.isFinite(Jc[0] + Jc[1] + Jc[2]) ? Jc : null
```

#### 454. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4856` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5183) · [Before (L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4856)

```diff
-         if (!Number.isInteger(uE) || uE < 0 || uE > 65535) throw new Error(`Invalid block id ${uE}`);
+         if (!Number.isInteger(Qk) || Qk < 0 || Qk > 65535) throw new Error(`Invalid block id ${Qk}`);
```

#### 455. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4862` → after: `L5189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5189) · [Before (L4862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4862)

```diff
-         if (1 === this.api.queries.cc(OE, pE, lE, uE)) {
+         if (1 === this.api.queries.IM(hk, ck, xk, Qk)) {
```

#### 456. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4871` → after: `L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5198) · [Before (L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4871)

```diff
-         return (0, vu.e)(Gu.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, EE)
+         return (0, NQ.c)(BQ.b.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, kk)
```

#### 457. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4894` → after: `L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5221) · [Before (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4894)

```diff
-                 look: oE._b.FlatOnTop,
+                 look: lk.$b.FlatOnTop,
```

#### 458. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4897` → after: `L5224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5224) · [Before (L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4897)

```diff
-                 look: oE._b.FlatOpaque,
+                 look: lk.$b.FlatOpaque,
```

#### 459. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4900` → after: `L5227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5227) · [Before (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4900)

```diff
-                 look: oE._b.Flat,
+                 look: lk.$b.Flat,
```

#### 460. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4905` → after: `L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5232) · [Before (L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4905)

```diff
-                 look: oE._b.Chevrons, colour: [...EO(EE.colour), EE.alpha]
+                 look: lk.$b.Chevrons, colour: [...kh(kk.colour), kk.alpha]
```

#### 461. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4909` → after: `L5236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5236) · [Before (L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4909)

```diff
-                 look: oE._b.FurnaceFire, colour: [1, 1, 1, 1]
+                 look: lk.$b.FurnaceFire, colour: [1, 1, 1, 1]
```

#### 462. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4921` → after: `L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5248) · [Before (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4921)

```diff
-             const mE = null !== (UE = EE.uvs) && void 0 !== UE ? UE : [];
+             const mk = null !== (Hk = kk.uvs) && void 0 !== Hk ? Hk : [];
```

#### 463. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4924` → after: `L5251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5251) · [Before (L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4924)

```diff
-               lE.setFloat32(4 * (3 * XE + EE), null !== (DE = mE[EE]) && void 0 !== DE ? DE : 0, !0)
+               xk.setFloat32(4 * (3 * Gk + kk), null !== (Jk = mk[kk]) && void 0 !== Jk ? Jk : 0, !0)
```

#### 464. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4930` → after: `L5257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5257) · [Before (L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4930)

```diff
-         return (0, oE.Je)(OE, 0, uE, pE, lE, XE, UE, EE.indices.length, DE) && this.liveMeshes.add(uE), uE
+         return (0, lk.te)(hk, 0, Qk, ck, xk, Gk, Hk, kk.indices.length, Jk) && this.liveMeshes.add(Qk), Qk
```

#### 465. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4938-L4939` → after: `L5265-L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5265-L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5265-L5266) · [Before (L4938-L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4938-L4939)

```diff
-         const pE = null !== (XE = mE.visibility) && void 0 !== XE ? XE : 1;
-         void 0 !== mE.visibility && (OE |= oE.cc.Visibility), mE.scale && (OE |= oE.cc.Scale, qp[0] = mE.scale[0], qp[1] = mE.scale[1], qp[2] = mE.scale[2]), 0 !== OE && (0, oE.Qe)(uE, 0, EE, OE, mE.visible ? 1 : 0, Up, Dp, pE, qp)
+         const ck = null !== (Gk = mk.visibility) && void 0 !== Gk ? Gk : 1;
+         void 0 !== mk.visibility && (hk |= lk.cc.Visibility), mk.scale && (hk |= lk.cc.Scale, ec[0] = mk.scale[0], ec[1] = mk.scale[1], ec[2] = mk.scale[2]), 0 !== hk && (0, lk.we)(Qk, 0, kk, hk, mk.visible ? 1 : 0, Mc, nc, ck, ec)
```

#### 466. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4943` → after: `L5270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5270) · [Before (L4943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4943)

```diff
-         mE && !(0, oE.Ne)(mE, 0, EE) || this.liveMeshes.delete(EE)
+         mk && !(0, lk.ue)(mk, 0, kk) || this.liveMeshes.delete(kk)
```

#### 467. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4998` → after: `L5325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5325) · [Before (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4998)

```diff
-         const mE = `${EE.colour} ${EE.alpha}`;
+         const mk = `${kk.colour} ${kk.alpha}`;
```

#### 468. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5045` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5372) · [Before (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5045)

```diff
-         for (; XE < EE.length && (0, oE.Ye)(mE, 0, EE[XE]);) XE++;
+         for (; Gk < kk.length && (0, lk.He)(mk, 0, kk[Gk]);) Gk++;
```

#### 469. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5049` → after: `L5376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5376) · [Before (L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5049)

```diff
-           (uE ? (0, oE.lg)(mE, 0, uE.width, uE.alpha, 1, uE.endAtSolidFace ? 1 : 0) : (0, oE.lg)(mE, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
+           (Qk ? (0, lk.Sf)(mk, 0, Qk.width, Qk.alpha, 1, Qk.endAtSolidFace ? 1 : 0) : (0, lk.Sf)(mk, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
```

#### 470. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5052` → after: `L5379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5379) · [Before (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5052)

```diff
-         void 0 !== OE && (0, oE.jg)(mE, 0, null !== OE && void 0 !== OE ? OE : 0, null === OE ? 1 : 0) && (this.pendingFar = void 0);
+         void 0 !== hk && (0, lk.Nf)(mk, 0, null !== hk && void 0 !== hk ? hk : 0, null === hk ? 1 : 0) && (this.pendingFar = void 0);
```

#### 471. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5054` → after: `L5381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5381) · [Before (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5054)

```diff
-         void 0 !== pE && (0, oE.se)(mE, 0, pE.direction, pE.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, oE.qg)(mE, 0, this.pendingLava) && (this.lavaOwed = !1)
+         void 0 !== ck && (0, lk.ge)(mk, 0, ck.direction, ck.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, lk.Wf)(mk, 0, this.pendingLava) && (this.lavaOwed = !1)
```

#### 472. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5059` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5386) · [Before (L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5059)

```diff
-         XE && uE !== oE.fd && (0, oE.tg)(XE, 0, uE, mE)
+         Gk && Qk !== lk._c && (0, lk.bg)(Gk, 0, Qk, mk)
```

#### 473. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5064` → after: `L5391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5391) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5064)

```diff
-         XE && uE !== oE.fd && Mp(XE, uE, mE)
+         Gk && Qk !== lk._c && pc(Gk, Qk, mk)
```

#### 474. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5080` → after: `L5407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5407) · [Before (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5080)

```diff
-         return mE !== oE.fd && 1 === this.api.queries.entityInteractable(mE)
+         return mk !== lk._c && 1 === this.api.queries.entityInteractable(mk)
```

#### 475. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5093` → after: `L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5420) · [Before (L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5093)

```diff
-           return null !== EE && void 0 !== EE ? EE : null
+           return null !== kk && void 0 !== kk ? kk : null
```

#### 476. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5100` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5427) · [Before (L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5100)

```diff
-         return pp[0] = oE.s.eye(EE, 0, 0), pp[1] = oE.s.eye(EE, 0, 1), pp[2] = oE.s.eye(EE, 0, 2), pp
+         return Zc[0] = lk.r.eye(kk, 0, 0), Zc[1] = lk.r.eye(kk, 0, 1), Zc[2] = lk.r.eye(kk, 0, 2), Zc
```

#### 477. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5103` → after: `L5430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5430) · [Before (L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5103)

```diff
-         return oE.s.cameraFar(this.api.apiView, 0)
+         return lk.r.cameraFar(this.api.apiView, 0)
```

#### 478. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5116` → after: `L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5443) · [Before (L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5116)

```diff
-         this.pendingTurn = mE && !(0, oE.se)(mE, 0, EE.direction, EE.ms) ? EE : void 0
+         this.pendingTurn = mk && !(0, lk.ge)(mk, 0, kk.direction, kk.ms) ? kk : void 0
```

#### 479. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5121` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5448) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5121)

```diff
-         mE && XE !== oE.fd && (0, oE.ve)(mE, 0, XE)
+         mk && Gk !== lk._c && (0, lk.ie)(mk, 0, Gk)
```

#### 480. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5126-L5128` → after: `L5453-L5455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5453-L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5453-L5455) · [Before (L5126-L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5126-L5128)

```diff
-         return null !== XE && aO(XE, 0, tO.d.Chat, (0, jX.f)((0, tO.o)({
-           iD: EE,
-           sD: mE
+         return null !== Gk && hc(Gk, 0, cc.b.Chat, (0, iG.h)((0, cc.j)({
+           ej: kk,
+           Xj: mk
```

#### 481. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5140` → after: `L5467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5467) · [Before (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5140)

```diff
-           UE = OE.TD(EE, mE, XE),
+           Hk = hk.vH(kk, mk, Gk),
```

#### 482. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5143-L5144` → after: `L5470-L5471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5470-L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5470-L5471) · [Before (L5143-L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5143-L5144)

```diff
-           const [uE, pE, qE] = [EE - DE.x, mE - DE.y, XE - DE.z], CE = Ip[OE.TD(uE, pE, qE)], IE = null === CE || void 0 === CE ? void 0 : CE.positions.some((EE => EE.id === UE && EE.x === DE.x && EE.y === DE.y && EE.z === DE.z));
-           for (const EE of (IE && CE ? CE : DE.main).positions) OE.TD(uE + EE.x, pE + EE.y, qE + EE.z) === EE.id && lE(uE + EE.x, pE + EE.y, qE + EE.z, 0, EE.id)
+           const [Qk, ck, dk] = [kk - Jk.x, mk - Jk.y, Gk - Jk.z], Zk = Uc[hk.vH(Qk, ck, dk)], jk = null === Zk || void 0 === Zk ? void 0 : Zk.positions.some((kk => kk.id === Hk && kk.x === Jk.x && kk.y === Jk.y && kk.z === Jk.z));
+           for (const kk of (jk && Zk ? Zk : Jk.main).positions) hk.vH(Qk + kk.x, ck + kk.y, dk + kk.z) === kk.id && xk(Qk + kk.x, ck + kk.y, dk + kk.z, 0, kk.id)
```

#### 483. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5150` → after: `L5477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5477) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5150)

```diff
-             lE(uE, pE, UE, IE.id, OE.TD(uE, pE, UE))
+             xk(Qk, ck, Hk, jk.id, hk.vH(Qk, ck, Hk))
```

#### 484. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5154` → after: `L5481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5481) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5154)

```diff
-           let DE = OE.TD(EE, mE + 1, XE);
+           let Jk = hk.vH(kk, mk + 1, Gk);
```

#### 485. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5166` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5493) · [Before (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5166)

```diff
-         return 0 !== OE && 0 !== pE && uE.blockRootId(EE) === uE.blockRootId(mE) ? lE && XE !== pE ? pE : void 0 : 0 === pE || !lE && 0 !== XE ? lE ? 0 : void 0 : pE
+         return 0 !== hk && 0 !== ck && Qk.blockRootId(kk) === Qk.blockRootId(mk) ? xk && Gk !== ck ? ck : void 0 : 0 === ck || !xk && 0 !== Gk ? xk ? 0 : void 0 : ck
```

#### 486. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5169` → after: `L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5496) · [Before (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5169)

```diff
-     const Ap = oE.oc + oE.rc * oE.Bc.BYTES,
+     const Cc = lk.qc + lk.tc * lk.zc.BYTES,
```

#### 487. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5174-L5175` → after: `L5501-L5502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5501-L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5501-L5502) · [Before (L5174-L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5174-L5175)

```diff
-         VC: 0,
-         yC: null,
+         UH: 0,
+         AJ: null,
```

#### 488. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5179` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5506) · [Before (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5179)

```diff
-         get: () => () => oE.od
+         get: () => () => lk.hd
```

#### 489. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5191` → after: `L5518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5518) · [Before (L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5191)

```diff
-         this.deps = EE, this.Km = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(oE.rc), this.ids = new Uint16Array(oE.rc), this.amounts = new Uint16Array(oE.rc), this.attrRead = new Float64Array(oE.rc).fill(-1 … [truncated]
+         this.deps = kk, this.am = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(lk.tc), this.ids = new Uint16Array(lk.tc), this.amounts = new Uint16Array(lk.tc), this.attrRead = new Float64Array(lk.tc).fill(-1 … [truncated]
```

#### 490. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5207` → after: `L5534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5534) · [Before (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5207)

```diff
-         return Number.isInteger(EE) && EE >= 0 && EE < this.len && 0 !== this.ids[EE] && null !== (mE = this.facades[EE]) && void 0 !== mE ? mE : null
+         return Number.isInteger(kk) && kk >= 0 && kk < this.len && 0 !== this.ids[kk] && null !== (mk = this.facades[kk]) && void 0 !== mk ? mk : null
```

#### 491. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5214` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5541) · [Before (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5214)

```diff
-         for (let mE = 0; mE < Math.min(oE.Bd, this.len); mE++) EE.push(this.slot(mE));
+         for (let mk = 0; mk < Math.min(lk.rd, this.len); mk++) kk.push(this.slot(mk));
```

#### 492. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5219` → after: `L5546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5546) · [Before (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5219)

```diff
-         for (let mE = 0; mE < Math.min(oE.Bd - oE.f, this.len); mE++) 0 === this.ids[mE] && EE++;
+         for (let mk = 0; mk < Math.min(lk.rd - lk.f, this.len); mk++) 0 === this.ids[mk] && kk++;
```

#### 493. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5224` → after: `L5551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5551) · [Before (L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5224)

```diff
-         for (let uE = 0; uE < Math.min(oE.Bd, this.len); uE++) {
+         for (let Qk = 0; Qk < Math.min(lk.rd, this.len); Qk++) {
```

#### 494. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5227` → after: `L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5554) · [Before (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5227)

```diff
-           if ((null === OE || void 0 === OE ? void 0 : OE.name) === EE) mE += null !== (XE = OE.amount) && void 0 !== XE ? XE : 1
+           if ((null === hk || void 0 === hk ? void 0 : hk.name) === kk) mk += null !== (Gk = hk.amount) && void 0 !== Gk ? Gk : 1
```

#### 495. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5233` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5560) · [Before (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5233)

```diff
-         return null !== (mE = this.instances[EE]) && void 0 !== mE ? mE : 0
+         return null !== (mk = this.instances[kk]) && void 0 !== mk ? mk : 0
```

#### 496. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5254` → after: `L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5581) · [Before (L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5254)

```diff
-         this.Km[0] = EE, this.Km[1] = mE, this.Km[2] = XE, this.version++
+         this.am[0] = kk, this.am[1] = mk, this.am[2] = Gk, this.version++
```

#### 497. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5258-L5260` → after: `L5585-L5587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5585-L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5585-L5587) · [Before (L5258-L5260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5258-L5260)

```diff
-           mE = oE.s.inventoryViewPtr(EE, 0),
-           XE = oE.s.inventoryVersion(EE, 0),
-           uE = oE.s.selectedSlot(EE, 0);
+           mk = lk.r.inventoryViewPtr(kk, 0),
+           Gk = lk.r.inventoryVersion(kk, 0),
+           Qk = lk.r.selectedSlot(kk, 0);
```

#### 498. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5262` → after: `L5589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5589) · [Before (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5262)

```diff
-         const OE = oE.s.slotIcon(EE, 0);
+         const hk = lk.r.slotIcon(kk, 0);
```

#### 499. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5266` → after: `L5593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5593) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5266)

```diff
-           lE = pE ? Math.min(pE.getUint32(0, !0), oE.rc) : 0;
+           xk = ck ? Math.min(ck.getUint32(0, !0), lk.tc) : 0;
```

#### 500. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5269-L5271` → after: `L5596-L5598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5596-L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5596-L5598) · [Before (L5269-L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5269-L5271)

```diff
-         for (let DE = 0; DE < oE.rc; DE++) {
-           const EE = oE.oc + DE * oE.Bc.BYTES,
-             mE = null !== pE && DE < lE ? oE.Bc.item(pE, EE) : 0;
+         for (let Jk = 0; Jk < lk.tc; Jk++) {
+           const kk = lk.qc + Jk * lk.zc.BYTES,
+             mk = null !== ck && Jk < xk ? lk.zc.item(ck, kk) : 0;
```

#### 501. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5276-L5277` → after: `L5603-L5604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5603-L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5603-L5604) · [Before (L5276-L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5276-L5277)

```diff
-           const XE = oE.Bc.amount(pE, EE),
-             uE = oE.Bc.attrVersion(pE, EE);
+           const Gk = lk.zc.amount(ck, kk),
+             Qk = lk.zc.attrVersion(ck, kk);
```

#### 502. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5313` → after: `L5640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5640) · [Before (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5313)

```diff
-           DE += 8 + (0, AE.Ce)(mE);
+           Jk += 8 + (0, Uk.Le)(mk);
```

#### 503. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5339-L5340` → after: `L5666-L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5666-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5666-L5667) · [Before (L5339-L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5339-L5340)

```diff
-           UE = lE === oE.od ? oE.Jb : null !== (OE = null === (pE = this.extras()) || void 0 === pE ? void 0 : pE[1]) && void 0 !== OE ? OE : oE.Jb;
-         return this.settle(lE), UE === oE.Jb ? null : UE
+           Hk = xk === lk.hd ? lk.Pb : null !== (hk = null === (ck = this.extras()) || void 0 === ck ? void 0 : ck[1]) && void 0 !== hk ? hk : lk.Pb;
+         return this.settle(xk), Hk === lk.Pb ? null : Hk
```

#### 504. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5367` → after: `L5694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5694) · [Before (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5367)

```diff
-         const UE = pE === oE.od ? null : this.extras();
+         const Hk = ck === lk.hd ? null : this.extras();
```

#### 505. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5371-L5372` → after: `L5698-L5699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5698-L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5698-L5699) · [Before (L5371-L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5371-L5372)

```diff
-             VC: EE,
-             yC: mE === oE.Jb ? null : mE,
+             UH: kk,
+             AJ: mk === lk.Pb ? null : mk,
```

#### 506. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5395` → after: `L5722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5722) · [Before (L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5395)

```diff
-           if (lE.length > 1024) return pE(new Error(`The crafting station ${EE}'s name is over 1024 bytes`)), null;
+           if (xk.length > 1024) return ck(new Error(`The crafting station ${kk}'s name is over 1024 bytes`)), null;
```

#### 507. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5401-L5402` → after: `L5728-L5729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5728-L5729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5728-L5729) · [Before (L5401-L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5401-L5402)

```diff
-           DE = OE.queries.craftingView(null !== (uE = null === lE || void 0 === lE ? void 0 : lE.length) && void 0 !== uE ? uE : 0, UE ? mE : 0, UE ? XE : 0);
-         return DE < oE.kb.BYTES ? (OE.reportCorruption(`crafting_view's answer of ${DE} bytes`), null) : OE.memoryData(OE.scratch(), DE, 1, "crafting_view's answer")
+           Jk = hk.queries.craftingView(null !== (Qk = null === xk || void 0 === xk ? void 0 : xk.length) && void 0 !== Qk ? Qk : 0, Hk ? mk : 0, Hk ? Gk : 0);
+         return Jk < lk.mb.BYTES ? (hk.reportCorruption(`crafting_view's answer of ${Jk} bytes`), null) : hk.memoryData(hk.scratch(), Jk, 1, "crafting_view's answer")
```

#### 508. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5415-L5416` → after: `L5742-L5743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5742-L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5742-L5743) · [Before (L5415-L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5415-L5416)

```diff
-         if (EE === oE.md)(0, dO.c)();
-         else if (EE !== oE.od) {
+         if (kk === lk.gd)(0, Qc.c)();
+         else if (kk !== lk.hd) {
```

#### 509. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5419-L5420` → after: `L5746-L5747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5746-L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5746-L5747) · [Before (L5419-L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5419-L5420)

```diff
-             return (0, dO.c)(), (0, oE.Bg)(EE, mE, XE)
-           }(mE, 0, EE) || this.deps.onError(new Error(`Sync op ${EE}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
+             return (0, Qc.c)(), (0, lk.mg)(kk, mk, Gk)
+           }(mk, 0, kk) || this.deps.onError(new Error(`Sync op ${kk}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
```

#### 510. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5422` → after: `L5749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5749) · [Before (L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5422)

```diff
-         return this.stopped || this.refresh(), EE !== oE.od
+         return this.stopped || this.refresh(), kk !== lk.hd
```

#### 511. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5429` → after: `L5756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5756) · [Before (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5429)

```diff
-       ip = 1.2 * WX.f.zL,
+       wc = 1.2 * OG.f.de,
```

#### 512. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5437` → after: `L5764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5764) · [Before (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5437)

```diff
-       return mE || (fp.size >= 64 && fp.clear(), mE = sp.encode(`{"emitRate":${EE}}`), fp.set(EE, mE)), mE
+       return mk || (Kc.size >= 64 && Kc.clear(), mk = Ec.encode(`{"emitRate":${kk}}`), Kc.set(kk, mk)), mk
```

#### 513. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5441` → after: `L5768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5768) · [Before (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5441)

```diff
-       return Number.isFinite(EE) && EE > 0 ? EE : 0
+       return Number.isFinite(kk) && kk > 0 ? kk : 0
```

#### 514. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5457` → after: `L5784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5784) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5457)

```diff
-       return EE.length > oE.Nd.MaxOpts ? (XE(new Error(`${mE}'s particle opts are over ${oE.Nd.MaxOpts} bytes of JSON`)), null) : EE
+       return kk.length > lk.zd.MaxOpts ? (Gk(new Error(`${mk}'s particle opts are over ${lk.zd.MaxOpts} bytes of JSON`)), null) : kk
```

#### 515. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5482-L5483` → after: `L5809-L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5809-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5809-L5810) · [Before (L5482-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5482-L5483)

```diff
-           OE = null !== (XE = mE.half) && void 0 !== XE ? XE : Qp;
-         if (!uE || this.live >= oE.Nd.MaxLiveKeys || this.nextKey > oE.Nd.MaxKey || !Wp(mE.pos, OE)) return Fp;
+           hk = null !== (Gk = mk.half) && void 0 !== Gk ? Gk : Dc;
+         if (!Qk || this.live >= lk.zd.MaxLiveKeys || this.nextKey > lk.zd.MaxKey || !Bc(mk.pos, hk)) return Vc;
```

#### 516. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5497-L5499` → after: `L5824-L5826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5824-L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5824-L5826) · [Before (L5497-L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5497-L5499)

```diff
-               gravity: null !== (mE = EE.gravity) && void 0 !== mE ? mE : Qp,
-               dir1: null !== (XE = EE.dir1) && void 0 !== XE ? XE : zp,
-               dir2: null !== (uE = EE.dir2) && void 0 !== uE ? uE : zp,
+               gravity: null !== (mk = kk.gravity) && void 0 !== mk ? mk : Dc,
+               dir1: null !== (Gk = kk.dir1) && void 0 !== Gk ? Gk : uc,
+               dir2: null !== (Qk = kk.dir2) && void 0 !== Qk ? Qk : uc,
```

#### 517. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5506-L5507` → after: `L5833-L5834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5833-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5833-L5834) · [Before (L5506-L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5506-L5507)

```diff
-           UE = EE.isLocal ? oE.Nd.Local : 0;
-         return lE && (0, oE.xf)(uE, 0, pE, 0, oE.Nd.PresetNone, UE, Rp, Bp, lE) ? (this.nextKey++, this.live++, this.started = !0, new Gp(this, this.session, pE, EE, OE)) : Fp
+           Hk = kk.isLocal ? lk.zd.Local : 0;
+         return xk && (0, lk.ef)(Qk, 0, ck, 0, lk.zd.PresetNone, Hk, Yc, Oc, xk) ? (this.nextKey++, this.live++, this.started = !0, new Ac(this, this.session, ck, kk, hk)) : Vc
```

#### 518. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5519` → after: `L5846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5846) · [Before (L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5519)

```diff
-         OE && (0, oE.rf)(mE, 0, 0, oE.Nd.PresetNone, oE.Nd.HasBox, 0, Rp, Bp, OE)
+         hk && (0, lk.$e)(mk, 0, 0, lk.zd.PresetNone, lk.zd.HasBox, 0, Yc, Oc, hk)
```

#### 519. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5523-L5524` → after: `L5850-L5851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5850-L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5850-L5851) · [Before (L5523-L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5523-L5524)

```diff
-           OE = Math.min(Math.floor(XE), oE.Nd.MaxBurst);
-         if (!uE || !Object.hasOwn(oE.gc, EE) || !(OE > 0)) return;
+           hk = Math.min(Math.floor(Gk), lk.zd.MaxBurst);
+         if (!Qk || !Object.hasOwn(lk.ec, kk) || !(hk > 0)) return;
```

#### 520. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5527` → after: `L5854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5854) · [Before (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5527)

```diff
-         Number.isFinite(Rp[0] + Rp[1] + Rp[2]) && (0, oE.rf)(uE, 0, 0, oE.gc[EE], oE.Nd.HasBox, OE, Rp, Bp, Sp)
+         Number.isFinite(Yc[0] + Yc[1] + Yc[2]) && (0, lk.$e)(Qk, 0, 0, lk.ec[kk], lk.zd.HasBox, hk, Yc, Oc, ac)
```

#### 521. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5532` → after: `L5859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5859) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5532)

```diff
-         return this.started = !1, this.nextKey = 1, this.live = 0, !EE || (0, oE.Af)(EE, 0)
+         return this.started = !1, this.nextKey = 1, this.live = 0, !kk || (0, lk.if)(kk, 0)
```

#### 522. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5542` → after: `L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5869) · [Before (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5542)

```diff
-         XE && (0, oE.Df)(XE, 0, mE) && this.live--
+         Gk && (0, lk.jf)(Gk, 0, mk) && this.live--
```

#### 523. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5559` → after: `L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5886) · [Before (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5559)

```diff
-           Wp(EE, this.half) && (0, oE.Hf)(XE, 0, this.key, oE.Nd.HasBox, Rp, Bp, Sp)
+           Bc(kk, this.half) && (0, lk.lf)(Gk, 0, this.key, lk.zd.HasBox, Yc, Oc, ac)
```

#### 524. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5565` → after: `L5892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5892) · [Before (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5565)

```diff
-         mE && XE !== this.rate && (0, oE.Hf)(mE, 0, this.key, 0, Qp, Qp, Kp(XE)) && (this.rate = XE, this.emitted ||= XE > 0)
+         mk && Gk !== this.rate && (0, lk.lf)(mk, 0, this.key, 0, Dc, Dc, bc(Gk)) && (this.rate = Gk, this.emitted ||= Gk > 0)
```

#### 525. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5569-L5570` → after: `L5896-L5897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5896-L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5896-L5897) · [Before (L5569-L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5569-L5570)

```diff
-           XE = Math.min(Math.floor(EE), oE.Nd.MaxBurst);
-         mE && XE > 0 && (0, oE.rf)(mE, 0, this.key, oE.Nd.PresetNone, 0, XE, Qp, Qp, Sp) && (this.emitted = !0)
+           Gk = Math.min(Math.floor(kk), lk.zd.MaxBurst);
+         mk && Gk > 0 && (0, lk.$e)(mk, 0, this.key, lk.zd.PresetNone, 0, Gk, Dc, Dc, ac) && (this.emitted = !0)
```

#### 526. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5574` → after: `L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5901) · [Before (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5574)

```diff
-           OE = Math.min(Math.floor(XE), oE.Nd.MaxPoints, Math.floor(mE.length / 4));
+           hk = Math.min(Math.floor(Gk), lk.zd.MaxPoints, Math.floor(mk.length / 4));
```

#### 527. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5576-L5577` → after: `L5903-L5904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5903-L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5903-L5904) · [Before (L5576-L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5576-L5577)

```diff
-         const pE = new Uint8Array(mE.buffer, mE.byteOffset, OE * oE.Nd.PointBytes);
-         (0, oE.uf)(uE, 0, this.key, OE, EE, pE) && (this.emitted = !0)
+         const ck = new Uint8Array(mk.buffer, mk.byteOffset, hk * lk.zd.PointBytes);
+         (0, lk.af)(Qk, 0, this.key, hk, kk, ck) && (this.emitted = !0)
```

#### 528. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5586` → after: `L5913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5913) · [Before (L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5586)

```diff
-         (0, oE.Hf)(XE, 0, this.key, 0, Qp, Qp, uE)
+         (0, lk.lf)(Gk, 0, this.key, 0, Dc, Dc, Qk)
```

#### 529. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5590` → after: `L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5917) · [Before (L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5590)

```diff
-         this.stopped = !0, EE && (this.emitted ? (this.rate > 0 && (0, oE.Hf)(EE, 0, this.key, 0, Qp, Qp, Kp(0)), setTimeout((() => {
+         this.stopped = !0, kk && (this.emitted ? (this.rate > 0 && (0, lk.lf)(kk, 0, this.key, 0, Dc, Dc, bc(0)), setTimeout((() => {
```

#### 530. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5615` → after: `L5942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5942) · [Before (L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5615)

```diff
-         if (EE !== oE.fd && !jE(uE[pE])) {
+         if (kk !== lk._c && !ik(Qk[ck])) {
```

#### 531. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5630` → after: `L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5957) · [Before (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5630)

```diff
-       return EE.length >= mE ? EE : new Int32Array(Math.max(mE, 2 * EE.length))
+       return kk.length >= mk ? kk : new Int32Array(Math.max(mk, 2 * kk.length))
```

#### 532. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5642-L5644` → after: `L5969-L5971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5969-L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5969-L5971) · [Before (L5642-L5644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5642-L5644)

```diff
-         for (let EE = 0; EE + oE.Rb.BYTES <= UE;) {
-           const mE = oE.Rb.len(DE, EE);
-           uE(oE.Rb.serverId(DE, EE), rp(DE, EE, mE)), EE += oE.Rb.BYTES + (0, AE.Ce)(mE)
+         for (let kk = 0; kk + lk.Xb.BYTES <= Hk;) {
+           const mk = lk.Xb.len(Jk, kk);
+           Qk(lk.Xb.serverId(Jk, kk), kx(Jk, kk, mk)), kk += lk.Xb.BYTES + (0, Uk.Le)(mk)
```

#### 533. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5652` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5979) · [Before (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5652)

```diff
-       const lE = oE.Rb.kind(EE, mE),
+       const xk = lk.Xb.kind(kk, mk),
```

#### 534. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5655-L5659` → after: `L5982-L5986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5982-L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5982-L5986) · [Before (L5655-L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5655-L5659)

```diff
-       const DE = oE.Rb.variation(EE, mE),
-         qE = oE.Rb.pose(EE, mE),
-         CE = oE.Rb.meta(EE, mE),
-         IE = oE.Rb.mesh(EE, mE),
-         cE = 0 !== (oE.Rb.flags(EE, mE) & oE.Nb.HasOpts),
+       const Jk = lk.Xb.variation(kk, mk),
+         dk = lk.Xb.pose(kk, mk),
+         Zk = lk.Xb.meta(kk, mk),
+         jk = lk.Xb.mesh(kk, mk),
+         Mk = 0 !== (lk.Xb.flags(kk, mk) & lk.Ub.HasOpts),
```

#### 535. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5663-L5667` → after: `L5990-L5994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5990-L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5990-L5994) · [Before (L5663-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5663-L5667)

```diff
-         variation: DE === oE.kd ? void 0 : null !== (uE = null !== (OE = null === LE || void 0 === LE ? void 0 : LE[DE]) && void 0 !== OE ? OE : null === LE || void 0 === LE ? void 0 : LE[0]) && void 0 !== uE ? uE : "default",
-         pose: qE === oE.nc ? void 0 : null !== (pE = oE.Eb[qE]) && void 0 !== pE ? pE : oE.Eb[0],
-         metaInfo: CE === oE.nc ? void 0 : oE.Vc[CE],
-         meshKind: IE === oE.nc ? void 0 : oE.Rc[IE],
-         meshOpts: cE ? np.decode(new Uint8Array(EE.buffer, EE.byteOffset + mE + oE.Rb.BYTES, XE)) : void 0
+         variation: Jk === lk.fd ? void 0 : null !== (Qk = null !== (hk = null === nk || void 0 === nk ? void 0 : nk[Jk]) && void 0 !== hk ? hk : null === nk || void 0 === nk ? void 0 : nk[0]) && void 0 !== Qk ? Qk : "default",
+         pose: dk === lk.mc ? void 0 : null !== (ck = lk.Jb[dk]) && void 0 !== ck ? ck : lk.Jb[0],
+         metaInfo: Zk === lk.mc ? void 0 : lk.Pc[Zk],
+         meshKind: jk === lk.mc ? void 0 : lk.Lc[jk],
+         meshOpts: Mk ? Fc.decode(new Uint8Array(kk.buffer, kk.byteOffset + mk + lk.Xb.BYTES, Gk)) : void 0
```

#### 536. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5680` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6007) · [Before (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5680)

```diff
-         this.wanted = mE ? this.wanted | EE : this.wanted & ~EE;
+         this.wanted = mk ? this.wanted | kk : this.wanted & ~kk;
```

#### 537. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5684` → after: `L6011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6011) · [Before (L5684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5684)

```diff
-         null !== uE ? (0, oE.Gg)(uE, 0, XE ? 1 : 0) ? (this.held = XE, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
+         null !== Qk ? (0, lk.rg)(Qk, 0, Gk ? 1 : 0) ? (this.held = Gk, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
```

#### 538. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5693` → after: `L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6020) · [Before (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5693)

```diff
-         return this.complete || this.fill(), null !== (mE = this.entries.get("string" === typeof EE ? EE : String(EE))) && void 0 !== mE ? mE : null
+         return this.complete || this.fill(), null !== (mk = this.entries.get("string" === typeof kk ? kk : String(kk))) && void 0 !== mk ? mk : null
```

#### 539. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5752` → after: `L6079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6079) · [Before (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5752)

```diff
-     var El = XE(7849);
+     var cx = Gk(7791);
```

#### 540. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5755` → after: `L6082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6082) · [Before (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5755)

```diff
-       if ("message" !== EE.type || EE.iD !== El.Fc.NewClientOptions || EE.payloadKind !== AE.xc.Msgpack) return null;
+       if ("message" !== kk.type || kk.ej !== cx.rc.NewClientOptions || kk.payloadKind !== Uk.Dc.Msgpack) return null;
```

#### 541. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5760-L5761` → after: `L6087-L6088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6087-L6088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6087-L6088) · [Before (L5760-L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5760-L5761)

```diff
-     var Xl = XE(787),
-       ul = XE(41980);
+     var Hx = Gk(767),
+       Jx = Gk(42374);
```

#### 542. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5766` → after: `L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6093) · [Before (L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5766)

```diff
-         case oE.he.ToggleMenu: {
+         case lk.Vd.ToggleMenu: {
```

#### 543. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5768` → after: `L6095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6095) · [Before (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5768)

```diff
-           OE.f.toggleDialog("inventory", null !== EE && void 0 !== EE ? EE : null);
+           hk.f.toggleDialog("inventory", null !== kk && void 0 !== kk ? kk : null);
```

#### 544. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5771-L5772` → after: `L6098-L6099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6098-L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6098-L6099) · [Before (L5771-L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5771-L5772)

```diff
-         case oE.he.EditBoard:
-           DE.n.DI("EditBoard", {
+         case lk.Vd.EditBoard:
+           Jk.l.Ij("EditBoard", {
```

#### 545. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5776-L5778` → after: `L6103-L6105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6103-L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6103-L6105) · [Before (L5776-L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5776-L5778)

```diff
-         case oE.he.EditCodeBlock:
-         case oE.he.ViewCodeBlock:
-           DE.n.DI("EditCodeBlock", {
+         case lk.Vd.EditCodeBlock:
+         case lk.Vd.ViewCodeBlock:
+           Jk.l.Ij("EditCodeBlock", {
```

#### 546. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5780` → after: `L6107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6107) · [Before (L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5780)

```diff
-             canChangePos: EE === oE.he.EditCodeBlock,
+             canChangePos: kk === lk.Vd.EditCodeBlock,
```

#### 547. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5784-L5785` → after: `L6111-L6112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6111-L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6111-L6112) · [Before (L5784-L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5784-L5785)

```diff
-         case oE.he.EditCustomLobbyBlock:
-           DE.n.DI("EditCustomLobbyBlock", {
+         case lk.Vd.EditCustomLobbyBlock:
+           Jk.l.Ij("EditCustomLobbyBlock", {
```

#### 548. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5789-L5790` → after: `L6116-L6117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6116-L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6116-L6117) · [Before (L5789-L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5789-L5790)

```diff
-         case oE.he.OpenIronChest:
-           DE.n.DI("OpenIronChest", {
+         case lk.Vd.OpenIronChest:
+           Jk.l.Ij("OpenIronChest", {
```

#### 549. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5794-L5795` → after: `L6121-L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6121-L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6121-L6122) · [Before (L5794-L5795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5794-L5795)

```diff
-         case oE.he.EditNameTag:
-           DE.n.DI("EditNameTag", null !== (qE = null === (CE = pE.held()) || void 0 === CE || null === (IE = CE.attributes.customAttributes) || void 0 === IE ? void 0 : IE.text) && void 0 !== qE ? qE : "");
+         case lk.Vd.EditNameTag:
+           Jk.l.Ij("EditNameTag", null !== (dk = null === (Zk = ck.held()) || void 0 === Zk || null === (jk = Zk.attributes.customAttributes) || void 0 === jk ? void 0 : jk.text) && void 0 !== dk ? dk : "");
```

#### 550. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5797-L5798` → after: `L6124-L6125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6124-L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6124-L6125) · [Before (L5797-L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5797-L5798)

```diff
-         case oE.he.EditBook: {
-           var cE, LE, ME;
+         case lk.Vd.EditBook: {
+           var Mk, nk, ek;
```

#### 551. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5800-L5802` → after: `L6127-L6129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6127-L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6127-L6129) · [Before (L5800-L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5800-L5802)

```diff
-           DE.n.DI("EditBook", {
-             pages: (0, Xl.U)(null === EE || void 0 === EE || null === (LE = EE.customAttributes) || void 0 === LE ? void 0 : LE.pages),
-             title: null !== (ME = null === EE || void 0 === EE ? void 0 : EE.customDisplayName) && void 0 !== ME ? ME : "Title",
+           Jk.l.Ij("EditBook", {
+             pages: (0, Hx.W)(null === kk || void 0 === kk || null === (nk = kk.customAttributes) || void 0 === nk ? void 0 : nk.pages),
+             title: null !== (ek = null === kk || void 0 === kk ? void 0 : kk.customDisplayName) && void 0 !== ek ? ek : "Title",
```

#### 552. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5807` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6134) · [Before (L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5807)

```diff
-         case oE.he.CantChangeBlock:
+         case lk.Vd.CantChangeBlock:
```

#### 553. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5811-L5812` → after: `L6138-L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6138-L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6138-L6139) · [Before (L5811-L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5811-L5812)

```diff
-               OE = EE ? XE : uE;
-             (mE.getClientOption("canChange") || OE || "You cannot modify this block" !== XE) && DE.n.DI("showBottomMessage", {
+               hk = kk ? Gk : Qk;
+             (mk.getClientOption("canChange") || hk || "You cannot modify this block" !== Gk) && Jk.l.Ij("showBottomMessage", {
```

#### 554. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5818-L5819` → after: `L6145-L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6145-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6145-L6146) · [Before (L5818-L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5818-L5819)

```diff
-         case oE.he.MiddleBarStart:
-           DE.n.DI("middleScreenBarInitiate", {
+         case lk.Vd.MiddleBarStart:
+           Jk.l.Ij("middleScreenBarInitiate", {
```

#### 555. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5821` → after: `L6148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6148) · [Before (L5821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5821)

```diff
-             aE: 1 === XE[0],
+             IQ: 1 === Gk[0],
```

#### 556. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5825-L5826` → after: `L6152-L6153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6152-L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6152-L6153) · [Before (L5825-L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5825-L5826)

```diff
-         case oE.he.MiddleBarStop:
-           DE.n.DI("middleScreenBarRemove");
+         case lk.Vd.MiddleBarStop:
+           Jk.l.Ij("middleScreenBarRemove");
```

#### 557. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5828-L5830` → after: `L6155-L6157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6155-L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6155-L6157) · [Before (L5828-L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5828-L5830)

```diff
-         case oE.he.Hitmarker:
-           DE.n.DI("localGunHitmarker", {
-             Lp: 1 === mE
+         case lk.Vd.Hitmarker:
+           Jk.l.Ij("localGunHitmarker", {
+             Im: 1 === mk
```

#### 558. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5833-L5834` → after: `L6160-L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6160-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6160-L6161) · [Before (L5833-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5833-L5834)

```diff
-         case oE.he.ShotsLeft:
-           DE.n.DI("localPlayerNewShotsLeft", uE);
+         case lk.Vd.ShotsLeft:
+           Jk.l.Ij("localPlayerNewShotsLeft", Qk);
```

#### 559. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5836-L5837` → after: `L6163-L6164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6163-L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6163-L6164) · [Before (L5836-L5837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5836-L5837)

```diff
-         case oE.he.AimingOverlay:
-           DE.n.DI("aimingOverlay", 3 === (3 & mE) ? "sniper" : "none");
+         case lk.Vd.AimingOverlay:
+           Jk.l.Ij("aimingOverlay", 3 === (3 & mk) ? "sniper" : "none");
```

#### 560. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5839-L5840` → after: `L6166-L6167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6166-L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6166-L6167) · [Before (L5839-L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5839-L5840)

```diff
-         case oE.he.BottomMessage:
-           DE.n.DI("showBottomMessage", JSON.parse(UE()));
+         case lk.Vd.BottomMessage:
+           Jk.l.Ij("showBottomMessage", JSON.parse(Hk()));
```

#### 561. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5842-L5843` → after: `L6169-L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6169-L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6169-L6170) · [Before (L5842-L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5842-L5843)

```diff
-         case oE.he.Crosshair:
-           pE.inaccuracy = (0, zX.c)(uE), (0, ul.c)().crosshairAccuracy(pE.inaccuracy);
+         case lk.Vd.Crosshair:
+           ck.inaccuracy = (0, IG.b)(Qk), (0, Jx.b)().crosshairAccuracy(ck.inaccuracy);
```

#### 562. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5845` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6172) · [Before (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5845)

```diff
-         case oE.he.ChargeStage:
+         case lk.Vd.ChargeStage:
```

#### 563. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5847-L5848` → after: `L6174-L6175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6174-L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6174-L6175) · [Before (L5847-L5848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5847-L5848)

```diff
-         case oE.he.EmoteWheelClose:
-           DE.n.DI("requestEmoteWheelClose");
+         case lk.Vd.EmoteWheelClose:
+           Jk.l.Ij("requestEmoteWheelClose");
```

#### 564. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5850-L5851` → after: `L6177-L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6177-L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6177-L6178) · [Before (L5850-L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5850-L5851)

```diff
-         case oE.he.BlockMined:
-           DE.n.DI("localBlockMined");
+         case lk.Vd.BlockMined:
+           Jk.l.Ij("localBlockMined");
```

#### 565. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5854` → after: `L6181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6181) · [Before (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5854)

```diff
-           throw new PE.c(`UiEvent of no kind: what ${EE}`)
+           throw new gk.e(`UiEvent of no kind: what ${kk}`)
```

#### 566. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5861` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6188) · [Before (L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5861)

```diff
-       const uE = null !== (XE = mE.customAttributes) && void 0 !== XE ? XE : {};
+       const Qk = null !== (Gk = mk.customAttributes) && void 0 !== Gk ? Gk : {};
```

#### 567. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5863` → after: `L6190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6190) · [Before (L5863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5863)

```diff
-       "Gun" === (null === EE || void 0 === EE ? void 0 : EE.type) && (uE.shotsLeft = null !== (OE = null !== (pE = uE.shotsLeft) && void 0 !== pE ? pE : null === (lE = uE.gunStats) || void 0 === lE ? void 0 : lE.clipSize) && void 0 !== OE ? OE : EE.clipSize);
+       "Gun" === (null === kk || void 0 === kk ? void 0 : kk.type) && (Qk.shotsLeft = null !== (hk = null !== (ck = Qk.shotsLeft) && void 0 !== ck ? ck : null === (xk = Qk.gunStats) || void 0 === xk ? void 0 : xk.clipSize) && void 0 !== hk ? hk : kk.clipSize);
```

#### 568. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5883-L5884` → after: `L6210-L6211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6210-L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6210-L6211) · [Before (L5883-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5883-L5884)

```diff
-           if ("string" !== typeof mE) uE.enchantmentData[IE].icon = null !== (UE = null === mE || void 0 === mE || null === (DE = mE.toString) || void 0 === DE ? void 0 : DE.call(mE)) && void 0 !== UE ? UE : void 0;
-           if ("string" !== typeof XE) uE.enchantmentData[IE].description = null !== (qE = null === XE || void 0 === XE || null === (CE = XE.toString) || void 0 === CE ? void 0 : CE.call(XE)) && void 0 !== qE ? qE : void 0
+           if ("string" !== typeof mk) Qk.enchantmentData[jk].icon = null !== (Hk = null === mk || void 0 === mk || null === (Jk = mk.toString) || void 0 === Jk ? void 0 : Jk.call(mk)) && void 0 !== Hk ? Hk : void 0;
+           if ("string" !== typeof Gk) Qk.enchantmentData[jk].description = null !== (dk = null === Gk || void 0 === Gk || null === (Zk = Gk.toString) || void 0 === Zk ? void 0 : Zk.call(Gk)) && void 0 !== dk ? dk : void 0
```

#### 569. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5888-L5892` → after: `L6215-L6219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6215-L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6215-L6219) · [Before (L5888-L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5888-L5892)

```diff
-     var ll = XE(38819),
-       Ul = XE(2669),
-       Dl = XE(42052),
-       ql = XE(38848),
-       Cl = XE(7832);
+     var jx = Gk(39117),
+       Mx = Gk(2612),
+       nx = Gk(42455),
+       ex = Gk(39146),
+       Xx = Gk(7773);
```

#### 570. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5917` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6244) · [Before (L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5917)

```diff
-       const pE = () => (XE = (0, Ul.k)(XE, mE()), XE);
+       const ck = () => (Gk = (0, Mx.p)(Gk, mk()), Gk);
```

#### 571. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5925` → after: `L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6252) · [Before (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5925)

```diff
-           return null !== uE && lE.push((0, Ul.n)((EE => {
+           return null !== Qk && xk.push((0, Mx.s)((kk => {
```

#### 572. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5970` → after: `L6297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6297) · [Before (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5970)

```diff
-             displayName: null !== (uE = CE.attributes.customDisplayName) && void 0 !== uE ? uE : mE.getDisplayName(IE),
+             displayName: null !== (Qk = Zk.attributes.customDisplayName) && void 0 !== Qk ? Qk : mk.getDisplayName(jk),
```

#### 573. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5972` → after: `L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6299) · [Before (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5972)

```diff
-             clipSize: null !== (OE = null !== (pE = null === (lE = CE.attributes.customAttributes) || void 0 === lE || null === (UE = lE.gunStats) || void 0 === UE ? void 0 : UE.clipSize) && void 0 !== pE ? pE : null === (DE = mE.getGunStats(IE)) || void 0 === DE ? void 0 : DE.cl … [truncated]
+             clipSize: null !== (hk = null !== (ck = null === (xk = Zk.attributes.customAttributes) || void 0 === xk || null === (Hk = xk.gunStats) || void 0 === Hk ? void 0 : Hk.clipSize) && void 0 !== ck ? ck : null === (Jk = mk.getGunStats(jk)) || void 0 === Jk ? void 0 : Jk.cl … [truncated]
```

#### 574. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6004` → after: `L6331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6331) · [Before (L6004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6004)

```diff
-               const cE = EE.craftingView(XE.station, IE, null !== (UE = null === (DE = XE.recipe) || void 0 === DE ? void 0 : DE.nC) && void 0 !== UE ? UE : 0);
+               const Mk = kk.craftingView(Gk.station, jk, null !== (Hk = null === (Jk = Gk.recipe) || void 0 === Jk ? void 0 : Jk.XH) && void 0 !== Hk ? Hk : 0);
```

#### 575. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6011` → after: `L6338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6338) · [Before (L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6011)

```diff
-                     let XE = oE.kb.BYTES;
+                     let Gk = lk.mb.BYTES;
```

#### 576. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6013` → after: `L6340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6340) · [Before (L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6013)

```diff
-                     for (let OE = oE.kb.recipes(EE, 0); OE > 0; OE--) {
+                     for (let hk = lk.mb.recipes(kk, 0); hk > 0; hk--) {
```

#### 577. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6017` → after: `L6344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6344) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6017)

```diff
-                           nC: oE.eb.recipe(EE, XE),
+                           XH: lk.eb.recipe(kk, Gk),
```

#### 578. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6020-L6021` → after: `L6347-L6348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6347-L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6347-L6348) · [Before (L6020-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6020-L6021)

```diff
-                           haveIngredients: 0 !== (OE & oE.ab.HaveIngredients),
-                           listed: 0 !== (OE & oE.ab.Listed)
+                           haveIngredients: 0 !== (hk & lk.db.HaveIngredients),
+                           listed: 0 !== (hk & lk.db.Listed)
```

#### 579. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6044-L6045` → after: `L6371-L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6371-L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6371-L6372) · [Before (L6044-L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6044-L6045)

```diff
-                 const UE = oE.kb.flags(EE, 0);
-                 if (null === XE.recipe || 0 === (UE & oE.gb.Detail)) return {
+                 const Hk = lk.mb.flags(kk, 0);
+                 if (null === Gk.recipe || 0 === (Hk & lk.ib.Detail)) return {
```

#### 580. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6052-L6056` → after: `L6379-L6383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6379-L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6379-L6383) · [Before (L6052-L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6052-L6056)

```diff
-                 for (let cE = oE.kb.ingredients(EE, 0); cE > 0; cE--) {
-                   const XE = oE.Z.item(EE, lE),
-                     uE = oE.Z.from(EE, lE),
-                     OE = oE.Z.amount(EE, lE);
-                   lE += oE.Z.BYTES;
+                 for (let Mk = lk.mb.ingredients(kk, 0); Mk > 0; Mk--) {
+                   const Gk = lk.$.item(kk, xk),
+                     Qk = lk.$.from(kk, xk),
+                     hk = lk.$.amount(kk, xk);
+                   xk += lk.$.BYTES;
```

#### 581. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6064` → after: `L6391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6391) · [Before (L6064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6064)

```diff
-                   nC: IE
+                   XH: jk
```

#### 582. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6071-L6073` → after: `L6398-L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6398-L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6398-L6400) · [Before (L6071-L6073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6071-L6073)

```diff
-                     nC: IE,
-                     craftAllTimes: oE.kb.craftAllTimes(EE, 0),
-                     roomForOne: 0 !== (UE & oE.gb.RoomForOne),
+                     XH: jk,
+                     craftAllTimes: lk.mb.craftAllTimes(kk, 0),
+                     roomForOne: 0 !== (Hk & lk.ib.RoomForOne),
```

#### 583. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6096` → after: `L6423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6423) · [Before (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6096)

```diff
-             for (let mE = 0; mE < oE.Bd; mE++) uE.push(Al(EE.slot(mE)));
+             for (let mk = 0; mk < lk.rd; mk++) Qk.push(Cx(kk.slot(mk)));
```

#### 584. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6106-L6107` → after: `L6433-L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6433-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6433-L6434) · [Before (L6106-L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6106-L6107)

```diff
-             if (XE > oE.Bd) {
-               for (let mE = oE.Bd; mE < XE; mE++) UE.push(Al(EE.slot(mE)));
+             if (Gk > lk.rd) {
+               for (let mk = lk.rd; mk < Gk; mk++) Hk.push(Cx(kk.slot(mk)));
```

#### 585. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6110-L6111` → after: `L6437-L6438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6437-L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6437-L6438) · [Before (L6110-L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6110-L6111)

```diff
-                 pos: [...EE.Km],
-                 numSlots: XE - oE.Bd,
+                 pos: [...kk.am],
+                 numSlots: Gk - lk.rd,
```

#### 586. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6123` → after: `L6450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6450) · [Before (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6123)

```diff
-           }), (0, Ul.f)("creative")),
+           }), (0, Mx.k)("creative")),
```

#### 587. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6133` → after: `L6460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6460) · [Before (L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6133)

```diff
-           }), (0, Ul.e)("DisplayName", "GunStats")),
+           }), (0, Mx.g)("DisplayName", "GunStats")),
```

#### 588. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6156-L6163` → after: `L6483-L6490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6483-L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6483-L6490) · [Before (L6156-L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6156-L6163)

```diff
-           hotbarSlotRequested: (0, Ul.c)("setSelectedInventorySlotI"),
-           hotbarScrolled: (0, Ul.c)("ScrollInventorySlot"),
-           numberKeyPressed: (0, Ul.c)("numkeyPressed"),
-           inventoryDropRequested: (0, Ul.c)("DropInvenItem"),
-           chestToggled: (0, Ul.c)("chestToggleFromServer"),
-           chestRefreshed: (0, Ul.c)("chestRefreshedFromServer", yl),
-           inventorySynced: (0, Ul.c)("syncedInvenFromServer", yl),
-           enchantingTableOpened: (0, Ul.c)("enchantingTable", (EE => {
+           hotbarSlotRequested: (0, Mx.d)("setSelectedInventorySlotI"),
+           hotbarScrolled: (0, Mx.d)("ScrollInventorySlot"),
+           numberKeyPressed: (0, Mx.d)("numkeyPressed"),
+           inventoryDropRequested: (0, Mx.d)("DropInvenItem"),
+           chestToggled: (0, Mx.d)("chestToggleFromServer"),
+           chestRefreshed: (0, Mx.d)("chestRefreshedFromServer", ix),
+           inventorySynced: (0, Mx.d)("syncedInvenFromServer", ix),
+           enchantingTableOpened: (0, Mx.d)("enchantingTable", (kk => {
```

#### 589. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6166` → after: `L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6493) · [Before (L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6166)

```diff
-               TD: uE
+               vH: Qk
```

#### 590. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6211` → after: `L6538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6538) · [Before (L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6211)

```diff
-             EE.closeChest(), EE.flush(uE), DE.n.DI("chestClosedByPlayer")
+             kk.closeChest(), kk.flush(Qk), Jk.l.Ij("chestClosedByPlayer")
```

#### 591. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6219` → after: `L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6546) · [Before (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6219)

```diff
-               nC: uE,
+               XH: Qk,
```

#### 592. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6249` → after: `L6576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6576) · [Before (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6249)

```diff
-               if (!OE || !mE.getClientOption("canCraft") || !(0, ll.i)(uE) || (0, ll.h)(OE.attributes)) return Tl;
+               if (!hk || !mk.getClientOption("canCraft") || !(0, jx.o)(Qk) || (0, jx.k)(hk.attributes)) return Lx;
```

#### 593. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6253` → after: `L6580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6580) · [Before (L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6253)

```diff
-               for (let UE = 0; UE < Dl.c; UE++) {
+               for (let Hk = 0; Hk < nx.d; Hk++) {
```

#### 594. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6261` → after: `L6588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6588) · [Before (L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6261)

```diff
-                 } = (0, ll.b)(uE, UE);
+                 } = (0, jx.d)(Qk, Hk);
```

#### 595. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6295-L6296` → after: `L6622-L6623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6622-L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6622-L6623) · [Before (L6295-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6295-L6296)

```diff
-       let mE = oE.kb.BYTES;
-       for (let XE = oE.kb.recipes(EE, 0); XE > 0; XE--) mE = hl(EE, mE);
+       let mk = lk.mb.BYTES;
+       for (let Gk = lk.mb.recipes(kk, 0); Gk > 0; Gk--) mk = vx(kk, mk);
```

#### 596. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6303-L6304` → after: `L6630-L6631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6630-L6631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6630-L6631) · [Before (L6303-L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6303-L6304)

```diff
-         const uE = oE.fb.items(EE, mE);
-         null === XE || void 0 === XE || XE(uE, mE + oE.fb.BYTES, oE.fb.amount(EE, mE)), mE += oE.fb.BYTES + 2 * uE
+         const Qk = lk.hb.items(kk, mk);
+         null === Gk || void 0 === Gk || Gk(Qk, mk + lk.hb.BYTES, lk.hb.amount(kk, mk)), mk += lk.hb.BYTES + 2 * Qk
```

#### 597. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6311` → after: `L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6638) · [Before (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6311)

```diff
-           TY: 0,
+           CB: 0,
```

#### 598. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6314` → after: `L6641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6641) · [Before (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6314)

```diff
-           GK: [0, 0, 0]
+           iD: [0, 0, 0]
```

#### 599. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6330-L6331` → after: `L6657-L6658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6657-L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6657-L6658) · [Before (L6330-L6331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6330-L6331)

```diff
-         if (this.refreshTarget(), this.isBreaking = 0 !== (oE.s.playerFlags(EE, 0) & oE.Qd.Breaking) && oE.s.breakingProgress(EE, 0) >= 0, this.isBreaking)
-           for (let mE = 0; mE < 3; mE++) this.breaking[mE] = oE.s.breakingPos(EE, 0, mE)
+         if (this.refreshTarget(), this.isBreaking = 0 !== (lk.r.playerFlags(kk, 0) & lk.Dd.Breaking) && lk.r.breakingProgress(kk, 0) >= 0, this.isBreaking)
+           for (let mk = 0; mk < 3; mk++) this.breaking[mk] = lk.r.breakingPos(kk, 0, mk)
```

#### 600. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6335-L6336` → after: `L6662-L6663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6662-L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6662-L6663) · [Before (L6335-L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6335-L6336)

```diff
-           mE = oE.s.targetBlockId(EE, 0);
-         if (this.hasTarget = mE !== oE.jd, this.hasTarget) {
+           mk = lk.r.targetBlockId(kk, 0);
+         if (this.hasTarget = mk !== lk.bd, this.hasTarget) {
```

#### 601. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6338-L6339` → after: `L6665-L6666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6665-L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6665-L6666) · [Before (L6338-L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6338-L6339)

```diff
-           XE.TY = mE;
-           for (let mE = 0; mE < 3; mE++) XE.position[mE] = oE.s.targetBlock(EE, 0, mE), XE.normal[mE] = oE.s.targetNormal(EE, 0, mE), XE.GK[mE] = oE.s.targetAdjacent(EE, 0, mE)
+           Gk.CB = mk;
+           for (let mk = 0; mk < 3; mk++) Gk.position[mk] = lk.r.targetBlock(kk, 0, mk), Gk.normal[mk] = lk.r.targetNormal(kk, 0, mk), Gk.iD[mk] = lk.r.targetAdjacent(kk, 0, mk)
```

#### 602. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6347-L6350` → after: `L6674-L6677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6674-L6677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6674-L6677) · [Before (L6347-L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6347-L6350)

```diff
-     var zl = XE(43562),
-       Ql = XE(43546),
-       Sl = XE(41596),
-       il = XE(38456);
+     var ux = Gk(44008),
+       Dx = Gk(43995),
+       ax = Gk(41974),
+       wx = Gk(38873);
```

#### 603. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6355` → after: `L6682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6682) · [Before (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6355)

```diff
-         this.game = new il.b, this.client = new il.b, this.held = 0, this.movesFly = null
+         this.game = new wx.c, this.client = new wx.c, this.held = 0, this.movesFly = null
```

#### 604. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6369` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6696) · [Before (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6369)

```diff
-         this.game = new il.b, this.movesFly = null
+         this.game = new wx.c, this.movesFly = null
```

#### 605. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6375` → after: `L6702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6702) · [Before (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6375)

```diff
-         return (this.game._getTotalBooleanVal() ? sl : 0) | (this.client._getTotalBooleanVal() ? Rl : 0)
+         return (this.game._getTotalBooleanVal() ? Ex : 0) | (this.client._getTotalBooleanVal() ? Yx : 0)
```

#### 606. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6383-L6384` → after: `L6710-L6711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6710-L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6710-L6711) · [Before (L6383-L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6383-L6384)

```diff
-         let uE = oE.Sb.Keep;
-         return null !== XE && (uE = XE ? oE.Sb.On : oE.Sb.Off), !(!EE || !(0, oE.Be)(EE, 0, uE, mE, XE ? 1 : 0)) && (this.held = mE, this.movesFly = null, !0)
+         let Qk = lk.Yb.Keep;
+         return null !== Gk && (Qk = Gk ? lk.Yb.On : lk.Yb.Off), !(!kk || !(0, lk.qe)(kk, 0, Qk, mk, Gk ? 1 : 0)) && (this.held = mk, this.movesFly = null, !0)
```

#### 607. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6387` → after: `L6714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6714) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6387)

```diff
-     var fl = XE(43756);
+     var Kx = Gk(44192);
```

#### 608. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6392` → after: `L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6719) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6392)

```diff
-           x: qE.e,
+           x: dk.c,
```

#### 609. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6400` → after: `L6727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6727) · [Before (L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6400)

```diff
-           mE = oE.s.viewProj;
+           mk = lk.r.viewProj;
```

#### 610. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6408` → after: `L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6735) · [Before (L6408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6408)

```diff
-         for (let XE = 0; XE < 3; XE++) mE[XE] = oE.s.eye(EE, 0, XE);
+         for (let Gk = 0; Gk < 3; Gk++) mk[Gk] = lk.r.eye(kk, 0, Gk);
```

#### 611. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6413` → after: `L6740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6740) · [Before (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6413)

```diff
-           mE = oE.s.viewProj,
+           mk = lk.r.viewProj,
```

#### 612. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6424` → after: `L6751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6751) · [Before (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6424)

```diff
-         return oE.s.heading(this.api.apiView, 0)
+         return lk.r.heading(this.api.apiView, 0)
```

#### 613. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6427` → after: `L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6754) · [Before (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6427)

```diff
-         return oE.s.pitch(this.api.apiView, 0)
+         return lk.r.pitch(this.api.apiView, 0)
```

#### 614. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6430` → after: `L6757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6757) · [Before (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6430)

```diff
-         return oE.s.tanHalfFovX(this.api.apiView, 0)
+         return lk.r.tanHalfFovX(this.api.apiView, 0)
```

#### 615. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6433` → after: `L6760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6760) · [Before (L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6433)

```diff
-         return oE.s.tanHalfFovY(this.api.apiView, 0)
+         return lk.r.tanHalfFovY(this.api.apiView, 0)
```

#### 616. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6456-L6458` → after: `L6783-L6785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6783-L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6783-L6785) · [Before (L6456-L6458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6456-L6458)

```diff
-           DE = oE.s.viewProj,
-           qE = lE > 0 ? XE / lE : 0,
-           CE = lE > 0 ? -uE / lE : 0,
+           Jk = lk.r.viewProj,
+           dk = xk > 0 ? Gk / xk : 0,
+           Zk = xk > 0 ? -Qk / xk : 0,
```

#### 617. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6485` → after: `L6812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6812) · [Before (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6485)

```diff
-         mE && (0, fl.e)();
+         mk && (0, Kx.c)();
```

#### 618. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6487-L6490` → after: `L6814-L6817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6814-L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6814-L6817) · [Before (L6487-L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6487-L6490)

```diff
-           uE = EE[0] - oE.s.origin(XE, 0, 0),
-           OE = EE[1] - oE.s.origin(XE, 0, 1),
-           pE = EE[2] - oE.s.origin(XE, 0, 2),
-           lE = oE.s.viewProj;
+           Qk = kk[0] - lk.r.origin(Gk, 0, 0),
+           hk = kk[1] - lk.r.origin(Gk, 0, 1),
+           ck = kk[2] - lk.r.origin(Gk, 0, 2),
+           xk = lk.r.viewProj;
```

#### 619. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6494` → after: `L6821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6821) · [Before (L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6494)

```diff
-         return (0, qE.i)(EE, mE, this.screenBandPct.x, this.screenBandPct.y)
+         return (0, dk.d)(kk, mk, this.screenBandPct.x, this.screenBandPct.y)
```

#### 620. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6497` → after: `L6824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6824) · [Before (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6497)

```diff
-     var gl = XE(7861);
+     var tx = Gk(7801);
```

#### 621. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6499` → after: `L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6826) · [Before (L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6499)

```diff
-       xl = new Uint8Array(oE.M * oE.K);
+       Nx = new Uint8Array(lk.Q * lk.N);
```

#### 622. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6512-L6513` → after: `L6839-L6840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6839-L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6839-L6840) · [Before (L6512-L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6512-L6513)

```diff
-         const mE = new Uint8Array(oE.M),
-           XE = new Uint8Array(oE.M);
+         const mk = new Uint8Array(lk.Q),
+           Gk = new Uint8Array(lk.Q);
```

#### 623. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6521` → after: `L6848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6848) · [Before (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6521)

```diff
-           if (uE === oE.M) break;
+           if (Qk === lk.Q) break;
```

#### 624. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6525` → after: `L6852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6852) · [Before (L6525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6525)

```diff
-           } = Wl.encodeInto(pE, xl.subarray(OE, OE + oE.K));
+           } = Bx.encodeInto(ck, Nx.subarray(hk, hk + lk.N));
```

#### 625. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6527-L6528` → after: `L6854-L6855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6854-L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6854-L6855) · [Before (L6527-L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6527-L6528)

```diff
-           const DE = gl.k[lE];
-           mE[uE] = "number" === typeof DE ? DE : 0, XE[uE] = UE, uE++, OE += UE
+           const Jk = tx.i[xk];
+           mk[Qk] = "number" === typeof Jk ? Jk : 0, Gk[Qk] = Hk, Qk++, hk += Hk
```

#### 626. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6530` → after: `L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6857) · [Before (L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6530)

```diff
-         this.held = (0, oE.qe)(EE, 0, uE, mE, XE, xl.subarray(0, OE))
+         this.held = (0, lk.ce)(kk, 0, Qk, mk, Gk, Nx.subarray(0, hk))
```

#### 627. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6536-L6537` → after: `L6863-L6864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6863-L6864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6863-L6864) · [Before (L6536-L6537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6536-L6537)

```diff
-       return uE.length <= oE.K && function(EE, mE, XE, uE) {
-         return (0, dO.c)(), (0, oE.Nf)(EE, mE, XE, uE)
+       return Qk.length <= lk.N && function(kk, mk, Gk, Qk) {
+         return (0, Qc.c)(), (0, lk.rf)(kk, mk, Gk, Qk)
```

#### 628. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6552-L6554` → after: `L6879-L6881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6879-L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6879-L6881) · [Before (L6552-L6554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6552-L6554)

```diff
-         off: oE.Sd.Off,
-         key: oE.Sd.Key,
-         touch: oE.Sd.Touch
+         off: lk.Gd.Off,
+         key: lk.Gd.Key,
+         touch: lk.Gd.Touch
```
