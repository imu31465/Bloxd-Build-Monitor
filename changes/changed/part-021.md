# Changed — Bundle Modifications Report (Part 021 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `21 / 93` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 24. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L652-L655` → after: `L306-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L306-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L306-L353) · [Before (L652-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L652-L655)

```diff
-         this.pending.clear(), this.lastSentAt = Date.now();
-         const QZ = ++this.sends;
-         for (const {
-             JZ: sZ
+         return Yk
+       }
+       drawCodewords(kk) {
+         if (kk.length !== Math.floor(bk(this.version) / 8)) throw new RangeError("Invalid argument");
+         let ek = 0;
+         for (let Ck = this.size - 1; Ck >= 1; Ck -= 2) {
+           6 === Ck && (Ck = 5);
+           for (let Xk = 0; Xk < this.size; Xk++)
+             for (let Sk = 0; Sk < 2; Sk++) {
+               const Tk = Ck - Sk,
+                 wk = 0 === (Ck + 1 & 2) ? this.size - 1 - Xk : Xk;
+               !this.types[wk][Tk] && ek < 8 * kk.length && (this.modules[wk][Tk] = xk(kk[ek >>> 3], 7 - (7 & ek)), ek++)
+             }
+         }
+       }
+       applyMask(kk) {
+ ... (32 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L675-L676` → after: `L356-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L356-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L356-L395) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L675-L676)

```diff
-       get sendCount() {
-         return this.sends
+       getPenaltyScore() {
+         let kk = 0;
+         for (let Xk = 0; Xk < this.size; Xk++) {
+           let ek = !1,
+             Ck = 0;
+           const Sk = [0, 0, 0, 0, 0, 0, 0];
+           for (let Tk = 0; Tk < this.size; Tk++) this.modules[Xk][Tk] === ek ? (Ck++, 5 === Ck ? kk += 3 : Ck > 5 && kk++) : (this.finderPenaltyAddHistory(Ck, Sk), ek || (kk += 40 * this.finderPenaltyCountPatterns(Sk)), ek = this.modules[Xk][Tk], Ck = 1);
+           kk += 40 * this.finderPenaltyTerminateAndCount(ek, Ck, Sk)
+         }
+         for (let Xk = 0; Xk < this.size; Xk++) {
+           let ek = !1,
+             Ck = 0;
+           const Sk = [0, 0, 0, 0, 0, 0, 0];
+           for (let Tk = 0; Tk < this.size; Tk++) this.modules[Tk][Xk] === ek ? (Ck++, 5 === Ck ? kk += 3 : Ck > 5 && kk++) : (this.finderPenaltyAddHistory(Ck, Sk), ek || (kk += 40 * this.finderPenaltyCountPatterns(Sk)), ek = this.modules[Tk][Xk], Ck = 1);
+           kk += 40 * this.finderPenaltyTerminateAndCount(ek, Ck, Sk)
+         }
+ ... (24 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L678-L679` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L397-L398) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L678-L679)

```diff
-       failedSince(ZZ) {
-         return [...this.unsaved.values()].some((fZ => fZ > ZZ))
+       finderPenaltyTerminateAndCount(kk, ek, Ck) {
+         return kk && (this.finderPenaltyAddHistory(ek, Ck), ek = 0), ek += this.size, this.finderPenaltyAddHistory(ek, Ck), this.finderPenaltyCountPatterns(Ck)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L681-L684` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L400-L401) · [Before (L681-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L681-L684)

```diff
-       whenSaved() {
-         return null === this.timer ? this.inFlight : new Promise((ZZ => {
-           this.heldWaiters.push(ZZ)
-         }))
+       finderPenaltyAddHistory(kk, ek) {
+         0 === ek[0] && (kk += this.size), ek.pop(), ek.unshift(kk)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L686` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L403) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L686)

```diff
-     };
+     }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L688-L694` → after: `L405-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L405-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L405-L419) · [Before (L688-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L688-L694)

```diff
-     function pZ() {
-       const ZZ = GZ.sendCount;
-       return {
-         whenSaved: async () => {
-           const fZ = await GZ.whenSaved();
-           return GZ.failedSince(ZZ) ? "failed" : fZ ? "saved" : "unsaved"
-         }
+     function Pk(kk, ek, Ck) {
+       if (ek < 0 || ek > 31 || kk >>> ek !== 0) throw new RangeError("Value out of range");
+       for (let Xk = ek - 1; Xk >= 0; Xk--) Ck.push(kk >>> Xk & 1)
+     }
+ 
+     function xk(kk, ek) {
+       return 0 !== (kk >>> ek & 1)
+     }
+     class ck {
+       constructor(kk, ek, Ck) {
+         if (this.mode = kk, this.numChars = ek, this.bitData = Ck, ek < 0) throw new RangeError("Invalid argument");
+         this.bitData = Ck.slice()
+       }
+       getData() {
+         return this.bitData.slice()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L699-L705` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L427) · [Before (L699-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L699-L705)

```diff
-       for (const [QZ, aZ] of fZ) ZZ.setPlayerCosmetics(QZ, aZ);
-       if (null === aZ.gameBridge.latest("connectedGame").websocketUrl) GZ.save(ZZ, fZ);
-       else
-         for (const [QZ, sZ] of fZ) aZ.gameBridge.send("updateMyCosmetic", {
-           JZ: QZ,
-           cZ: sZ
-         })
+       return kk[Math.floor((ek + 7) / 17) + 1]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L728` → after: `L431-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L431-L433) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L728)

```diff
-       return rZ[ZZ]
+       const ek = [];
+       for (const Ck of kk) Pk(Ck, 8, ek);
+       return new ck(Uk, kk.length, ek)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L732` → after: `L437-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L437-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L437-L443) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L732)

```diff
-       return (0, yZ.d)(ZZ) ? "outdated" : ZZ instanceof aZ.e ? 429 === ZZ.httpCode ? "busy" : "server" : "offline"
+       if (!fk(kk)) throw new RangeError("String contains non-numeric characters");
+       const ek = [];
+       for (let Ck = 0; Ck < kk.length;) {
+         const Xk = Math.min(kk.length - Ck, 3);
+         Pk(Number.parseInt(kk.substring(Ck, Ck + Xk), 10), 3 * Xk + 1, ek), Ck += Xk
+       }
+       return new ck(Ak, kk.length, ek)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L735-L741` → after: `L446-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L446-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L446-L454) · [Before (L735-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L735-L741)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       return (0, pZ.postJsonWithMetricsCookiesAndJsonResponse)(`${GZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
-         retries: 3
-       }, ZZ.getMetricsCookies()).catch((ZZ => (console.error("Bad response from the server when trying to change name:", fZ, ZZ), {
-         outcome: "failed",
-         failure: gZ(ZZ)
-       })))
+     function nk(kk) {
+       if (!Zk(kk)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
+       const ek = [];
+       let Ck;
+       for (Ck = 0; Ck + 2 <= kk.length; Ck += 2) {
+         let Xk = 45 * Yk.indexOf(kk.charAt(Ck));
+         Xk += Yk.indexOf(kk.charAt(Ck + 1)), Pk(Xk, 11, ek)
+       }
+       return Ck < kk.length && Pk(Yk.indexOf(kk.charAt(Ck)), 6, ek), new ck(yk, kk.length, ek)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L745` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L458) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L745)

```diff
-       return "outcome" in ZZ && "failed" === ZZ.outcome
+       return Gk.test(kk)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L749-L751` → after: `L462-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L462-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L462-L470) · [Before (L749-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L749-L751)

```diff
-       return console.error("Error when trying to get with new name from DB", ZZ), {
-         outcome: "refused",
-         message: ZZ
+       return Vk.test(kk)
+     }
+ 
+     function ak(kk, ek) {
+       let Ck = 0;
+       for (const Xk of kk) {
+         const kk = Rk(Xk.mode, ek);
+         if (Xk.numChars >= 1 << kk) return Number.POSITIVE_INFINITY;
+         Ck += 4 + kk + Xk.bitData.length
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L754-L759` → after: `L474-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L474-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L474-L479) · [Before (L754-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L754-L759)

```diff
-     async function vZ(ZZ) {
-       const fZ = await IZ(ZZ, "/index/name/random", {});
-       return CZ(fZ) ? fZ : "err" in fZ ? KZ(fZ.err) : (ZZ.setPlayerName(fZ.name), {
-         outcome: "changed",
-         name: fZ.name
-       })
+ 
+     function qk(kk) {
+       kk = encodeURI(kk);
+       const ek = [];
+       for (let Ck = 0; Ck < kk.length; Ck++) "%" !== kk.charAt(Ck) ? ek.push(kk.charCodeAt(Ck)) : (ek.push(Number.parseInt(kk.substring(Ck + 1, Ck + 3), 16)), Ck += 2);
+       return ek
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L761-L770` → after: `L481-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L481-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L481-L489) · [Before (L761-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L761-L770)

```diff
-     async function uZ(ZZ, fZ) {
-       const QZ = await IZ(ZZ, "/index/name/update", {
-         name: fZ
-       });
-       return CZ(QZ) ? QZ : "err" in QZ ? KZ(QZ.err) : QZ.nameExists ? {
-         outcome: "taken"
-       } : (ZZ.setPlayerName(fZ), {
-         outcome: "changed",
-         name: fZ
-       })
+ 
+     function bk(kk) {
+       if (kk < dk || kk > uk) throw new RangeError("Version number out of range");
+       let ek = (16 * kk + 128) * kk + 64;
+       if (kk >= 2) {
+         const Ck = Math.floor(kk / 7) + 2;
+         ek -= (25 * Ck - 10) * Ck - 55, kk >= 7 && (ek -= 36)
+       }
+       return ek
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L774-L777` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L493) · [Before (L774-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L774-L777)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const aZ = 1 === fZ ? 1 : 10 ** (fZ - 1),
-         GZ = String(aZ + Math.floor(QZ() * (10 ** fZ - aZ)));
-       return `${ZZ.slice(0,sZ.k-fZ)}${GZ}`
+       return Math.floor(bk(kk) / 8) - Kk[ek[0]][kk] * Qk[ek[0]][kk]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L779-L782` → after: `L495-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L495-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L495-L497) · [Before (L779-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L779-L782)

```diff
-     const zZ = [1, 2, 3, 4];
-     async function hZ(ZZ, fZ) {
-       const QZ = await uZ(ZZ, fZ);
-       if ("taken" !== QZ.outcome) return QZ;
+ 
+     function Mk(kk, ek) {
+       const Ck = ek.map((kk => 0));
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L784-L789` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/276.js#L499-L500) · [Before (L784-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/276.js#L784-L789)

```diff
-         const QZ = qZ(fZ, aZ),
-           sZ = await uZ(ZZ, QZ);
-         if ("taken" !== sZ.outcome) return sZ
-       }
-       return {
-         outcome: "taken"
+         const kk = Xk ^ Ck.shift();
+         Ck.push(0), ek.forEach(((ek, Xk) => Ck[Xk] ^= jk(ek, kk)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L90` → after: `L4-L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4-L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L5412) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L90)

```diff
-   55017: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       CharacterCustomisationUI: () => of
-     });
-     var aZ = QZ(74),
-       sZ = QZ(4008),
-       GZ = QZ(1422),
-       pZ = QZ(1428),
-       yZ = QZ(1360),
-       rZ = QZ.n(yZ),
-       NZ = QZ(764),
-       gZ = QZ(450),
-       IZ = QZ(437),
-       CZ = QZ(481),
-       KZ = QZ(1509),
-       vZ = QZ(3348),
- ... (71 more removed lines; see GitHub link above)
+   39784: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(kk, ek, Ck) {
+               kk.exports = Ck(7588)
+             },
+             5036: function(kk, ek, Ck) {
+               Ck(1719), Ck(5677), Ck(6394), Ck(5334), Ck(6969), Ck(2021), Ck(8328), Ck(2129);
+               var Xk = Ck(1287);
+               kk.exports = Xk.Promise
+             },
+             2582: function(kk, ek, Ck) {
+               Ck(1646), Ck(6394), Ck(2004), Ck(462), Ck(8407), Ck(2429), Ck(1172), Ck(8288), Ck(1274), Ck(8201), Ck(6626), Ck(3211), Ck(9952), Ck(15), Ck(9831), Ck(7521), Ck(2972), Ck(6956), Ck(5222), Ck(2257);
+               var Xk = Ck(1287);
+ ... (5393 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L92-L105` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L5414) · [Before (L92-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L92-L105)

```diff
-             const ZZ = await pZ.userContextManager.getCurrentUserContext();
-             if (aZ = ZZ.whamm, this.unsaved.moveTo(ZZ.whamm), 0 === this.unsaved.slots.size) {
-               this.refresh();
-               break
-             }
-             const {
-               accountId: fZ,
-               data: sZ
-             } = this.getState();
-             let GZ = sZ;
-             fZ === ZZ.whamm && null !== GZ || (GZ = this.unsaved.overlay(await tZ.c.getSavedOutfits(ZZ)), this.refresh()), await tZ.c.setSavedOutfits(ZZ, GZ), this.unsaved.isFor(ZZ.whamm) && GZ.forEach(((ZZ, fZ) => {
-               const aZ = this.unsaved.slots.get(fZ);
-               void 0 === aZ || aZ === QZ.get(fZ) ? this.unsaved.before.delete(fZ) : this.unsaved.before.set(fZ, ZZ)
-             }))
+             return this || new Function("return this")()
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L107-L116` → after: `L5416-L10686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L5416-L10686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L5416-L10686) · [Before (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L107-L116)

```diff
-             if (console.error("Failed to save outfits", fZ), this.getState().accountId === aZ && [...this.unsaved.slots].every((ZZ => {
-                 let [fZ, aZ] = ZZ;
-                 return QZ.get(fZ) === aZ
-               }))) {
-               const fZ = [...QZ.values()].every(zZ.k);
-               iZ.k.showMessage({
-                 translationKey: fZ ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
-               });
-               const aZ = new Map(this.unsaved.before);
-               this.unsaved.before.clear(), this.update((ZZ => ZZ.map(((ZZ, fZ) => {
+             if ("object" == typeof window) return window
+           }
+         }(), __nested_webpack_require_223763__.o = function(kk, ek) {
+           return Object.prototype.hasOwnProperty.call(kk, ek)
+         };
+         var __nested_webpack_exports__ = {};
+         return function() {
+           __nested_webpack_require_223763__.d(__nested_webpack_exports__, {
+             default: function() {
+               return vo
+             }
+           }), __nested_webpack_require_223763__(5441), __nested_webpack_require_223763__(8765);
+           var kk = __nested_webpack_require_223763__(4296),
+             ek = __nested_webpack_require_223763__(5103),
+             Ck = {
+               one: function(kk, ek) {
+ ... (5255 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L118-L119` → after: `L10688-L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10688-L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L10688-L10731) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L118-L119)

```diff
-                 return null !== (QZ = aZ.get(fZ)) && void 0 !== QZ ? QZ : ZZ
-               })))), ZZ = !0
+                 return Ck = ek.call(this) || this, (0, wk.S1n)((0, Sk.Z)(Ck), kk, Vo, Go, wk.N8, {
+                   node: 0
+                 }), Ck
+               }
+               return (0, Tk.Z)(Ck, ek), (0, kk.Z)(Ck, [{
+                 key: "node",
+                 get: function() {
+                   return this.$$.ctx[0]
+                 },
+                 set: function(kk) {
+                   this.$$set({
+                     node: kk
+                   }), (0, wk.yl1)()
+                 }
+               }]), Ck
+             }(wk.f_C),
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L122-L218` → after: `L10734-L10791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10734-L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L10734-L10791) · [Before (L122-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L122-L218)

```diff
-           for (const [ZZ, fZ] of QZ) this.unsaved.slots.get(ZZ) === fZ && this.unsaved.slots.delete(ZZ)
-         }
-         this.sending = !1, ZZ && this.refresh()
-       }
-     }
-     const UZ = new PZ;
-     var kZ = QZ(1782),
-       VZ = QZ(1395);
- 
-     function DZ(ZZ) {
-       let {
-         wornOutfit: fZ,
-         onApply: QZ
-       } = ZZ;
-       const {
-         t: sZ
- ... (81 more removed lines; see GitHub link above)
+ 
+           function Qo(kk, ek, Ck) {
+             var Xk;
+             return (0, wk.FIv)(kk, DS, (function(kk) {
+               return Ck(0, Xk = kk)
+             })), [Xk, function(ek) {
+               wk.cKT.call(this, kk, ek)
+             }]
+           }
+           var Jo = function(kk) {
+               function ek(ek) {
+                 var Ck;
+                 return Ck = kk.call(this) || this, (0, wk.S1n)((0, Sk.Z)(Ck), ek, Qo, Ko, wk.N8, {}), Ck
+               }
+               return (0, Tk.Z)(ek, kk), ek
+             }(wk.f_C),
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L220-L265` → after: `L10793-L10912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10793-L10912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L10793-L10912) · [Before (L220-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L220-L265)

```diff
-               })]
-             }, aZ)
-           }))
-         })]
-       })
-     }
-     var YZ = QZ(167),
-       OZ = QZ(1791),
-       FZ = QZ(3283);
- 
-     function TZ() {
-       (0, FZ.t)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
- ... (30 more removed lines; see GitHub link above)
+               }, Ck._handleMutation = function(kk) {
+                 switch (kk.type) {
+                   case "childList":
+                     kk.removedNodes.length > 0 && this._onChildRemove(kk), kk.addedNodes.length > 0 && this._onChildAdd(kk);
+                     break;
+                   case "attributes":
+                     this._onAttributesChange(kk);
+                     break;
+                   case "characterData":
+                     this._onCharacterDataChange(kk)
+                 }
+               }, Ck._onChildRemove = function(kk) {
+                 var ek = this.nodeMap.get(kk.target);
+                 if (ek) {
+                   for (var Ck = 0; Ck < kk.removedNodes.length; Ck++) {
+                     var Xk = this.nodeMap.get(kk.removedNodes[Ck]);
+ ... (104 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L267-L280` → after: `L10914-L10932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10914-L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L10914-L10932) · [Before (L267-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L267-L280)

```diff
-           },
-           soldRankUnlocks: !1
-         };
-         const GZ = {
-           rank: gZ.i[sZ].chatTag[0].str
-         };
-         return {
-           title: "homePage:creatorCape",
-           subtitle: fZ.some(gZ.m) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: GZ,
-             subtitle: {
-               ...GZ,
-               tierRank: aZ
+             ik.done ? ek(Gk) : Promise.resolve(Gk).then(Xk, Sk)
+           }
+ 
+           function Ao(kk) {
+             return function() {
+               var ek = this,
+                 Ck = arguments;
+               return new Promise((function(Xk, Sk) {
+                 var Tk = kk.apply(ek, Ck);
+ 
+                 function wk(kk) {
+                   co(Tk, Xk, Sk, wk, ik, "next", kk)
+                 }
+ 
+                 function ik(kk) {
+                   co(Tk, Xk, Sk, wk, ik, "throw", kk)
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L282-L456` → after: `L10934-L11071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10934-L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L10934-L11071) · [Before (L282-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L282-L456)

```diff
-           },
-           soldRankUnlocks: !1
-         }
-       }(aZ, sZ, rZ, CZ), hZ = GZ && zZ;
-       return (0, VZ.jsx)(OZ.i, {
-         className: "RankLockedCosmeticPopup",
-         title: vZ,
-         subtitle: uZ,
-         textOpts: qZ,
-         confirm: hZ ? {
-           text: "general:getItNow",
-           onClick: () => {
-             pZ(), TZ()
-           }
-         } : {
-           text: "general:ok",
- ... (159 more removed lines; see GitHub link above)
+           }
+           var yo = __nested_webpack_require_223763__(8270);
+ 
+           function Uo(kk, ek) {
+             var Ck = Object.keys(kk);
+             if (Object.getOwnPropertySymbols) {
+               var Xk = Object.getOwnPropertySymbols(kk);
+               ek && (Xk = Xk.filter((function(ek) {
+                 return Object.getOwnPropertyDescriptor(kk, ek).enumerable
+               }))), Ck.push.apply(Ck, Xk)
+             }
+             return Ck
+           }
+ 
+           function Ro(kk) {
+             for (var ek = 1; ek < arguments.length; ek++) {
+ ... (122 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L458-L461` → after: `L11073-L11075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11073-L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L11073-L11075) · [Before (L458-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L458-L461)

```diff
-                     children: (0, VZ.jsx)(eZ.d, {
-                       name: vZ ? "minus" : "plus",
-                       "aria-hidden": !0
-                     })
+                     fail: function(kk) {
+                       Xk(kk)
+                     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L463-L511` → after: `L11077-L11306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11077-L11306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L11077-L11306) · [Before (L463-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L463-L511)

```diff
-                 })]
-               })]
-             }, CZ)
-           }))
-         })]
-       })
-     }
-     var pf = QZ(1581);
- 
-     function yf(ZZ) {
-       var fZ;
-       let {
-         JZ: QZ,
-         cZ: aZ,
-         colourGroup: sZ,
-         onPickColour: GZ
- ... (33 more removed lines; see GitHub link above)
+                 }))
+               }, Xk.setItem = function(kk, Ck) {
+                 return new Promise((function(Xk, Sk) {
+                   (0, ek.qt)("setStorage", {
+                     key: kk,
+                     data: Ck,
+                     success: function(kk) {
+                       Xk(kk)
+                     },
+                     fail: function(kk) {
+                       Sk(kk)
+                     }
+                   })
+                 }))
+               }, Xk.removeItem = function(kk) {
+                 return new Promise((function(Ck, Xk) {
+ ... (214 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L513-L654` → after: `L11308-L11309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11308-L11309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L11308-L11309) · [Before (L513-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L513-L654)

```diff
-             }, fZ.rbg.join())
-           }))
-         })]
-       })
-     }
-     var rf = QZ(45864),
-       Nf = QZ(7242);
- 
-     function gf(ZZ) {
-       let {
-         name: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, KZ.J)(), {
-         clientEscMenuOptions: aZ
- ... (126 more removed lines; see GitHub link above)
+             }
+           }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L656-L668` → after: `L11311-L11328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11311-L11328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L11311-L11328) · [Before (L656-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L656-L668)

```diff
-         function vZ(ZZ, fZ, QZ) {
-           let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
-           const yZ = GZ.current,
-             rZ = yZ.scrollTop,
-             NZ = ZZ();
-           yZ.scrollTop = NZ, pZ.current = fZ ? NZ : yZ.scrollTop;
-           const IZ = yZ.scrollTop === rZ ? aZ + 1 : 0;
-           if (sZ <= 1 || IZ > 2 && (!fZ || Math.abs(yZ.scrollTop - NZ) < 1)) return gZ.current = null, void QZ();
-           gZ.current = requestAnimationFrame((() => {
-             vZ(ZZ, fZ, QZ, IZ, sZ - 1)
-           }))
-         }
+           function jo(kk) {
+             var ek, Ck, Xk, Sk, Tk, ik = kk[20] + "",
+               Gk = kk[5](kk[21]) + "";
+             return {
+               c: function() {
+                 ek = (0, wk.bGB)("div"), Ck = (0, wk.fLW)(ik), Xk = (0, wk.DhX)(), Sk = (0, wk.bGB)("div"), Tk = (0, wk.fLW)(Gk), (0, wk.Ljt)(ek, "class", "vc-table-col"), (0, wk.Ljt)(Sk, "class", "vc-table-col vc-table-col-2")
+               },
+               m: function(kk, ik) {
+                 (0, wk.$Tr)(kk, ek, ik), (0, wk.R3I)(ek, Ck), (0, wk.$Tr)(kk, Xk, ik), (0, wk.$Tr)(kk, Sk, ik), (0, wk.R3I)(Sk, Tk)
+               },
+               p: function(kk, ek) {
+                 1 & ek && ik !== (ik = kk[20] + "") && (0, wk.rTO)(Ck, ik), 1 & ek && Gk !== (Gk = kk[5](kk[21]) + "") && (0, wk.rTO)(Tk, Gk)
+               },
+               d: function(kk) {
+                 kk && (0, wk.ogt)(ek), kk && (0, wk.ogt)(Xk), kk && (0, wk.ogt)(Sk)
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L670-L726` → after: `L11330-L11345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11330-L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L11330-L11345) · [Before (L670-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L670-L726)

```diff
-         function uZ() {
-           if (null !== gZ.current) return;
-           const fZ = GZ.current;
-           pZ.current = fZ.scrollTop;
-           const aZ = fZ.getBoundingClientRect().top,
-             sZ = fZ.scrollTop + fZ.clientHeight >= fZ.scrollHeight - 2;
-           let yZ = ZZ[0];
-           for (const QZ of ZZ) {
-             const ZZ = rZ.current.get(QZ);
-             ZZ && (sZ || ZZ.getBoundingClientRect().top <= aZ + 48) && (yZ = QZ)
-           }
-           yZ !== NZ.current && (NZ.current = yZ, QZ(yZ))
-         }
-         return (0, aZ.useEffect)((() => {
-           if (ff) return;
-           const ZZ = new Map;
- ... (41 more removed lines; see GitHub link above)
+           function Lo(kk) {
+             var ek, Ck, Xk, Sk, Tk, ik, Gk;
+             return {
+               c: function() {
+                 ek = (0, wk.bGB)("div"), Ck = (0, wk.bGB)("textarea"), Xk = (0, wk.DhX)(), Sk = (0, wk.bGB)("div"), Tk = (0, wk.bGB)("textarea"), (0, wk.Ljt)(Ck, "class", "vc-table-input"), (0, wk.Ljt)(ek, "class", "vc-table-col"), (0, wk.Ljt)(Tk, "class", "vc-table-input"), (0,  … [truncated]
+               },
+               m: function(Vk, Yk) {
+                 (0, wk.$Tr)(Vk, ek, Yk), (0, wk.R3I)(ek, Ck), (0, wk.BmG)(Ck, kk[2]), (0, wk.$Tr)(Vk, Xk, Yk), (0, wk.$Tr)(Vk, Sk, Yk), (0, wk.R3I)(Sk, Tk), (0, wk.BmG)(Tk, kk[3]), ik || (Gk = [(0, wk.oLt)(Ck, "input", kk[11]), (0, wk.oLt)(Tk, "input", kk[12])], ik = !0)
+               },
+               p: function(kk, ek) {
+                 4 & ek && (0, wk.BmG)(Ck, kk[2]), 8 & ek && (0, wk.BmG)(Tk, kk[3])
+               },
+               d: function(kk) {
+                 kk && (0, wk.ogt)(ek), kk && (0, wk.ogt)(Xk), kk && (0, wk.ogt)(Sk), ik = !1, (0, wk.j7q)(Gk)
+               }
+             }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L728-L899` → after: `L11347-L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11347-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L11347-L11492) · [Before (L728-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L728-L899)

```diff
-         }
-       }(HZ, PZ, UZ, null !== (EZ = null === sf || void 0 === sf ? void 0 : sf.scrollTop) && void 0 !== EZ ? EZ : null);
-       (0, hf.h)(FZ, {
-         triedOn: pf,
-         clicked: Kf,
-         colourIdx: If
-       }, Mf);
-       const [Xf, df] = (0, aZ.useState)(!1), Ef = (0, aZ.useRef)(null), tf = (0, aZ.useRef)(null);
- 
-       function Hf() {
-         null !== Ef.current && (clearTimeout(Ef.current), Ef.current = null);
-         const ZZ = tf.current;
-         null !== ZZ && (tf.current = null, (0, mZ.e)(FZ, [
-           ["emote", ZZ]
-         ]))
-       }
- ... (156 more removed lines; see GitHub link above)
+ 
+           function zo(kk) {
+             var ek, Ck, Xk, Sk, Tk, ik;
+             return (ek = new Ye.Z({
+               props: {
+                 name: "delete"
+               }
+             })).$on("click", (function() {
+               return kk[14](kk[20])
+             })), Xk = new Qe({
+               props: {
+                 content: [kk[20], kk[21]].join("=")
+               }
+             }), (Tk = new Ye.Z({
+               props: {
+                 name: "edit"
+ ... (130 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L901-L903` → after: `L11494-L11498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11494-L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L11494-L11498) · [Before (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L901-L903)

```diff
-                 return {
-                   ...QZ,
-                   [ZZ]: fZ
+               },
+               i: function(kk) {
+                 if (!Sk) {
+                   for (var ek = 0; ek < Tk.length; ek += 1)(0, wk.Ui)(ik[ek]);
+                   Sk = !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L905-L946` → after: `L11500-L11537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11500-L11537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L11500-L11537) · [Before (L905-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L905-L946)

```diff
-               }));
-               else {
-                 var aZ;
-                 if (pf[ZZ] && Uf(ZZ), fZ === Jf.current[ZZ]) return;
-                 (Xf || null !== (aZ = Af.current) && void 0 !== aZ && aZ.isReady()) && Pf(ZZ, fZ, !0)
-               }
-             },
-             children: ["profileEffect" === ZZ && (0, VZ.jsx)(SZ.b, {
-               profileEffect: fZ,
-               name: FZ.getPlayerName(),
-               cosmetics: FZ.getPlayerCosmetics()
-             }), "profileEffect" !== ZZ && (0, VZ.jsx)(XZ.b, {
-               JZ: ZZ,
-               cZ: fZ
-             }), yZ && (0, VZ.jsx)(eZ.d, {
-               name: "lock",
- ... (26 more removed lines; see GitHub link above)
+               },
+               o: function(kk) {
+                 ik = ik.filter(Boolean);
+                 for (var ek = 0; ek < ik.length; ek += 1)(0, wk.etI)(ik[ek]);
+                 Sk = !1
+               },
+               d: function(kk) {
+                 kk && (0, wk.ogt)(ek), (0, wk.RMB)(ik, kk), Yk && Yk.d()
+               }
+             }
+           }
+ 
+           function so(kk, Ck, Xk) {
+             var Sk, Tk = this && this.__awaiter || function(kk, ek, Ck, Xk) {
+                 return new(Ck || (Ck = Promise))((function(Sk, Tk) {
+                   function wk(kk) {
+ ... (22 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L948-L963` → after: `L11539-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11539-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L11539-L11805) · [Before (L948-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L948-L963)

```diff
-               }(Df, aZ), yZ = GZ || pZ, NZ = (0, zZ.f)(sZ, pf), gZ = !NZ && (0, zZ.f)(aZ, Jf.current);
-               return (0, VZ.jsx)(qf, {
-                 locked: pZ,
-                 children: (0, VZ.jsxs)("div", {
-                   "data-pad-focusable": !0,
-                   className: rZ()("CharacterPresetCard", {
-                     CharacterPresetCardActive: gZ,
-                     CharacterPresetCardTryingOn: NZ
-                   }),
-                   onClick: () => {
-                     zf({
-                       kind: "characters",
-                       setName: fZ
-                     }), yZ && !(0, lZ.D)(aZ, Vf) ? function(ZZ) {
-                       (0, zZ.f)(ZZ, pf) ? Nf({}): Nf({
-                         ...ZZ
+               },
+               ik = bo.getSingleton(bo, "VConsoleStorageModel"),
+               Gk = qo.updateTime;
+             (0, wk.FIv)(kk, Gk, (function(kk) {
+               return Xk(10, Sk = kk)
+             }));
+             var Vk = [],
+               Yk = -1,
+               dk = "",
+               uk = "",
+               Kk = function() {
+                 Xk(1, Yk = -1), Xk(2, dk = ""), Xk(3, uk = "")
+               },
+               Qk = function(kk) {
+                 return Tk(void 0, void 0, void 0, nC().mark((function ek() {
+                   return nC().wrap((function(ek) {
+ ... (251 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L972-L1057` → after: `L11808-L11848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11808-L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L11808-L11848) · [Before (L972-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L972-L1057)

```diff
-                   }), yZ && (0, VZ.jsx)(eZ.d, {
-                     name: "lock",
-                     className: "LockedCosmeticIcon"
-                   })]
-                 })
-               }, fZ)
-             }))
-           }), xf.map((ZZ => {
-             let [fZ, {
-               cosmetics: QZ
-             }] = ZZ;
-             return (0, lZ.D)(QZ, Vf) && (0, VZ.jsx)("div", {
-               className: "CharCustomisationSectionItems",
-               children: (0, lZ.b)(QZ).map((ZZ => {
-                 let [fZ, QZ] = ZZ;
-                 return sQ(fZ, QZ)
- ... (70 more removed lines; see GitHub link above)
+                     ek.compInstance.pluginList[kk.id].topbarList = Xk, ek.compInstance.pluginList = ek.compInstance.pluginList
+                   }
+                 })), kk.trigger("addTool", (function(Ck) {
+                   if (Ck) {
+                     for (var Xk = [], Sk = 0; Sk < Ck.length; Sk++) {
+                       var Tk = Ck[Sk];
+                       Xk.push({
+                         name: Tk.name || "Undefined",
+                         global: !!Tk.global,
+                         data: Tk.data,
+                         onClick: Tk.onClick
+                       })
+                     }
+                     ek.compInstance.pluginList[kk.id].toolbarList = Xk, ek.compInstance.pluginList = ek.compInstance.pluginList
+                   }
+                 })), kk.isReady = !0, kk.trigger("ready")
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1059-L1351` → after: `L11850-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11850-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/277.js#L11850-L11892) · [Before (L1059-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/277.js#L1059-L1351)

```diff
-               })
-             }), !Xf && (0, VZ.jsx)(bZ.CharacterPreview, {
-               ref: Af,
-               forcedCosmetics: pf,
-               Xy: of.id,
-               emotePlaySeq: of.seq,
-               nametag: lf,
-               ip: !0,
-               loadingOutfit: FZ.getPlayerCosmetics(),
-               onReady: () => {
-                 for (const ZZ of NZ.p) Pf(ZZ, Jf.current[ZZ], !1)
-               },
-               onDrawn: () => {},
-               onSetupFailed: () => {
-                 df(!0)
-               }
- ... (277 more removed lines; see GitHub link above)
+                 return this.compInstance.pluginList = this.compInstance.pluginList, this.compInstance.activedPluginId == kk && (this.compInstance.activedPluginId = "", this._showFirstPluginWhenEmpty()), !0
+               }, Sk.show = function() {
+                 this.isInited && (this.compInstance.show = !0, this._triggerPluginsEvent("showConsole"))
+               }, Sk.hide = function() {
+                 this.isInited && (this.compInstance.show = !1, this._triggerPluginsEvent("hideConsole"))
+               }, Sk.showSwitch = function() {
+                 this.isInited && (this.compInstance.showSwitchButton = !0)
+               }, Sk.hideSwitch = function() {
+                 this.isInited && (this.compInstance.showSwitchButton = !1)
+               }, Sk.showPlugin = function(kk) {
+                 this.isInited && (this.pluginList[kk] || console.debug("[vConsole] Plugin `" + kk + "` does not exist."), this.compInstance.activedPluginId && this._triggerPluginEvent(this.compInstance.activedPluginId, "hide"), this.compInstance.activedPluginId = kk, this._trigge … [truncated]
+               }, Sk.setOption = function(kk, Ck) {
+                 if ("string" == typeof kk) {
+                   for (var Xk = kk.split("."), Sk = this.option, Tk = 0; Tk < Xk.length; Tk++) {
+                     if ("__proto__" === Xk[Tk] || "constructor" === Xk[Tk] || "prototype" === Xk[Tk]) return void console.debug("[vConsole] Cannot set `" + Xk[Tk] + "` in `vConsole.setOption()`.");
+                     void 0 === Sk[Xk[Tk]] && (Sk[Xk[Tk]] = {}), Tk === Xk.length - 1 && (Sk[Xk[Tk]] = Ck), Sk = Sk[Xk[Tk]]
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L8` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L8) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L8)

```diff
-   39985: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => nZ,
-       g: () => JZ,
-       j: () => oZ
+   42803: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       isMoreOptionsInFooter: () => vk,
+       isOnboardingShort: () => mk,
+       showOnboardingPopup: () => Ok
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L10` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L10-L11) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L10)

```diff
-     var aZ = QZ(1360),
+     var Xk = Ck(62),
+       Sk = Ck(1363),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L12-L31` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L13-L32) · [Before (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L12-L31)

```diff
-       GZ = QZ(2021),
-       pZ = QZ(437),
-       yZ = QZ(4440),
-       rZ = QZ(1509),
-       NZ = QZ(2737),
-       gZ = QZ(1909),
-       IZ = QZ(2838),
-       CZ = QZ(3283),
-       KZ = QZ(3365),
-       vZ = QZ(5022),
-       uZ = QZ(4015),
-       qZ = QZ(5305),
-       zZ = QZ(5779),
-       hZ = QZ(1395);
- 
-     function oZ(ZZ, fZ) {
- ... (4 more removed lines; see GitHub link above)
+       wk = Ck(1510),
+       ik = Ck(1603),
+       Gk = Ck(1874),
+       Vk = Ck(3101),
+       Yk = Ck(2007),
+       dk = Ck(1618),
+       uk = Ck(1168),
+       Kk = Ck(7418),
+       Qk = Ck(2116),
+       Jk = Ck(156),
+       Pk = Ck(2114),
+       xk = Ck(3502),
+       ck = Ck(1420),
+       Ak = Ck(39810),
+       yk = Ck(4689),
+       Uk = Ck(3168),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L35-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L36-L37) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L35-L37)

```diff
-         waitingCount: fZ,
-         hasHyperRank: QZ,
-         accruing: aZ
+         open: ek,
+         onToggle: Ck
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L41-L48` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L41-L48) · [Before (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L41-L48)

```diff
-       } = (0, rZ.J)(), CZ = oZ(QZ, aZ), uZ = aZ && (0, GZ.f)(pZ.d.id, Date.now()), qZ = (0, zZ.e)(CZ && uZ);
-       if (!CZ) return null;
-       const nZ = () => {
-           (0, vZ.e)({
-             productId: yZ.l.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
+       } = (0, wk.D)();
+       return (0, pk.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": ek,
+         "aria-controls": ek ? nk : void 0,
+         onClick: () => {
+           ek || (0, Kk.l)("more"), Ck()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L50-L103` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L50-L51) · [Before (L50-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L50-L103)

```diff
-         cZ = sZ()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: qZ
-         });
-       return QZ ? (0, hZ.jsxs)("div", {
-         className: cZ,
-         children: [(0, hZ.jsxs)(gZ.q, {
-           className: "SeasonPassHyperUpsellButton",
-           onClick: nZ,
-           children: [KZ.d, " ", NZ("homePage:giftHyperRank")]
-         }), qZ && (0, hZ.jsx)(zZ.c, {
-           className: "SeasonPassHyperUpsellButtonTierGift",
-           source: "seasonPassTierGift"
-         })]
-       }) : (0, hZ.jsxs)("div", {
-         className: cZ,
-         children: [fZ > 0 && (0, hZ.jsx)("span", {
- ... (38 more removed lines; see GitHub link above)
+         children: [Xk("homePage:onboardingMoreOptions"), (0, pk.jsx)(lk.c, {
+           name: ek ? "caret-up" : "caret-down"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L109-L117` → after: `L61-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L61-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L61-L84) · [Before (L109-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L109-L117)

```diff
-       (0, GZ.f)(pZ.d.id, Date.now()) ? (0, vZ.e)({
-         productId: yZ.l.id,
-         start: "me",
-         source: ZZ
-       }) : (0, CZ.t)({
-         mode: "self",
-         source: ZZ,
-         openItem: "superRank"
-       })
+       return Pk.c.default.colourGroups[kk].colours.map(((kk, ek) => {
+         let {
+           rbg: Ck,
+           order: Xk
+         } = kk;
+         return {
+           rbg: Ck,
+           order: Xk,
+           index: ek
+         }
+       })).sort(((kk, ek) => kk.order - ek.order))
+     }
+     const qk = ak("eyes"),
+       bk = ak("skin");
+ 
+     function rk(kk, ek) {
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L160` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L89-L92) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L160)

```diff
-         reward: fZ
+         label: ek,
+         colours: Ck,
+         picked: Xk,
+         onPick: Sk
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L164-L184` → after: `L96-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L96-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L96-L129) · [Before (L164-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L164-L184)

```diff
-       } = (0, NZ.J)(), {
-         userContext: aZ
-       } = (0, oZ.d)(), sZ = (0, dZ.b)(), GZ = aZ.getOwnedCosmeticPacks(), pZ = (0, IZ.u)(fZ);
-       if ("cosmetic" !== fZ.kind || null === fZ.pack || !GZ.includes(fZ.pack) || null === pZ) return null;
-       const yZ = function(ZZ, fZ, QZ) {
-         if (0 === Object.keys(QZ.cosmetics).length) return null === QZ.emote ? null : (0, XZ.s)(ZZ).includes(QZ.emote) ? [] : [
-           ["emote", (0, XZ.h)(ZZ, QZ.emote)]
-         ];
-         return (0, XZ.p)(ZZ, QZ.cosmetics, fZ)
-       }(aZ, GZ, pZ);
-       if (null === yZ) return null;
-       const rZ = 0 === yZ.length;
-       return (0, EZ.jsxs)(SZ.d, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: rZ,
-         onClick: () => {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, wk.D)();
+       return (0, pk.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, pk.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: ek
+         }), (0, pk.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": ek,
+           children: Ck.map(((kk, ek) => {
+             let {
+               rbg: Ck,
+               index: wk
+             } = kk;
+             return (0, pk.jsx)("button", {
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L193-L203` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L135-L137) · [Before (L193-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L193-L203)

```diff
-         reward: fZ,
-         rewardKey: QZ,
-         tileState: sZ,
-         claiming: GZ,
-         hasHyperRank: pZ,
-         skipPrice: yZ,
-         confirmedSkipPrice: rZ,
-         boostChoice: gZ,
-         onClaim: IZ,
-         closePreview: CZ,
-         reopenPreview: KZ
+         moreOptions: ek,
+         onToggleMoreOptions: Ck,
+         moreOptionsBelowPresets: Sk
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L206-L221` → after: `L140-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L140-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L140-L189) · [Before (L206-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L206-L221)

```diff
-         t: vZ,
-         selectedLanguage: qZ
-       } = (0, NZ.J)(), zZ = (0, bZ.usePurchasesAllowed)(), [hZ, oZ] = (0, aZ.useState)(!1), [nZ, cZ] = (0, aZ.useState)(null), MZ = (0, aZ.useRef)(!1), XZ = (0, aZ.useRef)(!0), dZ = (0, aZ.useRef)(QZ);
-       dZ.current = QZ;
-       const {
-         tier: UZ
-       } = QZ, kZ = (0, PZ.e)(fZ);
-       (0, aZ.useEffect)((() => (XZ.current = !0, () => {
-         XZ.current = !1
-       })), []), (0, aZ.useEffect)((() => {
-         null === rZ || MZ.current || (MZ.current = !0, oZ(!0), (0, iZ.f)(UZ, rZ).then((ZZ => {
-           XZ.current ? (oZ(!1), cZ(ZZ)) : null !== ZZ && AZ.k.showMessage({
-             translationKey: ZZ
-           })
-         })))
-       }), [rZ, UZ]);
+         t: ik
+       } = (0, wk.D)(), {
+         userContext: Gk,
+         isUserContextUpdating: Vk
+       } = (0, Rk.b)(), [, Yk] = (0, Xk.useReducer)((kk => kk + 1), 0), dk = (0, Xk.useRef)({}), uk = (0, Xk.useRef)(null), Qk = (0, Xk.useRef)({}), Pk = (0, Uk.b)(), xk = {
+         ...Gk.getPlayerCosmetics(),
+         ...uk.current
+       }, lk = (0, Xk.useRef)(null);
+       (0, Xk.useEffect)((() => {
+         var kk;
+         ek && (null === (kk = lk.current) || void 0 === kk || kk.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [ek]);
+       const ak = (kk, ek) => {
+           (0, Ak.c)(kk, Object.entries(ek)), Pk.current ? Yk() : kk.publishUpdateIfCurrent()
+ ... (34 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L223-L257` → after: `L191-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L191-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L191-L247) · [Before (L223-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L223-L257)

```diff
-         children: [(0, EZ.jsxs)("div", {
-           className: "SeasonPassRewardPreviewActions",
-           children: ["claimed" === sZ && (0, EZ.jsx)(tZ, {
-             reward: fZ
-           }), "claimable" === sZ && (0, EZ.jsx)(SZ.k, {
-             loading: GZ,
-             padDefaultFocus: !0,
-             onClick: () => {
-               IZ(gZ ? "use" : void 0)
-             },
-             children: vZ(gZ ? "seasonPass:useNow" : "seasonPass:claimShort")
-           }), (null !== yZ || hZ) && (0, EZ.jsx)(SZ.k, {
-             className: "SeasonPassRewardPreviewSkip",
-             loading: hZ,
-             padDefaultFocus: !0,
-             onClick: () => {
- ... (19 more removed lines; see GitHub link above)
+         children: [(0, pk.jsx)("div", {
+           className: "OnboardingPresets",
+           children: Zk.map(((kk, ek) => {
+             let [Ck, {
+               cosmetics: Xk
+             }] = kk;
+             const Sk = function(kk, ek) {
+               return Object.entries(ek).every((ek => {
+                 let [Ck, Xk] = ek;
+                 return "skin" === Ck || ("eyes" === Ck ? (null === (Sk = rk("eyes", kk.eyes)) || void 0 === Sk ? void 0 : Sk[0]) === (null === (Tk = rk("eyes", Xk)) || void 0 === Tk ? void 0 : Tk[0]) : kk[Ck] === Xk);
+                 var Sk, Tk
+               }))
+             }(xk, Xk);
+             return (0, pk.jsx)("button", {
+               type: "button",
+               className: Tk()("OnboardingPreset", {
+ ... (41 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L259-L268` → after: `L249-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L249-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L249-L270) · [Before (L259-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L259-L268)

```diff
-           }), !pZ && zZ && (0, EZ.jsxs)(SZ.q, {
-             className: "SeasonPassRewardPreviewHyper",
-             onClick: () => {
-               CZ(), (0, HZ.g)(`seasonPassLocked:${kZ}`)
-             },
-             analyticsClick: {
-               id: "season_pass.get_hyper",
-               value: kZ
-             },
-             children: [(0, EZ.jsx)(JZ.e, {}), " ", vZ("homePage:getHyperRank")]
+           }), (0, pk.jsxs)("div", {
+             className: "OnboardingMoreColours",
+             children: [(0, pk.jsx)(jk, {
+               label: ik("homePage:onboardingEyeColour"),
+               colours: qk,
+               picked: null === hk || void 0 === hk ? void 0 : hk[1],
+               onPick: kk => {
+                 var ek;
+                 (0, Kk.l)("eyes"), dk.current.eyes = kk, Lk({
+                   eyes: Mk("eyes", null !== (ek = null === hk || void 0 === hk ? void 0 : hk[0]) && void 0 !== ek ? ek : "0", kk)
+                 })
+               }
+             }), (0, pk.jsx)(jk, {
+               label: ik("homePage:onboardingSkinColour"),
+               colours: bk,
+               picked: null === Dk || void 0 === Dk ? void 0 : Dk[1],
+ ... (6 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L289-L321` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L275-L276) · [Before (L289-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L289-L321)

```diff
-     var kZ = QZ(5100),
-       VZ = QZ(5276);
-     let DZ = null;
- 
-     function YZ(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       OZ((0, EZ.jsx)(RZ, {
-         reward: ZZ,
-         rewardKey: fZ,
-         confirmedSkipPrice: QZ
-       }))
-     }
- 
-     function OZ(ZZ) {
-       const fZ = gZ.NotificationProvider.showCustomPopup({
-         body: ZZ
- ... (17 more removed lines; see GitHub link above)
+     var zk = Ck(795),
+       hk = Ck(3090);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L326-L328` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L280-L283) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L326-L328)

```diff
-         reward: QZ,
-         rewardKey: sZ,
-         confirmedSkipPrice: yZ
+         disabled: ek,
+         loading: Ck,
+         onPress: Xk,
+         held: Sk
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L331-L341` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L286-L287) · [Before (L331-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L331-L341)

```diff
-         t: rZ,
-         selectedLanguage: gZ
-       } = (0, NZ.J)(), {
-         userContext: zZ
-       } = (0, oZ.d)(), nZ = (0, KZ.k)("listen"), bZ = "loaded" === nZ.status ? nZ.view : null, AZ = (0, IZ.z)(QZ), WZ = (0, aZ.useMemo)((() => null === AZ ? (0, IZ.u)(QZ) : null), [QZ, AZ]), {
-         tier: SZ,
-         track: LZ
-       } = sZ, eZ = null !== bZ && SZ === bZ.config.tierCount, MZ = null !== (fZ = null === bZ || void 0 === bZ ? void 0 : bZ.tileState(sZ)) && void 0 !== fZ ? fZ : null, XZ = (0, vZ.g)((0, IZ.p)(QZ)), dZ = (0, kZ.z)(), tZ = "superGemBonus" === QZ.kind && "claimed" === MZ ? QZ.bun … [truncated]
-         bonuses: iZ,
-         loading: HZ
-       } = (0, VZ.e)(null !== tZ), PZ = null === tZ ? void 0 : iZ.get(tZ), DZ = (null === PZ || void 0 === PZ ? void 0 : PZ.track) === LZ ? "held" : MZ;
+         t: ik
+       } = (0, wk.D)();
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L343-L344` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L289-L290) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L343-L344)

```diff
-         className: GZ()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${LZ}`, {
-           SeasonPassRewardPreviewFinal: eZ
+         className: Tk()("OnboardingSignIn", {
+           OnboardingSignInHeld: Sk
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L346-L406` → after: `L292-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L292-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L292-L304) · [Before (L346-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L346-L406)

```diff
-         children: [(0, EZ.jsx)(qZ.d, {
-           children: (0, IZ.o)(QZ, rZ, gZ.code)
-         }), (0, EZ.jsxs)("div", {
-           className: "SeasonPassRewardPreviewHeader",
-           children: [(0, EZ.jsx)("span", {
-             className: "SeasonPassRewardPreviewTier SmallTextBold",
-             children: rZ("seasonPass:previewTier", {
-               tier: SZ
-             })
-           }), (0, EZ.jsxs)("span", {
-             className: "SeasonPassRewardPreviewTrack SmallTextBold",
-             children: ["hyper" === LZ ? (0, EZ.jsx)(JZ.e, {}) : (0, EZ.jsx)(uZ.d, {
-               name: "star"
-             }), rZ("hyper" === LZ ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
-           }), eZ && (0, EZ.jsx)("span", {
-             className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
- ... (45 more removed lines; see GitHub link above)
+         "aria-hidden": Sk || void 0,
+         children: [(0, pk.jsx)(lk.c, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, pk.jsx)("div", {
+           className: "OnboardingSignInText",
+           children: ik("appPrompts:signInTitleOptional")
+         }), (0, pk.jsx)(Yk.d, {
+           className: "OnboardingSignInButton",
+           disabled: ek || Sk,
+           loading: Ck,
+           onClick: Xk,
+           children: ik("appPrompts:signInAction")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L411-L431` → after: `L314-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L314-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L314-L470) · [Before (L411-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L411-L431)

```diff
-     function mZ(ZZ, fZ, QZ, aZ, sZ) {
-       let {
-         tier: GZ,
-         track: pZ
-       } = QZ;
-       const yZ = "hyper" === pZ && !fZ.state.hasHyperRank;
-       switch (aZ) {
-         case "held":
-           return "superGemBonus" === sZ.kind ? ZZ("superGemBonuses:previewHeld", {
-             bonus: sZ.bonusGems.toLocaleString()
-           }) : ZZ("seasonPass:claimed");
-         case "claimed":
-           return ZZ("seasonPass:claimed");
-         case "claimable":
-           return "superGemBonus" === sZ.kind ? ZZ("superGemBonuses:previewClaimable") : ZZ("seasonPass:previewClaimable");
-         case "needsHyper":
- ... (5 more removed lines; see GitHub link above)
+     function Hk(kk) {
+       const {
+         t: ek
+       } = (0, wk.D)(), {
+         userContext: Ck,
+         isUserContextUpdating: Sk
+       } = (0, Rk.b)(), Tk = Sk ? null : Ck.getPlayerName(), ik = (0, Xk.useRef)(null), [Gk, Vk] = (0, Xk.useState)((() => null === Tk ? (0, Ek.f)() : null)), [dk, uk] = (0, Xk.useState)(null), [Qk, Jk] = (0, Xk.useState)(!1), [Pk, xk] = (0, Xk.useState)(!1), ck = (0, Xk.useRef)(" … [truncated]
+         ik.current && (ik.current.value = kk), Vk(kk)
+       }, bk = (0, Xk.useRef)(!1);
+       (0, Xk.useEffect)((() => {
+         var kk, ek;
+         !Pk && bk.current && (bk.current = !1, null === (kk = ik.current) || void 0 === kk || kk.focus(), null === (ek = ik.current) || void 0 === ek || ek.select())
+       }), [Pk]);
+       const rk = (0, Xk.useRef)(null);
+       (0, Xk.useEffect)((() => {
+         var kk;
+ ... (141 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L436-L437` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L475) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L436-L437)

```diff
-       return void 0 !== ZZ && !((fZ = ZZ).endsWith("_none") || fZ === rZ.f);
-       var fZ
+       return kk < 500
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L441-L465` → after: `L479-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L479-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L479-L493) · [Before (L441-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L441-L465)

```diff
-       let {
-         outfit: fZ,
-         fallback: QZ
-       } = ZZ;
-       const {
-         userContext: sZ
-       } = (0, oZ.d)(), GZ = (0, aZ.useRef)(null), {
-         previewEmote: pZ,
-         playEmote: rZ
-       } = (0, nZ.f)(), [NZ, gZ] = (0, aZ.useState)(!1), IZ = fZ.emote, CZ = lZ(fZ.cosmetics.cape) || lZ(fZ.cosmetics.back) ? yZ.c.showcase.yaw : null;
-       return NZ && void 0 !== QZ ? QZ : (0, EZ.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, EZ.jsx)(zZ.b, {
-           ref: GZ,
-           framing: "showcase",
-           forcedCosmetics: fZ.cosmetics,
- ... (9 more removed lines; see GitHub link above)
+       return kk < 320
+     }
+ 
+     function Ok() {
+       const kk = {
+           finished: !1,
+           signIn: !1
+         },
+         ek = {
+           press: null
+         };
+       return Gk.NotificationProvider.showCustomPopup({
+         body: Ck => (0, pk.jsx)(gk, {
+           onFinish: ek => {
+             kk.finished || ((0, Kk.i)(), ek && (0, Kk.y)(), kk.finished = !0, kk.signIn = ek, Ck())
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L467-L470` → after: `L495-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L495-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L495-L507) · [Before (L467-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L467-L470)

```diff
-           onSetupFailed: () => {
-             gZ(!0)
-           }
-         })
+           doneRef: ek
+         }),
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         aboveTouchKeyboard: !0,
+         dismiss: () => {
+           var kk;
+           null === (kk = ek.press) || void 0 === kk || kk.call(ek)
+         },
+         onClose: () => {
+           kk.finished || (0, Kk.g)(), kk.signIn && (0, Vk.f)()
+         }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L491` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L513-L514) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L491)

```diff
-         cancel: fZ
+         onFinish: ek,
+         doneRef: Ck
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L493` → after: `L516-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L516-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L516-L578) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L493)

```diff
-       const QZ = null === (0, yZ.d)();
+       const {
+         t: Sk
+       } = (0, wk.D)(), [Gk, Vk] = (0, Xk.useState)(!1), Qk = (0, Xk.useRef)(!1), Jk = Hk((() => {
+         ek(Qk.current)
+       })), Pk = kk => {
+         Qk.current = kk, Vk(kk), Jk.submit()
+       };
+       (0, Xk.useEffect)((() => {
+         !Jk.busy && Gk && Vk(!1)
+       }), [Jk.busy, Gk]);
+       const xk = Jk.busy ? Gk ? "signIn" : "done" : null,
+         ck = kk => ({
+           loading: xk === kk,
+           disabled: !Jk.ready || null !== xk && xk !== kk
+         }),
+         Ak = Jk.ready && !Jk.busy ? () => {
+ ... (47 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L495-L505` → after: `L580-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L580-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L580-L586) · [Before (L495-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L495-L505)

```diff
-         QZ && fZ()
-       }), [QZ]), null
-     }
- 
-     function CZ(ZZ, fZ, QZ, aZ, sZ) {
-       return (0, rZ.j)(ZZ("seasonPass:skipTitle"), (sZ => (0, gZ.jsxs)(gZ.Fragment, {
-         children: [(0, gZ.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, gZ.jsx)(NZ.d, {
-             reward: QZ
-           })
+         (0, Kk.q)()
+       }), []), (0, pk.jsxs)("div", {
+         className: Tk()("Onboarding", {
+           OnboardingShort: Zk
+         }),
+         children: [(0, pk.jsx)(dk.c, {
+           children: Sk("homePage:onboardingTitle")
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L507-L515` → after: `L588-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L588-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L588-L613) · [Before (L507-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L507-L515)

```diff
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, gZ.jsx)("b", {
-             children: ZZ("seasonPass:skipCardTitle", {
-               tier: aZ
-             })
-           }), (0, gZ.jsx)("span", {
-             children: ZZ("seasonPass:skipCardDetail", {
-               reward: (0, pZ.o)(QZ, ZZ, fZ)
-             })
+           className: "OnboardingBody",
+           ref: ak,
+           children: [Jk.field, null !== yk && (0, pk.jsx)(Dk, {
+             ...ck("signIn"),
+             onPress: () => {
+               Pk(!0)
+             },
+             held: "held" === yk
+           }), (0, pk.jsx)(Lk, {
+             moreOptions: lk,
+             onToggleMoreOptions: bk,
+             moreOptionsBelowPresets: !qk
+           })]
+         }), (0, pk.jsxs)("div", {
+           className: "OnboardingFooter",
+           children: [qk && (0, pk.jsx)(fk, {
+ ... (10 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L520-L527` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L616) · [Before (L520-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L520-L527)

```diff
-       })), sZ, "seasonPassSkip")
-     }
-     async function KZ(ZZ, fZ) {
-       const QZ = await yZ.b.skipToTier(ZZ, fZ);
-       return GZ.premiumCurrencyWalletStore.refresh(), null === QZ && (0, sZ.reportAnalyticsClick)({
-         id: "season_pass.skip_done",
-         value: `${ZZ}:${fZ}`
-       }), QZ
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L530` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L619) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L530)

```diff
-   39508: (ZZ, fZ, QZ) => {
+   39810: (kk, ek, Ck) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L532-L533` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L621-L622) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L532-L533)

```diff
-       e: () => yZ,
-       i: () => pZ
+       c: () => ik,
+       g: () => wk
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L535-L536` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L624-L625) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L535-L536)

```diff
-     var aZ = QZ(2637),
-       sZ = QZ(1957);
+     var Xk = Ck(2756),
+       Sk = Ck(2058);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L559-L560` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L648-L649) · [Before (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L559-L560)

```diff
-             JZ: fZ,
-             cZ: QZ
+             CS: ek,
+             XS: Ck
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L566` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L655) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L566)

```diff
-             JZ: sZ
+             CS: Sk
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L571` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L660) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L571)

```diff
-                 JZ: aZ
+                 CS: Xk
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L614-L615` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L703-L704) · [Before (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L614-L615)

```diff
-           JZ: QZ,
-           cZ: sZ
+           CS: Ck,
+           XS: Sk
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L619-L620` → after: `L708-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L708-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/278.js#L708-L792) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/278.js#L619-L620)

```diff
-   39993: () => {},
-   39997: () => {}
+   39801: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => ck,
+       d: () => Vk,
+       g: () => Jk,
+       j: () => Qk
+     });
+     var Xk = Ck(417),
+       Sk = Ck(1573),
+       Tk = Ck(1522),
+       wk = Ck(1420),
+       ik = Ck(2495);
+     const Gk = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+ ... (69 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [279, 280];
+ export const ids = [279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L4)

```diff
-   39525: (ZZ, fZ, QZ) => {
+   55270: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L6)

```diff
-       GemsBought: () => FZ
+       CharacterCustomisationUI: () => Ae
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L9` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L8-L12) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L8-L9)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var Xk = Ck(62),
+       Sk = Ck(4181),
+       Tk = Ck(1414),
+       wk = Ck(1420),
+       ik = Ck(1363),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L11-L24` → after: `L14-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L14-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L14-L77) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L11-L24)

```diff
-       pZ = QZ(1509),
-       yZ = QZ(4844),
-       rZ = QZ(39528),
-       NZ = QZ(7453),
-       gZ = QZ(4513),
-       IZ = QZ(5440),
-       CZ = QZ(3289),
-       KZ = QZ(6494),
-       vZ = QZ(5191),
-       uZ = QZ(4997),
-       qZ = QZ(4988),
-       zZ = QZ(5002),
-       hZ = QZ(1395);
-     const oZ = (0, aZ.forwardRef)((function(ZZ, fZ) {
+       Vk = Ck(758),
+       Yk = Ck(413),
+       dk = Ck(396),
+       uk = Ck(447),
+       Kk = Ck(1510),
+       Qk = Ck(3502),
+       Jk = Ck(2116),
+       Pk = Ck(5199),
+       xk = Ck(7893),
+       ck = Ck(5584),
+       Ak = Ck(2816),
+       yk = Ck(2007),
+       Uk = Ck(4630),
+       Rk = Ck(21),
+       lk = Ck(55272),
+       pk = Ck(2114),
+ ... (48 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L26-L36` → after: `L79-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L79-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L79-L308) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L26-L36)

```diff
-         let {
-           counting: sZ
-         } = ZZ;
-         const GZ = null !== (QZ = null === (aZ = (0, uZ.i)(qZ.premiumCurrencyWalletStore, !1).data) || void 0 === aZ ? void 0 : aZ.balance) && void 0 !== QZ ? QZ : null,
-           pZ = (0, zZ.l)(zZ.d, null !== GZ && void 0 !== GZ ? GZ : 0, sZ);
-         return (0, hZ.jsx)("div", {
-           ref: fZ,
-           className: "GemsBoughtWallet",
-           children: (0, hZ.jsx)(gZ.f, {
-             className: "PremiumCurrencyAmountBalance",
-             amount: null === GZ ? null : pZ
+         (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(kk)) || this.unsaved.before.set(kk, null !== (Ck = null === (Xk = this.getState().data) || void 0 === Xk ? void 0 : Xk[kk]) && void 0 !== Ck ? Ck : {});
+         this.unsaved.slots.set(kk, ek), this.update((Ck => Ck.map(((Ck, Xk) => Xk === kk ? ek : Ck)))), this.sending || this.sendUnsaved()
+       }
+       clear(kk) {
+         this.save(kk, {})
+       }
+       async sendUnsaved() {
+         this.sending = !0;
+         let kk = !1;
+         for (; this.unsaved.slots.size > 0;) {
+           const Ck = new Map(this.unsaved.slots);
+           let Xk = this.getState().accountId;
+           try {
+             const kk = await wk.userContextManager.getCurrentUserContext();
+             if (Xk = kk.whamm, this.unsaved.moveTo(kk.whamm), 0 === this.unsaved.slots.size) {
+               this.refresh();
+ ... (214 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L39-L42` → after: `L311-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L311-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L311-L319) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L39-L42)

```diff
-       })),
-       nZ = 520,
-       JZ = 220,
-       cZ = 100;
+       })
+     }
+     var Ok = Ck(39810),
+       gk = Ck(5171);
+ 
+     function Nk(kk, ek) {
+       const Ck = (0, Qk.g)(kk, ek);
+       return void 0 === (null === Ck || void 0 === Ck ? void 0 : Ck.colourGroup) ? null : `${Ck.cosmeticPack}_${kk}_${Ck.colourGroup}`
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L45-L50` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L322-L327) · [Before (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L45-L50)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       try {
-         const aZ = rZ.soundManager.play(ZZ, fZ);
-         1 !== QZ && aZ.rate(QZ)
-       } catch (aZ) {
-         console.warn("[gems-bought] a sound failed to play", aZ)
+       const Ck = new Set,
+         Xk = new Set,
+         Sk = new Set;
+       for (const Tk of Object.keys(Qk.b[kk])) {
+         const wk = Nk(kk, Tk);
+         null !== wk && ((0, gk.D)(kk, Tk, ek) ? (Xk.add(wk), (0, gk.H)((0, Qk.g)(kk, Tk).cosmeticPack, ek) || Sk.add(wk)) : Ck.add(wk))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L55-L61` → after: `L379-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L379-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L379-L470) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L55-L61)

```diff
-       const fZ = ZZ.getBoundingClientRect();
-       if (0 === fZ.width || 0 === fZ.height) return !1;
-       for (const QZ of document.elementsFromPoint(fZ.left + fZ.width / 2, fZ.top + fZ.height / 2))
-         if (null === QZ.closest(".GemsBoughtScreen")) {
-           if (ZZ.contains(QZ)) return !0;
-           if (!SZ(QZ)) return !1
-         } return !1
+       let {
+         emotes: ek,
+         equippedEmoteIds: Ck,
+         ownedPacks: Xk,
+         onUpdateLoadout: Sk,
+         onEmoteSelected: Tk,
+         onEquipPreviewSkin: wk
+       } = kk;
+       const {
+         t: ik
+       } = (0, Kk.D)(), Yk = new Set(Ck), dk = Ck.length >= Vk.j;
+       return (0, sk.jsxs)(sk.Fragment, {
+         children: [!1, (0, sk.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, sk.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+ ... (76 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L63` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L472) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L63)

```diff
-     const WZ = .9;
+     var we = Ck(1579);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L66-L71` → after: `L475-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L475-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L475-L518) · [Before (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L66-L71)

```diff
-       return !(ZZ instanceof HTMLImageElement || ZZ instanceof HTMLCanvasElement || ZZ instanceof HTMLVideoElement || ZZ instanceof HTMLIFrameElement || ZZ instanceof SVGElement) && [null, "::before", "::after"].every((fZ => function(ZZ) {
-         var fZ;
-         if ("none" !== ZZ.backgroundImage) return !1;
-         const QZ = null === (fZ = /rgba?\(([^)]*)\)/.exec(ZZ.backgroundColor)) || void 0 === fZ ? void 0 : fZ[1].split(/[\s,/]+/).filter(Boolean)[3];
-         return "transparent" === ZZ.backgroundColor || void 0 !== QZ && Number(QZ) < WZ
-       }(getComputedStyle(ZZ, fZ))))
+       var ek;
+       let {
+         CS: Ck,
+         XS: Xk,
+         colourGroup: Sk,
+         onPickColour: Tk
+       } = kk;
+       const wk = null === (ek = (0, Qk.f)(Xk)) || void 0 === ek ? void 0 : ek[1].toString(),
+         ik = Sk.colours.map(((kk, ek) => ({
+           colour: kk,
+           index: ek
+         }))).sort(((kk, ek) => kk.colour.order - ek.colour.order));
+       return (0, sk.jsxs)(we.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L76-L81` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L525) · [Before (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L76-L81)

```diff
-         flight: fZ,
-         count: QZ,
-         total: sZ,
-         endAfterMs: GZ = cZ,
-         takeHeld: pZ,
-         onDone: yZ
+         name: ek
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L83-L147` → after: `L527-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L527-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L527-L573) · [Before (L83-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L83-L147)

```diff
-       const rZ = (0, aZ.useRef)([]),
-         NZ = (0, aZ.useRef)(yZ);
-       NZ.current = yZ;
-       const IZ = (0, aZ.useRef)(pZ);
-       IZ.current = pZ;
-       const CZ = (0, aZ.useRef)(null);
-       return (0, aZ.useEffect)((() => {
-         if (null === fZ) return;
-         const {
-           landing: ZZ,
-           fromX: aZ,
-           fromY: pZ
-         } = fZ, yZ = ZZ.getBoundingClientRect(), gZ = yZ.left + yZ.width / 2, KZ = yZ.top + yZ.height / 2, vZ = null === CZ.current;
-         CZ.current ??= IZ.current();
-         const uZ = CZ.current > 0 ? CZ.current : sZ,
-           qZ = Math.floor(uZ / QZ);
- ... (49 more removed lines; see GitHub link above)
+       const {
+         t: Ck
+       } = (0, Kk.D)(), {
+         clientEscMenuOptions: Xk
+       } = (0, Rk.r)(["clientEscMenuOptions"]), Sk = Xk.ownCosmeticsInFirstPerson;
+       return (0, sk.jsxs)("label", {
+         className: "CharCustomisationFirstPersonToggle",
+         children: [Ck("general:showInFirstPerson"), (0, sk.jsx)(Ve.b, {
+           checked: (0, Ge.c)(Sk, ek),
+           onChange: kk => {
+             Rk.b.setClientEscMenuOptions({
+               ownCosmeticsInFirstPerson: {
+                 ...Sk,
+                 [ek]: kk.target.checked
+               }
+             })
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L149-L158` → after: `L575-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L575-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L575-L588) · [Before (L149-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L149-L158)

```diff
-       }), [fZ, QZ, sZ, GZ]), (0, hZ.jsx)(hZ.Fragment, {
-         children: Array.from({
-           length: QZ
-         }, ((ZZ, fZ) => (0, hZ.jsx)("div", {
-           ref: ZZ => {
-             rZ.current[fZ] = ZZ
-           },
-           className: "GemsBoughtFlyingGem",
-           children: (0, hZ.jsx)(gZ.g, {})
-         }, fZ)))
+       } = kk;
+       const {
+         t: Xk
+       } = (0, Kk.D)();
+       return (0, sk.jsxs)(yk.R, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, de.e)(Ck, "triedOnGet")
+         },
+         children: [(0, sk.jsx)(ak.c, {
+           name: "store"
+         }), "characters" === ek ? Xk("homePage:getPack", {
+           name: (0, ue.j)(Ck)
+         }) : Xk(Ke[ek])]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L161-L234` → after: `L591-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L591-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L591-L601) · [Before (L161-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L161-L234)

```diff
-     var eZ = QZ(5184);
-     const MZ = 2600,
-       XZ = 1900,
-       dZ = 260,
-       EZ = 600,
-       tZ = 600,
-       iZ = 600,
-       HZ = new Set(["Escape", "Enter", " "]),
-       PZ = 240,
-       UZ = 250,
-       kZ = 580,
-       VZ = 920,
-       DZ = 1200,
-       YZ = [
-         [-90, 1],
-         [-150, .9],
- ... (58 more removed lines; see GitHub link above)
+     var Je = Ck(5180);
+ 
+     function Pe(kk) {
+       let {
+         locked: ek,
+         children: Ck
+       } = kk;
+       return ek ? (0, sk.jsx)(xe, {
+         children: Ck
+       }) : Ck
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L239` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L606) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L239)

```diff
-         bought: QZ
+         children: Ck
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L243-L254` → after: `L610-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L610-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L610-L669) · [Before (L243-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L243-L254)

```diff
-       } = (0, pZ.J)(), [uZ, qZ] = (0, aZ.useState)("load"), [nZ, JZ] = (0, aZ.useState)(null), [cZ, WZ] = (0, aZ.useState)(!1), [SZ] = (0, aZ.useState)(yZ.b), FZ = (0, aZ.useRef)(null), TZ = (0, aZ.useRef)(null), RZ = (0, aZ.useRef)(uZ);
-       RZ.current = uZ;
-       const mZ = null !== (fZ = OZ[QZ.tier]) && void 0 !== fZ ? fZ : OZ[0],
-         lZ = CZ.e[QZ.tier],
-         xZ = QZ.bonus > 0 && null !== QZ.bonusTrack,
-         [wZ, jZ] = (0, aZ.useState)(SZ);
-       (0, KZ.e)(wZ ? "unseen" : null), (0, aZ.useEffect)((() => {
-         const ZZ = setTimeout((() => {
-           jZ(!0)
-         }), UZ + 100);
-         return () => {
-           clearTimeout(ZZ)
+       } = (0, Kk.D)(), {
+         userContext: Sk
+       } = (0, Tk.b)(), wk = null !== (ek = Sk.dailyDrop) && void 0 !== ek && ek.hidden ? Xk("dailyDrop:lockedFromHidden") : Xk("dailyDrop:lockedFrom");
+       return (0, sk.jsx)(oe.g, {
+         tooltipInner: (0, sk.jsx)(sk.Fragment, {
+           children: wk
+         }),
+         children: Ck
+       })
+     }
+     var ce = Ck(40085);
+     const Ae = (0, Xk.memo)((function(kk) {
+       var ek, Ck, ik, Mk, jk, Lk;
+       let {
+         sections: zk,
+         jump: hk,
+ ... (44 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L256-L259` → after: `L671-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L671-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L671-L737) · [Before (L256-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L256-L259)

```diff
-       }), []);
-       const BZ = !SZ && void 0 !== QZ.heldInWallet,
-         Zf = (0, aZ.useRef)(null),
-         [ff, Qf] = (0, aZ.useState)(!1);
+ 
+         function Jk() {
+           if (null !== Yk.current) return;
+           const ek = Tk.current;
+           wk.current = ek.scrollTop;
+           const Xk = ek.getBoundingClientRect().top,
+             Sk = ek.scrollTop + ek.clientHeight >= ek.scrollHeight - 2;
+           let ik = kk[0];
+           for (const Ck of kk) {
+             const kk = Gk.current.get(Ck);
+             kk && (Sk || kk.getBoundingClientRect().top <= Xk + 48) && (ik = Ck)
+           }
+           ik !== Vk.current && (Vk.current = ik, Ck(ik))
+         }
+         return (0, Xk.useEffect)((() => {
+           if (Ce) return;
+ ... (51 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L263-L279` → after: `L749-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L749-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L749-L760) · [Before (L263-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L263-L279)

```diff
-         let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if ("show" !== RZ.current) return;
-         const QZ = BZ ? function() {
-           for (const ZZ of zZ.f.getLandings(zZ.d))
-             if (AZ(ZZ)) return ZZ;
-           return null
-         }() : null;
-         if (BZ && null === QZ && null === Zf.current && !fZ) return WZ(!0), void setTimeout((() => {
-           pf.current(!0)
-         }));
-         const aZ = null !== QZ && void 0 !== QZ ? QZ : BZ ? Zf.current : null,
-           sZ = null === (ZZ = FZ.current) || void 0 === ZZ ? void 0 : ZZ.getBoundingClientRect();
-         null !== aZ && void 0 !== sZ ? (Qf(null === QZ), JZ({
-           landing: aZ,
-           fromX: sZ.left + sZ.width / 2,
-           fromY: sZ.top + sZ.height / 2
- ... (1 more removed lines; see GitHub link above)
+         Ue.current = {
+           ...Ue.current,
+           [kk]: ek
+         }, Xe(), Ck && (0, Ok.c)(Hk, [
+           [kk, ek]
+         ]);
+         const Sk = (0, Qk.f)(ek),
+           Tk = Nk(kk, ek);
+         Sk && null !== Tk && ue((kk => ({
+           ...kk,
+           [Tk]: parseInt(Sk[1])
+         }))), null !== (Xk = le.current) && void 0 !== Xk && Xk.isReady() && le.current.updateCosmetic(kk, ek)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L282-L284` → after: `L763-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L763-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L763-L769) · [Before (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L282-L284)

```diff
-       function sf() {
-         const ZZ = TZ.current;
-         "fly" === RZ.current ? (0, vZ.d)(QZ) : "show" === RZ.current && null !== ZZ && performance.now() - ZZ >= iZ && af()
+       function ze(kk) {
+         Ve((ek => {
+           const Ck = {
+             ...ek
+           };
+           return delete Ck[kk], Ck
+         }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L286-L335` → after: `L771-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L771-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L771-L782) · [Before (L286-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L286-L335)

```diff
-       const Gf = (0, aZ.useRef)(sf);
-       Gf.current = sf;
-       const pf = (0, aZ.useRef)(af);
-       pf.current = af, (0, aZ.useEffect)((() => {
-         const ZZ = document.activeElement;
-         ZZ instanceof HTMLElement && !ZZ.matches("input, textarea, [contenteditable]") && ZZ.blur();
-         const fZ = ZZ => {
-           (HZ.has(ZZ.key) || "Tab" === ZZ.key) && (ZZ.preventDefault(), ZZ.stopImmediatePropagation(), HZ.has(ZZ.key) && !ZZ.repeat && Gf.current())
-         };
-         return window.addEventListener("keydown", fZ, {
-           capture: !0
-         }), () => {
-           window.removeEventListener("keydown", fZ, {
-             capture: !0
-           })
-         }
- ... (34 more removed lines; see GitHub link above)
+ 
+       function he(kk) {
+         Object.keys(we).length > 0 && Ve({});
+         const ek = (0, gk.p)(kk, Ue.current, De, se);
+         for (const [Ck, Xk] of ek) Le(Ck, Xk, !1);
+         ek.length > 0 && (0, Ok.c)(Hk, ek)
+       }(0, Ak.c)("cosmeticsUpdated", (kk => {
+         let ek = !1;
+         for (const {
+             local: Ck,
+             CS: Xk,
+             XS: Sk
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L338-L344` → after: `L788-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L788-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L788-L792) · [Before (L338-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L338-L344)

```diff
-         if ("exit" === uZ) {
-           const ZZ = setTimeout((() => {
-             (0, vZ.d)(QZ)
-           }), SZ ? 0 : dZ);
-           return () => {
-             clearTimeout(ZZ)
-           }
+         ek && (Re.current = !0)
+       })), (0, Xk.useEffect)((() => {
+         if (!ke) {
+           for (const [kk, ek] of Object.entries(Hk.getPlayerCosmetics())) Le(kk, ek, !1);
+           Xe()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L346-L373` → after: `L794-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L794-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L794-L862) · [Before (L346-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L346-L373)

```diff
-       }), [uZ, mZ, xZ, QZ, SZ, BZ]);
-       const Nf = QZ.amount + QZ.bonus;
-       return (0, hZ.jsx)(NZ.e, {
-         className: "GemsBoughtScreen",
-         close: sf,
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "gemsBought",
-         closeOnPressBackground: !1,
-         escDoesExit: !1,
-         children: (0, hZ.jsxs)("div", {
-           className: GZ()("GemsBought", `GemsBought_${uZ}`, `GemsBought_tier${QZ.tier}`, {
-             GemsBoughtBig: mZ.big,
-             GemsBoughtOwnWallet: ff
-           }),
-           style: {
- ... (12 more removed lines; see GitHub link above)
+       }), [ke]), (0, Xk.useEffect)((() => () => {
+         je()
+       }), []);
+       const De = Hk.getOwnedCosmeticPacks(),
+         Ee = (0, Je.e)(Hk.dailyDrop, De),
+         se = (kk, ek) => (0, Je.h)(Ee, kk, ek),
+         Ie = (0, qk.usePurchasesAllowed)(),
+         te = (0, Xk.useMemo)((() => {
+           const kk = new Map;
+           for (const ek of zk) "characters" !== ek && kk.set(ek, ee(ek, De, Ie, de));
+           return kk
+         }), [zk, De, Ie, de]),
+         We = Hk.getPlayerRanks(),
+         He = Hk === wk.NULL_USER_CONTEXT ? "" : Hk.getPlayerName(),
+         ve = null !== (jk = null !== (Lk = we.nameColour) && void 0 !== Lk ? Lk : Hk.getPlayerCosmetics().nameColour) && void 0 !== jk ? jk : Yk.d,
+         me = (0, Xk.useMemo)((() => ({
+ ... (53 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L375-L394` → after: `L864-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L864-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L864-L967) · [Before (L375-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L375-L394)

```diff
-           }), (0, hZ.jsxs)("div", {
-             className: "GemsBoughtStage",
-             children: [(0, hZ.jsx)("div", {
-               className: "GemsBoughtRays"
-             }), (0, hZ.jsx)("div", {
-               className: "GemsBoughtGlow"
-             }), (0, hZ.jsx)("div", {
-               className: "GemsBoughtRing"
-             }), mZ.big && (0, hZ.jsx)("div", {
-               className: "GemsBoughtRing GemsBoughtRingSecond"
-             }), (0, hZ.jsx)("div", {
-               className: "GemsBoughtShards",
-               children: YZ.slice(0, mZ.shards).map(((ZZ, fZ) => {
-                 let [QZ, aZ] = ZZ;
-                 return (0, hZ.jsx)("div", {
-                   className: "GemsBoughtShard",
- ... (4 more removed lines; see GitHub link above)
+             return "nameColour" !== kk || (0, tk.Zc)(Ck, ek) ? [] : [dk.v.rank]
+           }(kk, ek, We),
+           uk = 0 === Vk.length;
+         return (0, sk.jsx)(Pe, {
+           locked: wk,
+           children: (0, sk.jsxs)("div", {
+             "data-pad-focusable": !0,
+             className: Gk()("CharCustomPartWrapper", {
+               SelectedCharCustomPartWrapper: Xk && !Sk,
+               TryingOnCharCustomPartWrapper: Sk,
+               DisabledCharCustomPartWrapper: !uk,
+               CharCustomPartWrapperProfileEffect: "profileEffect" === kk
+             }),
+             onClick: () => {
+               if (!uk) return Ck = {
+                 CS: kk,
+ ... (88 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L396-L397` → after: `L969-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L969-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L969-L989) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L396-L397)

```diff
-                   children: (0, hZ.jsx)(gZ.g, {})
-                 }, fZ)
+                   children: [(0, sk.jsx)("div", {
+                     className: "CharacterPresetCardPreview",
+                     style: {
+                       backgroundImage: `url(${(0,Zk.h)(ek)})`
+                     }
+                   }), ik && (0, sk.jsx)(ak.c, {
+                     name: "lock",
+                     className: "LockedCosmeticIcon"
+                   })]
+                 })
+               }, ek)
+             }))
+           }), Oe.map((kk => {
+             let [ek, {
+               cosmetics: Ck
+             }] = kk;
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L399-L407` → after: `L991-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L991-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L991-L1004) · [Before (L399-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L399-L407)

```diff
-             }), (0, hZ.jsx)("div", {
-               className: "GemsBoughtPileDrop",
-               children: (0, hZ.jsx)("img", {
-                 ref: FZ,
-                 className: "GemsBoughtPile",
-                 src: lZ,
-                 alt: "",
-                 draggable: !1
-               })
+             }, ek)
+           }))]
+         })
+       }
+ 
+       function oC(kk) {
+         return (0, sk.jsxs)(sk.Fragment, {
+           children: [("cape" === kk || "nameColour" === kk) && !(0, dk.c)(We) && (0, sk.jsxs)("div", {
+             className: "CharCustomisationBodyHeader",
+             children: [(0, sk.jsx)(Uk.d, {}), Wk((0, Uk.p)(Date.now()).unlockWithKey), Ie && (0, sk.jsx)(yk.i, {
+               onClick: () => {
+                 vk()
+               },
+               children: Wk("general:getItNow")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L409-L432` → after: `L1006-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1006-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1006-L1022) · [Before (L409-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L409-L432)

```diff
-           }), (0, hZ.jsxs)("div", {
-             className: "GemsBoughtText",
-             children: [(0, hZ.jsx)("div", {
-               className: "GemsBoughtTitle SmallTextBold",
-               children: sZ("gemsBought:title")
-             }), (0, hZ.jsxs)("div", {
-               className: "GemsBoughtAmount",
-               children: [(0, hZ.jsx)("div", {
-                 className: "GemsBoughtAmountFlash"
-               }), (0, hZ.jsx)(gZ.g, {}), (0, hZ.jsx)("span", {
-                 children: QZ.amount.toLocaleString()
-               })]
-             }), (0, hZ.jsx)("div", {
-               className: "GemsBoughtName SmallTextBold",
-               children: sZ("gemsBought:superGems")
-             }), xZ && (0, hZ.jsx)("div", {
- ... (8 more removed lines; see GitHub link above)
+           }), "characters" === kk && SC(), "emote" === kk && (0, sk.jsx)(Te, {
+             emotes: te.get("emote"),
+             equippedEmoteIds: (0, gk.w)(Ue.current.emote, De, se),
+             ownedPacks: De,
+             onUpdateLoadout: kk => {
+               const ek = (0, Pk.l)(kk);
+               var Ck;
+               Ue.current = {
+                 ...Ue.current,
+                 emote: ek
+               }, Hk.setPlayerCosmetics("emote", ek), Xe(), Ck = ek, Me.current = Ck, null !== re.current && clearTimeout(re.current), re.current = setTimeout(je, 350)
+             },
+             onEmoteSelected: kk => {
+               ye(kk), xe({
+                 kind: "piece",
+                 CS: "emote",
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L435-L436` → after: `L1044-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1044-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1044-L1062) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L435-L436)

```diff
-           }), BZ && (cZ || null !== nZ) && (0, hZ.jsxs)(hZ.Fragment, {
-             children: [(0, hZ.jsx)(oZ, {
+           }))]
+         });
+         var ek
+       }
+       return (0, sk.jsx)("div", {
+         className: "CharCustomisationBody",
+         children: (0, sk.jsxs)("div", {
+           className: "CharCustomisationBodyInner",
+           children: [(0, sk.jsxs)("div", {
+             className: "CharCustomisationPreviewColumn",
+             children: [qe && (0, sk.jsx)("div", {
+               className: "CharCustomisationPreview CharCustomisationPreviewFallback",
+               children: (0, sk.jsx)(rk.e, {
+                 cosmetics: {
+                   ...Ue.current,
+                   ...we
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L438-L446` → after: `L1064-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1064-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1064-L1082) · [Before (L438-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L438-L446)

```diff
-               counting: ff
-             }), (0, hZ.jsx)(LZ, {
-               flight: nZ,
-               count: mZ.walletGems,
-               total: Nf,
-               endAfterMs: ff ? EZ : void 0,
-               takeHeld: () => (0, vZ.w)(QZ),
-               onDone: () => {
-                 ff ? qZ("exit") : (0, vZ.d)(QZ)
+               forcedCosmetics: we,
+               QG: Ae.id,
+               emotePlaySeq: Ae.seq,
+               nametag: me,
+               AS: !0,
+               loadingOutfit: Hk.getPlayerCosmetics(),
+               onReady: () => {
+                 for (const kk of Vk.s) Le(kk, Ue.current[kk], !1)
+               },
+               onDrawn: () => {},
+               onSetupFailed: () => {
+                 be(!0)
+               }
+             }), null !== kC && (0, sk.jsx)(ie, {
+               CS: kC.CS,
+               XS: kC.XS,
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L449-L454` → after: `L1090-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1090-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1090-L1112) · [Before (L449-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L449-L454)

```diff
-           }), (0, hZ.jsx)("button", {
-             type: "button",
-             className: "GemsBoughtTap",
-             "data-pad-default-focus": !0,
-             "aria-label": sZ("gemsBought:tapToContinue"),
-             onClick: sf
+           }), (0, sk.jsx)("div", {
+             ref: pe,
+             className: "CharCustomisPartSelectorWrapper",
+             ...ne,
+             children: zk.map((kk => {
+               const ek = (0, Ge.b)(kk, Ue.current);
+               return (0, sk.jsxs)("section", {
+                 ref: Ze(kk),
+                 className: Gk()("CharCustomisationSection", {
+                   CharCustomisationSectionPending: !fe(kk)
+                 }),
+                 children: [(0, sk.jsxs)("h3", {
+                   className: Gk()("CharCustomisationSectionHeading SmallTextBold", {
+                     CharCustomisationSectionHeadingSwitch: null !== ek
+                   }),
+                   children: [(0, sk.jsx)(ak.c, {
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L458` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1116) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L458)

```diff
-     }
+     }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L460-L463` → after: `L1118-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1118-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1118-L1121) · [Before (L460-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L460-L463)

```diff
-   39528: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       soundManager: () => zZ,
-       soundVolumes: () => uZ
+   39810: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => ik,
+       g: () => wk
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L465-L514` → after: `L1123-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1123-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1123-L1127) · [Before (L465-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L465-L514)

```diff
-     var aZ = QZ(13968),
-       sZ = QZ(8451),
-       GZ = QZ(13962),
-       pZ = QZ(39533),
-       yZ = QZ(39577),
-       rZ = QZ(23),
-       NZ = QZ(20),
-       gZ = QZ(39538),
-       IZ = QZ(39545),
-       CZ = QZ(39554),
-       KZ = QZ(39564),
-       vZ = QZ(39569);
-     const uZ = {
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
- ... (34 more removed lines; see GitHub link above)
+     var Xk = Ck(2756),
+       Sk = Ck(2058);
+     const Tk = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L516-L517` → after: `L1129-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1129-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1129-L1138) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L516-L517)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       save(kk, ek) {
+         kk !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = kk;
+         for (const [Xk, Sk] of ek) this.pending.set(Xk, Sk);
+         if (null !== this.timer) return;
+         const Ck = this.lastSentAt + 1100 - Date.now();
+         Ck <= 0 ? this.send(kk) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), Ck), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L519-L520` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1140-L1141) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L519-L520)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L522-L524` → after: `L1143-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1143-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1143-L1171) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L522-L524)

```diff
-       unloadOnceIdle() {
-         (0, GZ.g)(this._howl, (() => {
-           this._unloaded = !0
+       send(kk) {
+         const ek = Array.from(this.pending, (kk => {
+           let [ek, Ck] = kk;
+           return {
+             CS: ek,
+             XS: Ck
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const Ck = ++this.sends;
+         for (const {
+             CS: Sk
+           }
+           of ek) this.latestSend.set(Sk, Ck);
+         const Xk = kk => {
+             for (const {
+ ... (13 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L527-L528` → after: `L1174-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1174-L1175) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L527-L528)

```diff
-       setGlobalVolume(ZZ) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", ZZ), this._howl.volume(ZZ)
+       get sendCount() {
+         return this.sends
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L530-L535` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1177-L1178) · [Before (L530-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L530-L535)

```diff
-     }
-     const zZ = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
-           for (const fZ of Object.values(this.stereoSounds)) fZ.setGlobalVolume(ZZ)
-         }))
+       failedSince(kk) {
+         return [...this.unsaved.values()].some((ek => ek > kk))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L537-L539` → after: `L1180-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1180-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1180-L1183) · [Before (L537-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L537-L539)

```diff
-       play(ZZ, fZ) {
-         const QZ = this.loadSound(this.stereoSounds, ZZ).play();
-         return QZ.setRelativeVolume(fZ), QZ
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((kk => {
+           this.heldWaiters.push(kk)
+         }))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L541-L544` → after: `L1185-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1185-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1185-L1193) · [Before (L541-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L541-L544)

```diff
-       preload(ZZ) {
-         const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
-         if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
-         for (const QZ of fZ) this.loadSound(this.stereoSounds, QZ)
+     };
+ 
+     function wk() {
+       const kk = Tk.sendCount;
+       return {
+         whenSaved: async () => {
+           const ek = await Tk.whenSaved();
+           return Tk.failedSince(kk) ? "failed" : ek ? "saved" : "unsaved"
+         }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L546-L561` → after: `L1195-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1195-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1195-L1203) · [Before (L546-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L546-L561)

```diff
-       preloadAtIdle(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
-         const QZ = ZZ.filter((ZZ => !this.idlePreloads.has(ZZ)));
-         for (const sZ of QZ) this.idlePreloads.add(sZ);
-         const aZ = this.idlePreloadGeneration;
-         (0, IZ.b)(QZ, {
-           ...fZ,
-           GZ: () => aZ !== this.idlePreloadGeneration,
-           fetchFile: ZZ => {
-             this.idlePreloads.delete(ZZ);
-             try {
-               return this.preload(ZZ), Promise.resolve()
-             } catch (fZ) {
-               return Promise.reject(fZ)
-             }
-           }
+     }
+ 
+     function ik(kk, ek) {
+       for (const [Ck, Xk] of ek) kk.setPlayerCosmetics(Ck, Xk);
+       if (null === Xk.gameBridge.latest("connectedGame").websocketUrl) Tk.save(kk, ek);
+       else
+         for (const [Ck, Sk] of ek) Xk.gameBridge.send("updateMyCosmetic", {
+           CS: Ck,
+           XS: Sk
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L563-L564` → after: `L1205-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1205-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1205-L1234) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L563-L564)

```diff
-       }
-       loadSound(ZZ, fZ) {
+     }
+   },
+   40085: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => dk,
+       h: () => Jk,
+       j: () => Pk
+     });
+     var Xk = Ck(62),
+       Sk = Ck(447),
+       Tk = Ck(21),
+       wk = Ck(1386),
+       ik = Ck(5171),
+       Gk = Ck(5180),
+       Vk = Ck(26);
+     let Yk = null;
+ ... (14 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L566-L583` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/279.js#L1236) · [Before (L566-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/279.js#L566-L583)

```diff
-         if (QZ) return QZ;
-         const sZ = this.makeSound(ZZ, fZ);
-         for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
-           var GZ;
-           ZZ[pZ] || this.makeSound(ZZ, pZ)
-         }
-         return sZ
-       }
-       makeSound(ZZ, fZ) {
-         (0, KZ.c)(fZ);
-         const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
-         return ZZ[fZ] = QZ, QZ
-       }
-       freeSoundsAfterGame() {
-         (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
- ... (2 more removed lines; see GitHub link above)
+         void 0 !== Sk && ek(Xk, Sk) && (Ck[Xk] = Sk)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L7)

```diff
-   39528: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       soundManager: () => zZ,
-       soundVolumes: () => uZ
+   40300: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => yk,
+       g: () => Uk,
+       h: () => Ak
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L9-L20` → after: `L10-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L10-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L10-L145) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L9-L20)

```diff
-     var aZ = QZ(13968),
-       sZ = QZ(8451),
-       GZ = QZ(13962),
-       pZ = QZ(39533),
-       yZ = QZ(39577),
-       rZ = QZ(23),
-       NZ = QZ(20),
-       gZ = QZ(39538),
-       IZ = QZ(39545),
-       CZ = QZ(39554),
-       KZ = QZ(39564),
-       vZ = QZ(39569);
+     var Xk = Ck(1363),
+       Sk = Ck.n(Xk),
+       Tk = Ck(2121),
+       wk = Ck(396),
+       ik = Ck(4639),
+       Gk = Ck(1510),
+       Vk = Ck(2856),
+       Yk = Ck(2007),
+       dk = Ck(2959),
+       uk = Ck(3398),
+       Kk = Ck(3521),
+       Qk = Ck(5287),
+       Jk = Ck(4208),
+       Pk = Ck(5508),
+       xk = Ck(5975),
+       ck = Ck(1402);
+ ... (120 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L22-L26` → after: `L147-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L147-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L147-L151) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L22-L26)

```diff
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
-       thirdPersonReload: .08,
-       gunShot: .4
+       "Tier 1": 1,
+       "Tier 2": 2,
+       "Tier 3": 3,
+       "Tier 4": 4,
+       "Tier 5": 5
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L28-L33` → after: `L153-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L153-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L153-L1191) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L28-L33)

```diff
-     class qZ {
-       constructor(ZZ, fZ) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yZ.e, this._volumeMultiplier.setMultiplierType("globalVolume", fZ), this._howl = (0, pZ.countDecodesAs)(new sZ.Howl({
-           src: [...(0, aZ.q)(ZZ).src],
-           pool: 15
-         }), "sound")
+     var lk = Ck(40101);
+     const pk = 10,
+       nk = 20,
+       fk = 45,
+       Zk = 60,
+       ak = 80,
+       qk = {
+         common: [{
+           item: "Cooked Porkchop",
+           amount: 32
+         }, {
+           item: "Steak",
+           amount: 32
+         }, {
+           item: "Block of Coal",
+           amount: 8
+ ... (1023 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L35-L41` → after: `L1193-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1193-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L1193-L1222) · [Before (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L35-L41)

```diff
-       play() {
-         const ZZ = this._howl.play(GZ.b);
-         (0, GZ.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ZZ);
-         const fZ = {
-           stop: () => {
-             var QZ;
-             return null === (QZ = this.liveHowl()) || void 0 === QZ || QZ.stop(ZZ), fZ
+     }
+ 
+     function Ke(kk) {
+       return void 0 !== kk && !((ek = kk).endsWith("_none") || ek === Gk.f);
+       var ek
+     }
+ 
+     function Qe(kk) {
+       let {
+         outfit: ek,
+         fallback: Ck
+       } = kk;
+       const {
+         userContext: Sk
+       } = (0, Ak.b)(), Tk = (0, Xk.useRef)(null), {
+         previewEmote: wk,
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L43-L45` → after: `L1224-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L1224-L1225) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L43-L45)

```diff
-           fade: (QZ, aZ, sZ) => {
-             var GZ;
-             return null === (GZ = this.liveHowl()) || void 0 === GZ || GZ.fade(QZ, aZ, sZ, ZZ), fZ
+           onDrawn: () => {
+             null !== dk && Gk(dk)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L47-L49` → after: `L1227-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1227-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L1227-L1333) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L47-L49)

```diff
-           rate: QZ => {
-             var aZ;
-             return null === (aZ = this.liveHowl()) || void 0 === aZ || aZ.rate(QZ, ZZ), fZ
+           onSetupFailed: () => {
+             Yk(!0)
+           }
+         })
+       })
+     }
+   },
+   40294: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => uk,
+       c: () => Kk
+     });
+     Ck(5982);
+     var Xk = Ck(62),
+       Sk = Ck(2043),
+       Tk = Ck(5246),
+ ... (91 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L51-L68` → after: `L1335-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1335-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L1335-L1343) · [Before (L51-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L51-L68)

```diff
-           setRelativeVolume: QZ => {
-             if (QZ > 1) throw new Error("Volume should be <= 1");
-             const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
-               sZ = this.liveHowl();
-             return sZ && (0, GZ.f)(sZ, Math.min(1, aZ * this._volumeMultiplier.getTotalMultipliedVal()), ZZ), fZ
-           }
-         };
-         return fZ
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
- ... (2 more removed lines; see GitHub link above)
+           Tk = this.heldWaiters;
+         this.heldWaiters = [];
+         const wk = Sk.c.updateCosmetics(kk, ek).then((() => (Xk(!0), !0)), (kk => (console.error("Failed to update cosmetics", kk), Xk(!1), !1))),
+           ik = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([ik, wk]).then((kk => {
+           let [ek, Ck] = kk;
+           return this.sendsInFlight--, ek && Ck
+         })), this.inFlight.then((kk => {
+           for (const ek of Tk) ek(kk)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L71-L72` → after: `L1346-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1346-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L1346-L1347) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L71-L72)

```diff
-       setGlobalVolume(ZZ) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", ZZ), this._howl.volume(ZZ)
+       get sendCount() {
+         return this.sends
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L74-L78` → after: `L1349-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1349-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L1349-L1354) · [Before (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L74-L78)

```diff
-     }
-     const zZ = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
-           for (const fZ of Object.values(this.stereoSounds)) fZ.setGlobalVolume(ZZ)
+       failedSince(kk) {
+         return [...this.unsaved.values()].some((ek => ek > kk))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((kk => {
+           this.heldWaiters.push(kk)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L81-L83` → after: `L1357-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1357-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L1357-L1365) · [Before (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L81-L83)

```diff
-       play(ZZ, fZ) {
-         const QZ = this.loadSound(this.stereoSounds, ZZ).play();
-         return QZ.setRelativeVolume(fZ), QZ
+     };
+ 
+     function wk() {
+       const kk = Tk.sendCount;
+       return {
+         whenSaved: async () => {
+           const ek = await Tk.whenSaved();
+           return Tk.failedSince(kk) ? "failed" : ek ? "saved" : "unsaved"
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L85-L88` → after: `L1367-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1367-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L1367-L1467) · [Before (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L85-L88)

```diff
-       preload(ZZ) {
-         const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
-         if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
-         for (const QZ of fZ) this.loadSound(this.stereoSounds, QZ)
+     }
+ 
+     function ik(kk, ek) {
+       for (const [Ck, Xk] of ek) kk.setPlayerCosmetics(Ck, Xk);
+       if (null === Xk.gameBridge.latest("connectedGame").websocketUrl) Tk.save(kk, ek);
+       else
+         for (const [Ck, Sk] of ek) Xk.gameBridge.send("updateMyCosmetic", {
+           CS: Ck,
+           XS: Sk
+         })
+     }
+   },
+   40101: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => uk,
+       d: () => wk,
+ ... (85 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L90-L104` → after: `L1469-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1469-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L1469-L1540) · [Before (L90-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L90-L104)

```diff
-       preloadAtIdle(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
-         const QZ = ZZ.filter((ZZ => !this.idlePreloads.has(ZZ)));
-         for (const sZ of QZ) this.idlePreloads.add(sZ);
-         const aZ = this.idlePreloadGeneration;
-         (0, IZ.b)(QZ, {
-           ...fZ,
-           GZ: () => aZ !== this.idlePreloadGeneration,
-           fetchFile: ZZ => {
-             this.idlePreloads.delete(ZZ);
-             try {
-               return this.preload(ZZ), Promise.resolve()
-             } catch (fZ) {
-               return Promise.reject(fZ)
-             }
+     }
+     const ik = {
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+         min: 2,
+         max: 4
+       }, {
+ ... (56 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L106` → after: `L1542-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1542-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L1542-L1558) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L106)

```diff
-         })
+           return 72 * ek
+         },
+         Xk = .3 - .78 * ek,
+         Sk = .5 - .78 * ek,
+         Tk = .6 - .7 * ek,
+         wk = .8 - .6 * ek;
+       let ik = Ck(Xk),
+         Gk = Ck(Sk) - ik,
+         Vk = Ck(Tk) - Gk - ik,
+         Yk = Ck(wk) - Vk - Gk - ik;
+       Xk < .041 && (Gk /= 1 - ik, Vk /= 1 - ik, Yk /= 1 - ik, ik = 0), Sk < .041 && (ik /= 1 - Gk, Vk /= 1 - Gk, Yk /= 1 - Gk, Gk = 0), Tk < .041 && (ik /= 1 - Vk, Gk /= 1 - Vk, Yk /= 1 - Vk, Vk = 0), wk < .041 && (ik /= 1 - Yk, Gk /= 1 - Yk, Vk /= 1 - Yk, Yk = 0);
+       return {
+         commonProb: ik,
+         uncommonProb: Gk,
+         rareProb: Vk,
+         epicProb: Yk,
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L108-L116` → after: `L1560-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1560-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L1560-L1595) · [Before (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L108-L116)

```diff
-       loadSound(ZZ, fZ) {
-         const QZ = ZZ[fZ];
-         if (QZ) return QZ;
-         const sZ = this.makeSound(ZZ, fZ);
-         for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
-           var GZ;
-           ZZ[pZ] || this.makeSound(ZZ, pZ)
-         }
-         return sZ
+     }
+ 
+     function dk(kk) {
+       const {
+         commonProb: ek,
+         uncommonProb: Ck,
+         rareProb: Xk,
+         epicProb: Sk,
+         legendaryProb: Tk
+       } = Yk(kk);
+       return [{
+         item: "Tier 1",
+         weight: ek
+       }, {
+         item: "Tier 2",
+         weight: Ck
+ ... (20 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L118-L130` → after: `L1597-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1597-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/280.js#L1597-L1600) · [Before (L118-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/280.js#L118-L130)

```diff
-       makeSound(ZZ, fZ) {
-         (0, KZ.c)(fZ);
-         const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
-         return ZZ[fZ] = QZ, QZ
-       }
-       freeSoundsAfterGame() {
-         (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
-       }
-     }
-   }
+     }
+   },
+   40309: () => {},
+   40316: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [280, 281];
+ export const ids = [281, 282];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L4)

```diff
-   42649: (ZZ, fZ, QZ) => {
+   39831: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L6)

```diff
-       GiftOpening: () => pf
+       GemsBought: () => Hk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L9)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var Xk = Ck(62),
+       Sk = Ck(1363),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L11-L45` → after: `L11-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L11-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L11-L31) · [Before (L11-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L11-L45)

```diff
-       pZ = QZ(1509),
-       yZ = QZ(20),
-       rZ = QZ(1937),
-       NZ = QZ(4822),
-       gZ = QZ(7453),
-       IZ = QZ(1909),
-       CZ = QZ(1829),
-       KZ = QZ(4513),
-       vZ = QZ(4811),
-       uZ = QZ(4500),
-       qZ = QZ(1422),
-       zZ = QZ(6494),
-       hZ = QZ(1395);
-     const oZ = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (19 more removed lines; see GitHub link above)
+       wk = Ck(1510),
+       ik = Ck(5044),
+       Gk = Ck(39836),
+       Vk = Ck(7714),
+       Yk = Ck(4702),
+       dk = Ck(5644),
+       uk = Ck(3402),
+       Kk = Ck(6709),
+       Qk = Ck(5396),
+       Jk = Ck(5248),
+       Pk = Ck(5246),
+       xk = Ck(5256),
+       ck = Ck(1402);
+     const Ak = (0, Xk.forwardRef)((function(kk, ek) {
+         var Ck, Xk;
+         let {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L47-L97` → after: `L33-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L33-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L33-L42) · [Before (L47-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L47-L97)

```diff
-           children: [(0, hZ.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, hZ.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [rZ && (0, hZ.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: rZ
-               }), "blocks" === fZ && (0, hZ.jsxs)("svg", {
-                 className: "GiftBoxCracks",
-                 viewBox: "0 0 100 80",
-                 "aria-hidden": !0,
-                 children: [(0, hZ.jsx)("polyline", {
-                   points: "50,0 44,18 56,30 47,48 58,62 52,80"
-                 }), (0, hZ.jsx)("polyline", {
-                   points: "44,18 24,26 14,44"
-                 }), (0, hZ.jsx)("polyline", {
- ... (35 more removed lines; see GitHub link above)
+           className: "GemsBoughtWallet",
+           children: (0, ck.jsx)(Yk.e, {
+             className: "PremiumCurrencyAmountBalance",
+             amount: null === Tk ? null : wk
+           })
+         })
+       })),
+       yk = 520,
+       Uk = 220,
+       Rk = 100;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L100-L109` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L45-L51) · [Before (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L100-L109)

```diff
-       const [QZ] = fZ.cosmeticPacks;
-       return void 0 !== QZ ? (0, bZ.i)(QZ) : fZ.superDays > 0 ? ZZ("paymentHistory:superRankDays", {
-         count: fZ.superDays
-       }) : fZ.hyperDays > 0 ? ZZ("paymentHistory:hyperRankDays", {
-         count: fZ.hyperDays
-       }) : void 0 !== fZ.seasonPassLevel ? ZZ("paymentHistory:seasonPassLevel", {
-         level: fZ.seasonPassLevel
-       }) : ZZ("paymentHistory:premiumCurrency", {
-         count: fZ.premiumCurrency
-       })
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       try {
+         const Xk = Gk.soundManager.play(kk, ek);
+         1 !== Ck && Xk.rate(Ck)
+       } catch (Xk) {
+         console.warn("[gems-bought] a sound failed to play", Xk)
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L113-L120` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L55-L61) · [Before (L113-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L113-L120)

```diff
-       var fZ, QZ;
-       const {
-         t: aZ
-       } = (0, pZ.J)(), sZ = (0, cZ.h)(null !== (fZ = ZZ.message) && void 0 !== fZ ? fZ : "");
-       return null === sZ ? null : aZ(sZ.key, {
-         name: ZZ.recipientName,
-         tier: null !== (QZ = ZZ.tierLabel) && void 0 !== QZ ? QZ : ""
-       })
+       const ek = kk.getBoundingClientRect();
+       if (0 === ek.width || 0 === ek.height) return !1;
+       for (const Ck of document.elementsFromPoint(ek.left + ek.width / 2, ek.top + ek.height / 2))
+         if (null === Ck.closest(".GemsBoughtScreen")) {
+           if (kk.contains(Ck)) return !0;
+           if (!fk(Ck)) return !1
+         } return !1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L124-L145` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L66-L71) · [Before (L124-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L124-L145)

```diff
-       let {
-         gift: fZ,
-         shown: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, pZ.J)(), sZ = WZ(fZ);
-       return (0, hZ.jsxs)("div", {
-         className: GZ()("GiftOpeningCard", {
-           GiftOpeningCardShown: QZ
-         }),
-         children: [(0, hZ.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: AZ(aZ, fZ.items)
-         }), null !== sZ && (0, hZ.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
- ... (6 more removed lines; see GitHub link above)
+       return !(kk instanceof HTMLImageElement || kk instanceof HTMLCanvasElement || kk instanceof HTMLVideoElement || kk instanceof HTMLIFrameElement || kk instanceof SVGElement) && [null, "::before", "::after"].every((ek => function(kk) {
+         var ek;
+         if ("none" !== kk.backgroundImage) return !1;
+         const Ck = null === (ek = /rgba?\(([^)]*)\)/.exec(kk.backgroundColor)) || void 0 === ek ? void 0 : ek[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === kk.backgroundColor || void 0 !== Ck && Number(Ck) < nk
+       }(getComputedStyle(kk, ek))))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L150` → after: `L76-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L76-L81) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L150)

```diff
-         gift: fZ
+         flight: ek,
+         count: Ck,
+         total: Sk,
+         endAfterMs: Tk = Rk,
+         takeHeld: wk,
+         onDone: ik
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L152-L155` → after: `L83-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L83-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L83-L158) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L152-L155)

```diff
-       const QZ = WZ(fZ);
-       return null === QZ ? null : (0, hZ.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${QZ}"`
+       const Gk = (0, Xk.useRef)([]),
+         Vk = (0, Xk.useRef)(ik);
+       Vk.current = ik;
+       const dk = (0, Xk.useRef)(wk);
+       dk.current = wk;
+       const uk = (0, Xk.useRef)(null);
+       return (0, Xk.useEffect)((() => {
+         if (null === ek) return;
+         const {
+           landing: kk,
+           fromX: Xk,
+           fromY: wk
+         } = ek, ik = kk.getBoundingClientRect(), Yk = ik.left + ik.width / 2, Kk = ik.top + ik.height / 2, Qk = null === uk.current;
+         uk.current ??= dk.current();
+         const Jk = uk.current > 0 ? uk.current : Sk,
+           Pk = Math.floor(Jk / Ck);
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L161-L165` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L239) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L161-L165)

```diff
-         gift: fZ,
-         preview: QZ,
-         analyticsValue: aZ,
-         onReplay: sZ,
-         onClose: GZ
+         bought: Ck
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L169-L642` → after: `L243-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L243-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L243-L254) · [Before (L169-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L169-L642)

```diff
-       } = (0, pZ.J)(), {
-         gameState: gZ
-       } = (0, yZ.p)(["gameState"]), KZ = !QZ && fZ.items.cosmeticPacks.length > 0 && !(0, yZ.h)(gZ);
-       return (0, hZ.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [QZ && (0, hZ.jsxs)(IZ.d, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: sZ,
-           children: [(0, hZ.jsx)(CZ.d, {
-             name: "rotate-right"
-           }), " ", NZ("giftOpening:replay")]
-         }), KZ && (0, hZ.jsx)(IZ.d, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
-           touchPressOn: "pointerup",
- ... (458 more removed lines; see GitHub link above)
+       } = (0, wk.D)(), [Jk, Pk] = (0, Xk.useState)("load"), [yk, Uk] = (0, Xk.useState)(null), [Rk, nk] = (0, Xk.useState)(!1), [fk] = (0, Xk.useState)(ik.b), Hk = (0, Xk.useRef)(null), vk = (0, Xk.useRef)(null), mk = (0, Xk.useRef)(Jk);
+       mk.current = Jk;
+       const Ok = null !== (ek = Wk[Ck.tier]) && void 0 !== ek ? ek : Wk[0],
+         gk = uk.b[Ck.tier],
+         Nk = Ck.bonus > 0 && null !== Ck.bonusTrack,
+         [Bk, Fk] = (0, Xk.useState)(fk);
+       (0, Kk.h)(Bk ? "unseen" : null), (0, Xk.useEffect)((() => {
+         const kk = setTimeout((() => {
+           Fk(!0)
+         }), Dk + 100);
+         return () => {
+           clearTimeout(kk)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L644-L702` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L256-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L256-L259) · [Before (L644-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L644-L702)

```diff
-         fZ.closePath(), fZ.fill()
-       }))
-     }
- 
-     function mZ(ZZ, fZ) {
-       return OZ(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, fZ, ((fZ, QZ) => {
-         const aZ = fZ.createRadialGradient(QZ / 2, QZ / 2, 0, QZ / 2, QZ / 2, QZ / 2);
-         aZ.addColorStop(0, "rgba(255,255,255,1)"), aZ.addColorStop(.25, ZZ), aZ.addColorStop(1, "rgba(0,0,0,0)"), fZ.fillStyle = aZ, fZ.fillRect(0, 0, QZ, QZ)
-       }))
-     }
-     const lZ = {
-       classic: ZZ => [FZ("#e63946", ZZ), FZ("#ffffff", ZZ), FZ("#ffd166", ZZ), FZ("#2a9d8f", ZZ), RZ("#ffd166", ZZ, 14)],
-       blocks: ZZ => [TZ("#6abe30", "#8a5a33", ZZ), TZ("#8a5a33", "#6d4426", ZZ), TZ("#9da3a6", "#7b8083", ZZ), TZ("#7ff3f0", "#3fb7c0", ZZ)],
-       sweater: ZZ => [mZ("#ffffff", ZZ, 18), mZ("#dff3ff", ZZ, 12), RZ("#ffffff", ZZ, 12)],
-       festive: ZZ => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((fZ => function(ZZ, fZ) {
-         return OZ(26, fZ, ((fZ, QZ) => {
- ... (43 more removed lines; see GitHub link above)
+       }), []);
+       const ke = !fk && void 0 !== Ck.heldInWallet,
+         ee = (0, Xk.useRef)(null),
+         [Ce, Xe] = (0, Xk.useState)(!1);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L704-L840` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L261) · [Before (L704-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L704-L840)

```diff
-     function jZ(ZZ) {
-       return ZZ[Math.floor(Math.random() * ZZ.length)]
-     }
-     class BZ {
-       constructor(ZZ, fZ) {
-         var QZ, aZ, sZ;
-         this.canvas = ZZ, this.options = fZ, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const fZ = Math.min(ZZ - this.lastAt, 50);
-           this.lastAt = ZZ, this.spawnLingering(fZ), this.step(fZ), this.draw();
-           const QZ = ZZ < this.embersUntil || ZZ < this.rainUntil;
-           this.frame = this.particles.length > 0 || QZ ? requestAnimationFrame(this.oC) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = ZZ.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, fZ.phone ? 1.5 : 2), this.sprites = (QZ = fZ.wrap, aZ = YZ[fZ.tier], sZ = this.scale, {
-           burst: lZ[QZ](sZ),
-           spark: mZ(aZ, sZ),
-           rain: [RZ("#ffc83d", sZ, 16), FZ("#ffc83d", sZ), FZ("#fff1b8", sZ)]
-         }), this.resize()
- ... (121 more removed lines; see GitHub link above)
+       function Se() {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L842-L864` → after: `L263-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L263-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L263-L279) · [Before (L842-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L842-L864)

```diff
-         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (ZZ = this.context) || void 0 === ZZ || ZZ.clearRect(0, 0, this.canvas.width, this.canvas.height)
-       }
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
-       }
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.oC), this.canvas.style.visibility = "visible")
-       }
-       step(ZZ) {
-         const fZ = ZZ / 1e3;
-         let QZ = 0;
-         for (const aZ of this.particles)
-           if (aZ.ageMs += ZZ, !(aZ.ageMs >= aZ.lifeMs)) {
-             if ("converge" === aZ.motion) {
-               const ZZ = aZ.ageMs / aZ.lifeMs,
-                 fZ = ZZ * ZZ * ZZ;
- ... (7 more removed lines; see GitHub link above)
+         let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if ("show" !== mk.current) return;
+         const Ck = ke ? function() {
+           for (const kk of xk.i.getLandings(xk.e))
+             if (pk(kk)) return kk;
+           return null
+         }() : null;
+         if (ke && null === Ck && null === ee.current && !ek) return nk(!0), void setTimeout((() => {
+           we.current(!0)
+         }));
+         const Xk = null !== Ck && void 0 !== Ck ? Ck : ke ? ee.current : null,
+           Sk = null === (kk = Hk.current) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
+         null !== Xk && void 0 !== Sk ? (Xe(null === Ck), Uk({
+           landing: Xk,
+           fromX: Sk.left + Sk.width / 2,
+           fromY: Sk.top + Sk.height / 2
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L894-L959` → after: `L282-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L282-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L282-L293) · [Before (L894-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L894-L959)

```diff
-     function pf(ZZ) {
-       let {
-         request: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, pZ.J)(), {
-         userContext: sZ
-       } = (0, qZ.d)(), {
-         gift: oZ,
-         preview: cZ
-       } = fZ, {
-         isTouchScreen: bZ
-       } = (0, yZ.p)(["isTouchScreen"]), AZ = function(ZZ) {
-         var fZ;
-         const QZ = UZ.g.find((fZ => fZ.id === ZZ));
- ... (50 more removed lines; see GitHub link above)
+       function oe() {
+         const kk = vk.current;
+         "fly" === mk.current ? (0, Qk.g)(Ck) : "show" === mk.current && null !== kk && performance.now() - kk >= Lk && Se()
+       }
+       const Te = (0, Xk.useRef)(oe);
+       Te.current = oe;
+       const we = (0, Xk.useRef)(Se);
+       we.current = Se, (0, Xk.useEffect)((() => {
+         const kk = document.activeElement;
+         kk instanceof HTMLElement && !kk.matches("input, textarea, [contenteditable]") && kk.blur();
+         const ek = kk => {
+           (zk.has(kk.key) || "Tab" === kk.key) && (kk.preventDefault(), kk.stopImmediatePropagation(), zk.has(kk.key) && !kk.repeat && Te.current())
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L961-L964` → after: `L295-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L295-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L295-L312) · [Before (L961-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L961-L964)

```diff
-       (0, zZ.e)("paused"), (0, aZ.useEffect)((() => {
-         const ZZ = setTimeout((() => {
-           xZ(!0)
-         }), Gf);
+         return window.addEventListener("keydown", ek, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("keydown", ek, {
+             capture: !0
+           })
+         }
+       }), []);
+       const [ie, Ge] = (0, Xk.useState)(!1);
+       (0, Xk.useEffect)((() => {
+         let kk = !0;
+         const ek = () => {
+             kk && Ge(!0)
+           },
+           Ck = setTimeout(ek, jk),
+           Xk = Hk.current;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L966` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L314) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L966)

```diff
-           clearTimeout(ZZ)
+           kk = !1, clearTimeout(Ck)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L969-L1004` → after: `L317-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L317-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L317-L335) · [Before (L969-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L969-L1004)

```diff
-         const ZZ = (0, sf.b)(),
-           QZ = pf.canvas.current,
-           aZ = QZ && !ZZ ? new BZ(QZ, {
-             wrap: AZ,
-             tier: WZ,
-             phone: bZ
-           }) : null,
-           sZ = () => {
-             null === aZ || void 0 === aZ || aZ.resize()
-           };
-         window.addEventListener("resize", sZ),
-           function(ZZ) {
-             for (const fZ of ["wobble", "pop", "sparkle", "sting"]) MZ.soundManager.preload(tZ(fZ, ZZ))
-           }(WZ), HZ("arrive");
-         const GZ = new PZ({
-           box: pf.box.current,
- ... (20 more removed lines; see GitHub link above)
+         ie && Bk && Pk((kk => "load" === kk ? "show" : kk))
+       }), [ie, Bk]), (0, Xk.useEffect)((() => {
+         if ("show" === Jk) {
+           vk.current = performance.now();
+           const kk = [setTimeout((() => {
+             lk(Ok.sting, .7)
+           }), hk), setTimeout((() => {
+             lk("exp_collect", .4)
+           }), Ek), setTimeout((() => {
+             nk(!0)
+           }), Ik), setTimeout((() => {
+             Nk && lk("harp_pling", .35)
+           }), sk), setTimeout((() => {
+             ke && we.current()
+           }), bk), setTimeout((() => {
+             Pk("exit")
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1019-L1035` → after: `L338-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L338-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L338-L347) · [Before (L1019-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1019-L1035)

```diff
-       }), [VZ]);
-       const yf = () => {
-           (0, JZ.b)(fZ)
-         },
-         rf = () => {
-           var ZZ;
-           cZ || (0, rZ.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${dZ}:${iZ}`
-           }), null === (ZZ = jZ.current) || void 0 === ZZ || ZZ.skip()
-         },
-         Nf = FZ || lZ,
-         gf = "arrive" === iZ || "wait" === iZ || "charge" === iZ,
-         If = "charge" === iZ || "reveal" === iZ || "card" === iZ || "wait" === iZ && Nf,
-         Cf = {
-           "--gift-tier": YZ[WZ]
- ... (1 more removed lines; see GitHub link above)
+         if ("exit" === Jk) {
+           const kk = setTimeout((() => {
+             (0, Qk.g)(Ck)
+           }), fk ? 0 : rk);
+           return () => {
+             clearTimeout(kk)
+           }
+         }
+       }), [Jk, Ok, Nk, Ck, fk, ke]);
+       const Ve = Ck.amount + Ck.bonus;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1037-L1038` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L349-L350) · [Before (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1037-L1038)

```diff
-         className: "GiftOpeningScreen",
-         close: "done" === iZ ? yf : If ? rf : () => {},
+         className: "GemsBoughtScreen",
+         close: oe,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1041` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L353) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1041)

```diff
-         globallyUniqueKey: "giftOpening",
+         globallyUniqueKey: "gemsBought",
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1044-L1046` → after: `L357-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L357-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L357-L369) · [Before (L1044-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1044-L1046)

```diff
-           className: GZ()("GiftOpening", `GiftOpeningTier${WZ}`, `GiftOpeningPhase_${iZ}`),
-           style: Cf,
-           ref: pf.shake,
+           className: Tk()("GemsBought", `GemsBought_${Jk}`, `GemsBought_tier${Ck.tier}`, {
+             GemsBoughtBig: Ok.big,
+             GemsBoughtOwnWallet: Ce
+           }),
+           style: {
+             "--reachScale": Ok.reach,
+             "--stampFrom": Ok.stampFrom
+           },
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-label": Sk("gemsBought:label", {
+             amount: Ve.toLocaleString()
+           }),
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1048-L1050` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L371-L374) · [Before (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1048-L1050)

```diff
-             className: "GiftOpeningBackdrop"
-           }), (0, hZ.jsx)("div", {
-             className: "GiftOpeningRays"
+             className: "GemsBoughtBackdrop",
+             onAnimationEnd: kk => {
+               kk.target === kk.currentTarget && Fk(!0)
+             }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1052` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L376) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1052)

```diff
-             className: "GiftOpeningStage",
+             className: "GemsBoughtStage",
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1054-L1093` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L378-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L378-L398) · [Before (L1054-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1054-L1093)

```diff
-               className: "GiftOpeningBeam",
-               ref: pf.beam
-             }), (0, hZ.jsxs)("div", {
-               className: "GiftOpeningCharacter",
-               ref: pf.character,
-               children: [(0, hZ.jsx)(vZ.b, {
-                 ref: wZ,
-                 framing: "store",
-                 owner: "other",
-                 turntableFromYaw: gf ? null : NZ.c.store.yaw,
-                 onReady: () => {
-                   var ZZ, fZ;
-                   null === (ZZ = wZ.current) || void 0 === ZZ || ZZ.resetCamera(), null === (fZ = wZ.current) || void 0 === fZ || fZ.setAllCosmetics(EZ.cosmetics)
-                 },
-                 onDrawn: () => {
-                   TZ(!0)
- ... (24 more removed lines; see GitHub link above)
+               className: "GemsBoughtRays"
+             }), (0, ck.jsx)("div", {
+               className: "GemsBoughtGlow"
+             }), (0, ck.jsx)("div", {
+               className: "GemsBoughtRing"
+             }), Ok.big && (0, ck.jsx)("div", {
+               className: "GemsBoughtRing GemsBoughtRingSecond"
+             }), (0, ck.jsx)("div", {
+               className: "GemsBoughtShards",
+               children: tk.slice(0, Ok.shards).map(((kk, ek) => {
+                 let [Ck, Xk] = kk;
+                 return (0, ck.jsx)("div", {
+                   className: "GemsBoughtShard",
+                   style: {
+                     "--angle": `${Ck}deg`,
+                     "--reach": Xk,
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1095-L1096` → after: `L400-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L400-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L400-L407) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1095-L1096)

```diff
-               className: "GiftOpeningRing",
-               ref: pf.ring
+               className: "GemsBoughtPileDrop",
+               children: (0, ck.jsx)("img", {
+                 ref: Hk,
+                 className: "GemsBoughtPile",
+                 src: gk,
+                 alt: "",
+                 draggable: !1
+               })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1098-L1105` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L409-L410) · [Before (L1098-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1098-L1105)

```diff
-           }), (0, hZ.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: pf.canvas
-           }), (0, hZ.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: pf.flash
-           }), gf && (0, hZ.jsxs)("div", {
-             className: "GiftOpeningTitle",
+           }), (0, ck.jsxs)("div", {
+             className: "GemsBoughtText",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1107-L1109` → after: `L412-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L412-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L412-L432) · [Before (L1107-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1107-L1109)

```diff
-               className: "SmallTextBold",
-               children: QZ("giftOpening:sentYou", {
-                 name: oZ.senderName
+               className: "GemsBoughtTitle SmallTextBold",
+               children: Sk("gemsBought:title")
+             }), (0, ck.jsxs)("div", {
+               className: "GemsBoughtAmount",
+               children: [(0, ck.jsx)("div", {
+                 className: "GemsBoughtAmountFlash"
+               }), (0, ck.jsx)(Yk.f, {}), (0, ck.jsx)("span", {
+                 children: Ck.amount.toLocaleString()
+               })]
+             }), (0, ck.jsx)("div", {
+               className: "GemsBoughtName SmallTextBold",
+               children: Sk("gemsBought:superGems")
+             }), Nk && (0, ck.jsx)("div", {
+               className: "GemsBoughtBonus",
+               children: (0, ck.jsx)(dk.d, {
+                 track: Ck.bonusTrack,
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1112` → after: `L440-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L440-L447) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1112)

```diff
-               gift: oZ
+               flight: yk,
+               count: Ok.walletGems,
+               total: Ve,
+               endAfterMs: Ce ? Mk : void 0,
+               takeHeld: () => (0, Qk.H)(Ck),
+               onDone: () => {
+                 Ce ? Pk("exit") : (0, Qk.g)(Ck)
+               }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1114-L1120` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L449) · [Before (L1114-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1114-L1120)

```diff
-           }), "wait" === iZ && Nf && (0, hZ.jsx)("div", {
-             className: "GiftOpeningHint SmallTextBold",
-             children: QZ("giftOpening:tapToOpen")
-           }), (0, hZ.jsx)(SZ, {
-             gift: oZ,
-             shown: "card" === iZ || "done" === iZ
-           }), "done" !== iZ && (0, hZ.jsx)("button", {
+           }), (0, ck.jsx)("button", {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1122` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L451-L452) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1122)

```diff
-             className: "GiftOpeningTap",
+             className: "GemsBoughtTap",
+             "data-click-sound": "off",
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1124-L1142` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L454-L455) · [Before (L1124-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1124-L1142)

```diff
-             "aria-label": QZ("giftOpening:tapToOpen"),
-             onClick: () => {
-               var ZZ;
-               ("wait" !== iZ || Nf) && (null === (ZZ = jZ.current) || void 0 === ZZ || ZZ.tap())
-             }
-           }), If && (0, hZ.jsxs)(IZ.g, {
-             className: "GiftOpeningSkip",
-             onClick: rf,
-             children: [QZ("giftOpening:skip"), " ", (0, hZ.jsx)(CZ.d, {
-               name: "arrow-right"
-             })]
-           }), "done" === iZ && (0, hZ.jsx)(eZ, {
-             gift: oZ,
-             preview: cZ,
-             analyticsValue: dZ,
-             onReplay: () => {
- ... (3 more removed lines; see GitHub link above)
+             "aria-label": Sk("gemsBought:tapToContinue"),
+             onClick: oe
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1148` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L461) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1148)

```diff
-   39528: (ZZ, fZ, QZ) => {
+   39836: (kk, ek, Ck) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1153-L1164` → after: `L466-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L466-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L466-L477) · [Before (L1153-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1153-L1164)

```diff
-     var aZ = QZ(13968),
-       sZ = QZ(8451),
-       GZ = QZ(13962),
-       pZ = QZ(39533),
-       yZ = QZ(39577),
-       rZ = QZ(23),
-       NZ = QZ(20),
-       gZ = QZ(39538),
-       IZ = QZ(39545),
-       CZ = QZ(39554),
-       KZ = QZ(39564),
-       vZ = QZ(39569);
+     var Xk = Ck(14288),
+       Sk = Ck(8679),
+       Tk = Ck(14273),
+       wk = Ck(39839),
+       ik = Ck(39850),
+       Gk = Ck(26),
+       Vk = Ck(21),
+       Yk = Ck(39841),
+       dk = Ck(14296),
+       uk = Ck(14299),
+       Kk = Ck(14282),
+       Qk = Ck(39844);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1174` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L487) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1174)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yZ.e, this._volumeMultiplier.setMultiplierType("globalVolume", fZ), this._howl = (0, pZ.countDecodesAs)(new sZ.Howl({
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new ik.h, this._volumeMultiplier.setMultiplierType("globalVolume", ek), this._howl = (0, wk.countDecodesAs)(new Sk.Howl({
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1197` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L510) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1197)

```diff
-             const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
+             const Xk = Vk.b.get("soundOnFromAd") ? Ck : 0,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1211` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L524) · [Before (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1211)

```diff
-         (0, GZ.g)(this._howl, (() => {
+         (0, Tk.i)(this._howl, (() => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1221` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L534) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1221)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.k.subscribe("appManagerUpdated|soundVolume", (kk => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1231` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L544) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1231)

```diff
-         if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
+         if (0 === ek.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1235` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L548) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1235)

```diff
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uk.h;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1239` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L552) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1239)

```diff
-         (0, IZ.b)(QZ, {
+         (0, dk.c)(Ck, {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1241` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L554) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1241)

```diff
-           GZ: () => aZ !== this.idlePreloadGeneration,
+           ik: () => Xk !== this.idlePreloadGeneration,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1256` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L569) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1256)

```diff
-         for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
+         for (const wk of null !== (Tk = (0, Xk.n)(ek)) && void 0 !== Tk ? Tk : []) {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1263-L1264` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L576-L577) · [Before (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1263-L1264)

```diff
-         (0, KZ.c)(fZ);
-         const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
+         (0, Kk.h)(ek);
+         const Ck = new Pk(ek, Vk.b.get("soundVolume"));
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1268` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L581) · [Before (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1268)

```diff
-         (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, Qk.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1271` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/281.js#L584) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/281.js#L1271)

```diff
-         for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
+         for (const [kk, ek] of Object.entries(this.stereoSounds)) !Yk.c.has((0, Xk.g)(kk)) && ek.loaded() && (ek.unloadOnceIdle(), delete this.stereoSounds[kk])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L2)

```diff
- export const ids = [280, 282];
+ export const ids = [282];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L1352` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L4) · [Before (L4-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L1352)

```diff
-   42672: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       openTeamRace: () => ef,
-       showTeamRaceResult: () => Mf
-     });
-     QZ(5034), QZ(39993), QZ(39997);
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(1509),
-       yZ = QZ(1782),
-       rZ = QZ(5591),
-       NZ = QZ(39528),
-       gZ = QZ(39508),
-       IZ = QZ(4910),
-       CZ = QZ(4414),
- ... (1333 more removed lines; see GitHub link above)
+   39836: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1357-L1368` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L9-L20) · [Before (L1357-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1357-L1368)

```diff
-     var aZ = QZ(13968),
-       sZ = QZ(8451),
-       GZ = QZ(13962),
-       pZ = QZ(39533),
-       yZ = QZ(39577),
-       rZ = QZ(23),
-       NZ = QZ(20),
-       gZ = QZ(39538),
-       IZ = QZ(39545),
-       CZ = QZ(39554),
-       KZ = QZ(39564),
-       vZ = QZ(39569);
+     var Xk = Ck(14288),
+       Sk = Ck(8679),
+       Tk = Ck(14273),
+       wk = Ck(39839),
+       ik = Ck(39850),
+       Gk = Ck(26),
+       Vk = Ck(21),
+       Yk = Ck(39841),
+       dk = Ck(14296),
+       uk = Ck(14299),
+       Kk = Ck(14282),
+       Qk = Ck(39844);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1378` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L30) · [Before (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1378)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yZ.e, this._volumeMultiplier.setMultiplierType("globalVolume", fZ), this._howl = (0, pZ.countDecodesAs)(new sZ.Howl({
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new ik.h, this._volumeMultiplier.setMultiplierType("globalVolume", ek), this._howl = (0, wk.countDecodesAs)(new Sk.Howl({
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1401` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L53) · [Before (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1401)

```diff
-             const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
+             const Xk = Vk.b.get("soundOnFromAd") ? Ck : 0,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1415` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L67) · [Before (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1415)

```diff
-         (0, GZ.g)(this._howl, (() => {
+         (0, Tk.i)(this._howl, (() => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1425` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L77) · [Before (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1425)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.k.subscribe("appManagerUpdated|soundVolume", (kk => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1435` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L87) · [Before (L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1435)

```diff
-         if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
+         if (0 === ek.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1439` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L91) · [Before (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1439)

```diff
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uk.h;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1443` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L95) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1443)

```diff
-         (0, IZ.b)(QZ, {
+         (0, dk.c)(Ck, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1445` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L97) · [Before (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1445)

```diff
-           GZ: () => aZ !== this.idlePreloadGeneration,
+           ik: () => Xk !== this.idlePreloadGeneration,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1460` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L112) · [Before (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1460)

```diff
-         for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
+         for (const wk of null !== (Tk = (0, Xk.n)(ek)) && void 0 !== Tk ? Tk : []) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1467-L1468` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L119-L120) · [Before (L1467-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1467-L1468)

```diff
-         (0, KZ.c)(fZ);
-         const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
+         (0, Kk.h)(ek);
+         const Ck = new Pk(ek, Vk.b.get("soundVolume"));
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1472` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L124) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1472)

```diff
-         (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, Qk.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1475` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/282.js#L127) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/282.js#L1475)

```diff
-         for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
+         for (const [kk, ek] of Object.entries(this.stereoSounds)) !Yk.c.has((0, Xk.g)(kk)) && ek.loaded() && (ek.unloadOnceIdle(), delete this.stereoSounds[kk])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L2)

```diff
- export const ids = [283];
+ export const ids = [282, 283];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L8` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L27) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L8)

```diff
-   39583: function(ZZ) {
-     var fZ;
-     "undefined" !== typeof self && self, fZ = function() {
-       return function(ZZ) {
-         var fZ = {};
+   42823: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       GiftOpening: () => we
+     });
+     var Xk = Ck(62),
+       Sk = Ck(1363),
+       Tk = Ck.n(Sk),
+       wk = Ck(1510),
+       ik = Ck(21),
+       Gk = Ck(2043),
+       Vk = Ck(5027),
+       Yk = Ck(7714),
+       dk = Ck(2007),
+       uk = Ck(1917),
+       Kk = Ck(4702),
+       Qk = Ck(5016),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L10-L158` → after: `L29-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L29-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L29-L97) · [Before (L10-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L10-L158)

```diff
-         function QZ(aZ) {
-           if (fZ[aZ]) return fZ[aZ].exports;
-           var sZ = fZ[aZ] = {
-             i: aZ,
-             l: !1,
-             exports: {}
-           };
-           return ZZ[aZ].call(sZ.exports, sZ, sZ.exports, QZ), sZ.l = !0, sZ.exports
-         }
-         return QZ.m = ZZ, QZ.c = fZ, QZ.d = function(ZZ, fZ, aZ) {
-           QZ.o(ZZ, fZ) || Object.defineProperty(ZZ, fZ, {
-             configurable: !1,
-             enumerable: !0,
-             get: aZ
-           })
-         }, QZ.n = function(ZZ) {
- ... (133 more removed lines; see GitHub link above)
+     function yk(kk) {
+       let {
+         wrap: ek,
+         className: Ck,
+         rootRef: Xk,
+         bodyRef: Sk,
+         lidRef: wk,
+         seamRef: ik
+       } = kk;
+       const Gk = Ak[ek];
+       return (0, ck.jsxs)("div", {
+         className: Tk()("GiftBox", `GiftBoxWrap_${ek}`, Ck),
+         ref: Xk,
+         children: [(0, ck.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, ck.jsxs)("div", {
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L160-L188` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L99-L110) · [Before (L160-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L160-L188)

```diff
-         function yZ(ZZ) {
-           var fZ = pZ.locate(ZZ);
-           if (!fZ) return null;
-           for (var QZ = 0, aZ = fZ; QZ < aZ.length; QZ++) {
-             var yZ = aZ[QZ],
-               rZ = GZ.extract(ZZ, yZ),
-               NZ = sZ.decode(rZ.matrix);
-             if (NZ) return {
-               binaryData: NZ.bytes,
-               data: NZ.text,
-               chunks: NZ.chunks,
-               version: NZ.version,
-               location: {
-                 topRightCorner: rZ.mappingFunction(yZ.dimension, 0),
-                 topLeftCorner: rZ.mappingFunction(0, 0),
-                 bottomRightCorner: rZ.mappingFunction(yZ.dimension, yZ.dimension),
- ... (13 more removed lines; see GitHub link above)
+     function pk(kk, ek) {
+       const [Ck] = ek.cosmeticPacks;
+       return void 0 !== Ck ? (0, lk.j)(Ck) : ek.superDays > 0 ? kk("paymentHistory:superRankDays", {
+         count: ek.superDays
+       }) : ek.hyperDays > 0 ? kk("paymentHistory:hyperRankDays", {
+         count: ek.hyperDays
+       }) : void 0 !== ek.seasonPassLevel ? kk("paymentHistory:seasonPassLevel", {
+         level: ek.seasonPassLevel
+       }) : kk("paymentHistory:premiumCurrency", {
+         count: ek.premiumCurrency
+       })
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L190-L209` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L112-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L112-L121) · [Before (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L190-L209)

```diff
-         function NZ(ZZ, fZ, QZ, sZ) {
-           void 0 === sZ && (sZ = {});
-           var GZ = rZ;
-           Object.keys(GZ || {}).forEach((function(ZZ) {
-             GZ[ZZ] = sZ[ZZ] || GZ[ZZ]
-           }));
-           var pZ = "attemptBoth" === GZ.inversionAttempts || "invertFirst" === GZ.inversionAttempts,
-             NZ = "onlyInvert" === GZ.inversionAttempts || "invertFirst" === GZ.inversionAttempts,
-             gZ = aZ.binarize(ZZ, fZ, QZ, pZ),
-             IZ = gZ.binarized,
-             CZ = gZ.inverted,
-             KZ = yZ(NZ ? CZ : IZ);
-           return KZ || "attemptBoth" !== GZ.inversionAttempts && "invertFirst" !== GZ.inversionAttempts || (KZ = yZ(NZ ? IZ : CZ)), KZ
-         }
-         NZ.default = NZ, fZ.default = NZ
-       }, function(ZZ, fZ, QZ) {
- ... (4 more removed lines; see GitHub link above)
+     function nk(kk) {
+       var ek, Ck;
+       const {
+         t: Xk
+       } = (0, wk.D)(), Sk = (0, Rk.f)(null !== (ek = kk.message) && void 0 !== ek ? ek : "");
+       return null === Sk ? null : Xk(Sk.key, {
+         name: kk.recipientName,
+         tier: null !== (Ck = kk.tierLabel) && void 0 !== Ck ? Ck : ""
+       })
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L211-L278` → after: `L123-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L123-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L123-L146) · [Before (L211-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L211-L278)

```diff
-         function sZ(ZZ, fZ, QZ) {
-           return ZZ < fZ ? fZ : ZZ > QZ ? QZ : ZZ
-         }
-         var GZ = function() {
-           function ZZ(ZZ, fZ) {
-             this.width = ZZ, this.data = new Uint8ClampedArray(ZZ * fZ)
-           }
-           return ZZ.prototype.get = function(ZZ, fZ) {
-             return this.data[fZ * this.width + ZZ]
-           }, ZZ.prototype.set = function(ZZ, fZ, QZ) {
-             this.data[fZ * this.width + ZZ] = QZ
-           }, ZZ
-         }();
-         fZ.binarize = function(ZZ, fZ, QZ, pZ) {
-           if (ZZ.length !== fZ * QZ * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var yZ = new GZ(fZ, QZ), rZ = 0; rZ < fZ; rZ++)
- ... (52 more removed lines; see GitHub link above)
+     function fk(kk) {
+       let {
+         gift: ek,
+         shown: Ck
+       } = kk;
+       const {
+         t: Xk
+       } = (0, wk.D)(), Sk = nk(ek);
+       return (0, ck.jsxs)("div", {
+         className: Tk()("GiftOpeningCard", {
+           GiftOpeningCardShown: Ck
+         }),
+         children: [(0, ck.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: pk(Xk, ek.items)
+         }), null !== Sk && (0, ck.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L280-L283` → after: `L148-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L148-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L148-L157) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L280-L283)

```diff
-         function yZ(ZZ, fZ) {
-           for (var QZ = ZZ ^ fZ, aZ = 0; QZ;) aZ++, QZ &= QZ - 1;
-           return aZ
-         }
+     function Zk(kk) {
+       let {
+         gift: ek
+       } = kk;
+       const Ck = nk(ek);
+       return null === Ck ? null : (0, ck.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${Ck}"`
+       })
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L285-L497` → after: `L159-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L159-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L159-L217) · [Before (L285-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L285-L497)

```diff
-         function rZ(ZZ, fZ) {
-           return fZ << 1 | ZZ
-         }
-         var NZ = [{
-             bits: 21522,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 0
-             }
-           }, {
-             bits: 20773,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 1
-             }
-           }, {
- ... (197 more removed lines; see GitHub link above)
+     function ak(kk) {
+       let {
+         gift: ek,
+         preview: Ck,
+         analyticsValue: Xk,
+         onReplay: Sk,
+         onClose: Tk
+       } = kk;
+       const {
+         t: Vk
+       } = (0, wk.D)(), {
+         gameState: Yk
+       } = (0, ik.r)(["gameState"]), Kk = !Ck && ek.items.cosmeticPacks.length > 0 && !(0, ik.f)(Yk);
+       return (0, ck.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [Ck && (0, ck.jsxs)(dk.d, {
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L499-L527` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L219-L221) · [Before (L499-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L499-L527)

```diff
-         function IZ(ZZ, fZ, QZ) {
-           for (var sZ = gZ[QZ.dataMask], GZ = ZZ.height, pZ = function(ZZ) {
-               var fZ = 17 + 4 * ZZ.versionNumber,
-                 QZ = aZ.BitMatrix.createEmpty(fZ, fZ);
-               QZ.setRegion(0, 0, 9, 9, !0), QZ.setRegion(fZ - 8, 0, 8, 9, !0), QZ.setRegion(0, fZ - 8, 9, 8, !0);
-               for (var sZ = 0, GZ = ZZ.alignmentPatternCenters; sZ < GZ.length; sZ++)
-                 for (var pZ = GZ[sZ], yZ = 0, rZ = ZZ.alignmentPatternCenters; yZ < rZ.length; yZ++) {
-                   var NZ = rZ[yZ];
-                   6 === pZ && 6 === NZ || 6 === pZ && NZ === fZ - 7 || pZ === fZ - 7 && 6 === NZ || QZ.setRegion(pZ - 2, NZ - 2, 5, 5, !0)
-                 }
-               return QZ.setRegion(6, 9, 1, fZ - 17, !0), QZ.setRegion(9, 6, fZ - 17, 1, !0), ZZ.versionNumber > 6 && (QZ.setRegion(fZ - 11, 0, 3, 6, !0), QZ.setRegion(0, fZ - 11, 6, 3, !0)), QZ
-             }(fZ), yZ = [], NZ = 0, IZ = 0, CZ = !0, KZ = GZ - 1; KZ > 0; KZ -= 2) {
-             6 === KZ && KZ--;
-             for (var vZ = 0; vZ < GZ; vZ++)
-               for (var uZ = CZ ? GZ - 1 - vZ : vZ, qZ = 0; qZ < 2; qZ++) {
-                 var zZ = KZ - qZ;
- ... (13 more removed lines; see GitHub link above)
+     function jk(kk, ek) {
+       return "sting" === kk ? bk[ek] : rk[kk]
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L529-L8438` → after: `L223-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L223-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L223-L256) · [Before (L529-L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L529-L8438)

```diff
-         function CZ(ZZ) {
-           var fZ = function(ZZ) {
-             var fZ = ZZ.height,
-               QZ = Math.floor((fZ - 17) / 4);
-             if (QZ <= 6) return pZ.VERSIONS[QZ - 1];
-             for (var aZ = 0, sZ = 5; sZ >= 0; sZ--)
-               for (var GZ = fZ - 9; GZ >= fZ - 11; GZ--) aZ = rZ(ZZ.get(GZ, sZ), aZ);
-             var NZ = 0;
-             for (GZ = 5; GZ >= 0; GZ--)
-               for (sZ = fZ - 9; sZ >= fZ - 11; sZ--) NZ = rZ(ZZ.get(GZ, sZ), NZ);
-             for (var gZ, IZ = 1 / 0, CZ = 0, KZ = pZ.VERSIONS; CZ < KZ.length; CZ++) {
-               var vZ = KZ[CZ];
-               if (vZ.infoBits === aZ || vZ.infoBits === NZ) return vZ;
-               var uZ = yZ(aZ, vZ.infoBits);
-               uZ < IZ && (gZ = vZ, IZ = uZ), (uZ = yZ(NZ, vZ.infoBits)) < IZ && (gZ = vZ, IZ = uZ)
-             }
- ... (7894 more removed lines; see GitHub link above)
+     function Lk(kk, ek) {
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         qk.soundManager.play(jk(kk, ek), Mk[kk]).rate(Math.pow(2, 2 * Ck / 12))
+       } catch (Xk) {
+         console.warn("[gift-opening] a sound failed to play", Xk)
+       }
+     }
+     const zk = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class hk {
+       constructor(kk, ek) {
+         this.parts = kk, this.options = ek, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(kk) {
+         this.phase = kk, this.options.onPhase(kk)
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8440-L8479` → after: `L258-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L258-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L258-L262) · [Before (L8440-L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L8440-L8479)

```diff
-           infoBits: 70749,
-           versionNumber: 17,
-           alignmentPatternCenters: [6, 30, 54, 78],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 1,
-               dataCodewordsPerBlock: 107
-             }, {
-               numBlocks: 5,
-               dataCodewordsPerBlock: 108
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 10,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8481-L8520` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L264-L266) · [Before (L8481-L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L8481-L8520)

```diff
-           infoBits: 76311,
-           versionNumber: 18,
-           alignmentPatternCenters: [6, 30, 56, 82],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 5,
-               dataCodewordsPerBlock: 120
-             }, {
-               numBlocks: 1,
-               dataCodewordsPerBlock: 121
-             }]
-           }, {
-             ecCodewordsPerBlock: 26,
-             ecBlocks: [{
-               numBlocks: 9,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translateY(0) scale(1.14, 0.86)",
+           opacity: 1,
+           offset: .68
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8522-L8640` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L268-L269) · [Before (L8522-L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L8522-L8640)

```diff
-           infoBits: 79154,
-           versionNumber: 19,
-           alignmentPatternCenters: [6, 30, 58, 86],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 3,
-               dataCodewordsPerBlock: 113
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 114
-             }]
-           }, {
-             ecCodewordsPerBlock: 26,
-             ecBlocks: [{
-               numBlocks: 3,
- ... (103 more removed lines; see GitHub link above)
+           transform: "scale(0.95, 1.07)",
+           offset: .84
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8642-L9003` → after: `L271-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L271-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L271-L293) · [Before (L8642-L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L8642-L9003)

```diff
-           infoBits: 92361,
-           versionNumber: 22,
-           alignmentPatternCenters: [6, 26, 50, 74, 98],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
-               dataCodewordsPerBlock: 111
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 112
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 17,
- ... (346 more removed lines; see GitHub link above)
+           transform: "none"
+         }];
+         this.animate(this.parts.body, Ck, {
+           duration: ek ? 200 : kk.arriveMs,
+           fill: "none"
+         }), this.at(ek ? 200 : kk.arriveMs, (() => {
+           this.setPhase("wait")
+         }))
+       }
+       tap() {
+         switch (this.phase) {
+           case "wait":
+             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
+           case "charge":
+             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
+           case "reveal":
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9005-L9044` → after: `L295-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L295-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L295-L300) · [Before (L9005-L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9005-L9044)

```diff
-           infoBits: 127568,
-           versionNumber: 31,
-           alignmentPatternCenters: [6, 30, 56, 82, 108, 134],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 3,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], {
+           duration: 300
+         }), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "scale(0.95)"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9046-L9082` → after: `L302-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L302-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L302-L370) · [Before (L9046-L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9046-L9082)

```diff
-           infoBits: 133589,
-           versionNumber: 32,
-           alignmentPatternCenters: [6, 34, 60, 86, 112, 138],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 10,
-               dataCodewordsPerBlock: 46
-             }, {
-               numBlocks: 23,
- ... (21 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 300
+         }), Lk("sting", this.options.tier), this.at(300, (() => {
+           this.setPhase("done")
+         }))
+       }
+       charge() {
+         const {
+           timeline: kk,
+           tier: ek,
+           fx: Ck
+         } = this.options;
+         this.setPhase("charge");
+         const Xk = kk.wobbles,
+ ... (53 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9084-L9123` → after: `L372-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L372-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L372-L407) · [Before (L9084-L9123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9084-L9123)

```diff
-           infoBits: 136944,
-           versionNumber: 33,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 1,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1
+         }], {
+           duration: Sk,
+           easing: "steps(3, end)"
+         });
+         const {
+           x: Vk,
+           y: Yk
+         } = this.boxCentre();
+         null === Ck || void 0 === Ck || Ck.charge(Vk, Yk, kk.chargeMs), this.at(Sk, (() => {
+           this.burst(Sk)
+         }))
+       }
+       boxCentre() {
+         const kk = this.parts.box.getBoundingClientRect();
+         return {
+ ... (20 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9125-L9164` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L409-L410) · [Before (L9125-L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9125-L9164)

```diff
-           infoBits: 141498,
-           versionNumber: 34,
-           alignmentPatternCenters: [6, 34, 62, 90, 118, 146],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
+           offset: .55
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9166-L9205` → after: `L412-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L412-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L412-L415) · [Before (L9166-L9205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9166-L9205)

```diff
-           infoBits: 145311,
-           versionNumber: 35,
-           alignmentPatternCenters: [6, 30, 54, 78, 102, 126, 150],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 12,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 12,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
+         }], Tk);
+         for (const Vk of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Vk, [{
+           opacity: 1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9207-L9246` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L417-L418) · [Before (L9207-L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9207-L9246)

```diff
-           infoBits: 150283,
-           versionNumber: 36,
-           alignmentPatternCenters: [6, 24, 50, 76, 102, 128, 154],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 6,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 14,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 6,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           offset: .55
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9248-L9287` → after: `L420-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L420-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L420-L513) · [Before (L9248-L9287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9248-L9287)

```diff
-           infoBits: 152622,
-           versionNumber: 37,
-           alignmentPatternCenters: [6, 28, 54, 80, 106, 132, 158],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 29,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], Tk);
+         if (this.animate(this.parts.body, [{
+             transform: "scale(1.12, 0.84)"
+           }, {
+             transform: "scale(0.94, 1.1)",
+             offset: .35
+           }, {
+             transform: "none"
+           }], {
+             duration: 260,
+             easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
+           }), this.animate(this.parts.seam, [{
+             opacity: 1,
+             transform: "translate(-50%, -50%) scale(1.3)"
+           }, {
+ ... (78 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9289-L9328` → after: `L515-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L515-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L515-L517) · [Before (L9289-L9328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9289-L9328)

```diff
-           infoBits: 158308,
-           versionNumber: 38,
-           alignmentPatternCenters: [6, 32, 58, 84, 110, 136, 162],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 18,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 13,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "translateY(-4%) scale(1.08)",
+           offset: .6
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9330-L9369` → after: `L519-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L519-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L519-L526) · [Before (L9330-L9369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9330-L9369)

```diff
-           infoBits: 161089,
-           versionNumber: 39,
-           alignmentPatternCenters: [6, 26, 54, 82, 110, 138, 166],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 20,
-               dataCodewordsPerBlock: 117
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 118
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 40,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 520,
+           easing: zk
+         }), this.animate(this.parts.body, [{
+           opacity: 1,
+           transform: "none"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9371-L9416` → after: `L528-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L528-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L528-L598) · [Before (L9371-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9371-L9416)

```diff
-           infoBits: 167017,
-           versionNumber: 40,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142, 170],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 19,
-               dataCodewordsPerBlock: 118
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 119
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 18,
- ... (30 more removed lines; see GitHub link above)
+           opacity: 0,
+           transform: "translateY(25%) scale(0.85)"
+         }], {
+           duration: 420,
+           delay: 120,
+           easing: "ease-in"
+         }), Lk("sting", ek), null === Ck || void 0 === Ck || Ck.linger(this.boxCentre().x, kk.buttonsAt - kk.revealAt + 1500, kk.rain)
+       }
+       skip() {
+         var kk;
+         (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (kk = this.options.fx) || void 0 === kk || kk.clear());
+         this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
+       }
+       cancelAnimations() {
+         for (const kk of this.animations) kk.cancel();
+         this.animations = []
+ ... (55 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9418-L9509` → after: `L600-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L600-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L600-L611) · [Before (L9418-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9418-L9509)

```diff
-         function sZ(ZZ, fZ, QZ, aZ) {
-           var sZ = ZZ.x - fZ.x + QZ.x - aZ.x,
-             GZ = ZZ.y - fZ.y + QZ.y - aZ.y;
-           if (0 === sZ && 0 === GZ) return {
-             a11: fZ.x - ZZ.x,
-             a12: fZ.y - ZZ.y,
-             a13: 0,
-             a21: QZ.x - fZ.x,
-             a22: QZ.y - fZ.y,
-             a23: 0,
-             a31: ZZ.x,
-             a32: ZZ.y,
-             a33: 1
-           };
-           var pZ = fZ.x - QZ.x,
-             yZ = aZ.x - QZ.x,
- ... (76 more removed lines; see GitHub link above)
+     function Ik(kk) {
+       const ek = sk[kk];
+       return {
+         ...ek,
+         burstAt: ek.chargeMs + ek.hitStopMs
+       }
+     }
+     const tk = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9511-L9515` → after: `L613-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L613-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L613-L621) · [Before (L9511-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9511-L9515)

```diff
-         function sZ(ZZ) {
-           return ZZ.reduce((function(ZZ, fZ) {
-             return ZZ + fZ
-           }))
-         }
+     function Wk(kk, ek, Ck) {
+       const Xk = document.createElement("canvas"),
+         Sk = Math.ceil(kk * ek);
+       Xk.width = Sk, Xk.height = Sk;
+       const Tk = Xk.getContext("2d");
+       return Tk && Ck(Tk, Sk), {
+         image: Xk
+       }
+     }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9517-L9538` → after: `L623-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L623-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L623-L627) · [Before (L9517-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9517-L9538)

```diff
-         function GZ(ZZ, fZ, QZ, sZ) {
-           var GZ, pZ, yZ, rZ, NZ = [{
-               x: Math.floor(ZZ.x),
-               y: Math.floor(ZZ.y)
-             }],
-             gZ = Math.abs(fZ.y - ZZ.y) > Math.abs(fZ.x - ZZ.x);
-           gZ ? (GZ = Math.floor(ZZ.y), pZ = Math.floor(ZZ.x), yZ = Math.floor(fZ.y), rZ = Math.floor(fZ.x)) : (GZ = Math.floor(ZZ.x), pZ = Math.floor(ZZ.y), yZ = Math.floor(fZ.x), rZ = Math.floor(fZ.y));
-           for (var IZ = Math.abs(yZ - GZ), CZ = Math.abs(rZ - pZ), KZ = Math.floor(-IZ / 2), vZ = GZ < yZ ? 1 : -1, uZ = pZ < rZ ? 1 : -1, qZ = !0, zZ = GZ, hZ = pZ; zZ !== yZ + vZ; zZ += vZ) {
-             var oZ = gZ ? hZ : zZ,
-               nZ = gZ ? zZ : hZ;
-             if (QZ.get(oZ, nZ) !== qZ && (qZ = !qZ, NZ.push({
-                 x: oZ,
-                 y: nZ
-               }), NZ.length === sZ + 1)) break;
-             if ((KZ += CZ) > 0) {
-               if (hZ === rZ) break;
- ... (6 more removed lines; see GitHub link above)
+     function Hk(kk, ek) {
+       return Wk(16, ek, ((ek, Ck) => {
+         ek.fillStyle = kk, ek.fillRect(.3 * Ck, 0, .4 * Ck, Ck)
+       }))
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9540-L9550` → after: `L629-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L629-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L629-L633) · [Before (L9540-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9540-L9550)

```diff
-         function pZ(ZZ, fZ, QZ, aZ) {
-           var sZ, pZ = fZ.y - ZZ.y,
-             yZ = fZ.x - ZZ.x,
-             rZ = GZ(ZZ, fZ, QZ, Math.ceil(aZ / 2)),
-             NZ = GZ(ZZ, {
-               x: ZZ.x - yZ,
-               y: ZZ.y - pZ
-             }, QZ, Math.ceil(aZ / 2)),
-             gZ = rZ.shift() + NZ.shift() - 1;
-           return (sZ = NZ.concat(gZ)).concat.apply(sZ, rZ)
-         }
+     function vk(kk, ek, Ck) {
+       return Wk(14, Ck, ((Ck, Xk) => {
+         Ck.fillStyle = ek, Ck.fillRect(0, 0, Xk, Xk), Ck.fillStyle = kk, Ck.fillRect(0, 0, Xk, .35 * Xk)
+       }))
+     }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9552-L9560` → after: `L635-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L635-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L635-L642) · [Before (L9552-L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9552-L9560)

```diff
-         function yZ(ZZ, fZ) {
-           var QZ = sZ(ZZ) / sZ(fZ),
-             aZ = 0;
-           return fZ.forEach((function(fZ, sZ) {
-             aZ += Math.pow(ZZ[sZ] - fZ * QZ, 2)
-           })), {
-             averageSize: QZ,
-             error: aZ
-           }
+     function mk(kk, ek) {
+       return Wk(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, ek, ((ek, Ck) => {
+         const Xk = Ck / 2;
+         ek.fillStyle = kk, ek.beginPath();
+         for (let kk = 0; kk < 10; kk++) {
+           const Ck = kk % 2 === 0 ? Xk : .45 * Xk,
+             Sk = -Math.PI / 2 + kk * Math.PI / 5;
+           ek.lineTo(Xk + Math.cos(Sk) * Ck, Xk + Math.sin(Sk) * Ck)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9563-L9591` → after: `L648-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L648-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L648-L697) · [Before (L9563-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9563-L9591)

```diff
-         function rZ(ZZ, fZ, QZ) {
-           try {
-             var aZ = pZ(ZZ, {
-                 x: -1,
-                 y: ZZ.y
-               }, QZ, fZ.length),
-               sZ = pZ(ZZ, {
-                 x: ZZ.x,
-                 y: -1
-               }, QZ, fZ.length),
-               GZ = pZ(ZZ, {
-                 x: Math.max(0, ZZ.x - ZZ.y) - 1,
-                 y: Math.max(0, ZZ.y - ZZ.x) - 1
-               }, QZ, fZ.length),
-               rZ = pZ(ZZ, {
-                 x: Math.min(QZ.width, ZZ.x + ZZ.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function Ok(kk, ek) {
+       return Wk(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, ek, ((ek, Ck) => {
+         const Xk = ek.createRadialGradient(Ck / 2, Ck / 2, 0, Ck / 2, Ck / 2, Ck / 2);
+         Xk.addColorStop(0, "rgba(255,255,255,1)"), Xk.addColorStop(.25, kk), Xk.addColorStop(1, "rgba(0,0,0,0)"), ek.fillStyle = Xk, ek.fillRect(0, 0, Ck, Ck)
+       }))
+     }
+     const gk = {
+       classic: kk => [Hk("#e63946", kk), Hk("#ffffff", kk), Hk("#ffd166", kk), Hk("#2a9d8f", kk), mk("#ffd166", kk, 14)],
+       blocks: kk => [vk("#6abe30", "#8a5a33", kk), vk("#8a5a33", "#6d4426", kk), vk("#9da3a6", "#7b8083", kk), vk("#7ff3f0", "#3fb7c0", kk)],
+       sweater: kk => [Ok("#ffffff", kk, 18), Ok("#dff3ff", kk, 12), mk("#ffffff", kk, 12)],
+       festive: kk => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((ek => function(kk, ek) {
+         return Wk(26, ek, ((ek, Ck) => {
+           ek.font = `${Math.round(.8*Ck)}px sans-serif`, ek.textAlign = "center", ek.textBaseline = "middle", ek.fillText(kk, Ck / 2, Ck / 2 + .05 * Ck)
+         }))
+       }(ek, kk)))
+     };
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9593-L9598` → after: `L699-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L699-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L699-L758) · [Before (L9593-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9593-L9598)

```diff
-         function NZ(ZZ, fZ) {
-           for (var QZ = Math.round(fZ.x); ZZ.get(QZ, Math.round(fZ.y));) QZ--;
-           for (var aZ = Math.round(fZ.x); ZZ.get(aZ, Math.round(fZ.y));) aZ++;
-           for (var sZ = (QZ + aZ) / 2, GZ = Math.round(fZ.y); ZZ.get(Math.round(sZ), GZ);) GZ--;
-           for (var pZ = Math.round(fZ.y); ZZ.get(Math.round(sZ), pZ);) pZ++;
-           return {
+     function Bk(kk) {
+       let [ek, Ck] = kk;
+       return ek + Math.random() * (Ck - ek)
+     }
+ 
+     function Fk(kk) {
+       return kk[Math.floor(Math.random() * kk.length)]
+     }
+     class ke {
+       constructor(kk, ek) {
+         var Ck, Xk, Sk;
+         this.canvas = kk, this.options = ek, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const ek = Math.min(kk - this.lastAt, 50);
+           this.lastAt = kk, this.spawnLingering(ek), this.step(ek), this.draw();
+           const Ck = kk < this.embersUntil || kk < this.rainUntil;
+           this.frame = this.particles.length > 0 || Ck ? requestAnimationFrame(this.pd) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+ ... (44 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9600` → after: `L760-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L760-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L760-L881) · [Before (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9600)

```diff
-             y: (GZ + pZ) / 2
+             y: ek,
+             fromX: kk + Math.cos(Xk) * Sk,
+             fromY: ek + Math.sin(Xk) * Sk,
+             size: Bk([.5, 1]),
+             lifeMs: Ck * Bk([.55, 1]),
+             additive: !0
+           })
+         }
+       }
+       burst(kk, ek, Ck, Xk) {
+         const Sk = Nk[this.options.wrap];
+         for (let Tk = 0; Tk < this.count(Ck); Tk++) {
+           const Ck = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             Tk = Bk(Sk.speed);
+           this.add({
+             sprite: Fk(this.sprites.burst),
+ ... (106 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9604-L9634` → after: `L894-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L894-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L894-L928) · [Before (L9604-L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9604-L9634)

```diff
-         function gZ(ZZ, fZ, QZ, GZ, yZ) {
-           var NZ, gZ, IZ;
-           try {
-             NZ = function(ZZ, fZ, QZ, GZ) {
-               var yZ = (sZ(pZ(ZZ, QZ, GZ, 5)) / 7 + sZ(pZ(ZZ, fZ, GZ, 5)) / 7 + sZ(pZ(QZ, ZZ, GZ, 5)) / 7 + sZ(pZ(fZ, ZZ, GZ, 5)) / 7) / 4;
-               if (yZ < 1) throw new Error("Invalid module size");
-               var rZ = Math.round(aZ(ZZ, fZ) / yZ),
-                 NZ = Math.round(aZ(ZZ, QZ) / yZ),
-                 gZ = Math.floor((rZ + NZ) / 2) + 7;
-               switch (gZ % 4) {
-                 case 0:
-                   gZ++;
-                   break;
-                 case 2:
-                   gZ--
-               }
- ... (15 more removed lines; see GitHub link above)
+     function we(kk) {
+       let {
+         request: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, wk.D)(), {
+         userContext: Sk
+       } = (0, Pk.b)(), {
+         gift: Ak,
+         preview: Rk
+       } = ek, {
+         isTouchScreen: lk
+       } = (0, ik.r)(["isTouchScreen"]), pk = function(kk) {
+         var ek;
+         const Ck = Dk.g.find((ek => ek.id === kk));
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9636-L9657` → after: `L930-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L930-L934) · [Before (L9636-L9657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9636-L9657)

```diff
-             zZ = fZ.map((function(fZ) {
-               var QZ = (fZ.top.startX + fZ.top.endX + fZ.bottom.startX + fZ.bottom.endX) / 4,
-                 GZ = (fZ.top.y + fZ.bottom.y + 1) / 2;
-               if (ZZ.get(Math.floor(QZ), Math.floor(GZ))) {
-                 var pZ = [fZ.top.endX - fZ.top.startX, fZ.bottom.endX - fZ.bottom.startX, fZ.bottom.y - fZ.top.y + 1];
-                 return sZ(pZ), {
-                   x: QZ,
-                   y: GZ,
-                   score: rZ({
-                     x: Math.floor(QZ),
-                     y: Math.floor(GZ)
-                   }, [1, 1, 1], ZZ) + aZ({
-                     x: QZ,
-                     y: GZ
-                   }, qZ)
-                 }
- ... (6 more removed lines; see GitHub link above)
+             ik = new Set;
+           for (const Gk of (0, Se.j)(Ck)) {
+             const [kk, ek] = Gk.split("|");
+             ik.has(kk) || (ik.add(kk), wk[kk] = ek)
+           }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9659-L9660` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L936-L937) · [Before (L9659-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9659-L9660)

```diff
-             alignmentPattern: vZ >= 15 && zZ.length ? zZ[0] : qZ,
-             dimension: gZ
+             cosmetics: wk,
+             badge: Xk
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9663-L9758` → after: `L968-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L968-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L968-L1128) · [Before (L9663-L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9663-L9758)

```diff
-         fZ.locate = function(ZZ) {
-           for (var fZ = [], QZ = [], GZ = [], pZ = [], yZ = function(aZ) {
-               for (var yZ = 0, rZ = !1, NZ = [0, 0, 0, 0, 0], gZ = function(fZ) {
-                   var GZ = ZZ.get(fZ, aZ);
-                   if (GZ === rZ) yZ++;
-                   else {
-                     NZ = [NZ[1], NZ[2], NZ[3], NZ[4], yZ], yZ = 1, rZ = GZ;
-                     var gZ = sZ(NZ) / 7,
-                       IZ = Math.abs(NZ[0] - gZ) < gZ && Math.abs(NZ[1] - gZ) < gZ && Math.abs(NZ[2] - 3 * gZ) < 3 * gZ && Math.abs(NZ[3] - gZ) < gZ && Math.abs(NZ[4] - gZ) < gZ && !GZ,
-                       CZ = sZ(NZ.slice(-3)) / 3,
-                       KZ = Math.abs(NZ[2] - CZ) < CZ && Math.abs(NZ[3] - CZ) < CZ && Math.abs(NZ[4] - CZ) < CZ && GZ;
-                     if (IZ) {
-                       var vZ = fZ - NZ[3] - NZ[4],
-                         uZ = vZ - NZ[2],
-                         qZ = {
-                           startX: uZ,
- ... (80 more removed lines; see GitHub link above)
+       }), []), (0, Xk.useEffect)((() => {
+         const kk = (0, oe.b)(),
+           Ck = we.canvas.current,
+           Xk = Ck && !kk ? new ke(Ck, {
+             wrap: pk,
+             tier: nk,
+             phone: lk
+           }) : null,
+           Sk = () => {
+             null === Xk || void 0 === Xk || Xk.resize()
+           };
+         window.addEventListener("resize", Sk),
+           function(kk) {
+             for (const ek of ["wobble", "pop", "sparkle", "sting"]) qk.soundManager.preload(jk(ek, kk))
+           }(nk), zk("arrive");
+         const Tk = new hk({
+ ... (145 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9760-L9788` → after: `L1130-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1130-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L1130-L1141) · [Before (L9760-L9788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9760-L9788)

```diff
-           })).filter((function(ZZ) {
-             return !!ZZ
-           })).sort((function(ZZ, fZ) {
-             return ZZ.score - fZ.score
-           }));
-           if (0 === CZ.length) return null;
-           var KZ = function(ZZ, fZ, QZ) {
-               var sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ = aZ(ZZ, fZ),
-                 CZ = aZ(fZ, QZ),
-                 KZ = aZ(ZZ, QZ);
-               return CZ >= IZ && CZ >= KZ ? (rZ = (sZ = [fZ, ZZ, QZ])[0], NZ = sZ[1], gZ = sZ[2]) : KZ >= CZ && KZ >= IZ ? (rZ = (GZ = [ZZ, fZ, QZ])[0], NZ = GZ[1], gZ = GZ[2]) : (rZ = (pZ = [ZZ, QZ, fZ])[0], NZ = pZ[1], gZ = pZ[2]), (gZ.x - NZ.x) * (rZ.y - NZ.y) - (gZ.y - NZ.y)  … [truncated]
-                 bottomLeft: rZ,
-                 topLeft: NZ,
-                 topRight: gZ
-               }
-             }(CZ[0].points[0], CZ[0].points[1], CZ[0].points[2]),
- ... (13 more removed lines; see GitHub link above)
+           }), de && (0, ck.jsxs)(dk.g, {
+             className: "GiftOpeningSkip",
+             onClick: Ge,
+             children: [Ck("giftOpening:skip"), " ", (0, ck.jsx)(uk.c, {
+               name: "arrow-right"
+             })]
+           }), "done" === Lk && (0, ck.jsx)(ak, {
+             gift: Ak,
+             preview: Rk,
+             analyticsValue: rk,
+             onReplay: () => {
+               Wk(sk + 1)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9790-L9797` → after: `L1143-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1143-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L1143-L1248) · [Before (L9790-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9790-L9797)

```diff
-             dimension: zZ.dimension,
-             topLeft: {
-               x: uZ.x,
-               y: uZ.y
-             },
-             topRight: {
-               x: vZ.x,
-               y: vZ.y
+             onClose: ie
+           })]
+         })
+       })
+     }
+   },
+   39836: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       soundManager: () => xk,
+       soundVolumes: () => Jk
+     });
+     var Xk = Ck(14288),
+       Sk = Ck(8679),
+       Tk = Ck(14273),
+       wk = Ck(39839),
+       ik = Ck(39850),
+ ... (90 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9799-L9822` → after: `L1250-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1250-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L1250-L1259) · [Before (L9799-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9799-L9822)

```diff
-           });
-           var oZ = NZ(ZZ, vZ),
-             nZ = NZ(ZZ, uZ),
-             JZ = NZ(ZZ, qZ),
-             cZ = gZ(ZZ, GZ, oZ, nZ, JZ);
-           return cZ && hZ.push({
-             alignmentPattern: {
-               x: cZ.alignmentPattern.x,
-               y: cZ.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: JZ.x,
-               y: JZ.y
-             },
-             topLeft: {
-               x: nZ.x,
- ... (8 more removed lines; see GitHub link above)
+           }
+         })
+       }
+       loadSound(kk, ek) {
+         const Ck = kk[ek];
+         if (Ck) return Ck;
+         const Sk = this.makeSound(kk, ek);
+         for (const wk of null !== (Tk = (0, Xk.n)(ek)) && void 0 !== Tk ? Tk : []) {
+           var Tk;
+           kk[wk] || this.makeSound(kk, wk)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9824-L9825` → after: `L1261-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1261-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/283.js#L1261-L1274) · [Before (L9824-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/283.js#L9824-L9825)

```diff
-       }]).default
-     }, ZZ.exports = fZ()
+         return Sk
+       }
+       makeSound(kk, ek) {
+         (0, Kk.h)(ek);
+         const Ck = new Pk(ek, Vk.b.get("soundVolume"));
+         return kk[ek] = Ck, Ck
+       }
+       freeSoundsAfterGame() {
+         (0, Qk.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const [kk, ek] of Object.entries(this.stereoSounds)) !Yk.c.has((0, Xk.g)(kk)) && ek.loaded() && (ek.unloadOnceIdle(), delete this.stereoSounds[kk])
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284];
+ export const ids = [282, 284];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   39653: (ZZ, fZ, QZ) => {
+   42847: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/284.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/284.js#L6-L7)

```diff
-       coreDevTools: () => sZ,
-       devTools: () => GZ
+       openTeamRace: () => Ze,
+       showTeamRaceResult: () => ae
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L9` → after: `L9-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L9-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/284.js#L9-L1368) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/284.js#L9)

```diff
-     var aZ = QZ(1614);
+     Ck(5295), Ck(40309), Ck(40316);
+     var Xk = Ck(1363),
+       Sk = Ck.n(Xk),
+       Tk = Ck(62),
+       wk = Ck(1510),
+       ik = Ck(1874),
+       Gk = Ck(5771),
+       Vk = Ck(39836),
+       Yk = Ck(39810),
+       dk = Ck(5171),
+       uk = Ck(4600),
+       Kk = Ck(1917),
+       Qk = Ck(3398),
+       Jk = Ck(2007),
+       Pk = Ck(1618),
+       xk = Ck(1414),
+ ... (1344 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L11-L23` → after: `L1370-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1370-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/284.js#L1370-L1374) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/284.js#L11-L23)

```diff
-       tools: QZ(39658).c,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L27-L50` → after: `L1425-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1425-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/284.js#L1425-L1477) · [Before (L27-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/284.js#L27-L50)

```diff
-         this.host = sZ
-       }
-       setHost(ZZ) {
-         this.host = null !== ZZ && void 0 !== ZZ ? ZZ : sZ
-       }
-       supports(ZZ) {
-         return this.host.tools.has(ZZ)
-       }
-       downloadScene(ZZ, fZ) {
-         return this.host.downloadScene(ZZ, fZ)
-       }
-       setAmbientLightIntensity(ZZ) {
-         return this.host.setAmbientLightIntensity(ZZ)
-       }
-       capturePhoto(ZZ, fZ, QZ) {
-         return this.host.capturePhoto(ZZ, fZ, QZ)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.k.subscribe("appManagerUpdated|soundVolume", (kk => {
+           for (const ek of Object.values(this.stereoSounds)) ek.setGlobalVolume(kk)
+         }))
+       }
+       play(kk, ek) {
+         const Ck = this.loadSound(this.stereoSounds, kk).play();
+         return Ck.setRelativeVolume(ek), Ck
+       }
+       preload(kk) {
+         const ek = (0, Xk.m)(kk) ? [kk] : (0, Xk.r)(kk);
+         if (0 === ek.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
+         for (const Ck of ek) this.loadSound(this.stereoSounds, Ck)
+       }
+       preloadAtIdle(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uk.h;
+         const Ck = kk.filter((kk => !this.idlePreloads.has(kk)));
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [284, 285];
+ export const ids = [285];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L56` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L9825) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L56)

```diff
-   39658: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
-     });
-     const aZ = new Set(["chunkBorders"])
-   },
-   39653: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       coreDevTools: () => sZ,
-       devTools: () => GZ
-     });
-     var aZ = QZ(1614);
-     const sZ = {
-       tools: QZ(39658).c,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
- ... (37 more removed lines; see GitHub link above)
+   39853: function(kk) {
+     var ek;
+     "undefined" !== typeof self && self, ek = function() {
+       return function(kk) {
+         var ek = {};
+ 
+         function Ck(Xk) {
+           if (ek[Xk]) return ek[Xk].exports;
+           var Sk = ek[Xk] = {
+             i: Xk,
+             l: !1,
+             exports: {}
+           };
+           return kk[Xk].call(Sk.exports, Sk, Sk.exports, Ck), Sk.l = !0, Sk.exports
+         }
+         return Ck.m = kk, Ck.c = ek, Ck.d = function(kk, ek, Xk) {
+ ... (9806 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L6)

```diff
-   39671: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => EZ
+   39917: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       coreDevTools: () => Sk,
+       devTools: () => Tk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L51` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/286.js#L9-L22) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/286.js#L8-L51)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(39688),
-       GZ = QZ(20),
-       pZ = QZ(1509),
-       yZ = QZ(4988),
-       rZ = QZ(7652),
-       NZ = QZ(1918),
-       gZ = QZ(2994),
-       IZ = QZ(1923),
-       CZ = QZ(4513),
-       KZ = QZ(1909),
-       vZ = QZ(1599),
-       uZ = QZ(2253),
-       qZ = QZ(3012),
-       zZ = QZ(3040),
-       hZ = QZ(1422),
- ... (28 more removed lines; see GitHub link above)
+     var Xk = Ck(1635);
+     const Sk = {
+       tools: Ck(39924).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L53-L65` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/286.js#L24-L27) · [Before (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/286.js#L53-L65)

```diff
-       try {
-         sZ = await ZZ(cZ.c, {
-           code: QZ,
-           trafficCode: aZ
-         })
-       } catch (pZ) {
-         return pZ instanceof oZ.e && 435 === pZ.httpCode && pZ.errorMessageForUser === cZ.d ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", pZ), {
-           ok: !1,
-           reason: "failed"
-         })
+     };
+     const Tk = new class {
+       constructor() {
+         this.host = Sk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L67-L198` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/286.js#L29-L30) · [Before (L67-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/286.js#L67-L198)

```diff
-       const GZ = function(ZZ) {
-         if ("object" !== typeof ZZ || null === ZZ) return null;
-         const fZ = ZZ;
-         if (!0 === fZ.ok) {
-           if ("number" !== typeof fZ.gems || "number" !== typeof fZ.balance) return null;
-           const ZZ = {
-             ok: !0,
-             gems: fZ.gems,
-             balance: fZ.balance
-           };
-           return !0 === fZ.alreadyRedeemed ? {
-             ...ZZ,
-             alreadyRedeemed: !0
-           } : ZZ
-         }
-         if (!1 !== fZ.ok || "string" !== typeof fZ.reason) return null;
- ... (116 more removed lines; see GitHub link above)
+       setHost(kk) {
+         this.host = null !== kk && void 0 !== kk ? kk : Sk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L200-L298` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/286.js#L32-L33) · [Before (L200-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/286.js#L200-L298)

```diff
-       const ff = YZ && (0, eZ.jsx)("div", {
-           className: ("notYetRedeemable" === YZ.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
-           children: (0, LZ.d)(cZ, YZ)
-         }),
-         Qf = (0, eZ.jsx)(qZ.b, {
-           disabled: VZ,
-           onClick: () => {
-             OZ(null), kZ({
-               kind: "enter"
-             })
-           },
-           children: cZ("giftCardRedeem:changeCode")
-         });
-       if ("done" === UZ.kind) return (0, eZ.jsxs)("div", {
-         className: "GiftCardRedeemStep GiftCardRedeemDone",
-         children: [(0, eZ.jsx)(NZ.c, {
- ... (83 more removed lines; see GitHub link above)
+       supports(kk) {
+         return this.host.tools.has(kk)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L300-L397` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/286.js#L35-L36) · [Before (L300-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/286.js#L300-L397)

```diff
-       const af = null !== wZ && wZ !== FZ,
-         sf = () => {
-           af && (OZ(null), kZ({
-             kind: "confirm"
-           }))
-         };
-       return (0, eZ.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         "data-replay-mask-input": !0,
-         children: [(0, eZ.jsx)(vZ.d, {
-           children: cZ("giftCardRedeem:title")
-         }), (0, eZ.jsx)(uZ.e, {
-           className: "GiftCardRedeemInput",
-           domRef: lZ,
-           defaultValue: HZ,
-           placeholderText: cZ("giftCardRedeem:codePlaceholder"),
- ... (82 more removed lines; see GitHub link above)
+       downloadScene(kk, ek) {
+         return this.host.downloadScene(kk, ek)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L399-L446` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/286.js#L38-L50) · [Before (L399-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/286.js#L399-L446)

```diff
-     }
- 
-     function yZ(ZZ) {
-       return "invalid" === ZZ.reason || "notYetRedeemable" === ZZ.reason
-     }
-   },
-   39675: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => sZ,
-       c: () => aZ,
-       d: () => GZ,
-       h: () => yZ,
-       k: () => pZ
-     });
-     const aZ = "/index/gift-cards/redeem",
-       sZ = "/index/gift-cards/purchased",
- ... (32 more removed lines; see GitHub link above)
+       setAmbientLightIntensity(kk) {
+         return this.host.setAmbientLightIntensity(kk)
+       }
+       capturePhoto(kk, ek, Ck) {
+         return this.host.capturePhoto(kk, ek, Ck)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, Xk.mb)((() => {
+       Tk.setHost(Sk)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [287];
+ export const ids = [286, 287];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/287.js#L4)

```diff
-   43271: (ZZ, fZ, QZ) => {
+   39924: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Xk
+     });
+     const Xk = new Set(["chunkBorders"])
+   },
+   39917: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L6` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/287.js#L12-L13) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/287.js#L6)

```diff
-       default: () => Sf
+       coreDevTools: () => Sk,
+       devTools: () => Tk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L8-L192` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/287.js#L15) · [Before (L8-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/287.js#L8-L192)

```diff
-     QZ(43275);
-     var aZ = QZ(2075),
-       sZ = QZ(1509),
-       GZ = QZ(5055),
-       pZ = QZ(6551),
-       yZ = QZ(7682),
-       rZ = QZ(1970),
-       NZ = QZ(39911),
-       gZ = QZ(1581),
-       IZ = (QZ(5422), QZ(74)),
-       CZ = QZ(1360),
-       KZ = QZ.n(CZ),
-       vZ = QZ(5435),
-       uZ = QZ(5447),
-       qZ = QZ(1909),
-       zZ = QZ(7242),
- ... (169 more removed lines; see GitHub link above)
+     var Xk = Ck(1635);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L194-L195` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/287.js#L17-L19) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/287.js#L194-L195)

```diff
-         redeemed: "giftCard:statusRedeemed",
-         voided: "giftCard:statusVoided"
+       tools: Ck(39924).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L197-L204` → after: `L21-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/287.js#L21-L28) · [Before (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/287.js#L197-L204)

```diff
-       YZ = [3e3, 6e3, 12e3, 24e3];
- 
-     function OZ(ZZ, fZ) {
-       const QZ = fZ.filter((fZ => void 0 !== fZ.intentId && ZZ.includes(fZ.intentId))),
-         aZ = new Set(QZ.map((ZZ => ZZ.intentId)));
-       return {
-         bought: QZ,
-         unlisted: ZZ.filter((ZZ => !aZ.has(ZZ)))
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L206-L350` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/287.js#L30-L33) · [Before (L206-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/287.js#L206-L350)

```diff
-     }
- 
-     function FZ(ZZ) {
-       let {
-         card: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), aZ = fZ.gems.toLocaleString();
-       return (0, cZ.jsxs)("li", {
-         className: "GiftCardCode",
-         children: [(0, cZ.jsx)("span", {
-           className: "SmallTextBold",
-           children: QZ("giftCard:codeGems", {
-             gems: aZ
-           })
- ... (129 more removed lines; see GitHub link above)
+     };
+     const Tk = new class {
+       constructor() {
+         this.host = Sk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L352-L357` → after: `L35-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L35-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/287.js#L35-L52) · [Before (L352-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/287.js#L352-L357)

```diff
-     }
-     var sf = QZ(5120),
-       Gf = QZ(167);
-     const pf = {
-       day: Gf.e,
-       week: 7 * Gf.e
+       setHost(kk) {
+         this.host = null !== kk && void 0 !== kk ? kk : Sk
+       }
+       supports(kk) {
+         return this.host.tools.has(kk)
+       }
+       downloadScene(kk, ek) {
+         return this.host.downloadScene(kk, ek)
+       }
+       setAmbientLightIntensity(kk) {
+         return this.host.setAmbientLightIntensity(kk)
+       }
+       capturePhoto(kk, ek, Ck) {
+         return this.host.capturePhoto(kk, ek, Ck)
+       }
+       snapshotNextFrame() {
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L359-L937` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/287.js#L54-L57) · [Before (L359-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/287.js#L359-L937)

```diff
-     Gf.f;
- 
-     function yf(ZZ, fZ) {
-       const QZ = pf[ZZ];
-       return (Math.floor(fZ / QZ) + 1) * QZ
-     }
-     var rf = QZ(5261),
-       Nf = QZ(5207),
-       gf = QZ(5269),
-       If = QZ(23),
-       Cf = QZ(1559);
-     const Kf = 6e5;
-     let vf = !1;
- 
-     function uf(ZZ) {
-       return {
- ... (563 more removed lines; see GitHub link above)
+     (0, Xk.mb)((() => {
+       Tk.setHost(Sk)
+     }))
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L4)

```diff
-   39722: (ZZ, fZ, QZ) => {
+   39935: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L6-L8)

```diff
-       b: () => GZ,
-       e: () => sZ,
-       g: () => aZ
+       b: () => Mk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10-L85` → after: `L8-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L8-L50) · [Before (L10-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L10-L85)

```diff
-     const aZ = 64,
-       sZ = 1e6;
-     class GZ {
-       constructor() {
-         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
-       }
-       read(ZZ, fZ) {
-         const QZ = ZZ - this.timedTotal >>> 0,
-           GZ = fZ - this.usTotal >>> 0,
-           pZ = this.primed;
-         return this.timedTotal = ZZ, this.usTotal = fZ, this.primed = !0, !(!pZ || QZ > aZ || GZ > QZ * sZ) && (this.timed = QZ, this.us = GZ, !0)
-       }
-       reset() {
-         this.primed = !1
-       }
-     }
- ... (60 more removed lines; see GitHub link above)
+     var Xk = Ck(62),
+       Sk = Ck(39961),
+       Tk = Ck(21),
+       wk = Ck(1510),
+       ik = Ck(5246),
+       Gk = Ck(7918),
+       Vk = Ck(2013),
+       Yk = Ck(3111),
+       dk = Ck(2019),
+       uk = Ck(4702),
+       Kk = Ck(2007),
+       Qk = Ck(1618),
+       Jk = Ck(2391),
+       Pk = Ck(3129),
+       xk = Ck(3168),
+       ck = Ck(1414),
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L88-L265` → after: `L53-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L53-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L53-L64) · [Before (L88-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L88-L265)

```diff
-       reset() {
-         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
-       }
-     }
-     const {
-       windows: hZ,
-       target: oZ,
-       stepDown: nZ,
-       stepUp: JZ,
-       noGain: cZ,
-       probe: bZ,
-       gpuBoundStep: AZ
-     } = NZ.c, WZ = 1e3 / 60 * 1.08, SZ = 1e3 / 55, LZ = 1e3 / 45, eZ = 1e3 / 30 * .92, MZ = 1e3 / 30 * 1.08;
-     class XZ {
-       constructor() {
-         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
- ... (162 more removed lines; see GitHub link above)
+       try {
+         Sk = await kk(Rk.e, {
+           code: Ck,
+           trafficCode: Xk
+         })
+       } catch (wk) {
+         return wk instanceof Ak.b && 435 === wk.httpCode && wk.errorMessageForUser === Rk.g ? {
+           ok: !1,
+           reason: "tooFast"
+         } : (console.error("Redeeming a gift card failed:", wk), {
+           ok: !1,
+           reason: "failed"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L268-L339` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L67-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L67-L80) · [Before (L268-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L268-L339)

```diff
-       decide(ZZ, fZ, QZ, aZ) {
-         const {
-           dropping: sZ,
-           masked: GZ
-         } = QZ;
-         128 === this.windows.length && this.windows.shift(), this.windows.push({
-           atMs: aZ,
-           step: this.step,
-           fps: Math.round(10 * ZZ) / 10,
-           windows: fZ,
-           masked: GZ,
-           dropping: sZ
-         });
-         const pZ = this.phase;
-         switch (pZ.kind) {
-           case "watch": {
- ... (56 more removed lines; see GitHub link above)
+       const Tk = function(kk) {
+         if ("object" !== typeof kk || null === kk) return null;
+         const ek = kk;
+         if (!0 === ek.ok) {
+           if ("number" !== typeof ek.gems || "number" !== typeof ek.balance) return null;
+           const kk = {
+             ok: !0,
+             gems: ek.gems,
+             balance: ek.balance
+           };
+           return !0 === ek.alreadyRedeemed ? {
+             ...kk,
+             alreadyRedeemed: !0
+           } : kk
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L341-L376` → after: `L82-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L82-L96) · [Before (L341-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L341-L376)

```diff
-       }
-       watch(ZZ, fZ, QZ, aZ, sZ) {
-         const {
-           dropping: GZ,
-           masked: pZ
-         } = aZ, yZ = this.climbed;
-         if (null !== yZ && !GZ && !pZ && ++yZ.heldWindows >= JZ.heldWindows && (this.climbed = null, this.record(sZ, ZZ, "held"), this.hooks.held(this.step)), GZ ? this.dropRun.add(ZZ, fZ, aZ) : this.dropRun.reset(), "hold" !== QZ && (this.cleanRun = "rise" === QZ ? this.cleanRun … [truncated]
-         const rZ = null !== this.climbed ? JZ : nZ,
-           NZ = this.dropRun;
-         if (NZ.windows >= (NZ.masked ? rZ.maskedWindows : rZ.dropWindows)) {
-           const fZ = NZ.fps(),
-             QZ = NZ.clean >= nZ.dropWindows && fZ < this.noGainFps[this.step] * cZ.heavierShare,
-             aZ = NZ.cause(fZ);
-           this.dropRun.reset();
-           const GZ = this.climbed;
-           if (this.step !== this.causeStep || null !== GZ || this.slowReported || (this.slowReported = !0, this.hooks.slow(aZ)), null !== GZ) this.failUp(this.step, GZ.from, ZZ, sZ), this.climbed = GZ.below;
- ... (20 more removed lines; see GitHub link above)
+         if (!1 !== ek.ok || "string" !== typeof ek.reason) return null;
+         switch (ek.reason) {
+           case "notYetRedeemable":
+             return "number" === typeof ek.redeemableAt ? {
+               ok: !1,
+               reason: "notYetRedeemable",
+               redeemableAt: ek.redeemableAt
+             } : null;
+           case "rateLimited":
+           case "dailyLimit":
+             return "number" === typeof ek.retryAt ? {
+               ok: !1,
+               reason: ek.reason,
+               retryAt: ek.retryAt
+             } : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L378-L537` → after: `L98-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L98-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L98-L112) · [Before (L378-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L378-L537)

```diff
-         const IZ = this.step - 1;
-         IZ < 0 || sZ < this.upUntilMs[IZ] || (this.cleanRun >= (this.climbing ? JZ.climbWindows : JZ.cleanWindows) ? this.tryUp(ZZ, sZ, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= bZ.windows && this.baseCount > 0 && sZ >= this.probeUntilMs[IZ … [truncated]
-       }
-       rungBlock(ZZ) {
-         let {
-           mainShare: fZ,
-           gpuBusy: QZ
-         } = ZZ;
-         return null !== fZ && fZ >= AZ.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === QZ ? "gpu_unread" : QZ < AZ.gpuBusyShare ? "gpu_light" : null : null
-       }
-       tryUp(ZZ, fZ, QZ) {
-         const aZ = this.probeShare > 0 ? this.baseMedian() : 0;
-         this.phase = {
-           kind: "up",
-           from: this.step,
-           judged: 0,
- ... (144 more removed lines; see GitHub link above)
+         return {
+           ok: !1,
+           reason: pk.has(ek.reason) ? ek.reason : "unavailable"
+         }
+       }(Sk);
+       return null === Tk ? (console.error("Redeeming a gift card got an answer it can't read:", Sk), {
+         ok: !1,
+         reason: "failed"
+       }) : Tk
+     }
+     var fk = Ck(39927),
+       Zk = Ck(39952),
+       ak = Ck(1402);
+     const qk = 6e4,
+       bk = 5e3;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L540-L543` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L115) · [Before (L540-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L540-L543)

```diff
-       var fZ;
-       const QZ = Math.floor(ZZ + 1e-6),
-         aZ = null !== (fZ = lZ[QZ]) && void 0 !== fZ ? fZ : "many";
-       return ZZ - QZ < .001 ? aZ : `${aZ} plus`
+       return null === (0, Sk.j)(kk) && kk.replace(/[\s-]/g, "").length >= Sk.e
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L548-L549` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L120-L121) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L548-L549)

```diff
-         fps: fZ,
-         targetFps: QZ
+         initialCode: ek,
+         onSpend: Ck
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L553-L724` → after: `L124-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L124-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L124-L157) · [Before (L553-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L553-L724)

```diff
-         cleanShare: aZ,
-         dropShare: sZ
-       } = NZ.c.target;
-       return fZ >= QZ * aZ ? "fps at target" : fZ < QZ * sZ ? "fps dropping" : "fps near target"
-     }
- 
-     function jZ(ZZ) {
-       let {
-         dpr: fZ,
-         displayScale: QZ
-       } = ZZ;
-       return null === QZ ? "display scale none" : Math.abs(fZ - QZ) < .001 ? "display scale same" : "display scale zoomed"
-     }
- 
-     function BZ() {
-       var ZZ, fZ;
- ... (156 more removed lines; see GitHub link above)
+         t: Rk
+       } = (0, wk.D)(), lk = function() {
+         const kk = (0, fk.d)(),
+           [ek, Ck] = (0, Xk.useState)(!1);
+         return (0, Xk.useEffect)((() => {
+           if (null !== kk) return;
+           const ek = setTimeout((() => {
+             Ck(!0)
+           }), bk);
+           return () => {
+             clearTimeout(ek)
+           }
+         }), [kk]), null !== kk && void 0 !== kk ? kk : ek ? "on" : null
+       }(), {
+         userContext: pk,
+         isUserContextUpdating: Mk
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L726-L812` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L159-L161) · [Before (L726-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L726-L812)

```diff
-       }
-       return kf
-     }
- 
-     function Yf(ZZ, fZ) {
-       return (0, rZ.D)(ZZ, (0, rZ.G)(fZ))
-     }
- 
-     function Of(ZZ, fZ, QZ) {
-       const aZ = ZZ.length - 1;
-       if (!(0, GZ.isMobile)()) return (0, vZ.i)() ? aZ : Math.max(QZ, (0, rZ.m)(ZZ, fZ));
-       const sZ = (0, rZ.D)(ZZ, (0, rZ.G)(fZ));
-       return Sf() > 0 && (0, Qf.f)() ? aZ : Math.min(aZ, Math.max(QZ, sZ + NZ.c.pixels.mobileRungsBelowStart))
-     }
- 
-     function Ff(ZZ, fZ) {
- ... (71 more removed lines; see GitHub link above)
+       }), [Hk]);
+       const ke = null === tk || void 0 === tk ? void 0 : tk.reason;
+       if ((0, Xk.useEffect)((() => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L814-L866` → after: `L163-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L163-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L163-L193) · [Before (L814-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L814-L866)

```diff
-           null === (ZZ = nf) || void 0 === ZZ || ZZ.stop(), null === (fZ = Tf) || void 0 === fZ || fZ.hidden()
-         } catch (QZ) {
-           LQ("hidden", QZ), console.error("The quality steps stopped", QZ)
-         }
-       }))
-     }
-     let yQ = 0,
-       rQ = !0,
-       NQ = !0;
- 
-     function gQ(ZZ) {
-       NQ && zQ(ZZ)
-     }
- 
-     function IQ() {
-       var ZZ;
- ... (37 more removed lines; see GitHub link above)
+           "enter" === Dk.kind && "invalid" === ke && (null === (kk = gk.current) || void 0 === kk || kk.focus(), null === (ek = gk.current) || void 0 === ek || ek.select())
+         }), [Dk.kind, ke]), "on" !== lk) return (0, ak.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, ak.jsx)(Qk.c, {
+           children: Rk("giftCardRedeem:title")
+         }), null === lk ? (0, ak.jsx)(dk.b, {}) : (0, ak.jsx)("div", {
+           className: "GiftCardRedeemText",
+           children: Rk("offSite" === lk ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
+         })]
+       });
+       async function ee() {
+         if (null === Bk || sk) return;
+         Ik(!0), Wk(null);
+         const kk = await
+         function(kk) {
+           return nk(((kk, ek) => (0, Uk.postJsonWithMetricsCookiesAndJsonResponse)(`${yk.clientSideServerUrls.indexUrl}${kk}`, ek, {
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L868-L896` → after: `L195-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L195-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L195-L208) · [Before (L868-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L868-L896)

```diff
-         }(ZZ, sZ);
-         null !== fZ && Af(fZ, {
-           milestone: "desktop_floor_step",
-           value: fZ,
-           atMs: performance.now()
-         })
-       };
-       Tf = new YZ({
-           changed: (ZZ, fZ) => {
-             wf(), qQ(fZ.why, uQ(fZ)), GZ(fZ)
-           },
-           judged: ZZ => {
-             qQ(ZZ.why, uQ(ZZ), !0), GZ(ZZ)
-           },
-           slow: ZZ => {
-             let {
- ... (13 more removed lines; see GitHub link above)
+           Wk(ek), (0, Zk.k)(ek) && (vk(Bk), Ek({
+             kind: "enter"
+           }))
+         }
+       }
+       const Ce = tk && (0, ak.jsx)("div", {
+           className: ("notYetRedeemable" === tk.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
+           children: (0, Zk.c)(Rk, tk)
+         }),
+         Xe = (0, ak.jsx)(Pk.d, {
+           disabled: sk,
+           onClick: () => {
+             Wk(null), Ek({
+               kind: "enter"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L899-L912` → after: `L211-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L211-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L211-L245) · [Before (L899-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L899-L912)

```diff
-           held: ZZ => {
-             var fZ;
-             const QZ = zf()[ZZ],
-               aZ = {
-                 heldN: QZ,
-                 heldAt: Date.now(),
-                 heldTarget: uf()
-               };
-             (null === (fZ = ef()) || void 0 === fZ ? void 0 : fZ.failedUpN) === QZ && (aZ.failedUpN = void 0), gQ(aZ)
-           },
-           upFailed: ZZ => {
-             gQ({
-               failedUpN: zf()[ZZ],
-               failedUpAt: Date.now()
+           children: Rk("giftCardRedeem:changeCode")
+         });
+       if ("done" === Dk.kind) return (0, ak.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, ak.jsx)(Vk.d, {
+           showSignal: mk
+         }), Dk.alreadyRedeemed ? (0, ak.jsxs)(ak.Fragment, {
+           children: [(0, ak.jsx)(Qk.c, {
+             children: Rk("giftCardRedeem:title")
+           }), (0, ak.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: Rk("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, ak.jsxs)(ak.Fragment, {
+           children: [(0, ak.jsx)(Qk.c, {
+             children: Rk("giftCardRedeem:doneTitle")
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L915-L917` → after: `L248-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L248-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L248-L273) · [Before (L915-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L915-L917)

```diff
-           noGain: ZZ => {
-             zQ({
-               noGain: null === ZZ ? void 0 : Mf(ZZ)
+           children: Rk("giftCardRedeem:another")
+         })]
+       });
+       if ("confirm" === Dk.kind && (Mk || !Fk)) return (0, ak.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, ak.jsx)(Qk.c, {
+           children: Rk("giftCardRedeem:loginTitle")
+         }), Mk ? (0, ak.jsx)(dk.b, {}) : (0, ak.jsxs)(ak.Fragment, {
+           children: [(0, ak.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: Rk("giftCardRedeem:loginText")
+           }), (0, ak.jsx)(Yk.e, {
+             showProgressUpdateMessage: !1
+           })]
+         }), Xe]
+       });
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L919-L943` → after: `L275-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L275-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L275-L283) · [Before (L919-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L919-L943)

```diff
-           }
-         }, {
-           lowest: Of(QZ, yQ, aZ),
-           startStep: aZ,
-           noGain: rQ ? Xf(fZ.noGain) : null,
-           storesNoGain: rQ,
-           upWait: Ff(fZ, QZ),
-           probeShare: Sf(),
-           fpsCap: (0, gZ.h)(),
-           gpuBoundRung: sZ,
-           gpuBoundOnly: "floor075_gpu" === (0, IZ.f)(),
-           causeStep: of(yQ)
-         }), Rf.reset(),
-         function(ZZ) {
-           const fZ = {
-             get step() {
- ... (9 more removed lines; see GitHub link above)
+           }), (0, ak.jsx)("div", {
+             className: "GiftCardRedeemCode",
+             children: (0, Sk.g)(Bk)
+           }), Ce, (0, ak.jsx)(Kk.i, {
+             className: "GiftCardRedeemPrimary",
+             loading: sk,
+             padDefaultFocus: !0,
+             onClick: () => {
+               ee()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L945-L964` → after: `L285-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L285-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L285-L298) · [Before (L945-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L945-L964)

```diff
-             get msaaOff() {
-               return Ef()
-             },
-             get probeShare() {
-               return Sf()
-             },
-             log: ZZ.log,
-             windows: ZZ.windows
-           };
-           Object.defineProperty(window, "__qualitySteps", {
-             value: fZ,
-             configurable: !0
-           })
-         }(Tf), wf()
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+             children: Rk("giftCardRedeem:redeem")
+           }), (0, ak.jsxs)("div", {
+             className: "GiftCardRedeemLinks",
+             children: [Xe, !(0, Tk.f)(jk) && (0, ak.jsx)(Pk.d, {
+               disabled: sk,
+               onClick: () => {
+                 (0, Gk.c)(pk.whamm)
+               },
+               children: Rk("giftCardRedeem:switchAccount", {
+                 name: kk
+               })
+             })]
+           })]
+         })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L967-L1073` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L336-L343) · [Before (L967-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L967-L1073)

```diff
-     const KQ = new class {
-       constructor(ZZ, fZ) {
-         this.send = ZZ, this.read = fZ, this.last = null
-       }
-       start() {
-         this.guarded((() => {
-           this.last = this.read()
-         }))
-       }
-       lastAuto() {
-         return null === this.last ? null : this.last.auto
-       }
-       note(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const aZ = this.last;
-         null !== aZ && this.guarded((() => {
- ... (91 more removed lines; see GitHub link above)
+   },
+   39927: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Tk,
+       g: () => wk
+     });
+     var Xk = Ck(116),
+       Sk = Ck(4675);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1076-L1088` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L346-L348) · [Before (L1076-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L1076-L1088)

```diff
-       var ZZ, fZ, QZ, aZ, sZ;
-       return {
-         fps: null !== (ZZ = null === (fZ = Tf) || void 0 === fZ || null === (QZ = fZ.windows.at(-1)) || void 0 === QZ ? void 0 : QZ.fps) && void 0 !== ZZ ? ZZ : null,
-         targetFps: null !== (aZ = null === (sZ = Tf) || void 0 === sZ ? void 0 : sZ.lastTarget()) && void 0 !== aZ ? aZ : null
-       }
-     }
- 
-     function uQ(ZZ) {
-       const fZ = {
-         fps: "left" === ZZ.why ? null : ZZ.fps,
-         targetFps: ZZ.targetFps
-       };
-       return void 0 !== ZZ.evidence && (fZ.evidence = ZZ.evidence), fZ
+       const kk = Xk.featureFlags.isOwnTopLevelSite,
+         ek = Sk.c.useAnswer(kk);
+       return kk ? null === ek ? null : ek ? "on" : "off" : "offSite"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1091-L1093` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L351-L352) · [Before (L1091-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L1091-L1093)

```diff
-     function qQ(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       null !== Tf && uf() !== yQ || KQ.note(ZZ, fZ, QZ)
+     function wk() {
+       return "on" === Tk()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1097-L1100` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L364-L366) · [Before (L1097-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L1097-L1100)

```diff
-       qZ.j.setItem(Lf(), {
-         ...ef(),
-         ...ZZ,
-         gpu: lf
+       return new Date(kk).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1108-L1109` → after: `L370-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L370-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L370-L374) · [Before (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L1108-L1109)

```diff
-     function cQ() {
-       hQ++
+     function Tk(kk) {
+       const ek = new Date(kk);
+       return ek.toDateString() === (new Date).toDateString() ? ek.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Sk(kk)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1112-L1121` → after: `L377-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L377-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L377-L398) · [Before (L1112-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L1112-L1121)

```diff
-     function bQ(ZZ, fZ, QZ) {
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (CQ(), null === Tf) return;
-       ZZ - nQ >= 1e3 && (JQ = hQ - oQ > NZ.c.sceneChange.meshesPerSecond, oQ = hQ, nQ = ZZ);
-       const sZ = Pf(),
-         GZ = KQ.lastAuto();
-       var yZ;
-       if (null !== GZ && sZ !== GZ && qQ("chosen", vQ()), sf.b.isHeld() || af.e.isHeld() || KZ()) return null === (yZ = nf) || void 0 === yZ || yZ.stop(), void Tf.paused(ZZ);
-       const rZ = QZ && !document.hidden;
-       null !== nf && (rZ ? nf.frame(ZZ, fZ, sZ && Tf.currentStep() === Jf) : nf.stop()), Tf.frame(ZZ, fZ, rZ && sZ, JQ || aZ > 0 || (0, pZ.o)())
+     function wk(kk, ek) {
+       switch (ek.reason) {
+         case "notYetRedeemable":
+           return kk("giftCardRedeem:notYetRedeemable", {
+             time: Sk(ek.redeemableAt)
+           });
+         case "verifyHuman":
+           return kk("accountRecovery:verifyHuman");
+         case "tooFast":
+           return kk(Xk.g);
+         case "rateLimited":
+         case "dailyLimit":
+           return kk(`giftCardRedeem:${ek.reason}`, {
+             time: Tk(ek.retryAt)
+           });
+         case "invalid":
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1124-L1126` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L401-L402) · [Before (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L1124-L1126)

```diff
-     function AQ() {
-       var ZZ, fZ;
-       return null !== (ZZ = null === (fZ = Tf) || void 0 === fZ ? void 0 : fZ.wantsCause()) && void 0 !== ZZ && ZZ
+     function ik(kk) {
+       return "invalid" === kk.reason || "notYetRedeemable" === kk.reason
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1129-L1131` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L417-L418) · [Before (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L1129-L1131)

```diff
-     function WQ(ZZ, fZ) {
-       var QZ;
-       ZZ >= 0 && (null === (QZ = Tf) || void 0 === QZ || QZ.mainWork(ZZ, fZ))
+     function wk(kk) {
+       return "notRequired" !== (null === kk || void 0 === kk ? void 0 : kk.cancellationWaiver)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1133-L1135` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L420-L421) · [Before (L1133-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L1133-L1135)

```diff
- 
-     function SQ(ZZ, fZ) {
-       Rf.read(ZZ, fZ) && null !== Tf && Tf.gpuFrames(Rf.timed, Rf.us)
+     const ik = {
+       cancellationWaiver: "1"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1138-L1157` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L434-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L434-L439) · [Before (L1138-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L1138-L1157)

```diff
-     function LQ(ZZ, fZ) {
-       if (mf) return;
-       mf = !0;
-       const aZ = vQ();
-       null !== Tf && (Tf = null, rQ && zQ({
-         noGain: void 0
-       }));
-       try {
-         wf()
-       } catch (sZ) {
-         console.error("The quality steps' resize to the player's n failed", sZ)
-       }
-       qQ("stopped", aZ), Promise.all([QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(171)]).then((() => QZ(42360))).then((QZ => {
-         let {
-           reportQualityStepsThrew: aZ
-         } = QZ;
- ... (4 more removed lines; see GitHub link above)
+     function wk(kk) {
+       const ek = kk.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (ek.length !== Sk) return null;
+       for (const Ck of ek)
+         if (!Xk.includes(Ck)) return null;
+       return ek
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1160-L1162` → after: `L442-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/288.js#L442-L445) · [Before (L1160-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/288.js#L1160-L1162)

```diff
-     function eQ() {
-       var ZZ;
-       null === (ZZ = Tf) || void 0 === ZZ || ZZ.resized(performance.now())
+     function ik(kk) {
+       const ek = [];
+       for (let Ck = 0; Ck < kk.length; Ck += Tk) ek.push(kk.slice(Ck, Ck + Tk));
+       return ek.join("-")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L4)

```diff
-   39836: (ZZ, fZ, QZ) => {
+   43429: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L6-L31` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L6) · [Before (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L6-L31)

```diff
-       MAX_BLOCK_ID: () => aZ,
-       armourReductionOf: () => OZ,
-       clipSizeOf: () => YZ,
-       creativeAltNames: () => If,
-       creativeCategoryOf: () => af,
-       creativeItemCategories: () => rZ,
-       creativeItemCategoryIcons: () => NZ,
-       creativeItemIds: () => Zf,
-       dashImpulseOf: () => FZ,
-       descriptionOf: () => kZ,
-       displayNameOf: () => UZ,
-       dropsNothing: () => mZ,
-       enchantmentPerksOf: () => jZ,
-       gunTypeOf: () => RZ,
-       harvestsNullLevelOf: () => lZ,
-       isDevOnlyItem: () => yf,
- ... (10 more removed lines; see GitHub link above)
+       default: () => Ze
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L33-L54` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L28) · [Before (L33-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/289.js#L33-L54)

```diff
-     const aZ = 13186,
-       sZ = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       GZ = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
-       pZ = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
-       yZ = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
-       rZ = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       NZ = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
- ... (6 more removed lines; see GitHub link above)
+     Ck(43431);
+     var Xk = Ck(2181),
+       Sk = Ck(1510),
+       Tk = Ck(5093),
+       wk = Ck(6770),
+       ik = Ck(7951),
+       Gk = Ck(2079),
+       Vk = Ck(40207),
+       Yk = Ck(1579),
+       dk = (Ck(5629), Ck(62)),
+       uk = Ck(1363),
+       Kk = Ck.n(uk),
+       Qk = Ck(5638),
+       Jk = Ck(5652),
+       Pk = Ck(2007),
+       xk = Ck(7495),
+ ... (5 more added lines; see GitHub link above)
```
