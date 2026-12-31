# Changed — Bundle Modifications Report (Part 027 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `27 / 104` (**378** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L195-L218` → after: `L112-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L112-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L112-L124) · [Before (L195-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L195-L218)

```diff
-             return am && (nm.name = am), nm
-           }(this._isDirected, Xm, Om, nm);
-           return Xm = em.v, Om = em.w, Object.freeze(em), this._edgeObjs[Km] = em, cm(this._preds[Om], Xm), cm(this._sucs[Xm], Om), this._in[Om][Km] = em, this._out[Xm][Km] = em, this._edgeCount++, this
-         }
-         edge(mm, xm, Qm) {
-           let am = 1 === arguments.length ? em(this._isDirected, mm) : ym(this._isDirected, mm, xm, Qm);
-           return this._edgeLabels[am]
-         }
-         edgeAsObj(mm, xm, Qm) {
-           let am = 1 === arguments.length ? this.edge(mm) : this.edge(mm, xm, Qm);
-           return "object" != typeof am || null === am ? {
-             label: am
-           } : am
-         }
-         hasEdge(mm, xm, Qm) {
-           return (1 === arguments.length ? em(this._isDirected, mm) : ym(this._isDirected, mm, xm, Qm)) in this._edgeLabels
- ... (8 more removed lines; see GitHub link above)
+             continue
+           }
+           if (!dU.has(pU)) continue;
+           const fU = AU.flatMap((UU => {
+               const pU = hU(UU, KU);
+               return null === pU ? [] : [pU]
+             })),
+             WU = 0 === fU.length ? void 0 : (null !== (VU = aU.calls) && void 0 !== VU ? VU : []).find((UU => UU.name === pU && (0, cU.i)(UU.where) === MU && UU.strings.join("\n") === fU.join("\n") && (void 0 === UU.line || vU(AU[0], UU.line, MU, aU)) && (DU || void 0 === UU.line … [truncated]
+           var rU;
+           if (void 0 !== WU) return {
+             where: WU.where,
+             line: null !== (rU = WU.line) && void 0 !== rU ? rU : null,
+             text: WU.strings.join(", ")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L242-L257` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L127) · [Before (L242-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L242-L257)

```diff
-       };
- 
-     function cm(mm, xm) {
-       mm[xm] ? mm[xm]++ : mm[xm] = 1
-     }
- 
-     function Km(mm, xm) {
-       void 0 !== mm[xm] && !--mm[xm] && delete mm[xm]
-     }
- 
-     function ym(mm, xm, Qm, am) {
-       let Xm = "" + xm,
-         Om = "" + Qm;
-       if (!mm && Xm > Om) {
-         let mm = Xm;
-         Xm = Om, Om = mm
+         return null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L259-L379` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L129-L130) · [Before (L259-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L259-L379)

```diff
-       return Xm + "\x01" + Om + "\x01" + (void 0 === am ? "\0" : am)
-     }
- 
-     function em(mm, xm) {
-       return ym(mm, xm.v, xm.w, xm.name)
-     }
- 
-     function Fm(mm) {
-       let xm = {
-           options: {
-             directed: mm.isDirected(),
-             multigraph: mm.isMultigraph(),
-             compound: mm.isCompound()
-           },
-           nodes: bm(mm),
-           edges: Vm(mm)
- ... (105 more removed lines; see GitHub link above)
+       const nU = /^\s*api\.\w+\s*\(/,
+         MU = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L381-L383` → after: `L132-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L132-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L132-L152) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L381-L383)

```diff
-     function Jm(mm) {
-       let xm, Qm = {},
-         am = [];
+       function KU(UU, pU, aU) {
+         if (null === UU || UU.length > EU.x) return null;
+         const cU = UU.split("\n"),
+           XU = [],
+           dU = [];
+         let HU = "";
+         for (const EU of cU) {
+           const UU = VU(EU) && !CU(HU) ? AU(EU, pU, aU) : null;
+           null !== UU && rU(EU, UU, aU) ? XU.push({
+             line: EU.trim(),
+             done: UU
+           }) : dU.push(EU), "" === EU.trim() || /^\s*\/\//.test(EU) || (HU = EU)
+         }
+         const sU = dU.join("\n").trim(),
+           hU = sU.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
+           DU = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(hU);
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L386-L387` → after: `L155-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L155-L158) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L386-L387)

```diff
-         var Om, nm;
-         am in Qm || (Qm[am] = !0, xm.push(am), null == (Om = mm.successors(am)) || Om.forEach(Xm), null == (nm = mm.predecessors(am)) || nm.forEach(Xm))
+         const pU = nU.exec(UU);
+         if (null === pU) return !1;
+         const aU = bU(UU, pU[0].length);
+         return null !== aU && /^\s*;?\s*(?:\/\/.*)?$/.test(UU.slice(aU + 1))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L389-L423` → after: `L160-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L160-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L160-L171) · [Before (L389-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L389-L423)

```diff
-       return mm.nodes().forEach((function(mm) {
-         xm = [], Xm(mm), xm.length && am.push(xm)
-       })), am
-     }
-     var Am = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
-           return this._arr.length
-         }
-         keys() {
-           return this._arr.map((mm => mm.key))
-         }
-         has(mm) {
-           return mm in this._keyIndices
- ... (19 more removed lines; see GitHub link above)
+ 
+       function bU(UU, pU) {
+         let aU = 0,
+           EU = null;
+         for (let cU = pU; cU < UU.length; cU++) {
+           const pU = UU[cU];
+           if (null !== EU) "\\" === pU ? cU++ : pU === EU && (EU = null);
+           else if ('"' === pU || "'" === pU || "`" === pU) EU = pU;
+           else if ("([{".includes(pU)) aU++;
+           else if (")]}".includes(pU)) {
+             if (0 === aU) return cU;
+             aU--
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L447-L504` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L174-L175) · [Before (L447-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L447-L504)

```diff
-         _decrease(mm) {
-           let xm, Qm = this._arr,
-             am = Qm[mm].priority;
-           for (; 0 !== mm && (xm = mm >> 1, !(Qm[xm].priority < am));) this._swap(mm, xm), mm = xm
-         }
-         _swap(mm, xm) {
-           let Qm = this._arr,
-             am = this._keyIndices,
-             Xm = Qm[mm],
-             Om = Qm[xm];
-           Qm[mm] = Om, Qm[xm] = Xm, am[Om.key] = mm, am[Xm.key] = xm
-         }
-       },
-       Zm = () => 1;
- 
-     function km(mm, xm, Qm, am) {
- ... (42 more removed lines; see GitHub link above)
+         return null
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L507-L529` → after: `L178-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L178-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L178-L205) · [Before (L507-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L507-L529)

```diff
-         var gm;
-         let Ym = am[nm] = {
-           onStack: !0,
-           lowlink: xm,
-           index: xm++
-         };
-         if (Qm.push(nm), null == (gm = mm.successors(nm)) || gm.forEach((function(mm) {
-             if (mm in am) {
-               let xm = am[mm];
-               null != xm && xm.onStack && (Ym.lowlink = Math.min(Ym.lowlink, xm.index))
-             } else {
-               Om(mm);
-               let xm = am[mm];
-               xm && (Ym.lowlink = Math.min(Ym.lowlink, xm.lowlink))
-             }
-           })), Ym.lowlink === Ym.index) {
- ... (7 more removed lines; see GitHub link above)
+         const pU = UU.replace(/\/\/.*$/, "").trim();
+         return MU.test(pU) && !/[{;]$/.test(pU)
+       }
+ 
+       function rU(UU, pU, aU) {
+         var EU, cU;
+         if (!dU.has(null !== (EU = NU(UU)) && void 0 !== EU ? EU : "") || null === pU.line) return !0;
+         const XU = DU(UU),
+           HU = jU(null !== (cU = null === aU || void 0 === aU ? void 0 : aU.constants) && void 0 !== cU ? cU : []);
+         return null !== XU && TU(XU, pU.line, HU)
+       }
+ 
+       function TU(UU, pU, aU) {
+         var EU, cU;
+         let XU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const dU = DU(pU);
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L532-L535` → after: `L209-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L209-L218) · [Before (L532-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L532-L535)

```diff
-       return mm.nodes().forEach((function(mm) {
-         mm in am || Om(mm)
-       })), Xm
-     }
+       const fU = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         WU = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         qU = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         lU = /`([^`\n]+)`/g,
+         RU = 1e3;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L537-L565` → after: `L220-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L220-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L220-L245) · [Before (L537-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L537-L565)

```diff
-     function Tm(mm) {
-       return Sm(mm).filter((function(xm) {
-         var Qm;
-         let am = xm[0];
-         return !!am && (xm.length > 1 || 1 === xm.length && (null != (Qm = mm.outEdges(am, am)) ? Qm : []).length > 0)
-       }))
-     }
-     var rm = () => 1;
- 
-     function dm(mm, xm, Qm) {
-       return function(mm, xm, Qm) {
-         let am = {},
-           Xm = mm.nodes();
-         return Xm.forEach((function(mm) {
-           let Om = {};
-           am[mm] = Om, Om[mm] = {
- ... (13 more removed lines; see GitHub link above)
+       function FU(UU, pU) {
+         if (null === pU || void 0 === pU || UU.length > RU || !UU.includes("api.")) return null;
+         const aU = new Set([...UU.matchAll(cU.h)].map((UU => {
+           let [pU] = UU;
+           return pU
+         })));
+         if (aU.size > 1 || 0 === aU.size && !qU.test(UU)) return null;
+         const EU = 1 === aU.size ? [...aU][0] : "onPlayerJoin",
+           XU = jU(pU.constants);
+         for (const [, DU] of UU.matchAll(lU))
+           for (const UU of DU.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+             var dU;
+             const aU = UU[1],
+               vU = Object.hasOwn(WU, aU) ? WU[aU] : void 0,
+               AU = void 0 === vU ? null : sU(DU, UU.index + UU[0].length),
+               nU = null === AU || void 0 === vU ? null : hU(AU[vU], XU);
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L567-L583` → after: `L247-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L247-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L247-L281) · [Before (L567-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L567-L583)

```diff
-           }))
-         })), Xm.forEach((function(mm) {
-           let xm = am[mm];
-           xm && Xm.forEach((function(Qm) {
-             let Om = am[Qm];
-             Om && Xm.forEach((function(Qm) {
-               let am = Om[mm],
-                 Xm = xm[Qm],
-                 nm = Om[Qm];
-               if (am && Xm && nm) {
-                 let mm = am.distance + Xm.distance;
-                 mm < nm.distance && (nm.distance = mm, nm.predecessor = Xm.predecessor)
-               }
-             }))
-           }))
-         })), am
- ... (1 more removed lines; see GitHub link above)
+           }
+         return null
+       }
+       const PU = 4,
+         IU = 2,
+         ZU = 50;
+ 
+       function xU(UU) {
+         var pU, aU;
+         if (null === UU || void 0 === UU) return null;
+         const EU = (null !== (pU = UU.calls) && void 0 !== pU ? pU : []).flatMap((UU => {
+             let {
+               name: pU,
+               strings: aU,
+               where: EU
+             } = UU;
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L585-L590` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L283) · [Before (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L585-L590)

```diff
-         return null != (Qm = mm.outEdges(xm)) ? Qm : []
-       })
-     }
-     var sm = class extends Error {
-       constructor(mm) {
-         super(mm), this.name = "CycleException"
+         return UU.length <= 1 ? null !== (pU = UU[0]) && void 0 !== pU ? pU : "" : `${UU.slice(0,-1).join(", ")} and ${UU[UU.length-1]}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L592` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L285) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L592)

```diff
-     };
+       const BU = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L594-L611` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L287-L288) · [Before (L594-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L594-L611)

```diff
-     function Gm(mm) {
-       let xm = {},
-         Qm = {},
-         am = [];
-       if (mm.sinks().forEach((function Xm(Om) {
-           var nm;
-           if (Om in Qm) throw new sm;
-           Om in xm || (Qm[Om] = !0, xm[Om] = !0, null == (nm = mm.predecessors(Om)) || nm.forEach(Xm), delete Qm[Om], am.push(Om))
-         })), Object.keys(xm).length !== mm.nodeCount()) throw new sm;
-       return am
-     }
- 
-     function fm(mm) {
-       try {
-         Gm(mm)
-       } catch (xm) {
- ... (2 more removed lines; see GitHub link above)
+       function uU(UU) {
+         return new Set(UU.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((UU => "" === UU || BU.has(UU) ? [] : /^(?:minutes?|mins?)$/.test(UU) ? ["min"] : /^(?:seconds?|secs?)$/.test(UU) ? ["sec"] : [UU.length > 3 && UU … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L616-L653` → after: `L291-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L291-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L291-L296) · [Before (L616-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L616-L653)

```diff
-     function hm(mm, xm, Qm, am, Xm) {
-       Array.isArray(xm) || (xm = [xm]);
-       let Om = xm => {
-           var Qm;
-           return null != (Qm = mm.isDirected() ? mm.successors(xm) : mm.neighbors(xm)) ? Qm : []
-         },
-         nm = {};
-       return xm.forEach((function(xm) {
-         if (!mm.hasNode(xm)) throw new Error("Graph does not have node: " + xm);
-         Xm = Um(mm, xm, "post" === Qm, nm, Om, am, Xm)
-       })), Xm
-     }
- 
-     function Um(mm, xm, Qm, am, Xm, Om, nm) {
-       return xm in am || (am[xm] = !0, Qm || (nm = Om(nm, xm)), Xm(xm).forEach((function(xm) {
-         nm = Um(mm, xm, Qm, am, Xm, Om, nm)
- ... (22 more removed lines; see GitHub link above)
+       function YU(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const EU = uU(UU),
+           cU = uU(pU);
+         return EU.size >= 2 && EU.size >= aU * cU.size && [...EU].every((UU => cU.has(UU)))
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L656-L661` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L299-L300) · [Before (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L656-L661)

```diff
-         let Qm = mm.v === am ? mm.w : mm.v,
-           Xm = nm.priority(Qm);
-         if (void 0 !== Xm) {
-           let gm = xm(mm);
-           gm < Xm && (Om[Qm] = am, nm.decrease(Qm, gm))
-         }
+         var pU, aU;
+         return void 0 === UU ? null : null !== (pU = null === (aU = /\bapi\.(\w+)/.exec(UU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L663-L674` → after: `L302-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L302-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L302-L320) · [Before (L663-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L663-L674)

```diff
-       if (0 === mm.nodeCount()) return Xm;
-       mm.nodes().forEach((function(mm) {
-         nm.add(mm, Number.POSITIVE_INFINITY), Xm.setNode(mm)
-       }));
-       let cm = mm.nodes()[0];
-       void 0 !== cm && nm.decrease(cm, 0);
-       let Km = !1;
-       for (; nm.size() > 0;) {
-         if (am = nm.removeMin(), am in Om) Xm.setEdge(am, Om[am]);
-         else {
-           if (Km) throw new Error("Input graph is not connected: " + mm);
-           Km = !0
+       const LU = .7,
+         GU = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+         SU = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+       function iU(UU, pU, aU, dU, DU) {
+         var vU, nU;
+         if (null === UU || null === pU || null === DU || void 0 === DU || UU.length > EU.x) return null;
+         const MU = (null !== (vU = DU.messages) && void 0 !== vU ? vU : []).filter((UU => !UU.text.includes("\u2026"))),
+           KU = jU(DU.constants),
+           VU = [];
+         for (const EU of UU.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           const pU = EU[1],
+             aU = Object.hasOwn(XU, pU) ? XU[pU] : void 0,
+             cU = void 0 === aU ? null : sU(UU, EU.index + EU[0].length),
+             dU = null === cU || void 0 === aU ? null : hU(cU[aU], KU);
+           null !== dU && VU.push({
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L676-L697` → after: `L322-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L322-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L322-L357) · [Before (L676-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L676-L697)

```diff
-         null == (Qm = mm.nodeEdges(am)) || Qm.forEach(gm)
-       }
-       return Xm
-     }
- 
-     function Bm(mm, xm, Qm, am) {
-       return function(mm, xm, Qm, am) {
-         if (void 0 === Qm) return km(mm, xm, Qm, am);
-         let Xm = !1,
-           Om = mm.nodes();
-         for (let nm = 0; nm < Om.length; nm++) {
-           let gm = Om[nm];
-           if (void 0 === gm) continue;
-           let Ym = am(gm);
-           for (let mm = 0; mm < Ym.length; mm++) {
-             let xm = Ym[mm];
- ... (6 more removed lines; see GitHub link above)
+         if (/\breplace\b/i.test(pU)) {
+           var bU, CU, rU;
+           const UU = null === (bU = /`([^`\n]+)`/.exec(pU)) || void 0 === bU || null === (CU = bU[1]) || void 0 === CU ? void 0 : CU.replace(/\s+/g, " ").trim(),
+             aU = void 0 === UU ? void 0 : MU.find((pU => void 0 !== pU.line && pU.line.replace(/\s+/g, " ").trim() === UU));
+           return void 0 !== aU && 1 === VU.length && NU(aU.line) === VU[0].name && YU(VU[0].text, aU.text, LU) && HU(VU[0].text) !== HU(aU.text) ? {
+             kind: "sameWords",
+             where: aU.where,
+             line: null !== (rU = aU.line) && void 0 !== rU ? rU : null,
+             text: aU.text
+           } : null
+         }
+         const TU = new Set(DU.callbacks.map((UU => {
+             let {
+               name: pU
+             } = UU;
+             return pU
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L701-L702` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L360-L361) · [Before (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L701-L702)

```diff
-         return km(mm, xm, Qm, am)
-       }(mm, xm, Qm, null != am ? am : xm => {
+         const RU = qU.find((UU => void 0 !== UU.line && /\bapi\.sendMessage\b/.test(UU.line))),
+           FU = GU.test(`${null!==aU&&void 0!==aU?aU:""}\n${dU}`);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L704-L736` → after: `L363-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L363-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L363-L379) · [Before (L704-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L704-L736)

```diff
-         return null != (Qm = mm.outEdges(xm)) ? Qm : []
-       })
-     }
-     var pm = Ym;
- 
-     function lm(mm, xm, Qm, am) {
-       let Xm = am;
-       for (; mm.hasNode(Xm);) Xm = mx(am);
-       return Qm.dummy = xm, mm.setNode(Xm, Qm), Xm
-     }
- 
-     function Mm(mm) {
-       let xm = new pm({
-         multigraph: mm.isMultigraph()
-       }).setGraph(mm.graph());
-       return mm.nodes().forEach((Qm => {
- ... (17 more removed lines; see GitHub link above)
+         if ("onPlayerJoin" === WU && void 0 !== RU && FU && VU.some((UU => {
+             let {
+               name: pU
+             } = UU;
+             return "sendMessage" === pU
+           }))) return {
+           kind: "secondMessage",
+           where: RU.where,
+           line: null !== (PU = RU.line) && void 0 !== PU ? PU : null,
+           text: RU.text
+         };
+         const IU = (null !== (nU = DU.calls) && void 0 !== nU ? nU : []).filter((UU => "giveItem" === UU.name && (0, cU.i)(UU.where) === WU && void 0 !== UU.strings[0]));
+         return SU.test(null !== aU && void 0 !== aU ? aU : "") && UU.split("\n").some((UU => /\bapi\.giveItem\s*\(/.test(UU) && null !== AU(UU, pU, DU, !0))) && IU.length > 0 ? {
+           kind: "gives",
+           where: WU,
+           items: [...new Set(IU.map((UU => UU.strings[0])))]
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L738-L769` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L381-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L381-L393) · [Before (L738-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L738-L769)

```diff
-     }
- 
-     function Wm(mm) {
-       let xm = xx(Lm(mm) + 1).map((() => []));
-       return mm.nodes().forEach((Qm => {
-         let am = mm.node(Qm),
-           Xm = am.rank;
-         void 0 !== Xm && (xm[Xm] || (xm[Xm] = []), xm[Xm][am.order] = Qm)
-       })), xm
-     }
- 
-     function jm(mm, xm, Qm, am) {
-       let Xm = {
-         width: 0,
-         height: 0
-       };
- ... (16 more removed lines; see GitHub link above)
+ 
+       function jU(UU) {
+         return new Map(UU.flatMap((UU => {
+           var pU;
+           let {
+             name: aU,
+             value: EU
+           } = UU;
+           const cU = null === (pU = /^(["'`])(.*)\1$/.exec(EU)) || void 0 === pU ? void 0 : pU[2];
+           return void 0 === cU ? [] : [
+             [aU, cU]
+           ]
+         })))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L771-L787` → after: `L395-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L395-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L395-L408) · [Before (L771-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L771-L787)

```diff
-       return mm(...xm)
-     }
- 
-     function Lm(mm) {
-       let xm = mm.nodes().map((xm => {
-         let Qm = mm.node(xm).rank;
-         return void 0 === Qm ? Number.MIN_VALUE : Qm
-       }));
-       return zm(Math.max, xm)
-     }
- 
-     function Cm(mm, xm) {
-       let Qm = Date.now();
-       try {
-         return xm()
-       } finally {
- ... (1 more removed lines; see GitHub link above)
+     },
+     10390: (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => cU,
+         h: () => EU,
+         i: () => XU,
+         k: () => dU,
+         l: () => HU
+       });
+       const EU = /\b(?:on[A-Z]\w*|tick)\b/g,
+         cU = /tick|loop|update/i;
+ 
+       function XU(UU) {
+         return UU.split(" > ")[0].trim()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L962-L966` → after: `L411-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L411-L413) · [Before (L962-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L962-L966)

```diff
-         function Om(xm) {
-           Object.hasOwn(Xm, xm) || (Xm[xm] = !0, am[xm] = !0, mm.outEdges(xm).forEach((mm => {
-             Object.hasOwn(am, mm.w) ? Qm.push(mm) : Om(mm.w)
-           })), delete am[xm])
-         }
+       function dU(UU) {
+         return UU.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((UU => UU.split(">").map((UU => UU.trim()))))
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L968-L973` → after: `L415-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L415-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L415-L439) · [Before (L968-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L968-L973)

```diff
-         function nm(Om) {
-           var gm;
-           Object.hasOwn(Xm, Om) || (Xm[Om] = !0, am[Om] = !0, null == (gm = mm.outEdges(Om)) || gm.forEach((Xm => {
-             var gm, Ym;
-             Object.hasOwn(am, Xm.w) || (null == (gm = xm.node(Om)) ? void 0 : gm.rank) > (null == (Ym = xm.node(Xm.w)) ? void 0 : Ym.rank) && function(mm, xm, Qm) {
-               let am = new Set;
+       function HU(UU) {
+         var pU;
+         const aU = UU.trim(),
+           EU = null === (pU = /^\((.*)\)$/.exec(aU)) || void 0 === pU ? void 0 : pU[1];
+         if (void 0 === EU) return aU;
+         let cU = 0;
+         for (const XU of EU)
+           if (cU += "(" === XU ? 1 : ")" === XU ? -1 : 0, cU < 0) return aU;
+         return EU.trim()
+       }
+     },
+     10379: (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => xU,
+         i: () => zU
+       });
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L975-L1119` → after: `L441-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L441-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L441-L459) · [Before (L975-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L975-L1119)

```diff
-               function Xm(xm) {
-                 var Om;
-                 if (mm.sources().includes(xm)) return !0;
-                 am.add(xm);
-                 for (let nm of null != (Om = mm.inEdges(xm)) ? Om : [])
-                   if ((nm.v !== Qm.v || nm.w !== Qm.w) && !am.has(nm.v) && Xm(nm.v)) return !0;
-                 return !1
-               }
-               return Xm(xm)
-             }(mm, Xm.w, Xm) ? Qm.push(Xm) : nm(Xm.w)
-           })), delete am[Om])
-         }
-         let gm = Om;
-         return xm && "function" == typeof xm.node && (gm = nm), mm.sources().forEach(gm), mm.nodes().forEach(gm), Qm
-       }(mm, null != xm ? xm : null)).forEach((xm => {
-         let Qm = mm.edge(xm);
- ... (129 more removed lines; see GitHub link above)
+       function AU(UU) {
+         return XU.test(UU.split(".").pop())
+       }
+ 
+       function nU(UU, pU, aU) {
+         let EU = 0,
+           cU = pU;
+         for (; cU >= 0 && cU < UU.length; cU += aU) {
+           const pU = UU[cU],
+             XU = 1 === aU ? ")]}" : "([{";
+           if ((1 === aU ? "([{" : ")]}").includes(pU)) EU++;
+           else if (XU.includes(pU)) {
+             if (0 === EU) break;
+             EU--
+           } else if (0 === EU) {
+             const EU = 1 === aU ? UU.slice(cU, cU + 2) : UU.slice(cU - 1, cU + 1),
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1122-L1190` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L462-L463) · [Before (L1122-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1122-L1190)

```diff
-       })), nm
-     }
- 
-     function rx(mm, xm) {
-       arguments.length < 2 && (xm = mm.nodes()[0]), dx(mm, {}, 1, xm)
-     }
- 
-     function dx(mm, xm, Qm, am, Xm) {
-       let Om = Qm,
-         nm = mm.node(am);
-       xm[am] = !0;
-       let gm = mm.neighbors(am);
-       return gm && gm.forEach((Xm => {
-         Object.hasOwn(xm, Xm) || (Qm = dx(mm, xm, Qm, Xm, am))
-       })), nm.low = Om, nm.lim = Qm++, Xm ? nm.parent = Xm : delete nm.parent, Qm
-     }
- ... (53 more removed lines; see GitHub link above)
+         const XU = (1 === aU ? UU.slice(pU, cU) : UU.slice(cU + 1, pU + 1)).trim();
+         return "" === XU || XU.includes("\u2026") || 0 !== EU ? null : XU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1192-L1232` → after: `L465-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L465-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L465-L507) · [Before (L1192-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1192-L1232)

```diff
-     };
-     var Nx = Vx;
- 
-     function wx(mm) {
-       kx(mm)
-     }
-     var Ix = function(mm) {
-       let xm = function(mm) {
-           let xm = {},
-             Qm = 0;
- 
-           function am(Xm) {
-             let Om = Qm;
-             mm.children(Xm).forEach(am), xm[Xm] = {
-               low: Om,
-               lim: Qm++
- ... (25 more removed lines; see GitHub link above)
+       const MU = {
+           bigger: "bigger = lasts longer",
+           smaller: "smaller = ends sooner"
+         },
+         KU = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
+         },
+         VU = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         bU = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+       function CU(UU) {
+         return UU.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1246-L1248` → after: `L510-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L510-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L510-L514) · [Before (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1246-L1248)

```diff
-           if (!Km) {
-             for (; Ym < nm.length - 1 && mm.node(nm[Ym + 1]).minRank <= am.rank;) Ym++;
-             cm = nm[Ym]
+           const VU = HU.exec(MU);
+           if (null !== VU && hU.test(XU)) {
+             const cU = VU[1],
+               XU = nU(pU, EU.index + UU.length + VU[0].length, 1);
+             if (null !== XU && !DU(XU)) return RU(UU, `${UU} ${cU} ${XU}`, cU.startsWith(">"), !1, XU, aU, TU.test(MU))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1252-L1253` → after: `L517-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L517-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L517-L520) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1252-L1253)

```diff
-       }))
-     };
+         return null
+       }
+       const WU = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
+         qU = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1255-L1258` → after: `L522-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L522-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L522-L525) · [Before (L1255-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1255-L1258)

```diff
-     function Ex(mm) {
-       let xm = lm(mm, "root", {}, "_root"),
-         Qm = function(mm) {
-           let xm = {};
+       function lU(UU) {
+         const pU = CU(UU);
+         return pU.includes("void") || pU.includes("height") || "y" === pU.at(-1) && pU.some((UU => qU.test(UU)))
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1260-L1288` → after: `L527-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L527-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L527-L538) · [Before (L1260-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1260-L1288)

```diff
-           function Qm(am, Xm) {
-             let Om = mm.children(am);
-             Om && Om.length && Om.forEach((mm => Qm(mm, Xm + 1))), xm[am] = Xm
-           }
-           return mm.children(Xx).forEach((mm => Qm(mm, 1))), xm
-         }(mm),
-         am = Object.values(Qm),
-         Xm = zm(Math.max, am) - 1,
-         Om = 2 * Xm + 1;
-       mm.graph().nestingRoot = xm, mm.edges().forEach((xm => mm.edge(xm).minlen *= Om));
-       let nm = function(mm) {
-         return mm.edges().reduce(((xm, Qm) => xm + mm.edge(Qm).weight), 0)
-       }(mm) + 1;
-       mm.children(Xx).forEach((am => {
-         Bx(mm, xm, Om, nm, Xm, Qm, am)
-       })), mm.graph().nodeRankFactor = Om
- ... (13 more removed lines; see GitHub link above)
+       function RU(UU, pU, aU) {
+         let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           dU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (pU.length > DU) return null;
+         if (EU) return {
+           hint: `a bigger ${UU} makes \`${pU}\` true later, so it lasts longer`,
+           ...MU
+         };
+         const HU = `a bigger ${UU} makes \`${pU}\` true ${aU?"more":"less"} often`,
+           sU = FU(UU, cU, XU, aU !== dU);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1290-L1459` → after: `L540-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L540-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L540-L547) · [Before (L1290-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1290-L1459)

```diff
-         Bx(mm, xm, Qm, am, Xm, Om, gm);
-         let ym = mm.node(gm),
-           em = ym.borderTop ? ym.borderTop : gm,
-           Fm = ym.borderBottom ? ym.borderBottom : gm,
-           bm = ym.borderTop ? am : 2 * am,
-           Vm = em !== Fm ? 1 : Xm - (null != (Ym = Om[nm]) ? Ym : 0) + 1;
-         mm.setEdge(cm, em, {
-           weight: bm,
-           minlen: Vm,
-           nestingEdge: !0
-         }), mm.setEdge(Fm, Km, {
-           weight: bm,
-           minlen: Vm,
-           nestingEdge: !0
-         })
-       })), mm.parent(nm) || mm.setEdge(xm, cm, {
- ... (154 more removed lines; see GitHub link above)
+         return null === sU ? aU && null !== cU && bU.test(cU) ? {
+           hint: HU,
+           ...VU
+         } : {
+           hint: HU,
+           ...null !== (hU = rU(UU)) && void 0 !== hU ? hU : {
+             bigger: null,
+             smaller: null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1461-L1496` → after: `L549-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L549-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L549-L552) · [Before (L1461-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1461-L1496)

```diff
-           return xm.filter((mm => !mm.merged)).map((mm => Qx(mm, ["vs", "i", "barycenter", "weight"])))
-         }(Object.values(Qm).filter((mm => !mm.indegree)))
-     }
- 
-     function Hx(mm, xm, Qm, am, Xm) {
-       let Om = {},
-         nm = null,
-         gm = null,
-         Ym = Xm;
-       "boolean" == typeof xm ? (Ym = xm, Om = {}) : xm && (Om = xm, nm = null != Qm ? Qm : null, gm = null != am ? am : null);
-       let cm = function(mm, xm) {
-           let Qm = {
-             lhs: [],
-             rhs: []
-           };
-           return mm.forEach((mm => {
- ... (20 more removed lines; see GitHub link above)
+         } : {
+           hint: `${HU}: ${sU.bigger}${sU.example}`,
+           bigger: sU.bigger,
+           smaller: sU.smaller
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1503-L1562` → after: `L555-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L555-L563) · [Before (L1503-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1503-L1562)

```diff
-       Vm = mQ(em, ym, Vm), Km.forEach((mm => {
-         Vm += mm.vs.length, em.push(mm.vs), Fm += mm.barycenter * mm.weight, bm += mm.weight, Vm = mQ(em, ym, Vm)
-       }));
-       let Dm = {
-         vs: em.flat(1)
-       };
-       return bm && (Dm.barycenter = Fm / bm, Dm.weight = bm), Dm
-     }
- 
-     function mQ(mm, xm, Qm) {
-       let am;
-       for (; xm.length && (am = xm[xm.length - 1]).i <= Qm;) xm.pop(), mm.push(am.vs), Qm++;
-       return Qm
-     }
- 
-     function xQ(mm, xm, Qm, am, Xm) {
- ... (44 more removed lines; see GitHub link above)
+ 
+       function FU(UU, pU, aU, EU) {
+         var cU, XU;
+         if (null === pU || !lU(UU) || !WU.test(pU)) return null;
+         const [dU, HU] = EU ? ["sooner", "later"] : ["later", "sooner"], sU = null !== aU && /^-?\d+(?:\.\d+)?$/.test(aU.trim()) ? Number(aU) : null, hU = null !== (cU = null === aU || void 0 === aU || null === (XU = aU.trim().split(".")[1]) || void 0 === XU ? void 0 : XU.length) … [truncated]
+         return {
+           bigger: `higher = players are caught ${dU}`,
+           smaller: `lower = players are caught ${HU}`,
+           example: null === sU ? "" : ` (${DU(3)} ${dU} than ${sU}, ${DU(-3)} ${HU})`
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1564-L1568` → after: `L565-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L565-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L565-L571) · [Before (L1564-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1564-L1568)

```diff
-       }));
-       let om = Rx(km, Qm);
-       ! function(mm, xm) {
-         mm.forEach((mm => {
-           mm.vs = mm.vs.flatMap((mm => xm[mm] ? xm[mm].vs : mm))
+       }
+ 
+       function PU(UU, pU) {
+         const aU = new RegExp(`^\\s*${(0,EU.j)(UU)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+         return [...pU.matchAll(/\bsetTimeout\s*\(/g)].some((UU => {
+           const EU = IU(pU, UU.index + UU[0].length);
+           return null !== EU && aU.test(EU)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1598-L1658` → after: `L574-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L574-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L574-L589) · [Before (L1598-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1598-L1658)

```diff
-       return Object.defineProperty(rm, "result", {
-         value: rm,
-         enumerable: !1,
-         configurable: !0,
-         writable: !0
-       }), Object.defineProperty(rm, "usedBias", {
-         value: Tm,
-         enumerable: !1,
-         configurable: !0,
-         writable: !0
-       }), rm
-     }
- 
-     function QQ(mm, xm, Qm, am) {
-       am || (am = mm.nodes());
-       let Xm = function(mm) {
- ... (45 more removed lines; see GitHub link above)
+ 
+       function IU(UU, pU) {
+         let aU = 0,
+           EU = null,
+           cU = -1;
+         for (let XU = pU; XU < UU.length; XU++) {
+           const pU = UU[XU];
+           if (null !== EU) "\\" === pU ? XU++ : pU === EU && (EU = null);
+           else if ('"' === pU || "'" === pU || "`" === pU) EU = pU;
+           else if ("([{".includes(pU)) aU++;
+           else if (")]}".includes(pU)) {
+             if (0 === aU) return -1 === cU ? null : UU.slice(cU + 1, XU);
+             aU--
+           } else "," === pU && 0 === aU && (cU = XU)
+         }
+         return null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1663-L1666` → after: `L592-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L592-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L592-L596) · [Before (L1663-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1663-L1666)

```diff
-     function XQ(mm, xm, Qm) {
-       let am = new Map,
-         Xm = (mm, xm) => {
-           am.has(mm) || am.set(mm, []), am.get(mm).push(xm)
+       function ZU(UU, pU) {
+         const aU = (0, EU.j)(UU);
+         if (PU(UU, pU)) return {
+           hint: `a bigger ${UU} makes the wait before it runs longer`,
+           ...KU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1668-L1671` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L598-L602) · [Before (L1668-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1668-L1671)

```diff
-       for (let Om of mm.nodes()) {
-         let xm = mm.node(Om);
-         if ("number" == typeof xm.rank && Xm(xm.rank, Om), "number" == typeof xm.minRank && "number" == typeof xm.maxRank)
-           for (let mm = xm.minRank; mm <= xm.maxRank; mm++) mm !== xm.rank && Xm(mm, Om)
+         const cU = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${aU}(?![\\w$])(?!\\s*[/-])`);
+         return AU(UU) && cU.test(pU) ? {
+           hint: `a bigger ${UU} makes it last longer`,
+           ...MU
+         } : null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1673-L1709` → after: `L604-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L604-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L604-L607) · [Before (L1673-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1673-L1709)

```diff
-       return xm.map((function(xm) {
-         return QQ(mm, xm, Qm, am.get(xm) || [])
-       }))
-     }
- 
-     function OQ(mm, xm, Qm, am) {
-       let Xm = !0,
-         Om = new pm;
-       mm.forEach((function(mm) {
-         Qm.forEach((mm => Om.setEdge(mm.left, mm.right)));
-         let nm = mm.graph().root,
-           {
-             result: gm,
-             usedBias: Ym
-           } = xQ(mm, nm, Om, am, Xm);
-         xm && Ym && (Xm = !Xm), gm.vs.forEach(((xm, Qm) => mm.node(xm).order = Qm)),
- ... (21 more removed lines; see GitHub link above)
+ 
+       function xU(UU, pU) {
+         var aU;
+         return null !== (aU = fU(UU, pU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== aU ? aU : ZU(UU, pU)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1711-L1718` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L609-L612) · [Before (L1711-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1711-L1718)

```diff
-       let am = mm[xm];
-       am || (mm[xm] = am = {}), am[Qm] = !0
-     }
- 
-     function YQ(mm, xm, Qm) {
-       if (xm > Qm) {
-         let mm = xm;
-         xm = Qm, Qm = mm
+ 
+       function zU(UU, pU) {
+         var aU, EU;
+         return null !== (aU = null === (EU = xU(UU, pU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === EU ? void 0 : EU.hint) && void 0 !== aU ? aU : null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1720-L1740` → after: `L614-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L614-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L614-L722) · [Before (L1720-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1720-L1740)

```diff
-       let am = mm[xm];
-       return void 0 !== am && Object.hasOwn(am, Qm)
-     }
- 
-     function vQ(mm, xm, Qm, am) {
-       let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         Om = {},
-         nm = function(mm, xm, Qm, am) {
-           let Xm = new pm,
-             Om = mm.graph(),
-             nm = function(mm, xm, Qm) {
-               return (am, Xm, Om) => {
-                 let nm, gm = am.node(Xm),
-                   Ym = am.node(Om),
-                   cm = 0;
-                 if (cm += gm.width / 2, Object.hasOwn(gm, "labelpos")) switch (gm.labelpos.toLowerCase()) {
- ... (5 more removed lines; see GitHub link above)
+     },
+     10370: (UU, pU, aU) => {
+         aU.d(pU, {
+           A: () => OU,
+           C: () => YU,
+           G: () => KU,
+           J: () => VU,
+           K: () => tU,
+           O: () => CU,
+           e: () => MU,
+           i: () => DU,
+           l: () => jU,
+           n: () => LU,
+           o: () => sU,
+           s: () => ZU,
+           v: () => zU,
+ ... (93 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1742-L1747` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L724-L725) · [Before (L1742-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1742-L1747)

```diff
-                 if (nm && (cm += Qm ? nm : -nm), nm = void 0, cm += (gm.dummy ? xm : mm) / 2, cm += (Ym.dummy ? xm : mm) / 2, cm += Ym.width / 2, Object.hasOwn(Ym, "labelpos")) switch (Ym.labelpos.toLowerCase()) {
-                   case "l":
-                     nm = Ym.width / 2;
-                     break;
-                   case "r":
-                     nm = -Ym.width / 2
+                 $ {
+                   XU || dU ? "" : ", not in my code yet"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1749` → after: `L727-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L727-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L727-L734) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1749)

```diff
-                 return nm && (cm += Qm ? nm : -nm), cm
+                 $ {
+                   hU
+                 })`})),sU=aU?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
+               Code goes in the callback
+               for what it does, naming its parameters as here: $ {
+                 HU.join(", ")
+               }.$ {
+                 sU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1751-L1761` → after: `L736-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L736-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L736-L806) · [Before (L1751-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1751-L1761)

```diff
-             }(Om.nodesep, Om.edgesep, am);
-           return xm.forEach((xm => {
-             let am;
-             xm.forEach((xm => {
-               let Om = Qm[xm];
-               if (void 0 !== Om) {
-                 if (Xm.setNode(Om), void 0 !== am) {
-                   let gm = Qm[am];
-                   if (void 0 !== gm) {
-                     let Qm = Xm.edge(gm, Om);
-                     Xm.setEdge(gm, Om, Math.max(nm(mm, xm, am), Qm || 0))
+               Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id,  … [truncated]
+               t parse / ;
+ 
+               function LU(UU) {
+                 return UU.omitted.some((UU => NU.test(UU)))
+               }
+               const GU = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), SU = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, iU = /snapshot|balance|heartbeat|periodic|autosave/i;
+ 
+               function jU(UU, pU, aU) {
+                 var EU;
+                 const cU = (null !== (EU = null === aU || void 0 === aU ? void 0 : aU.events) && void 0 !== EU ? EU : []).filter((pU => pU.isLiteralType && pU.eventType.toLowerCase() === UU.toLowerCase()));
+                 return cU.length > 0 && cU.every((UU => {
+                   let {
+                     where: pU,
+                     guard: aU
+                   } = UU;
+ ... (55 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1764` → after: `L825-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L825-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L825-L839) · [Before (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1764)

```diff
-                 am = xm
+                 const xU = CU.map((UU => {
+                     let {
+                       text: pU
+                     } = UU;
+                     return pU.toLowerCase()
+                   })),
+                   zU = UU.playerText.filter((UU => {
+                     const pU = UU.toLowerCase().trim();
+                     return !xU.some((UU => UU.includes(pU)))
+                   })).map((UU => `- ${JSON.stringify(DU(UU,fU))}`)),
+                   BU = CU.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
+                 zU.length > 0 && lU > BU.length && dU.push(BU, ...IU(zU, lU, (UU => `- and ${UU} more`)));
+                 const YU = 0 === UU.omitted.length ? null : PU(`Left out of this summary of my code: ${UU.omitted.join("; ")}.`, XU("notes")),
+                   NU = aU - dU.join("\n").length - 1 - (null === YU ? 0 : YU.length + 1);
+                 return dU.push(...JU(UU.constants, Math.max(XU("constants"), Math.min(NU, Math.floor(aU * RU))), XU("constants"))), null !== YU && dU.push(YU), dU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1771-L1852` → after: `L842-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L842-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L842-L880) · [Before (L1771-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1771-L1852)

```diff
-       function Ym(mm, xm) {
-         let Qm = nm.nodes().slice(),
-           am = {},
-           Xm = Qm.pop();
-         for (; Xm;) {
-           if (am[Xm]) mm(Xm);
-           else {
-             am[Xm] = !0, Qm.push(Xm);
-             for (let mm of xm(Xm)) Qm.push(mm)
-           }
-           Xm = Qm.pop()
-         }
-       }
-       return Ym((function(mm) {
-         let xm = nm.inEdges(mm);
-         Om[mm] = xm ? xm.reduce(((mm, xm) => {
- ... (66 more removed lines; see GitHub link above)
+               function JU(UU, pU) {
+                 let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU;
+                 const cU = UU.map((UU => {
+                     let {
+                       name: pU,
+                       value: aU,
+                       declaredWith: EU
+                     } = UU;
+                     const cU = (0, XU.k)(pU);
+                     return null !== cU ? `${cU.object} { ${cU.key}: ${aU} }` : `${void 0===EU?"":`${EU} `}${pU} = ${aU}`
+                   })),
+                   dU = UU.map((UU => void 0 === UU.usedIn ? null : (0, EU.i)(UU.name, UU.usedIn, UU.value))),
+                   HU = pU => null !== dU[pU] ? 2 : Number(lU.test(UU[pU].usedIn)),
+                   sU = UU.map(((UU, pU) => ({
+                     index: pU,
+                     usedIn: UU.usedIn
+ ... (23 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1854-L1866` → after: `L882-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L882-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L882-L893) · [Before (L1854-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1854-L1866)

```diff
-             }))
-           }
-           return xm.length && xm.reduce((function(xm, Qm) {
-             let Xm = -1,
-               Om = -1,
-               nm = 0;
-             return Qm.forEach(((gm, Ym) => {
-               if ("border" === mm.node(gm).dummy) {
-                 let xm = mm.predecessors(gm);
-                 if (xm && xm.length) {
-                   let gm = xm[0];
-                   if (void 0 === gm) return;
-                   Om = mm.node(gm).order, am(Qm, nm, Ym, Xm, Om), nm = Ym, Xm = Om
+               const yU = /^(.+?) \{ (.*) \}$/;
+ 
+               function kU(UU) {
+                 const pU = [];
+                 let aU = null;
+                 for (const cU of UU) {
+                   var EU;
+                   const UU = yU.exec(cU);
+                   null === UU || (null === (EU = aU) || void 0 === EU ? void 0 : EU.object) !== UU[1] ? (aU = null === UU ? null : {
+                     object: UU[1],
+                     properties: [UU[2]]
+                   }, pU.push(cU)) : (aU.properties.push(UU[2]), pU[pU.length - 1] = `${aU.object} { ${aU.properties.join(", ")} }`)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1869-L1910` → after: `L897-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L897-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L897-L997) · [Before (L1869-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1869-L1910)

```diff
-               am(Qm, nm, Qm.length, Om, xm.length)
-             })), Qm
-           })), Qm
-         }(mm, am)),
-         Om = {};
-       ["u", "d"].forEach((nm => {
-         Qm = "u" === nm ? am : Object.values(am).reverse(), ["l", "r"].forEach((am => {
-           "r" === am && (Qm = Qm.map((mm => Object.values(mm).reverse())));
-           let gm = function(mm, xm, Qm, am, Xm) {
-               let Om = {},
-                 nm = {},
-                 gm = {};
-               return xm.forEach((mm => {
-                 mm.forEach(((mm, xm) => {
-                   Om[mm] = mm, nm[mm] = mm, gm[mm] = xm
-                 }))
- ... (26 more removed lines; see GitHub link above)
+               const oU = 8, gU = 4, mU = 4, wU = 60;
+ 
+               function OU(UU, pU) {
+                 var aU, EU, XU;
+                 const dU = [],
+                   HU = pU.slice(0, oU).map((UU => {
+                     let {
+                       eventType: pU,
+                       values: aU
+                     } = UU;
+                     const EU = (null !== aU && void 0 !== aU ? aU : []).filter((UU => "" !== UU)),
+                       cU = EU.slice(0, gU).join(", ");
+                     return 0 === EU.length ? pU : `${pU} (${cU}${EU.length>gU?", \u2026":""})`
+                   })),
+                   sU = new Set(pU.map((UU => {
+                     let {
+ ... (85 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1912-L1915` → after: `L999-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L999-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L999-L1004) · [Before (L1912-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L1912-L1915)

```diff
-                 }))
-               })), {
-                 root: Om,
-                 align: nm
+                   of UU) {
+                   var aU, EU, cU;
+                   const UU = null !== (aU = null === (EU = HU(XU)) || void 0 === EU ? void 0 : EU.key) && void 0 !== aU ? aU : XU;
+                   pU.set(UU, (null !== (cU = pU.get(UU)) && void 0 !== cU ? cU : 0) + 1)
+                 }
+                 return pU
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L2450-L2600` → after: `L1007-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1007-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/169.js#L1007-L1212) · [Before (L2450-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/169.js#L2450-L2600)

```diff
-         function Ym(mm) {
-           let Om = mm.x,
-             nm = mm.y,
-             gm = mm.width,
-             Ym = mm.height;
-           xm = Math.min(xm, Om - gm / 2), Qm = Math.max(Qm, Om + gm / 2), am = Math.min(am, nm - Ym / 2), Xm = Math.max(Xm, nm + Ym / 2)
-         }
-         mm.nodes().forEach((xm => Ym(mm.node(xm)))), mm.edges().forEach((xm => {
-           let Qm = mm.edge(xm);
-           Object.hasOwn(Qm, "x") && Ym(Qm)
-         })), xm -= nm, am -= gm, mm.nodes().forEach((Qm => {
-           let Xm = mm.node(Qm);
-           Xm.x -= xm, Xm.y -= am
-         })), mm.edges().forEach((Qm => {
-           let Xm = mm.edge(Qm);
-           Xm.points.forEach((mm => {
- ... (135 more removed lines; see GitHub link above)
+               function hU(UU, pU) {
+                 var aU;
+                 const EU = null === (aU = HU(UU)) || void 0 === aU ? void 0 : aU.key;
+                 return void 0 !== EU && 1 === pU.get(EU) ? EU : null
+               }
+ 
+               function DU(UU) {
+                 const pU = UU.trim();
+                 return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(pU) ? Number(pU.replace(/_/g, "")) : null
+               }
+ 
+               function vU(UU) {
+                 const {
+                   name: pU,
+                   value: aU,
+                   declaredWith: EU,
+ ... (190 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4-L1193` → after: `L4-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L189) · [Before (L4-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L1193)

```diff
-     10209: (mm, xm, Qm) => {
-       Qm.d(xm, {
-         d: () => Nm,
-         e: () => cm,
-         f: () => em,
-         g: () => Tm,
-         k: () => pm,
-         n: () => um,
-         r: () => ym,
-         u: () => Ym,
-         w: () => Vm,
-         y: () => Gm
-       });
-       var am = Qm(10163),
-         Xm = Qm(10216);
-       const Om = {
- ... (1174 more removed lines; see GitHub link above)
+   10368: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => EU
+     });
+     const EU = {
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+ ... (170 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L12) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   10187: (mm, xm, Qm) => {
+   10421: (UU, pU, aU) => {
+     function EU(UU) {
+       return new Promise((pU => {
+         let aU = UU.length;
+         for (const EU of UU) EU.then((UU => {
+           aU--, null === UU && 0 !== aU || pU(UU)
+         }))
+       }))
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/171.js#L14-L22) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/171.js#L6)

```diff
-       b: () => am
+       d: () => EU
+     })
+   },
+   10419: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => fU,
+       f: () => ZU,
+       i: () => IU,
+       m: () => PU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L47` → after: `L24-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L24-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/171.js#L24-L196) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L47)

```diff
-     const am = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (24 more removed lines; see GitHub link above)
+     var EU = aU(10437),
+       cU = aU(1690),
+       XU = aU(43),
+       dU = aU(871),
+       HU = aU(10421),
+       sU = aU(1572),
+       hU = aU(2437),
+       DU = aU(10423),
+       vU = aU(10439),
+       AU = aU(10426),
+       nU = aU(2560),
+       MU = aU(1821),
+       KU = aU(1566),
+       VU = aU(8138),
+       bU = aU(10432);
+     const CU = 1728e5,
+ ... (157 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L49-L185` → after: `L198-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L198-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/171.js#L198-L402) · [Before (L49-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/171.js#L49-L185)

```diff
-       },
-       lobbyTeamColumns: null,
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       strictLavaBuckets: !1,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
- ... (121 more removed lines; see GitHub link above)
+         return null
+       }
+       async checkSlowJoin(UU, pU, aU, EU, cU) {
+         const XU = this.triesDirect(UU);
+         if (!await this.deps.seatLegs.whenSlow(pU)) return null;
+         if (XU && this.triesDirect(UU) && await cU) return null;
+         if (this.triesDirect(UU)) return IU(EU()) !== UU ? null : (this.endDirectTry(UU), "blocked");
+         const dU = this.deps.seatLegs.answered,
+           HU = await this.check(UU);
+         return aU() ? this.settle(UU, HU) ? "blocked" : "reported" : "blocked" !== HU.outcome || pU.aborted || this.deps.seatLegs.answered !== dU ? null : (this.settle(UU, HU), "blocked")
+       }
+       async moveQuickly(UU, pU) {
+         const aU = this.deps.now(),
+           EU = await this.deps.quickMove.silentAddress((() => {
+             const UU = IU(pU());
+             return !this.quickMovesOver && this.checksJoinsTo(UU) ? UU : null
+ ... (189 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L4)

```diff
-   11204: (mm, xm, Qm) => {
+   11373: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L7)

```diff
-       h: () => Ym
+       f: () => sU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L9-L10)

```diff
-     var am = Qm(1770),
-       Xm = Qm(89);
+     var EU = aU(1865),
+       cU = aU(106);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L12)

```diff
-       nm = !(0, Xm.isMobileApp)() && !am.b;
+       dU = !(0, cU.isMobileApp)() && !EU.c;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L20)

```diff
-         send_to: `${Om}/ipUBCJKWoJUZEJvcqa09`
+         send_to: `${XU}/ipUBCJKWoJUZEJvcqa09`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L24)

```diff
-   42624: (mm, xm, Qm) => {
+   43256: (UU, pU, aU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L27-L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L28)

```diff
-       h: () => gm
+       f: () => dU,
+       g: () => HU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L48)

```diff
-   42602: (mm, xm, Qm) => {
+   43236: (UU, pU, aU) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L50-L51) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L50-L51)

```diff
-       c: () => nm,
-       d: () => Om
+       e: () => dU,
+       g: () => XU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L53)

```diff
-     var am = Qm(42609);
+     var EU = aU(43242);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L58)

```diff
-       const xm = (0, am.e)(),
+       const pU = (0, EU.f)(),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L69)

```diff
-   42577: (mm, xm, Qm) => {
+   43218: (UU, pU, aU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L71-L72` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L71-L72) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L71-L72)

```diff
-       d: () => nm,
-       f: () => Om
+       e: () => HU,
+       g: () => XU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L78)

```diff
-       return !0 !== (null === mm || void 0 === mm ? void 0 : mm.saveData) && !/2g$/.test(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.effectiveType) && void 0 !== xm ? xm : "")
+       return !0 !== (null === UU || void 0 === UU ? void 0 : UU.saveData) && !/2g$/.test(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.effectiveType) && void 0 !== pU ? pU : "")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L86-L88` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L90) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L86-L88)

```diff
-       return function(mm, xm, Qm) {
-         return void 0 !== mm && Xm(mm) && "cellular" !== mm.type && (Qm || void 0 !== xm && xm > 0 && xm <= am)
-       }(navigator.connection, navigator.hardwareConcurrency, mm)
+       return dU(navigator.connection, navigator.hardwareConcurrency, UU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L91` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L93) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L91)

```diff
-   42569: (mm, xm, Qm) => {
+   43214: (UU, pU, aU) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L100-L144` → after: `L102-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L102-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L102-L156) · [Before (L100-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L100-L144)

```diff
-     var am = Qm(1497),
-       Xm = Qm(433),
-       Om = Qm(16),
-       nm = Qm(7876),
-       gm = Qm(42577),
-       Ym = Qm(978),
-       cm = Qm(2151),
-       Km = Qm(6493),
-       ym = Qm(6476),
-       em = Qm(42585),
-       Fm = Qm(6464),
-       bm = Qm(6511);
-     var Vm = Qm(89),
-       Dm = Qm(32),
-       um = Qm(11097);
-     const Pm = "shaderPackListingCheckedAt",
- ... (29 more removed lines; see GitHub link above)
+     var EU = aU(1584),
+       cU = aU(434),
+       XU = aU(28),
+       dU = aU(8034),
+       HU = aU(43218),
+       sU = aU(1030),
+       hU = aU(2223),
+       DU = aU(6604),
+       vU = aU(6593),
+       AU = aU(43220),
+       nU = aU(6586),
+       MU = aU(6617);
+     var KU = aU(106),
+       VU = aU(43),
+       bU = aU(11270);
+     const CU = "shaderPackListingCheckedAt";
+ ... (39 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L167` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L179) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L167)

```diff
-       Rm = new Set([...Im.b, "seat_timeout"]);
+       wU = new Set([...GU.e, "seat_timeout"]);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L175` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L187) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L175)

```diff
-         bQ: Om,
+         Fp: XU,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L182` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L194) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L182)

```diff
-       return !0 === Om || !0 === nm || !0 === gm ? null : Qm === Xm.k.REQUEST_TO_MATCHMAKING ? (0, Lm.f)(Km) && !xm.updateRejoin && !0 !== am.serverWaitEnded ? "matchmake" : null : Qm !== Xm.k.CONNECT_TO_GAME_SERVER || void 0 === cm ? null : "refused" === cm.at ? cm.code === Wm.c … [truncated]
+       return !0 === XU || !0 === dU || !0 === HU ? null : aU === cU.l.REQUEST_TO_MATCHMAKING ? (0, gU.d)(DU) && !pU.updateRejoin && !0 !== EU.serverWaitEnded ? "matchmake" : null : aU !== cU.l.CONNECT_TO_GAME_SERVER || void 0 === hU ? null : "refused" === hU.at ? hU.code === qU.c … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L185` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L197) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L185)

```diff
-       readFlag: () => (0, zm.o)(jm.i, {
+       readFlag: () => (0, oU.v)(yU.g, {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L190-L191` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L202-L203) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L190-L191)

```diff
-       route: Im.c,
-       reportFailure: qm.h,
+       route: GU.f,
+       reportFailure: kU.g,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L203-L217` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L215-L216) · [Before (L203-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L203-L217)

```diff
-       if (!await async function(mm, xm, Qm, am) {
-           const {
-             route: Xm
-           } = Qm;
-           if (xm.aborted || Qm.pageHidden() || Xm.holdsAlias() || Xm.aliasFailurePending() || !Xm.hasAutoRetry()) return !1;
-           let Om = await Qm.readFlag();
-           if (!1 === Om || xm.aborted) return !1;
-           if (!await Xm.waitToRetry(xm) || Qm.pageHidden()) return !1;
-           if (null === Om) {
-             if (Om = await Qm.readFlag(), xm.aborted) return !1;
-             null === Om && Qm.reportOutcome(Cm[mm].unreadable, Qm.now() - am)
-           }
-           return !0 === Om && !Qm.pageHidden() && Xm.takeAutoRetry()
-         }(nm, Qm, Xm, gm)) return Om;
-       console.log(`Joining again after a ${nm} failure`);
+       if (!await Ep(dU, aU, cU, HU)) return XU;
+       console.log(`Joining again after a ${dU} failure`);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L219-L224` → after: `L218-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L218-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L218-L403) · [Before (L219-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L219-L224)

```diff
-       return Qm.aborted ? Ym.isError() ? Om : Ym : Ym.isError() && !(0, qm.d)(Ym.asError().debugResult) ? Ym : (Xm.reportOutcome(Ym.isError() ? Cm[nm].failed : Cm[nm].ok, Xm.now() - gm), Ym.isError() && function(mm, xm) {
-         return null !== Hm(mm, {
-           ...xm,
-           updateRejoin: !1
-         }) || !0 === mm.asError().debugResult.rematch
-       }(Ym, xm) ? Om : Ym)
+       return aU.aborted ? sU.isError() ? XU : sU : sU.isError() && !(0, kU.d)(sU.asError().debugResult) ? sU : (cU.reportOutcome(sU.isError() ? mU[dU].failed : mU[dU].ok, cU.now() - HU), sU.isError() && ap(sU, pU) ? XU : sU)
+     }
+ 
+     function ap(UU, pU) {
+       return null !== OU(UU, {
+         ...pU,
+         updateRejoin: !1
+       }) || !0 === UU.asError().debugResult.rematch
+     }
+     async function Ep(UU, pU, aU, EU) {
+       const {
+         route: cU
+       } = aU;
+       if (pU.aborted || aU.pageHidden() || cU.holdsAlias() || cU.aliasFailurePending() || !cU.hasAutoRetry()) return !1;
+       let XU = await aU.readFlag();
+       if (!1 === XU || pU.aborted) return !1;
+ ... (170 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L228` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L407) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L228)

```diff
-       null !== mm && Im.c.afterAliasJoinLeft(performance.now() - mm)
+       null !== UU && GU.f.afterAliasJoinLeft(performance.now() - UU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L232` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L411) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L232)

```diff
-       return am.b.errorWithCode("Left the game while it loaded", Xm.k.REQUEST_TO_MATCHMAKING, {
+       return EU.c.errorWithCode("Left the game while it loaded", cU.l.REQUEST_TO_MATCHMAKING, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L234` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L413) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L234)

```diff
-         bQ: !0
+         Fp: !0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L240-L241` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L437-L438) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L240-L241)

```diff
-       !(0, Jm.F)(Om) && (0, pm.g)() && Um.b.getLobbyKnownPlayers(Qm, xm, Om).then((mm => {
-         !0 !== (null === am || void 0 === am ? void 0 : am.aborted) && (0, pm.k)(mm.knownPlayers, Xm)
+       !(0, TU.I)(XU) && (0, eU.f)() && YU.e.getLobbyKnownPlayers(aU, pU, XU).then((UU => {
+         !0 !== (null === EU || void 0 === EU ? void 0 : EU.aborted) && (0, eU.g)(UU.knownPlayers, cU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L243` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L440) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L243)

```diff
-         console.warn("Couldn't read the lobby's friends and network players", mm), !0 !== (null === am || void 0 === am ? void 0 : am.aborted) && (0, pm.k)([], Xm)
+         console.warn("Couldn't read the lobby's friends and network players", UU), !0 !== (null === EU || void 0 === EU ? void 0 : EU.aborted) && (0, eU.g)([], cU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L248` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L445) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L248)

```diff
-       return mm instanceof Am.f ? mm.getLobbyName() : mm
+       return UU instanceof fU.g ? UU.getLobbyName() : UU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L260` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L457) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L260)

```diff
-       (0, dm.l)();
+       (0, ZU.h)();
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L262-L295` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L459) · [Before (L262-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L262-L295)

```diff
-       return (0, Mm.d)(async function(mm, xm, Qm, Om) {
-         let nm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           gm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Ym = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           cm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-         if (!(0, Jm.F)(mm) && !(mm instanceof Am.f) && mm.length > km.D) return console.error("Invalid lobby ID:", mm), am.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", Xm.k.REQUEST_TO_MATCHMAKING, {
-           severity: "low"
-         });
-         let Km = (0, pm.b)(nm);
-         const ym = () => {
-           (0, pm.e)(Km) && (0, pm.b)(gm)
-         };
-         Ym && Xx(mm, xm, Qm, Om, Km);
-         return await Um.b.matchmakePlayer(Qm, mm, xm, (0, wm.c)(), cm, (0, hm.k)()).then((Xm => {
-           if (!1 === Xm.succeeded) return ym(), (0, im.f)(Xm.failReason, Xm.retryAfterMs);
-           const {
- ... (18 more removed lines; see GitHub link above)
+       return (0, tU.g)(np(UU, pU, aU, EU, XU, cU, dU, HU).then((UU => ({
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L304` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L501) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L304)

```diff
-       return xm.isError() ? am.b.errorWithCode(xm.asError().message, Xm.k.CONNECT_TO_GAME_SERVER, {
+       return pU.isError() ? EU.c.errorWithCode(pU.asError().message, cU.l.CONNECT_TO_GAME_SERVER, {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L306` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L503) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L306)

```diff
-       }) : am.b.value(xm.getValue())
+       }) : EU.c.value(pU.getValue())
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L309` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L506) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L309)

```diff
-       (0, hm.m)("/")
+       (0, uU.o)("/")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L311-L313` → after: `L508-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L508-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L508-L510) · [Before (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L311-L313)

```diff
-     var vx = Qm(2724),
-       cx = Qm(2282),
-       Kx = Qm(6102);
+     var Kp = aU(2791),
+       Vp = aU(2351),
+       bp = aU(6151);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L317` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L514) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L317)

```diff
-       "click" === mm.type && 0 === mm.detail || (0, cx.u)(mm) || "inGame" !== Om.e.get("gameState") || xm instanceof HTMLElement && xm.matches("button, [role=button], [role=switch], [role=checkbox]") && !xm.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg … [truncated]
+       "click" === UU.type && 0 === UU.detail || (0, Vp.r)(UU) || "inGame" !== XU.e.get("gameState") || pU instanceof HTMLElement && pU.matches("button, [role=button], [role=switch], [role=checkbox]") && !pU.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg … [truncated]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L322` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L519) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L322)

```diff
-         const am = null !== (mm = (0, Kx.i)(xm, "y", Qm)) && void 0 !== mm ? mm : Qm,
+         const EU = null !== (UU = (0, bp.g)(pU, "y", aU)) && void 0 !== UU ? UU : aU,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L339-L343` → after: `L536-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L536-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L536-L550) · [Before (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L339-L343)

```diff
-     var ex = Qm(454),
-       Fx = Qm(42624),
-       bx = Qm(1557),
-       Vx = Qm(2162),
-       Dx = Qm(2662);
+     var rp = aU(467),
+       Tp = aU(43256),
+       fp = aU(1685),
+       Wp = aU(2231),
+       qp = aU(5157),
+       lp = aU(2728);
+ 
+     function Rp(UU, pU) {
+       if (!XU.e.get("isKeydownEnabled") || UU.repeat || (0, fp.c)(UU) || (0, qp.g)(UU)) return;
+       if ("Escape" !== UU.key && (0, fp.h)(UU.target)) return;
+       const aU = UU.code;
+       "Escape" === UU.key ? (0, Wp.n)(UU) : lp.D.OpenSettingsPage.includes(aU) ? (0, Wp.V)(UU, rp.t.SETTINGS) : lp.D.OpenSettings.includes(aU) ? (0, Wp.R)(UU) : lp.D.OpenCharacterCustomization.includes(aU) ? (0, Tp.d)() || (0, Wp.V)(UU, rp.t.CUSTOMISATION, pU()) : lp.D.ShowDebugO … [truncated]
+         showDebugOverlay: !XU.e.get("showDebugOverlay")
+       })
+     }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L346` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L553) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L346)

```diff
-       return !1 !== vx.d.get("canCustomiseChar")
+       return !1 !== Kp.e.get("canCustomiseChar")
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L349-L355` → after: `L556-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L556-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L556-L562) · [Before (L349-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L349-L355)

```diff
-     var tx = Qm(7881),
-       Jx = Qm(1501),
-       Ax = Qm(922),
-       Zx = Qm(42633),
-       kx = Qm(1652),
-       ox = Qm(7170),
-       Sx = Qm(13729);
+     var Ip = aU(8041),
+       Zp = aU(1628),
+       xp = aU(979),
+       zp = aU(43260),
+       Bp = aU(1767),
+       Yp = aU(7327),
+       Np = aU(14034);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L360-L361` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L567-L568) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L360-L361)

```diff
-         joinStarted: nm.b,
-         language: Jx.g.get().getCurrentLanguageCode()
+         joinStarted: dU.d,
+         language: Zp.f.get().getCurrentLanguageCode()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L367` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L574) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L367)

```diff
-         (0, tx.u)(mm)
+         (0, Ip.x)(UU)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L372` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L595) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L372)

```diff
-       (0, nm.b)() || (0, Sx.loadWasmPlayAhead)().catch((mm => {
+       (0, dU.d)() || (0, Np.loadWasmPlayAhead)().catch((UU => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L378` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L601) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L378)

```diff
-       (0, ox.e)(), Tx || (0, Zx.d)({
+       (0, Yp.c)(), Lp || (0, zp.d)({
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L385-L387` → after: `L608-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L608-L610) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L385-L387)

```diff
-       (0, nm.b)() ? Gx("join_first"): (0, Sx.importClientLoad)().then((async mm => {
-         if ((0, nm.b)()) return void Gx("join_first");
-         Tx = !0, (0, kx.j)("prefetch");
+       (0, dU.d)() ? ep("join_first"): (0, Np.importClientLoad)().then((async UU => {
+         if ((0, dU.d)()) return void ep("join_first");
+         Lp = !0, (0, Bp.e)("prefetch");
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L389-L391` → after: `L612-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L612-L614) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L389-L391)

```diff
-         (0, Ax.d)((() => {
-           (0, nm.b)() || mm.probeWebgl2AheadOfJoin()
-         })), await xm, (0, ox.e)(), (0, Ax.d)(sx)
+         (0, xp.i)((() => {
+           (0, dU.d)() || UU.probeWebgl2AheadOfJoin()
+         })), await pU, (0, Yp.c)(), (0, xp.i)(jp)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L396-L398` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L619-L621) · [Before (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L396-L398)

```diff
-     var hx = Qm(1139),
-       Ux = Qm(1246),
-       Nx = Qm(1397);
+     var tp = aU(1203),
+       Jp = aU(1322),
+       yp = aU(1484);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L408` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L631) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L408)

```diff
-       (Ix ??= (0, zm.o)(jm.S).then((mm => !0 === mm), (() => !1)), Ix).then((async Qm => {
+       (op ??= (0, oU.v)(yU.S).then((UU => !0 === UU), (() => !1)), op).then((async aU => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L416` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L639) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L416)

```diff
-       return Promise.all([Qm.e(275), Qm.e(281)]).then((() => Qm(54991)))
+       return Promise.all([aU.e(276), aU.e(282)]).then((() => aU(55616)))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L420` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L643) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L420)

```diff
-       return Qm.e(275).then((() => Qm(54996)))
+       return aU.e(276).then((() => aU(55623)))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L423-L438` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L646) · [Before (L423-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L423-L438)

```diff
-       return await async function() {
-         if ((0, tx.f)()) {
-           if ((0, gm.f)()) try {
-             await (0, tx.q)("wasm loads ahead");
-             const mm = await (0, Sx.importClientLoad)();
-             Tx = !0, (0, kx.j)("prefetch"), await Promise.race([mm.startLoadAheadOfJoin(rx()), dx()]), await (0, tx.q)("wasm previews");
-             const {
-               pagePreviews: xm
-             } = await Promise.all([Qm.e(228), Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(153), Qm.e(293), Qm.e(124), Qm.e(318), Qm.e(314), Qm.e(114), Qm.e(292), Qm.e(60), Qm.e(206), Qm.e(351), Qm.e(313), Qm.e(85)]).then((() => Qm(55024)));
-             xm().prefetch((0, tx.f)() ? tx.q : void 0)
-           } catch (mm) {
-             console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", mm)
-           }
-           await dx()
-         }
-       }(), (0, Sx.loadWasmPreviews)()
+       return await ip(), (0, Np.loadWasmPreviews)()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L441-L449` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L649-L650) · [Before (L441-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L441-L449)

```diff
-       ! function(mm, xm) {
-         if (!Om.e.get("isKeydownEnabled") || mm.repeat || (0, bx.c)(mm)) return;
-         if ("Escape" !== mm.key && (0, bx.f)(mm.target)) return;
-         const Qm = mm.code;
-         "Escape" === mm.key ? (0, Vx.m)(mm) : Dx.t.OpenSettingsPage.includes(Qm) ? (0, Vx.M)(mm, ex.r.SETTINGS) : Dx.t.OpenSettings.includes(Qm) ? (0, Vx.L)(mm) : Dx.t.OpenCharacterCustomization.includes(Qm) ? (0, Fx.b)() || (0, Vx.M)(mm, ex.r.CUSTOMISATION, xm()) : Dx.t.ShowDebu … [truncated]
-           showDebugOverlay: !Om.e.get("showDebugOverlay")
-         })
-       }(mm, ux)
-     })), document.addEventListener("pointerup", yx, !0), document.addEventListener("click", yx, !0)), (0, gm.f)() ? (0, cm.f)(fx) : Gx("save_data");
+       Rp(UU, Fp)
+     })), document.addEventListener("pointerup", Cp, !0), document.addEventListener("click", Cp, !0)), (0, HU.g)() ? (0, hU.g)(Qp) : ep("save_data");
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L454` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L655) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L454)

```diff
-           (0, Ux.f)(am.location.pathname) && (Qm(), wx(), (0, hx.c)().then((() => {
+           (0, Jp.f)(EU.location.pathname) && (aU(), kp(), (0, tp.f)().then((() => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L464-L474` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L665-L666) · [Before (L464-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L464-L474)

```diff
-         (0, ym.h)(mm) && !(0, ym.e)(mm) && (xm = Dm.f.getItem(Pm), am = Date.now(), "number" !== typeof xm || am < xm || am - xm >= tm) && (0, cm.f)((() => {
-           (async function() {
-             if ("landingPage" !== Om.e.get("gameState")) return;
-             const mm = await (0, um.d)();
-             if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.listing)) return;
-             Dm.f.setItem(Pm, Date.now());
-             const {
-               followListingUpdates: xm
-             } = await Promise.all([Qm.e(107), Qm.e(203), Qm.e(204), Qm.e(201)]).then((() => Qm(55021)));
-             await xm(mm, mm.listing) || Dm.f.removeItem(Pm)
-           })().catch((mm => {
+         (0, vU.o)(UU) && !(0, vU.l)(UU) && (pU = VU.g.getItem(CU), aU = Date.now(), "number" !== typeof pU || aU < pU || aU - pU >= 36e5) && (0, hU.g)((() => {
+           rU().catch((UU => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L478-L480` → after: `L670-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L670-L672) · [Before (L478-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L478-L480)

```diff
-       }(), em.shaderPackPage.prefetchHint() && (0, gm.f)() && (0, cm.f)((() => {
-         (0, nm.b)() || (0, Km.d)() || (0, Fm.shaderPackPresetTestUndecided)() || (0, bm.shaderPackPresetV2Undecided)() || (0, Fm.shaderPackPresetTestLeftHere)() || (0, Ym.b)() || ((0, ym.c)(!0), em.shaderPackPage.loadAhead().finally((() => {
-           (0, ym.c)(!1)
+       }(), AU.shaderPackPage.prefetchHint() && (0, HU.g)() && (0, hU.g)((() => {
+         (0, dU.d)() || (0, DU.c)() || (0, nU.shaderPackPresetTestUndecided)() || (0, MU.shaderPackPresetV2Undecided)() || (0, nU.shaderPackPresetTestLeftHere)() || (0, sU.d)() || ((0, vU.e)(!0), AU.shaderPackPage.loadAhead().finally((() => {
+           (0, vU.e)(!1)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L484-L629` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L676) · [Before (L484-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L484-L629)

```diff
-       const xm = function(mm) {
-         return async function(xm, Qm, Om, nm, gm, Ym, cm) {
-           let {
-             retrying: Km,
-             state: ym
-           } = xm;
-           const em = Km ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
-           let Fm, bm = performance.now();
-           Ym.addEventListener("abort", (() => {
-             (0, pm.b)()
-           }), {
-             once: !0
-           });
-           const {
-             serverWait: Vm
-           } = ym, Dm = function() {
- ... (130 more removed lines; see GitHub link above)
+       const pU = cp(UU);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L635-L636` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L682-L683) · [Before (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L635-L636)

```diff
-           serverWait: new im.d(nm, (mm => {
-             Sm.k.LK("waitingForServer", mm)
+           serverWait: new JU.b(dU, (UU => {
+             FU.n.Ov("waitingForServer", UU)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L643-L644` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L690-L691) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L643-L644)

```diff
-           direct: !(0, Jm.F)(Om),
-           quickPlay: (0, Jm.F)(Xm),
+           direct: !(0, TU.I)(XU),
+           quickPlay: (0, TU.I)(cU),
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L646` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L693) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L646)

```diff
-           review: (0, hm.k)(),
+           review: (0, uU.m)(),
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L663` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L710) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L663)

```diff
-         return console.error("The wasm client did not load:", ym), (0, hm.r)({
+         return console.error("The wasm client did not load:", vU), (0, uU.s)({
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L665` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L712) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L665)

```diff
-         }), am.b.errorWithCode(String(ym), Xm.k.CONNECT_TO_GAME_SERVER, {
+         }), EU.c.errorWithCode(String(vU), cU.l.CONNECT_TO_GAME_SERVER, {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L668` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L715) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L668)

```diff
-           bQ: xm.aborted
+           Fp: pU.aborted
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L683-L923` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L730) · [Before (L683-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L683-L923)

```diff
-   10254: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => bm,
-       c: () => Jm,
-       f: () => um,
-       h: () => Pm,
-       l: () => Dm
-     });
-     var am = Qm(10263),
-       Xm = Qm(1567),
-       Om = Qm(32),
-       nm = Qm(822),
-       gm = Qm(1493),
-       Ym = Qm(2365),
-       cm = Qm(10258),
-       Km = Qm(2507),
- ... (225 more removed lines; see GitHub link above)
+   43231: (UU, pU, aU) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L927-L928` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L735) · [Before (L927-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L927-L928)

```diff
-       i: () => Fm,
-       m: () => ym
+       k: () => AU
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L930-L933` → after: `L737-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L737-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L737-L740) · [Before (L930-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L930-L933)

```diff
-     var am = Qm(135),
-       Xm = Qm(1108),
-       Om = Qm(1197),
-       nm = Qm(32);
+     var EU = aU(153),
+       cU = aU(1177),
+       XU = aU(1282),
+       dU = aU(43);
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L943` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L750) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L943)

```diff
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L948` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L763) · [Before (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L948)

```diff
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).setItem(cm, !0)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).setItem(hU, !0)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L952-L953` → after: `L767-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L767-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L767-L771) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L952-L953)

```diff
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
-       return (0, Om.c)(mm, gm)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).removeItem(hU)
+     }
+ 
+     function MU() {
+       return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).getItem(hU)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L957-L965` → after: `L775-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L775-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L775-L788) · [Before (L957-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L957-L965)

```diff
-       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm.i;
-       const Qm = (0, Om.c)(xm, gm),
-         Km = function(mm) {
-           const xm = mm.getItem(Ym);
-           return "string" !== typeof xm ? null : xm
-         }(xm),
-         ym = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).getItem(cm)
-         }(xm);
+       const pU = UU.getItem(sU);
+       return "string" !== typeof pU ? null : pU
+     }
+ 
+     function VU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j;
+       return (0, XU.e)(UU, HU)
+     }
+ 
+     function bU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU.j;
+       const aU = (0, XU.e)(pU, HU),
+         EU = KU(pU),
+         hU = MU(pU);
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L967-L976` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L790) · [Before (L967-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L967-L976)

```diff
-       return em = null !== Qm && null !== Km && (0, Om.e)(xm, gm) && function(mm, xm, Qm) {
-           const Xm = (0, am.qb)(mm),
-             Om = (0, am.qb)(xm),
-             nm = (0, am.ob)(mm),
-             gm = (0, am.ob)(xm);
-           return !(Xm !== Om || !Qm) || Xm === Om && nm === gm
-         }(Km, mm, ym) ? Qm : (0, Xm.g)(), (0, Om.k)(xm, gm, em), xm.setItem(Ym, mm),
-         function() {
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).removeItem(cm)
-         }(xm), em
+       return DU = null !== aU && null !== EU && (0, XU.f)(pU, HU) && vU(EU, UU, hU) ? aU : (0, cU.d)(), (0, XU.j)(pU, HU, DU), pU.setItem(sU, UU), nU(pU), DU
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L979` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L793) · [Before (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L979)

```diff
-   42589: (mm, xm, Qm) => {
+   43224: (UU, pU, aU) => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L982` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L796) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L982)

```diff
-       e: () => dm
+       f: () => IU
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L984-L990` → after: `L798-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L798-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L798-L801) · [Before (L984-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L984-L990)

```diff
-     var am = Qm(127),
-       Xm = Qm(123),
-       Om = Qm(1010),
-       nm = Qm(3944),
-       gm = Qm(451),
-       Ym = Qm(2444),
-       cm = Qm(135),
+     var EU = aU(144),
+       cU = aU(139),
+       XU = aU(1064),
+       dU = aU(3977),
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L992-L1007` → after: `L803-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L803-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L803-L821) · [Before (L992-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L992-L1007)

```diff
-       ym = Qm(2552),
-       em = Qm(1603),
-       Fm = Qm(7641),
-       bm = Qm(89),
-       Vm = Qm(822),
-       Dm = Qm(2403),
-       um = Qm(765),
-       Pm = Qm(42596),
-       tm = Qm(32),
-       Jm = Qm(1189),
-       Am = Qm(2181),
-       Zm = Qm(1012),
-       km = Qm(42204),
-       om = Qm(1747),
-       Sm = Qm(7202),
-       Tm = Qm(2263);
+       sU = aU(4793),
+       hU = aU(153),
+       DU = aU(473),
+       vU = aU(2597),
+       AU = aU(1722),
+       nU = aU(7792),
+       MU = aU(106),
+       KU = aU(871),
+       VU = aU(2485),
+       bU = aU(823),
+       CU = aU(43231),
+       rU = aU(43),
+       TU = aU(1274),
+       fU = aU(2252),
+       WU = aU(1068),
+       qU = aU(42784),
+ ... (3 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1011` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L825) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1011)

```diff
-       return [...null !== (mm = navigator.languages) && void 0 !== mm ? mm : [null !== (xm = navigator.language) && void 0 !== xm ? xm : "none"], "en-gb"]
+       return [...null !== (UU = navigator.languages) && void 0 !== UU ? UU : [null !== (pU = navigator.language) && void 0 !== pU ? pU : "none"], "En-Gb"]
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1015-L1016` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L829-L830) · [Before (L1015-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1015-L1016)

```diff
-       const Gm = (0, am.g)(xm) ? (0, am.p)(xm) : null,
-         fm = mm.isLoggedIn() && void 0 !== (0, Xm.b)(Om.l, Vm.siteUsed) ? (0, Zm.h)() : null,
+       const xU = (0, EU.i)(pU) ? (0, EU.s)(pU) : null,
+         zU = UU.isLoggedIn() && void 0 !== (0, cU.c)(XU.n, KU.siteUsed) ? (0, WU.e)() : null,
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1019` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L833) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1019)

```diff
-         } = (0, om.e)(),
+         } = (0, lU.b)(),
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1025-L1027` → after: `L839-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L839-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L839-L841) · [Before (L1025-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1025-L1027)

```diff
-             joinDiscord: !!tm.f.getItem("DiscordPressed"),
-             newGo: Fm.c,
-             ...(0, Am.f)(mm.getMetricsCookies()),
+             joinDiscord: !!rU.g.getItem("DiscordPressed"),
+             newGo: nU.b,
+             ...(0, fU.e)(UU.getMetricsCookies()),
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1030` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L844) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1030)

```diff
-             [nm.b]: String(!(0, Sm.b)())
+             [dU.c]: String(!(0, RU.c)())
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1043` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L857) · [Before (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1043)

```diff
-           version: gm.c,
+           version: HU.b,
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1046-L1048` → after: `L860-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L860-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L860-L862) · [Before (L1046-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1046-L1048)

```diff
-           playSessionId: (0, Pm.i)(xm),
-           visitSessionId: (0, Jm.g)(),
-           clientReason: ym.o.reason,
+           playSessionId: (0, CU.g)(pU),
+           visitSessionId: (0, TU.l)(),
+           clientReason: vU.n.reason,
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1050` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L864) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1050)

```diff
-           utcOffsetMinutes: (0, Ym.i)(),
+           utcOffsetMinutes: (0, sU.h)(),
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1052-L1053` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L866-L867) · [Before (L1052-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1052-L1053)

```diff
-           ...null !== em.h && {
-             diagClaim: em.h.claimId
+           ...null !== AU.u && {
+             diagClaim: AU.u.claimId
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1062-L1063` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L876-L877) · [Before (L1062-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1062-L1063)

```diff
-       return null !== Gm && (0, cm.hc)(Gm) ? (Um.lobbyName = (0, am.f)(Gm, (0, am.l)(xm), Qm), {
-         roomName: `classic_${Km.e}`,
+       return null !== xU && (0, hU.Ic)(xU) ? (uU.lobbyName = (0, EU.e)(xU, (0, EU.p)(pU), aU), {
+         roomName: `classic_${DU.f}`,
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1071` → after: `L885-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L885-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L885-L1075) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1071)

```diff
-   42633: (mm, xm, Qm) => {
+   10423: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => AU,
+       e: () => nU,
+       i: () => VU
+     });
+     var EU = aU(10437),
+       cU = aU(1690),
+       XU = aU(1572),
+       dU = aU(1566),
+       HU = aU(10426),
+       sU = aU(10432),
+       hU = aU(1182);
+     const DU = 1e3,
+       vU = 3e4,
+       AU = new DOMException("The join moved to its server's Cloudflare alias", "AbortError");
+ ... (175 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1075` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1079) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1075)

```diff
-     var am = Qm(1595);
+     var EU = aU(1718);
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1093` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1097) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1093)

```diff
-   10263: (mm, xm, Qm) => {
+   10437: (UU, pU, aU) => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1096-L1099` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1102-L1103) · [Before (L1096-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1096-L1099)

```diff
-       h: () => Xm,
-       k: () => Om,
-       n: () => nm,
-       p: () => gm
+       f: () => dU,
+       j: () => HU
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1104` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1108) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1104)

```diff
-       return `${am}${mm}`
+       return `${EU}${UU}`
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1120` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1124) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1120)

```diff
-   42615: (mm, xm, Qm) => {
+   43248: (UU, pU, aU) => {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1122` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1126) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1122)

```diff
-       e: () => Xm
+       d: () => cU
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1124` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1128) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1124)

```diff
-     var am = Qm(110);
+     var EU = aU(125);
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1128` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/172.js#L1132) · [Before (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/172.js#L1128)

```diff
-       return null !== (xm = null === (Qm = (0, am.j)(mm)) || void 0 === Qm ? void 0 : Qm.defaultListedVariation) && void 0 !== xm ? xm : mm
+       return null !== (pU = null === (aU = (0, EU.o)(UU)) || void 0 === aU ? void 0 : aU.defaultListedVariation) && void 0 !== pU ? pU : UU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L4)

```diff
-   10258: (mm, xm, Qm) => {
+   10426: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L7-L8` → after: `L12-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L12-L19) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L7-L8)

```diff
-       h: () => Xm,
-       i: () => Om
+       g: () => DU,
+       i: () => AU,
+       m: () => HU,
+       n: () => sU,
+       r: () => hU,
+       s: () => cU,
+       w: () => XU,
+       x: () => vU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L10` → after: `L21-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L21-L30) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L10)

```diff
-     var am = Qm(1123);
+     var EU = aU(1182);
+     const cU = 1e3,
+       XU = 500,
+       dU = 2500,
+       HU = 5e3,
+       sU = 2,
+       hU = 16e3,
+       DU = 250,
+       vU = 2e4,
+       AU = 8e3;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L16` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L36) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L16)

```diff
-     const Om = new class {
+     class MU {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L43` → after: `L66-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L66-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L66-L86) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L43)

```diff
-     };
+     }
+     const KU = new MU,
+       VU = new MU,
+       bU = new MU;
+     class CU {
+       constructor(UU, pU, aU) {
+         this.legs = pU, this.countdown = void 0, this.stopped = !1, this.counted = !1, this.countdown = new EU.b(UU, (() => {
+           void 0 !== aU ? this.countdown = new EU.b(DU, (() => {
+             pU.awaited && aU(), setTimeout((() => {
+               this.count()
+             }), 0)
+           })) : this.count()
+         }))
+       }
+       count() {
+         this.stopped || (this.counted = !0, this.legs.add())
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L46-L51` → after: `L89-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L89-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L89-L93) · [Before (L46-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L46-L51)

```diff
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new am.e(45e3, mm), this.slow = new am.e(8e3, (() => {
-           this.countedSlow = !0, Om.add()
-         }))
-       }
-       restart() {
-         Om.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "socket",
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
+         this.readAnswers = aU, this.timeout = void 0, this.slow = new CU(8e3, KU), this.quiet = void 0, this.silentRoom = null, this.stopped = !1, this.timeout = new EU.b(45e3, (() => {
+           this.readAnswers(), UU()
+         })), this.quiet = "seat" === pU ? new CU(cU, VU) : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L54` → after: `L96-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L96-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L96-L100) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L54)

```diff
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+         var UU, pU;
+         this.stopped = !0, this.timeout.stop(), this.slow.stop(), null === (UU = this.quiet) || void 0 === UU || UU.stop(), null === (pU = this.silentRoom) || void 0 === pU || pU.stop()
+       }
+       heard() {
+         VU.answer()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L60-L63` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L106) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L60-L63)

```diff
-         this.slow.stop(), this.uncountSlow(), Om.answer()
-       }
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, Om.remove())
+         this.slow.stop(), KU.answer(), this.stopped || (this.silentRoom = new CU(8e3, bU, this.readAnswers))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L67` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L110) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L67)

```diff
-   42212: (mm, xm, Qm) => {
+   42790: (UU, pU, aU) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L69` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L112) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L69)

```diff
-       e: () => Om,
+       d: () => XU,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L74` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L117) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L74)

```diff
-       q: () => Km
+       n: () => DU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L76-L77` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L119-L120) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L76-L77)

```diff
-     var am = Qm(898);
-     const Xm = 32 * Qm(41929).h,
+     var EU = aU(951);
+     const cU = 32 * aU(42514).e,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L82` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L125) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L82)

```diff
-         const mm = em(am.g.maxChunkHorizAddDistance + 1, am.g.maxChunkVertAddDistance + 1);
+         const UU = AU(EU.f.maxChunkHorizAddDistance + 1, EU.f.maxChunkVertAddDistance + 1);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L94-L95` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L137-L138) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L94-L95)

```diff
-       let Qm = am.g.maxChunkHorizAddDistance,
-         Xm = am.g.maxChunkVertAddDistance;
+       let aU = EU.f.maxChunkHorizAddDistance,
+         cU = EU.f.maxChunkVertAddDistance;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L120` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L163) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L120)

```diff
-       return mm === xm ? Om + am * am <= mm * mm : mm > xm ? Math.abs(am) <= xm && Om + am * am <= mm * mm : Om <= mm * mm && Om + am * am <= xm * xm
+       return UU === pU ? XU + EU * EU <= UU * UU : UU > pU ? Math.abs(EU) <= pU && XU + EU * EU <= UU * UU : XU <= UU * UU && XU + EU * EU <= pU * pU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L123` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L166) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L123)

```diff
-   42221: (mm, xm, Qm) => {
+   10439: (UU, pU, aU) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L125-L126` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L168-L169) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L125-L126)

```diff
-       b: () => Tm,
-       e: () => Zm,
+       A: () => HU,
+       d: () => hU,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L128-L129` → after: `L171-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L171-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L171-L177) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L128-L129)

```diff
-       j: () => om,
-       l: () => Fm
+       k: () => dU,
+       m: () => cU,
+       q: () => nU,
+       t: () => DU,
+       v: () => sU,
+       w: () => AU,
+       z: () => vU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L131-L139` → after: `L179-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L179-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L179-L244) · [Before (L131-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L131-L139)

```diff
-     var am = Qm(41929),
-       Xm = Qm(42212);
-     const Om = 64 * am.d,
-       nm = 40 * am.h,
-       gm = 36 * am.h,
-       Ym = 20 * am.h,
-       cm = 2 * am.h,
-       Km = 5 * am.h,
-       ym = 3 * am.h;
+     var EU = aU(2618);
+     const cU = new Uint8Array([12]),
+       XU = 2e3,
+       dU = 257;
+ 
+     function HU(UU) {
+       const pU = new Uint8Array(4);
+       return new DataView(pU.buffer).setUint32(0, UU, !0), pU
+     }
+     class sU extends Error {
+       constructor() {
+         super("the game was left while it reconnected"), this.name = "AbortError"
+       }
+     }
+     class hU extends Error {
+       constructor(UU, pU) {
+ ... (50 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L148-L152` → after: `L253-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L253-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L253-L257) · [Before (L148-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L148-L152)

```diff
-     const bm = 2 * am.h,
-       Vm = 4 * am.h,
-       Dm = 35 * am.h + bm + Vm,
-       um = 6.5 * am.h,
-       Pm = 132.5 * am.d;
+     const MU = 2 * EU.e,
+       KU = 4 * EU.e,
+       VU = 35 * EU.e + MU + KU,
+       bU = 6.5 * EU.e,
+       CU = 132.5 * EU.b;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L158` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L263) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L158)

```diff
-     tm(Xm.e), am.h, am.h, am.h, am.h, am.h;
+     rU(cU.d), EU.e, EU.e, EU.e, EU.e, EU.e;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L169` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L274) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L169)

```diff
-       return mm >= Xm.e ? Jm : Am
+       return UU >= cU.d ? TU : fU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L223` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L328) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L223)

```diff
-         return om(this.memory.memoryBytes(), mm, null !== (Qm = this.ceilingBytes) && void 0 !== Qm ? Qm : xm)
+         return lU(this.memory.memoryBytes(), UU, null !== (aU = this.ceilingBytes) && void 0 !== aU ? aU : pU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L232` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L337) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L232)

```diff
-           Om = Math.max(xm + (this.ballastOn() ? Km : 0), Xm),
+           XU = Math.max(pU + (this.ballastOn() ? DU : 0), cU),
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L236-L237` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L341-L342) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L236-L237)

```diff
-           const mm = "least" === nm ? `took ${Xm} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Om} bytes was refused at ${am} bytes; ${mm}`)
+           const UU = "least" === dU ? `took ${cU} bytes instead` : "frames grow it in steps";
+           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${XU} bytes was refused at ${EU} bytes; ${UU}`)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L263` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L368) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L263)

```diff
-           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (xm = this.shedding.readDistanceInUse()) && void 0 !== xm ? xm : this.distanceInUse);
+           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (pU = this.shedding.readDistanceInUse()) && void 0 !== pU ? pU : this.distanceInUse);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L271` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L376) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L271)

```diff
-         this.noteWorker(`Mesh${mm}`, xm)
+         this.noteWorker(`Mesh${UU}`, pU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L274` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L379) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L274)

```diff
-         this.workerGone(`Mesh${mm}`)
+         this.workerGone(`Mesh${UU}`)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L297-L298` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L402-L403) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L297-L298)

```diff
-             wasmMemoryNow: `${(0,am.l)(Qm)} MiB`,
-             wasmMemoryMiB: String(Math.floor(Qm / am.h))
+             wasmMemoryNow: `${(0,EU.i)(aU)} MiB`,
+             wasmMemoryMiB: String(Math.floor(aU / EU.e))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L305-L306` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L410-L411) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L305-L306)

```diff
-             xm = 0 === this.peakStoredChunks ? "-" : (mm / this.peakStoredChunks / am.d).toFixed(1);
-           Xm.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${xm} KiB`
+             pU = 0 === this.peakStoredChunks ? "-" : (UU / this.peakStoredChunks / EU.b).toFixed(1);
+           cU.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${pU} KiB`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L311-L312` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L416-L417) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L311-L312)

```diff
-           }] of this.workers) Xm[`wasmMemory${am}`] = rm(gm) + (Ym ? " (gone)" : "");
-         const nm = null !== (mm = null === (xm = this.footprint) || void 0 === xm ? void 0 : xm.describe()) && void 0 !== mm ? mm : null;
+           }] of this.workers) cU[`wasmMemory${EU}`] = PU(HU) + (sU ? " (gone)" : "");
+         const dU = null !== (UU = null === (pU = this.footprint) || void 0 === pU ? void 0 : pU.describe()) && void 0 !== UU ? UU : null;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L317-L318` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L422-L423) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L317-L318)

```diff
-         let nm = (null !== (mm = null === (xm = this.main) || void 0 === xm ? void 0 : xm.reservesRefused) && void 0 !== mm ? mm : 0) + this.replacedRefusals.reserves,
-           gm = (null !== (Qm = null === (Xm = this.main) || void 0 === Xm ? void 0 : Xm.allocationsRefused) && void 0 !== Qm ? Qm : 0) + this.replacedRefusals.allocations;
+         let dU = (null !== (UU = null === (pU = this.main) || void 0 === pU ? void 0 : pU.reservesRefused) && void 0 !== UU ? UU : 0) + this.replacedRefusals.reserves,
+           HU = (null !== (aU = null === (cU = this.main) || void 0 === cU ? void 0 : cU.allocationsRefused) && void 0 !== aU ? aU : 0) + this.replacedRefusals.allocations;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L324-L325` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L429-L430) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L324-L325)

```diff
-           wasmMainMiB: Number((0, am.l)(this.memory.memoryBytes())),
-           wasmWorkersMiB: Number((0, am.l)(this.workersMemoryBytes())),
+           wasmMainMiB: Number((0, EU.i)(this.memory.memoryBytes())),
+           wasmWorkersMiB: Number((0, EU.i)(this.workersMemoryBytes())),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L376` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L481) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L376)

```diff
-         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${mm}: frames grow on demand from here`)
+         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${UU}: frames grow on demand from here`)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L402-L403` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/173.js#L507-L508) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/173.js#L402-L403)

```diff
-       const xm = (mm, xm) => `${mm}/${(0,am.l)(xm)}`;
-       return `memory ${(0,am.l)(mm.memoryBytes)} live ${(0,am.l)(mm.liveBytes)} peak ${(0,am.l)(mm.peakLiveBytes)} unused ${(0,am.l)(mm.unusedBytes)} ceiling ${(0,am.l)(mm.ceilingBytes)} MiB; grows upFront ${xm(mm.grows.upFront,mm.grownBytes.upFront)} ahead ${xm(mm.grows.ahead,mm … [truncated]
+       const pU = (UU, pU) => `${UU}/${(0,EU.i)(pU)}`;
+       return `memory ${(0,EU.i)(UU.memoryBytes)} live ${(0,EU.i)(UU.liveBytes)} peak ${(0,EU.i)(UU.peakLiveBytes)} unused ${(0,EU.i)(UU.unusedBytes)} ceiling ${(0,EU.i)(UU.ceilingBytes)} MiB; grows upFront ${pU(UU.grows.upFront,UU.grownBytes.upFront)} ahead ${pU(UU.grows.ahead,UU … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L4)

```diff
-   43437: (mm, xm, Qm) => {
+   43995: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L8)

```diff
-     var am = Qm(10268);
+     var EU = aU(10447);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L13` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L35) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L13)

```diff
-       const Xm = null !== (Qm = null === (am = /^\/\/ ?(.*)$/m.exec(xm)) || void 0 === am ? void 0 : am[1]) && void 0 !== Qm ? Qm : "";
+       const cU = null !== (aU = null === (EU = /^\/\/ ?(.*)$/m.exec(pU)) || void 0 === EU ? void 0 : EU[1]) && void 0 !== aU ? aU : "";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L44` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L66) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L44)

```diff
-           Ym = null !== (Xm = xm.get(gm)) && void 0 !== Xm ? Xm : new Map;
+           sU = null !== (EU = pU.get(cU)) && void 0 !== EU ? EU : new Map;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L49-L69` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L71) · [Before (L49-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L49-L69)

```diff
-           return function(mm, xm) {
-             var Qm;
-             const Xm = xm.get("pack.json");
-             return {
-               name: Xm && null !== (Qm = JSON.parse(Xm).name) && void 0 !== Qm ? Qm : mm,
-               fileName: `${mm}.zip`,
-               detail: [...xm.keys()].join(", "),
-               blob: () => {
-                 const Qm = (0, am.c)([...xm].map((xm => {
-                   let [Qm, am] = xm;
-                   return {
-                     name: `${mm}/${Qm}`,
-                     text: am
-                   }
-                 })));
-                 return new Blob([Qm], {
- ... (5 more removed lines; see GitHub link above)
+           return XU(pU, aU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L79` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L81) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L79)

```diff
-     const cm = Qm(43444);
+     const DU = aU(43997);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L85` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L87) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L85)

```diff
-   10268: (mm, xm, Qm) => {
+   10447: (UU, pU, aU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L132` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L134) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L132)

```diff
-   43444: (mm, xm, Qm) => {
+   43997: (UU, pU, aU) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L134-L180` → after: `L136-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L136-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L136-L182) · [Before (L134-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L134-L180)

```diff
-       "./bloxd-api.wgsl": 8479,
-       "./clouds/clouds.wgsl": 43448,
-       "./clouds/pack.json": 43456,
-       "./clouds/pack.wgsl": 43463,
-       "./crack/pack.json": 43465,
-       "./crack/pack.wgsl": 43474,
-       "./default/pack.json": 43481,
-       "./default/pack.wgsl": 8485,
-       "./dissolve/pack.json": 43488,
-       "./dissolve/pack.wgsl": 43495,
-       "./invert/pack.json": 43499,
-       "./invert/pack.wgsl": 43501,
-       "./preset_high/clouds.wgsl": 43507,
-       "./preset_high/common.wgsl": 43514,
-       "./preset_high/foam.wgsl": 43519,
-       "./preset_high/ice.wgsl": 43522,
- ... (31 more removed lines; see GitHub link above)
+       "./bloxd-api.wgsl": 8635,
+       "./clouds/clouds.wgsl": 44005,
+       "./clouds/pack.json": 44009,
+       "./clouds/pack.wgsl": 44017,
+       "./crack/pack.json": 44021,
+       "./crack/pack.wgsl": 44029,
+       "./default/pack.json": 44034,
+       "./default/pack.wgsl": 8641,
+       "./dissolve/pack.json": 44043,
+       "./dissolve/pack.wgsl": 44047,
+       "./invert/pack.json": 44050,
+       "./invert/pack.wgsl": 44056,
+       "./preset_high/clouds.wgsl": 44062,
+       "./preset_high/common.wgsl": 44065,
+       "./preset_high/foam.wgsl": 44067,
+       "./preset_high/ice.wgsl": 44075,
+ ... (31 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L197` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L199) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L197)

```diff
-     }, Xm.resolve = Om, mm.exports = Xm, Xm.id = 43444
+     }, cU.resolve = XU, UU.exports = cU, cU.id = 43997
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L199` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L201) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L199)

```diff
-   43448: mm => {
+   44005: UU => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L202` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L204) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L202)

```diff
-   43456: mm => {
+   44009: UU => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L205` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L207) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L205)

```diff
-   43463: mm => {
+   44017: UU => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L208` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L210) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L208)

```diff
-   43465: mm => {
+   44021: UU => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L211` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L213) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L211)

```diff
-   43474: mm => {
+   44029: UU => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L214` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L216) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L214)

```diff
-   43481: mm => {
+   44034: UU => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L217` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L219) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L217)

```diff
-   43488: mm => {
+   44043: UU => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L220` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L222) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L220)

```diff
-   43495: mm => {
+   44047: UU => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L223` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L225) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L223)

```diff
-   43499: mm => {
+   44050: UU => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L226` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L228) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L226)

```diff
-   43501: mm => {
+   44056: UU => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L229` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L231) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L229)

```diff
-   43507: mm => {
+   44062: UU => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L232` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L234) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L232)

```diff
-   43514: mm => {
+   44065: UU => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L235` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L237) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L235)

```diff
-   43519: mm => {
+   44067: UU => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L238` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L240) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L238)

```diff
-   43522: mm => {
+   44075: UU => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L241` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L243) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L241)

```diff
-   43529: mm => {
+   44083: UU => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L244` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L246) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L244)

```diff
-   43533: mm => {
+   44090: UU => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L247` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L249) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L247)

```diff
-   43537: mm => {
+   44098: UU => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L250` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L252) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L250)

```diff
-   43542: mm => {
+   44106: UU => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L253` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L255) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L253)

```diff
-   43549: mm => {
+   44109: UU => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L256` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L258) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L256)

```diff
-   43556: mm => {
+   44114: UU => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L259` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L261) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L259)

```diff
-   43565: mm => {
+   44122: UU => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L262` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L264) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L262)

```diff
-   43568: mm => {
+   44130: UU => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L265` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L267) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L265)

```diff
-   43570: mm => {
+   44132: UU => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L268` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L270) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L268)

```diff
-   43577: mm => {
+   44135: UU => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L271` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L273) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L271)

```diff
-   43585: mm => {
+   44142: UU => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L274` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L276) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L274)

```diff
-   43588: mm => {
+   44147: UU => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L277` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L279) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L277)

```diff
-   43596: mm => {
+   44156: UU => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L280` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L282) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L280)

```diff
-   43602: mm => {
+   44162: UU => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L283` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L285) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L283)

```diff
-   43611: mm => {
+   44169: UU => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L286` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L288) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L286)

```diff
-   43615: mm => {
+   44178: UU => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L289` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L291) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L289)

```diff
-   43619: mm => {
+   44186: UU => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L292` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L294) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L292)

```diff
-   43624: mm => {
+   44190: UU => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L295` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L297) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L295)

```diff
-   43630: mm => {
+   44198: UU => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L298` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L300) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L298)

```diff
-   43639: mm => {
+   44204: UU => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L301` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L303) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L301)

```diff
-   43646: mm => {
+   44210: UU => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L304` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L306) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L304)

```diff
-   43648: mm => {
+   44213: UU => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L307` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L309) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L307)

```diff
-   43653: mm => {
+   44220: UU => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L310` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L312) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L310)

```diff
-   43658: mm => {
+   44226: UU => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L313` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L315) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L313)

```diff
-   43664: mm => {
+   44228: UU => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L316` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L318) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L316)

```diff
-   43671: mm => {
+   44233: UU => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L319` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L321) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L319)

```diff
-   43680: mm => {
+   44237: UU => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L322` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L324) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L322)

```diff
-   43684: mm => {
+   44240: UU => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L325` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L327) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L325)

```diff
-   43693: mm => {
+   44246: UU => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L328` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/174.js#L330) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/174.js#L328)

```diff
-   43696: mm => {
+   44251: UU => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4-L63` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L6) · [Before (L4-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L63)

```diff
-   42728: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Ym,
-       d: () => Vm,
-       g: () => Km,
-       i: () => gm,
-       m: () => ym,
-       n: () => bm,
-       p: () => nm,
-       t: () => Fm
-     });
-     var am = Qm(1557);
-     let Xm = !1;
-     const Om = new Set;
- 
-     function nm(mm) {
- ... (44 more removed lines; see GitHub link above)
+   13823: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => dU,
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L66` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L9) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L66)

```diff
-     var am = Qm(2670);
+     var EU = aU(2733);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L69-L73` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L12-L15) · [Before (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L69-L73)

```diff
-       nm = mm => "Space" === mm ? "_" : am.l[mm]
-   },
-   42624: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Om,
+       dU = UU => "Space" === UU ? "_" : EU.f[UU]
+   },
+   43256: (UU, pU, aU) => {
+     aU.d(pU, {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L75` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L17-L18) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L75)

```diff
-       h: () => gm
+       f: () => dU,
+       g: () => HU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L95-L97` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L38-L40) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L95-L97)

```diff
-   43283: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => am
+   43823: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => EU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L106-L111` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L49-L50) · [Before (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L106-L111)

```diff
-         const Qm = function(mm) {
-           let xm = 0;
-           for (const Qm of mm) xm += Qm;
-           return xm / mm.length
-         }(this.recent);
-         this.minWindowAvg = null === this.minWindowAvg ? Qm : Math.min(this.minWindowAvg, Qm), null === this.episode && Qm < 20 ? (this.episode = {
+         const aU = XU(this.recent);
+         this.minWindowAvg = null === this.minWindowAvg ? aU : Math.min(this.minWindowAvg, aU), null === this.episode && aU < 20 ? (this.episode = {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L149-L153` → after: `L94-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L94-L98) · [Before (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L149-L153)

```diff
-   43254: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Xm
-     });
-     var am = Qm(1629);
+   43793: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => cU
+     });
+     var EU = aU(1749);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L166-L193` → after: `L111-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L111-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L111-L138) · [Before (L166-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L166-L193)

```diff
-         const mm = `${xm.name}: ${xm.message}`;
-         return !(0, am.m)(null !== (Qm = xm.stack) && void 0 !== Qm ? Qm : "") && !(0, am.g)(mm) && !(0, am.j)(mm)
-       }
-       return "string" === typeof xm && !(0, am.g)(xm)
-     }
-   },
-   43262: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Gm
-     });
-     var am = Qm(16),
-       Xm = Qm(2724),
-       Om = Qm(42624),
-       nm = Qm(23),
-       gm = Qm(2162),
-       Ym = Qm(43266),
- ... (12 more removed lines; see GitHub link above)
+         const UU = `${pU.name}: ${pU.message}`;
+         return !(0, EU.o)(null !== (aU = pU.stack) && void 0 !== aU ? aU : "") && !(0, EU.i)(UU) && !(0, EU.k)(UU)
+       }
+       return "string" === typeof pU && !(0, EU.i)(pU)
+     }
+   },
+   43801: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => BU
+     });
+     var EU = aU(28),
+       cU = aU(2791),
+       XU = aU(43256),
+       dU = aU(31),
+       HU = aU(2231),
+       sU = aU(43804),
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L215` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L180) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L215)

```diff
-         this.source = mm, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(um.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = … [truncated]
+         this.source = UU, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(bU.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L245` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L210) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L245)

```diff
-           if (mm - Qm < Pm.l) return !0;
+           if (UU - aU < CU.k) return !0;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L259` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L224) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L259)

```diff
-           this.typing || ("MetaLeft" === mm.code || "MetaRight" === mm.code ? this.releaseAll() : this.keyUp((0, um.e)(mm.code)))
+           this.typing || ("MetaLeft" === UU.code || "MetaRight" === UU.code ? this.releaseAll() : this.keyUp((0, bU.f)(UU.code)))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L287` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L252) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L287)

```diff
-         const Qm = (0, um.e)(mm);
+         const aU = (0, bU.f)(UU);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L301-L302` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L266-L267) · [Before (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L301-L302)

```diff
-         this.gameButtons = this.gameButtons & ~Xm & mm | (Qm ? Xm : 0), this.mouseButtons = mm, this.mouseShortcut = xm;
-         for (const [Om, nm] of Zm) 0 !== (am & Om) && (0 === (mm & Om) ? this.keyUp((0, um.e)(nm)) : !this.typing && this.source.isInPlay() && this.keyDown(nm, xm))
+         this.gameButtons = this.gameButtons & ~cU & UU | (aU ? cU : 0), this.mouseButtons = UU, this.mouseShortcut = pU;
+         for (const [XU, dU] of qU) 0 !== (EU & XU) && (0 === (UU & XU) ? this.keyUp((0, bU.f)(dU)) : !this.typing && this.source.isInPlay() && this.keyDown(dU, pU))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L307-L309` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L272) · [Before (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L307-L309)

```diff
-         if (this.updateTyping(function(mm) {
-             return !1 === (null === mm || void 0 === mm ? void 0 : mm.isConnected)
-           }(xm) && null !== this.doc ? this.doc.activeElement : xm), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
+         if (this.updateTyping(FU(pU) && null !== this.doc ? this.doc.activeElement : pU), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L316` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L279) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L316)

```diff
-           const mm = (0, um.e)(Xm);
+           const UU = (0, bU.f)(cU);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L359-L377` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L322) · [Before (L359-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L359-L377)

```diff
-         return this.keyTable ??= function(mm, xm) {
-           const Qm = new Uint8Array(um.d.length),
-             am = new Uint16Array(um.d.length);
-           Qm[0] = 1;
-           for (const Xm of Jm) Qm[(0, um.e)(Xm)] = 1;
-           for (const [Xm, Om] of Object.entries(mm)) {
-             if (xm.has(Xm)) continue;
-             const mm = Am[Xm],
-               nm = void 0 === mm ? 0 : (0, um.g)(mm);
-             for (const xm of Om) {
-               const mm = (0, um.e)(xm);
-               Qm[mm] = 1, 0 !== mm && (am[mm] |= nm)
-             }
-           }
-           return {
-             bound: Qm,
- ... (3 more removed lines; see GitHub link above)
+         return this.keyTable ??= WU(this.source.getBindings(), this.source.ignoredActions), this.keyTable
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L386` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L331) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L386)

```diff
-         const nm = um.d[mm];
+         const dU = bU.c[UU];
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L394` → after: `L339-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L339-L343) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L394)

```diff
-       return null !== (xm = mm.composedPath()[0]) && void 0 !== xm ? xm : mm.target
+       return null !== (pU = UU.composedPath()[0]) && void 0 !== pU ? pU : UU.target
+     }
+ 
+     function FU(UU) {
+       return !1 === (null === UU || void 0 === UU ? void 0 : UU.isConnected)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L403` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L352) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L403)

```diff
-       rm = new Set([...bm.D, ...bm.j].filter((mm => "replayViewerOpen" !== mm && "toggleFreeCam" !== mm)));
+       ZU = new Set([...MU.K, ...MU.m].filter((UU => "replayViewerOpen" !== UU && "toggleFreeCam" !== UU)));
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L408-L414` → after: `L357-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L357-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L357-L363) · [Before (L408-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L408-L414)

```diff
-       return (null !== (mm = Xm.d.get("customButtons")) && void 0 !== mm ? mm : []).filter(Km.f).map((mm => mm.keycode))
-     }
- 
-     function Gm() {
-       return null === dm && "0" !== String(Vm.f.getItem(Tm)) && (dm = new km({
-         isInPlay: () => "inGame" === am.e.get("gameState") && !(0, gm.s)() && !(0, Om.b)() && !(0, Fm.e)(),
-         isTyping: cm.d,
+       return (null !== (UU = cU.e.get("customButtons")) && void 0 !== UU ? UU : []).filter(DU.f).map((UU => UU.keycode))
+     }
+ 
+     function BU() {
+       return null === xU && "0" !== String(KU.g.getItem(IU)) && (xU = new lU({
+         isInPlay: () => "inGame" === EU.e.get("gameState") && !(0, HU.s)() && !(0, XU.d)() && !(0, nU.b)(),
+         isTyping: hU.g,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L416` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L365) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L416)

```diff
-           ...bm.t,
+           ...MU.D,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L422` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L371) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L422)

```diff
-           nm.k.subscribe("customBindingsChanged", mm), Xm.d.subscribe("customButtons", mm), Xm.d.subscribeReset(mm), (0, Ym.f)(mm)
+           dU.n.subscribe("customBindingsChanged", UU), cU.e.subscribe("customButtons", UU), cU.e.subscribeReset(UU), (0, sU.f)(UU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L425` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L374) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L425)

```diff
-           (0, cm.i)(mm), (0, Om.h)(mm), (0, gm.E)(mm), nm.k.subscribe("appManagerUpdated|gameState", mm)
+           (0, hU.m)(UU), (0, XU.g)(UU), (0, HU.E)(UU), dU.n.subscribe("appManagerUpdated|gameState", UU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L427-L428` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L376-L377) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L427-L428)

```diff
-         isOnGame: mm => mm instanceof Element && (0, ym.q)(mm) && !(0, em.g)(mm),
-         now: Dm.b
+         isOnGame: UU => UU instanceof Element && (0, vU.q)(UU) && !(0, AU.n)(UU),
+         now: VU.c
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L432` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L381) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L432)

```diff
-   43266: (mm, xm, Qm) => {
+   43804: (UU, pU, aU) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L447` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L396) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L447)

```diff
-       return am.set(mm, (null !== (xm = am.get(mm)) && void 0 !== xm ? xm : 0) + 1), Om(), () => {
+       return EU.set(UU, (null !== (pU = EU.get(UU)) && void 0 !== pU ? pU : 0) + 1), XU(), () => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L461-L464` → after: `L410-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L410-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L410-L415) · [Before (L461-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L461-L464)

```diff
-   43273: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Vm,
-       g: () => um,
+   43811: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => KU,
+       c: () => bU,
+       d: () => CU,
+       f: () => DU,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L471-L474` → after: `L420-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L420-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L420-L423) · [Before (L471-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L471-L474)

```diff
-       r: () => Fm,
-       s: () => ym
-     });
-     var am = Qm(41929);
+       t: () => nU,
+       x: () => vU
+     });
+     var EU = aU(42514);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L493` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L442) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L493)

```diff
-       nm = mm, Ym = null === mm ? Xm : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm
+       dU = UU, sU = null === UU ? cU : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L521` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L470) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L521)

```diff
-         recorderMiB: Math.round(Qm / am.h)
+         recorderMiB: Math.round(aU / EU.e)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L527-L534` → after: `L476-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L476-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L476-L483) · [Before (L527-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L527-L534)

```diff
-       return um(null !== (mm = null === (xm = nm) || void 0 === xm ? void 0 : xm.recorder.current) && void 0 !== mm ? mm : null, Ym.busy(), Ym.memoryBytes())
-     }
-   },
-   41929: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => am,
-       h: () => Xm,
-       l: () => Om
+       return bU(null !== (UU = null === (pU = dU) || void 0 === pU ? void 0 : pU.recorder.current) && void 0 !== UU ? UU : null, sU.busy(), sU.memoryBytes())
+     }
+   },
+   42514: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => EU,
+       e: () => cU,
+       i: () => XU
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L543-L544` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L492-L495) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L543-L544)

```diff
-   10295: (mm, xm, Qm) => {
-     Qm.d(xm, {
+   10472: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => EU,
+       c: () => XU,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L547-L550` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L498-L499) · [Before (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L547-L550)

```diff
-       g: () => Xm,
-       i: () => nm,
-       k: () => Ym,
-       o: () => gm
+       h: () => sU,
+       j: () => HU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L562-L568` → after: `L511-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L511-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L511-L516) · [Before (L562-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L562-L568)

```diff
-       return gm(xm) > gm(mm) ? xm : mm
-     }
-   },
-   10308: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => am,
-       e: () => Om,
+       return HU(pU) > HU(UU) ? pU : UU
+     }
+   },
+   10481: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => EU,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L570-L572` → after: `L518-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L518-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L518-L521) · [Before (L570-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L570-L572)

```diff
-       g: () => cm
-     });
-     const am = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((mm => `Key${mm}`)), ...Array.from({
+       j: () => HU,
+       k: () => hU
+     });
+     const EU = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((UU => `Key${UU}`)), ...Array.from({
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L574` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L523) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L574)

```diff
-       }, ((mm, xm) => `Digit${xm}`)), ...Array.from({
+       }, ((UU, pU) => `Digit${pU}`)), ...Array.from({
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L576` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L525) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L576)

```diff
-       }, ((mm, xm) => `F${xm+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+       }, ((UU, pU) => `F${pU+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L578` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L527) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L578)

```diff
-       }, ((mm, xm) => `Numpad${xm}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       }, ((UU, pU) => `Numpad${pU}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L583` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/175.js#L532) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/175.js#L583)

```diff
-       return null !== (xm = Xm.get(mm)) && void 0 !== xm ? xm : 0
+       return null !== (pU = cU.get(UU)) && void 0 !== pU ? pU : 0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (106 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   44286: (mm, xm, Qm) => {
+   44826: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L25` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L25) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L25)

```diff
-     Qm(8625), Qm(10323), Qm(10329);
-     var am = Qm(54),
-       Xm = Qm(1469),
-       Om = Qm(8555),
-       nm = Qm(1835),
-       gm = Qm(1949),
-       Ym = Qm(2007),
-       cm = Qm(1934),
-       Km = Qm(2033),
-       ym = Qm(10361),
-       em = Qm(10365),
-       Fm = Qm(7984),
-       bm = Qm(10392),
-       Vm = Qm(1523),
-       Dm = Qm(1807),
-       um = Qm(1394),
- ... (2 more removed lines; see GitHub link above)
+     aU(8759), aU(10490), aU(10504);
+     var EU = aU(76),
+       cU = aU(1609),
+       XU = aU(8689),
+       dU = aU(1932),
+       HU = aU(2027),
+       sU = aU(2071),
+       hU = aU(2018),
+       DU = aU(2097),
+       vU = aU(10531),
+       AU = aU(10536),
+       nU = aU(8126),
+       MU = aU(10562),
+       KU = aU(1651),
+       VU = aU(1901),
+       bU = aU(1482),
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L27-L33` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L27-L33) · [Before (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L27-L33)

```diff
-       Am = Qm(10417),
-       Zm = Qm(5911),
-       km = Qm(2307),
-       om = Qm(7848),
-       Sm = Qm(10645),
-       Tm = Qm(10408),
-       rm = Qm(1375);
+       fU = aU(10582),
+       WU = aU(5980),
+       qU = aU(2370),
+       lU = aU(7997),
+       RU = aU(10826),
+       FU = aU(10576),
+       PU = aU(1455);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L42)

```diff
-         const Om = (0, Am.h)(xm) ? (0, Tm.h)(xm) : xm;
+         const XU = (0, fU.j)(pU) ? (0, FU.j)(pU) : pU;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L54)

```diff
-           children: (0, rm.jsx)(Sm.e, {
+           children: (0, PU.jsx)(RU.b, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L71)

```diff
-         children: (Om ? xm : xm.slice(0, dm)).map((mm => (0, rm.jsx)(sm, {
+         children: (XU ? pU : pU.slice(0, IU)).map((UU => (0, PU.jsx)(ZU, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L88)

```diff
-       } = (0, Xm.A)(), [gm, Ym] = (0, am.useState)((() => (0, Am.h)(xm) ? "symbols" : "items")), [cm, Km] = (0, am.useState)(""), ym = (0, Tm.j)(cm), em = "" !== ym, {
+       } = (0, cU.J)(), [HU, sU] = (0, EU.useState)((() => (0, fU.j)(pU) ? "symbols" : "items")), [hU, DU] = (0, EU.useState)(""), vU = (0, FU.l)(hU), AU = "" !== vU, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L91)

```diff
-       } = (0, am.useMemo)((() => (0, Tm.c)(gm, ym)), [gm, ym]), Vm = (0, am.useMemo)((() => [{
+       } = (0, EU.useMemo)((() => (0, FU.e)(HU, vU)), [HU, vU]), KU = (0, EU.useMemo)((() => [{
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L100)

```diff
-         children: [(0, rm.jsx)(km.b, {
+         children: [(0, PU.jsx)(qU.e, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L107)

```diff
-         }), !em && (0, rm.jsx)(Zm.d, {
+         }), !AU && (0, PU.jsx)(WU.e, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L121)

```diff
-         }, em ? `search:${ym}` : gm), Fm.length < bm && (0, rm.jsx)("div", {
+         }, AU ? `search:${vU}` : HU), nU.length < MU && (0, PU.jsx)("div", {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L130-L135` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L130-L135) · [Before (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L130-L135)

```diff
-     var hm = Qm(10401),
-       Um = Qm(8663),
-       Nm = Qm(738),
-       wm = Qm(4965),
-       Im = Qm(5129),
-       Em = Qm(5124);
+     var BU = aU(10568),
+       uU = aU(8786),
+       YU = aU(793),
+       NU = aU(5005),
+       LU = aU(5157),
+       GU = aU(5155);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L143)

```diff
-       } = (0, Xm.A)(), [Om, gm] = (0, Em.m)(), Ym = (0, am.useRef)(null), cm = Qm(Om ? "general:copied" : "general:copy");
+       } = (0, cU.J)(), [XU, HU] = (0, GU.l)(), sU = (0, EU.useRef)(null), hU = aU(XU ? "general:copied" : "general:copy");
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L158)

```diff
-             (0, Im.i)(xm).then(gm, (mm => {
+             (0, LU.h)(pU).then(HU, (UU => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L168)

```diff
-     var pm = Qm(10327);
+     var iU = aU(10498);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L189) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L189)

```diff
-       return [`// ${Qm.prompt}`, `// ${Xm}(playerId, ${am})`, "", Om, `\tif (${nm} === ${am}) {`, `\t\t// ${Qm.grant}`, "\t}", "}"].join("\n")
+       return [`// ${aU.prompt}`, `// ${cU}(playerId, ${EU})`, "", XU, `\tif (${dU} === ${EU}) {`, `\t\t// ${aU.grant}`, "\t}", "}"].join("\n")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L199)

```diff
-       } = (0, Xm.A)();
+       } = (0, cU.J)();
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L203-L204` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L203-L204) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L203-L204)

```diff
-             prompt: am(`creatorMonetise:codePrompt_${xm}`),
-             grant: am(`creatorMonetise:codeGrant_${xm}`)
+             prompt: EU(`creatorMonetise:codePrompt_${pU}`),
+             grant: EU(`creatorMonetise:codeGrant_${pU}`)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L208) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L208)

```diff
-           href: pm.j,
+           href: iU.h,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L212)

```diff
-             (0, wm.d)(mm, `${Nm.c}${pm.j}`)
+             (0, NU.d)(UU, `${YU.c}${iU.h}`)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L220-L221)

```diff
-     var Wm = Qm(10662),
-       jm = Qm(10618);
+     var tU = aU(10833),
+       JU = aU(10805);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L241)

```diff
-       } = (0, Xm.A)(), Jm = (0, am.useRef)(null), Am = null === Qm, Zm = "membership" === xm && null != (null === Qm || void 0 === Qm ? void 0 : Qm.live), om = Fm("icon");
+       } = (0, cU.J)(), TU = (0, EU.useRef)(null), fU = null === aU, WU = "membership" === pU && null != (null === aU || void 0 === aU ? void 0 : aU.live), lU = nU("icon");
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L244)

```diff
-         children: [null !== Qm && (0, rm.jsx)(Wm.i, {
+         children: [null !== aU && (0, PU.jsx)(tU.g, {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L250)

```diff
-           children: [(0, rm.jsxs)(cm._, {
+           children: [(0, PU.jsxs)(hU.V, {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L254)

```diff
-             children: [(0, rm.jsx)(Sm.e, {
+             children: [(0, PU.jsx)(RU.b, {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L266)

```diff
-             children: (0, rm.jsx)(km.b, {
+             children: (0, PU.jsx)(qU.e, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L270)

```diff
-               placeholderText: tm(`creatorMonetise:namePlaceholder_${xm}`),
+               placeholderText: rU(`creatorMonetise:namePlaceholder_${pU}`),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L273)

```diff
-                   icon: (0, hm.l)(xm, mm)
+                   icon: (0, BU.n)(pU, UU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L279)

```diff
-                 const am = (0, hm.n)(mm);
+                 const EU = (0, BU.q)(UU);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L294-L295` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L294-L295) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L294-L295)

```diff
-           label: tm(`creatorMonetise:descriptionLabel_${xm}`),
-           caption: gm.description.length >= .75 * bm.l ? `${gm.description.length} / ${bm.l}` : void 0,
+           label: rU(`creatorMonetise:descriptionLabel_${pU}`),
+           caption: HU.description.length >= .75 * MU.i ? `${HU.description.length} / ${MU.i}` : void 0,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L297)

```diff
-           children: (0, rm.jsx)(km.b, {
+           children: (0, PU.jsx)(qU.e, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L301-L302` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L301-L302) · [Before (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L301-L302)

```diff
-             maxLength: bm.l,
-             placeholderText: tm(`creatorMonetise:descriptionPlaceholder_${xm}`),
+             maxLength: MU.i,
+             placeholderText: rU(`creatorMonetise:descriptionPlaceholder_${pU}`),
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L329)

```diff
-           children: [Am && (0, rm.jsx)(km.b, {
+           children: [fU && (0, PU.jsx)(qU.e, {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L333)

```diff
-             maxLength: bm.z,
+             maxLength: MU.w,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L370)

```diff
-       } = (0, Xm.A)();
+       } = (0, cU.J)();
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L372-L373` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L372-L373) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L372-L373)

```diff
-         label: Ym(`creatorMonetise:priceLabel_${xm}`),
-         caption: Ym(am ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${xm}`, hm.d),
+         label: sU(`creatorMonetise:priceLabel_${pU}`),
+         caption: sU(EU ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${pU}`, BU.h),
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L382) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L382)

```diff
-           }), !am && (0, rm.jsx)(km.b, {
+           }), !EU && (0, PU.jsx)(qU.e, {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L386-L387` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L386-L387) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L386-L387)

```diff
-             maxLength: bm.y[xm].max.toLocaleString("en").length + 1,
-             ariaLabel: Ym(`creatorMonetise:priceLabel_${xm}`),
+             maxLength: MU.v[pU].max.toLocaleString("en").length + 1,
+             ariaLabel: sU(`creatorMonetise:priceLabel_${pU}`),
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L394-L396` → after: `L394-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L394-L396) · [Before (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L394-L396)

```diff
-     var Lm = Qm(10628),
-       Cm = Qm(10607),
-       Rm = Qm(10378);
+     var oU = aU(10814),
+       gU = aU(10785),
+       mU = aU(10546);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L409) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L409)

```diff
-       } = (0, Xm.A)(), {
+       } = (0, cU.J)(), {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L411` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L411) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L411)

```diff
-       } = (0, um.d)(), em = null === Om, [Fm, bm] = (0, am.useState)((() => null === Om ? (0, hm.v)(xm) : (0, hm.c)(Om))), [Vm, tm] = (0, am.useState)(new Set), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(!1), [om, Sm] = (0, am.useState)(!1), [dm, sm] = (0, am.us … [truncated]
+       } = (0, bU.d)(), AU = null === XU, [nU, MU] = (0, EU.useState)((() => null === XU ? (0, BU.A)(pU) : (0, BU.d)(XU))), [KU, rU] = (0, EU.useState)(new Set), [TU, fU] = (0, EU.useState)(!1), [WU, qU] = (0, EU.useState)(!1), [lU, RU] = (0, EU.useState)(!1), [IU, ZU] = (0, EU.us … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L413-L414` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L413-L414) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L413-L414)

```diff
-         if (em) return (0, Pm.d)((() => {
-           (0, Tm.e)()
+         if (AU) return (0, CU.i)((() => {
+           (0, FU.h)()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L417)

```diff
-       const Im = (0, hm.g)(xm, Fm, em ? Qm.products : null),
+       const LU = (0, BU.i)(pU, nU, AU ? aU.products : null),
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L419)

```diff
-         Bm = (0, hm.q)(Om, Fm),
+         SU = (0, BU.v)(XU, nU),
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L430)

```diff
-           Um(!0), wm(null), (0, Rm.G)(ym, {
+           uU(!0), NU(null), (0, mU.E)(vU, {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L441)

```diff
-                 if (Qm.product.kind === xm && (0, hm.t)(Qm.product, mm) && null === Qm.product.rejectionReason) return void lm(Qm.product);
+                 if (aU.product.kind === pU && (0, BU.y)(aU.product, UU) && null === aU.product.rejectionReason) return void jU(aU.product);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L444)

```diff
-               wm((0, hm.o)(Qm, em)), Um(!1)
+               NU((0, BU.t)(aU, AU)), uU(!1)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L454` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L454) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L454)

```diff
-         Wm = null !== Om && null !== im && (null !== Om.draft || (0, Cm.p)(Om)) && (0, rm.jsx)(cm._, {
+         tU = null !== XU && null !== QU && (null !== XU.draft || (0, gU.m)(XU)) && (0, PU.jsx)(hU.V, {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L473)

```diff
-               key: null !== Qm && void 0 !== Qm ? Qm : "creatorMonetise:saveFailed"
+               key: null !== aU && void 0 !== aU ? aU : "creatorMonetise:saveFailed"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L479) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L479)

```diff
-           children: Km(Nm.key, hm.d)
+           children: DU(YU.key, BU.h)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L482) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L482)

```diff
-           children: [Wm, (0, rm.jsx)(Lm.b, {
+           children: [tU, (0, PU.jsx)(oU.e, {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L492-L493` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L492-L493) · [Before (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L492-L493)

```diff
-         mx = `creatorMonetise:${em?"add":"edit"}Title_${xm}`;
-       return dm && null !== Om ? (0, rm.jsx)(Lm.e, {
+         OU = `creatorMonetise:${AU?"add":"edit"}Title_${pU}`;
+       return IU && null !== XU ? (0, PU.jsx)(oU.g, {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L501)

```diff
-       }) : (0, rm.jsxs)(Dm.i, {
+       }) : (0, PU.jsxs)(VU.g, {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L511)

```diff
-             Em ? tm(new Set(Object.keys(Im))) : Mm((0, hm.h)(Fm))
+             GU ? rU(new Set(Object.keys(LU))) : eU((0, BU.j)(nU))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L542` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L542) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L542)

```diff
-             if ((null === Nm || void 0 === Nm ? void 0 : Nm.field) === mm) return Km(Nm.key, hm.d);
+             if ((null === YU || void 0 === YU ? void 0 : YU.field) === UU) return DU(YU.key, BU.h);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L544)

```diff
-             return void 0 === xm ? null : Km(xm, hm.d)
+             return void 0 === pU ? null : DU(pU, BU.h)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L559-L560` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L559-L560) · [Before (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L559-L560)

```diff
-     var mx = Qm(10316),
-       xx = Qm(10616);
+     var OU = aU(10484),
+       Up = aU(10801);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L565)

```diff
-         hG: xm
+         uF: pU
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L569) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L569)

```diff
-       } = (0, Xm.A)(), am = (0, mx.p)();
+       } = (0, cU.J)(), EU = (0, OU.p)();
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L580) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L580)

```diff
-             }), Qm(`creatorMonetise:${mm}`)]
+             }), aU(`creatorMonetise:${UU}`)]
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L582)

```diff
-         }), (0, rm.jsxs)(cm.l, {
+         }), (0, PU.jsxs)(hU.j, {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L607) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L607)

```diff
-       } = (0, Xm.A)(), Dm = (0, mx.p)(), [um, Pm] = (0, am.useState)(void 0), tm = (0, am.useMemo)((() => (0, Cm.D)(Om.products.filter((mm => mm.kind === Qm)))), [Om.products, Qm]), Jm = tm.filter((mm => "approved" === mm.status || "pendingReview" === mm.status)).length >= bm.q[Q … [truncated]
+       } = (0, cU.J)(), VU = (0, OU.p)(), [bU, CU] = (0, EU.useState)(void 0), rU = (0, EU.useMemo)((() => (0, gU.A)(XU.products.filter((UU => UU.kind === aU)))), [XU.products, aU]), TU = rU.filter((UU => "approved" === UU.status || "pendingReview" === UU.status)).length >= MU.m[a … [truncated]
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L613` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L613) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L613)

```diff
-       }), []), Sm = void 0 === um || null === um ? null : null !== (xm = tm.find((mm => mm.sku === um))) && void 0 !== xm ? xm : null;
+       }), []), RU = void 0 === bU || null === bU ? null : null !== (pU = rU.find((UU => UU.sku === bU))) && void 0 !== pU ? pU : null;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L624)

```diff
-               }), Vm(`creatorMonetise:${Qm}sTitle`)]
+               }), KU(`creatorMonetise:${aU}sTitle`)]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L627) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L627)

```diff
-               children: Vm(`creatorMonetise:${Qm}sBody`)
+               children: KU(`creatorMonetise:${aU}sBody`)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L629) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L629)

```diff
-           }), Km && !Am && (0, rm.jsxs)(cm.f, {
+           }), DU && !fU && (0, PU.jsxs)(hU.c, {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L635)

```diff
-             }), Vm(`creatorMonetise:add_${Qm}`)]
+             }), KU(`creatorMonetise:add_${aU}`)]
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L639-L640` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L639-L640) · [Before (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L639-L640)

```diff
-           children: Vm(`creatorMonetise:full_${Qm}`, {
-             count: bm.q[Qm]
+           children: KU(`creatorMonetise:full_${aU}`, {
+             count: MU.m[aU]
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L644)

```diff
-           children: Vm(`creatorMonetise:none_${Qm}`)
+           children: KU(`creatorMonetise:none_${aU}`)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L646)

```diff
-           hG: km
+           uF: qU
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L653` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L653) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L653)

```diff
-               count: null === gm ? null : null !== (xm = gm.get(mm.sku)) && void 0 !== xm ? xm : 0,
+               count: null === HU ? null : null !== (pU = HU.get(UU.sku)) && void 0 !== pU ? pU : 0,
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L656` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L656) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L656)

```diff
-               onEdit: Km ? Zm : void 0,
+               onEdit: DU ? WU : void 0,
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L671-L673` → after: `L671-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L671-L673) · [Before (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L671-L673)

```diff
-     var Ox = Qm(454),
-       nx = Qm(4998),
-       gx = Qm(10351);
+     var cp = aU(467),
+       Xp = aU(5038),
+       dp = aU(10514);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L676` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L676) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L676)

```diff
-         icon: (0, rm.jsx)(nx.l, {}),
+         icon: (0, PU.jsx)(Xp.n, {}),
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L685) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L685)

```diff
-         icon: (0, rm.jsx)(nx.g, {})
+         icon: (0, PU.jsx)(Xp.f, {})
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L727)

```diff
-       } = (0, Xm.A)(), gm = "loaded" === xm.status && (xm.data.superGems > 0 || xm.data.bySku.length > 0);
+       } = (0, cU.J)(), HU = "loaded" === pU.status && (pU.data.superGems > 0 || pU.data.bySku.length > 0);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L744)

```diff
-               label: Om(`creatorMonetise:sales_${Qm}`),
+               label: XU(`creatorMonetise:sales_${aU}`),
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L763)

```diff
-                 label: Om(`creatorMonetise:earningsPerPlayer_${xm}`),
+                 label: XU(`creatorMonetise:earningsPerPlayer_${pU}`),
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L765` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L765) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L765)

```diff
-                 value: (0, gx.i)(am[xm]),
+                 value: (0, dp.k)(EU[pU]),
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L772` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L772) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L772)

```diff
-               days: Ox.qb
+               days: cp.sb
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L778)

```diff
-             days: Ox.qb
+             days: cp.sb
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L791) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L791)

```diff
-       } = (0, Xm.A)(), [Om, gm] = (0, am.useState)(!1), Ym = (0, mx.p)(), em = (0, Fm.q)(xm, !Ym).canAccept, bm = (0, rm.jsxs)(rm.Fragment, {
+       } = (0, cU.J)(), [XU, HU] = (0, EU.useState)(!1), sU = (0, OU.p)(), AU = (0, nU.u)(pU, !sU).canAccept, MU = (0, PU.jsxs)(PU.Fragment, {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L793-L794` → after: `L793-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L793-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L793-L794) · [Before (L793-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L793-L794)

```diff
-           name: Fm.o.icon
-         }), Qm(Fm.o.labelKey)]
+           name: nU.r.icon
+         }), aU(nU.r.labelKey)]
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L799-L800` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L799-L800) · [Before (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L799-L800)

```diff
-           children: Qm(null !== xm.agreement ? "creatorMonetise:reacceptLine" : Fm.o.lineKey)
-         }), em && (0, rm.jsx)(cm.l, {
+           children: aU(null !== pU.agreement ? "creatorMonetise:reacceptLine" : nU.r.lineKey)
+         }), AU && (0, PU.jsx)(hU.j, {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L805-L806` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L805-L806) · [Before (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L805-L806)

```diff
-         }), !em && !Ym && (0, rm.jsx)(cm.l, {
-           to: Km.z.monetise,
+         }), !AU && !sU && (0, PU.jsx)(hU.j, {
+           to: DU.A.monetise,
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L808)

```diff
-         }), Ym && (0, rm.jsx)(cm.l, {
+         }), sU && (0, PU.jsx)(hU.j, {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L834` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L834) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L834)

```diff
-       } = (0, Xm.A)(), {
+       } = (0, cU.J)(), {
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L838` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L838) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L838)

```diff
-       } = em, um = (0, Rm.L)(xm), Pm = (0, am.useMemo)((() => "loaded" === um.status ? new Map(um.data.bySku.map((mm => {
+       } = AU, bU = (0, mU.Q)(pU), CU = (0, EU.useMemo)((() => "loaded" === bU.status ? new Map(bU.data.bySku.map((UU => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L844) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L844)

```diff
-       }))) : null), [um]), tm = (0, Om.d)(), Jm = "loaded" === bm.status ? bm.data.products : yx, Am = (0, am.useMemo)((() => ({
+       }))) : null), [bU]), rU = (0, XU.c)(), TU = "loaded" === MU.status ? MU.data.products : vp, fU = (0, EU.useMemo)((() => ({
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L859` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L859) · [Before (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L859)

```diff
-         km = ym && !Km && Jm.some((mm => (0, Cm.n)(mm)));
+         qU = vU && !DU && TU.some((UU => (0, gU.i)(UU)));
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L895` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L895) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L895)

```diff
-           }), (0, rm.jsx)(mx.j, {
+           }), (0, PU.jsx)(OU.h, {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L908)

```diff
-       } = (0, Xm.A)();
+       } = (0, cU.J)();
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L911) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L911)

```diff
-         to: (0, pm.c)(xm),
+         to: (0, iU.d)(pU),
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L921` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L921) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L921)

```diff
-         load: (0, Rm.H)(mm.schematicId)
+         load: (0, mU.I)(UU.schematicId)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L933)

```diff
-       } = (0, Xm.A)(), nm = (0, Fm.s)(null === Qm || void 0 === Qm ? void 0 : Qm.owner, {
+       } = (0, cU.J)(), dU = (0, nU.w)(null === aU || void 0 === aU ? void 0 : aU.owner, {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L972)

```diff
-       } = (0, Xm.A)(), nm = (0, Rm.H)(Qm.schematicId), Ym = "loaded" === nm.state.status ? nm.state.data.ownerDbId : null;
+       } = (0, cU.J)(), dU = (0, mU.I)(aU.schematicId), sU = "loaded" === dU.state.status ? dU.state.data.ownerDbId : null;
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1015` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L1015) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L1015)

```diff
-   10351: (mm, xm, Qm) => {
+   10514: (UU, pU, aU) => {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1017` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L1017) · [Before (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L1017)

```diff
-       c: () => ym,
+       e: () => vU,
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L1019) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L1019)

```diff
-       i: () => cm
+       k: () => hU
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1021-L1026` → after: `L1021-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L1021-L1026) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L1021-L1026)

```diff
-     var am = Qm(10335),
-       Xm = Qm(715),
-       Om = Qm(1469),
-       nm = Qm(4998),
-       gm = Qm(1809),
-       Ym = Qm(1375);
+     var EU = aU(10506),
+       cU = aU(768),
+       XU = aU(1609),
+       dU = aU(5038),
+       HU = aU(1906),
+       sU = aU(1455);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1029-L1030` → after: `L1029-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/176.js#L1029-L1030) · [Before (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/176.js#L1029-L1030)

```diff
-       const xm = (0, am.e)(mm);
-       return 0 === xm ? (0, Xm.E)(Math.round(mm)) : mm.toLocaleString(void 0, {
+       const pU = (0, EU.c)(UU);
+       return 0 === pU ? (0, cU.H)(Math.round(UU)) : UU.toLocaleString(void 0, {
```
