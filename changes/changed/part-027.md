# Changed — Bundle Modifications Report (Part 027 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `27 / 93` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (733 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 181. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3864-L3868` → after: `L4981-L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4981-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4981-L5033) · [Before (L3864-L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3864-L3868)

```diff
- 
-           function vZ(ZZ) {
-             const fZ = [];
-             for (const QZ of ZZ.edges) QZ.target === ZZ && fZ.push(QZ.source);
-             return fZ
+         }), this.dom = (0, Tk.c)("div", {
+           class: "cm-panel-lint"
+         }, this.list, (0, Tk.c)("button", {
+           type: "button",
+           name: "close",
+           "aria-label": this.view.state.phrase("close"),
+           onclick: () => ck(this.view)
+         }, "\xd7")), this.update()
+       }
+       get selectedIndex() {
+         let kk = this.view.state.field(Qk).selected;
+         if (!kk) return -1;
+         for (let ek = 0; ek < this.items.length; ek++)
+           if (this.items[ek].diagnostic == kk.diagnostic) return ek;
+         return -1
+       }
+ ... (37 more added lines; see GitHub link above)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3871-L3901` → after: `L5040-L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5040-L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5040-L5066) · [Before (L3871-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3871-L3901)

```diff
-           function uZ(ZZ, fZ) {
-             const QZ = aZ(ZZ);
-             let sZ = yZ[QZ];
-             if (sZ && fZ.has(ZZ)) return sZ.circular = !0, sZ = {
-               id: -1,
-               flowNode: ZZ,
-               edges: [],
-               text: "",
-               lane: -1,
-               endLane: -1,
-               level: -1,
-               circular: "circularity"
-             }, rZ.push(sZ), sZ;
-             if (fZ.add(ZZ), !sZ)
-               if (yZ[QZ] = sZ = {
-                   id: QZ,
- ... (15 more removed lines; see GitHub link above)
+         function ek() {
+           let ek = kk;
+           kk = ek.nextSibling, ek.remove()
+         }
+         for (let Ck of this.items)
+           if (Ck.dom.parentNode == this.list) {
+             for (; kk != Ck.dom;) ek();
+             kk = Ck.dom.nextSibling
+           } else this.list.insertBefore(Ck.dom, kk);
+         for (; kk;) ek()
+       }
+       moveSelection(kk) {
+         if (this.selectedIndex < 0) return;
+         let ek = Gk(this.view.state.field(Qk).diagnostics, this.items[kk].diagnostic);
+         ek && this.view.dispatch({
+           selection: {
+ ... (11 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3903-L3910` → after: `L5068-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5068-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5068-L5070) · [Before (L3903-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3903-L3910)

```diff
-           function qZ(ZZ, fZ, QZ) {
-             const aZ = uZ(fZ, QZ),
-               sZ = {
-                 source: ZZ,
-                 target: aZ
-               };
-             NZ.push(sZ), ZZ.edges.push(sZ), aZ.edges.push(sZ)
-           }
+     function qk(kk) {
+       return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(kk)}</svg>')`
+     }
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3912-L3917` → after: `L5072-L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5072-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5072-L5201) · [Before (L3912-L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3912-L3917)

```diff
-           function zZ(ZZ) {
-             if (-1 !== ZZ.level) return ZZ.level;
-             let fZ = 0;
-             for (const QZ of vZ(ZZ)) fZ = Math.max(fZ, zZ(QZ) + 1);
-             return ZZ.level = fZ
-           }
+     function bk(kk) {
+       return qk(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${kk}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
+     }
+     const rk = Xk.j.baseTheme({
+       ".cm-diagnostic": {
+         padding: "3px 6px 3px 8px",
+         marginLeft: "-1px",
+         display: "block",
+         whiteSpace: "pre-wrap"
+       },
+       ".cm-diagnostic-error": {
+         borderLeft: "5px solid #d11"
+       },
+       ".cm-diagnostic-warning": {
+         borderLeft: "5px solid orange"
+       },
+ ... (114 more added lines; see GitHub link above)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3919-L3921` → after: `L5203-L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5203-L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5203-L5205) · [Before (L3919-L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3919-L3921)

```diff
-           function hZ(ZZ) {
-             return Wv(Zv(ZZ), ZZ, !1)
-           }
+     function Mk(kk) {
+       return "error" == kk ? 4 : "warning" == kk ? 3 : "info" == kk ? 2 : 1
+     }
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3923-L3947` → after: `L5207-L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5207-L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5207-L5273) · [Before (L3923-L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3923-L3947)

```diff
-           function oZ(ZZ, fZ) {
-             let QZ = function(ZZ) {
-               if (2 & ZZ) return "Start";
-               if (4 & ZZ) return "Branch";
-               if (8 & ZZ) return "Loop";
-               if (16 & ZZ) return "Assignment";
-               if (32 & ZZ) return "True";
-               if (64 & ZZ) return "False";
-               if (128 & ZZ) return "SwitchClause";
-               if (256 & ZZ) return "ArrayMutation";
-               if (512 & ZZ) return "Call";
-               if (1024 & ZZ) return "ReduceLabel";
-               if (1 & ZZ) return "Unreachable";
-               throw new Error
-             }(ZZ.flags);
-             if (fZ && (QZ = `${QZ}#${aZ(ZZ)}`), 128 & ZZ.flags) {
- ... (9 more removed lines; see GitHub link above)
+     function jk(kk) {
+       let ek = "hint",
+         Ck = 1;
+       for (let Xk of kk) {
+         let kk = Mk(Xk.severity);
+         kk > Ck && (Ck = kk, ek = Xk.severity)
+       }
+       return ek
+     }
+     Xk.k;
+     const Lk = [Qk, Xk.j.xe.compute([Qk], (kk => {
+       let {
+         selected: ek,
+         panel: Ck
+       } = kk.field(Qk);
+       return ek && Ck && ek.from != ek.to ? Xk.c.set([Jk.range(ek.from, ek.to)]) : Xk.c.none
+ ... (51 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3949-L3979` → after: `L5275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5275) · [Before (L3949-L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3949-L3979)

```diff
-               QZ += ` (${fZ.join(", ")})`
-             } else(function(ZZ) {
-               return !!(882 & ZZ.flags)
-             })(ZZ) && ZZ.node && (QZ += ` (${hZ(ZZ.node)})`);
-             return "circularity" === fZ ? `Circular(${QZ})` : QZ
-           }
- 
-           function nZ(ZZ) {
-             switch (ZZ) {
-               case 3:
-                 return "\u2502";
-               case 12:
-                 return "\u2500";
-               case 5:
-                 return "\u256f";
-               case 9:
- ... (15 more removed lines; see GitHub link above)
+               Tk == Ck && Sk < ek.length && ek.charCodeAt(Sk) == kk && Tk++
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3981` → after: `L5277-L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5277-L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5277-L5334) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3981)

```diff
-             return " "
+         }
+       }
+       match(kk, ek, Ck) {
+         let Xk = null;
+         for (let Sk = 0; Sk < this.matches.length; Sk += 2) {
+           let ek = this.matches[Sk],
+             Tk = !1;
+           this.query.charCodeAt(ek) == kk && (ek == this.query.length - 1 ? Xk = {
+             from: this.matches[Sk + 1],
+             to: Ck
+           } : (this.matches[Sk]++, Tk = !0)), Tk || (this.matches.splice(Sk, 2), Sk -= 2)
+         }
+         return this.query.charCodeAt(0) == kk && (1 == this.query.length ? Xk = {
+           from: ek,
+           to: Ck
+         } : this.matches.push(1, ek)), Xk && this.test && !this.test(Xk.from, Xk.to, this.buffer, this.bufferStart) && (Xk = null), Xk
+ ... (42 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3984-L3989` → after: `L5410-L5419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5410-L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5410-L5419) · [Before (L3984-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3984-L3989)

```diff
-           function JZ(ZZ, fZ) {
-             if (ZZ.fill) ZZ.fill(fZ);
-             else
-               for (let QZ = 0; QZ < ZZ.length; QZ++) ZZ[QZ] = fZ;
-             return ZZ
-           }
+     function xk(kk) {
+       let ek = [Rk, Uk];
+       return kk && ek.push(Pk.of(kk)), ek
+     }
+     const ck = Xk.c.mark({
+         class: "cm-selectionMatch"
+       }),
+       Ak = Xk.c.mark({
+         class: "cm-selectionMatch cm-selectionMatch-main"
+       });
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3991-L3996` → after: `L5421-L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5421-L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5421-L5426) · [Before (L3991-L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3991-L3996)

```diff
-           function cZ(ZZ, fZ) {
-             if (ZZ.repeat) return fZ > 0 ? ZZ.repeat(fZ) : "";
-             let QZ = "";
-             for (; QZ.length < fZ;) QZ += ZZ;
-             return QZ
-           }
+     function yk(kk, ek, Ck, Xk) {
+       return (0 == Ck || kk(ek.sliceDoc(Ck - 1, Ck)) != Sk.h.Word) && (Xk == ek.doc.length || kk(ek.sliceDoc(Xk, Xk + 1)) != Sk.h.Word)
+     }
+     const Uk = Xk.m.fromClass(class {
+         constructor(kk) {
+           this.xe = this.getDeco(kk)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3998-L4106` → after: `L5428-L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5428-L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5428-L5429) · [Before (L3998-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3998-L4106)

```diff
-         ZZ.DebugTypeMapper = PZ, ZZ.attachDebugPrototypeIfDebug = function(fZ) {
-           return ZZ.isDebugging ? Object.setPrototypeOf(fZ, PZ.prototype) : fZ
-         }, ZZ.printControlFlowGraph = function(ZZ) {
-           return console.log(UZ(ZZ))
-         }, ZZ.formatControlFlowGraph = UZ
-       })(oa || (oa = {}));
-       var Ja = /^(0|[1-9]\d*)(?:\.(0|[1-9]\d*)(?:\.(0|[1-9]\d*)(?:-([a-z0-9-.]+))?(?:\+([a-z0-9-.]+))?)?)?$/i,
-         ca = /^(?:0|[1-9]\d*|[a-z-][a-z0-9-]*)(?:\.(?:0|[1-9]\d*|[a-z-][a-z0-9-]*))*$/i,
-         ba = /^(?:0|[1-9]\d*|[a-z-][a-z0-9-]*)$/i,
-         Aa = /^[a-z0-9-]+(?:\.[a-z0-9-]+)*$/i,
-         Wa = /^[a-z0-9-]+$/i,
-         Sa = /^(?:0|[1-9]\d*)$/,
-         La = class ZZ {
-           constructor(ZZ) {
-             let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-               QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
- ... (93 more removed lines; see GitHub link above)
+         update(kk) {
+           (kk.selectionSet || kk.docChanged || kk.viewportChanged) && (this.xe = this.getDeco(kk.view))
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4108-L4111` → after: `L5431-L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5431-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5431-L5452) · [Before (L4108-L4111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4108-L4111)

```diff
-       }
-       var Xa = class ZZ {
-           constructor(ZZ) {
-             this._alternatives = ZZ ? oa.checkDefined(Pa(ZZ), "Invalid range spec.") : NZ
+         getDeco(kk) {
+           let ek = kk.state.facet(Pk),
+             {
+               state: Ck
+             } = kk,
+             Tk = Ck.selection;
+           if (Tk.Ld.length > 1) return Xk.c.none;
+           let wk, Gk = Tk.main,
+             Vk = null;
+           if (Gk.empty) {
+             if (!ek.highlightWordAroundCursor) return Xk.c.none;
+             let kk = Ck.wordAt(Gk.head);
+             if (!kk) return Xk.c.none;
+             Vk = Ck.charCategorizer(Gk.head), wk = Ck.sliceDoc(kk.from, kk.to)
+           } else {
+             let kk = Gk.to - Gk.from;
+ ... (6 more added lines; see GitHub link above)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4113-L4117` → after: `L5454-L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5454-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5454-L5462) · [Before (L4113-L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4113-L4117)

```diff
-           static tryParse(fZ) {
-             const QZ = Pa(fZ);
-             if (QZ) {
-               const fZ = new ZZ("");
-               return fZ._alternatives = QZ, fZ
+           let Yk = [];
+           for (let Sk of kk.pCk) {
+             let kk = new ik(Ck.doc, wk, Sk.from, Sk.to);
+             for (; !kk.next().done;) {
+               let {
+                 from: Sk,
+                 to: Tk
+               } = kk.value;
+               if ((!Vk || yk(Vk, Ck, Sk, Tk)) && (Gk.empty && Sk <= Gk.from && Tk >= Gk.to ? Yk.push(Ak.range(Sk, Tk)) : (Sk >= Gk.to || Tk <= Gk.from) && Yk.push(ck.range(Sk, Tk)), Yk.length > ek.maxMatches)) return Xk.c.none
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4120-L4131` → after: `L5465-L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5465-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5465-L5472) · [Before (L4120-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4120-L4131)

```diff
-           test(ZZ) {
-             return "string" === typeof ZZ && (ZZ = new ea(ZZ)),
-               function(ZZ, fZ) {
-                 if (0 === fZ.length) return !0;
-                 for (const QZ of fZ)
-                   if (Oa(ZZ, QZ)) return !0;
-                 return !1
-               }(ZZ, this._alternatives)
-           }
-           toString() {
-             return XZ(this._alternatives, Ta).join(" || ") || "*"
-           }
+           return Xk.c.set(Yk)
+         }
+       }, {
+         xe: kk => kk.xe
+       }),
+       Rk = Xk.j.baseTheme({
+         ".cm-selectionMatch": {
+           backgroundColor: "#99ff7780"
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4133-L4153` → after: `L5474-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5474-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5474-L5475) · [Before (L4133-L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4133-L4153)

```diff
-         da = /\|\|/,
-         Ea = /\s+/,
-         ta = /^([x*0]|[1-9]\d*)(?:\.([x*0]|[1-9]\d*)(?:\.([x*0]|[1-9]\d*)(?:-([a-z0-9-.]+))?(?:\+([a-z0-9-.]+))?)?)?$/i,
-         ia = /^\s*([a-z0-9-+.*]+)\s+-\s+([a-z0-9-+.*]+)\s*$/i,
-         Ha = /^([~^<>=]|<=|>=)?\s*([a-z0-9-+.*]+)$/i;
- 
-       function Pa(ZZ) {
-         const fZ = [];
-         for (let QZ of ZZ.trim().split(da)) {
-           if (!QZ) continue;
-           const ZZ = [];
-           QZ = QZ.trim();
-           const aZ = ia.exec(QZ);
-           if (aZ) {
-             if (!ka(aZ[1], aZ[2], ZZ)) return
-           } else
- ... (5 more removed lines; see GitHub link above)
+         ".cm-searchMatch .cm-selectionMatch": {
+           backgroundColor: "transparent"
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4155` → after: `L5477-L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5477-L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5477-L5497) · [Before (L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4155)

```diff
-         return fZ
+       });
+     const lk = Sk.o.define({
+       combine: kk => (0, Sk.R)(kk, {
+         top: !1,
+         caseSensitive: !1,
+         literal: !1,
+         regexp: !1,
+         wholeWord: !1,
+         createPanel: kk => new ee(kk),
+         scrollToMatch: kk => Xk.j.scrollIntoView(kk)
+       })
+     });
+     class pk {
+       constructor(kk) {
+         this.search = kk.search, this.caseSensitive = !!kk.caseSensitive, this.literal = !!kk.literal, this.regexp = !!kk.regexp, this.replace = kk.replace || "", this.valid = !!this.search && (!this.regexp || function(kk) {
+           try {
+ ... (5 more added lines; see GitHub link above)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4157-L4167` → after: `L5499-L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5499-L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5499-L5500) · [Before (L4157-L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4157-L4167)

```diff
- 
-       function Ua(ZZ) {
-         const fZ = ta.exec(ZZ);
-         if (!fZ) return;
-         const [, QZ, aZ = "*", sZ = "*", GZ, pZ] = fZ;
-         return {
-           version: new ea(Da(QZ) ? 0 : parseInt(QZ, 10), Da(QZ) || Da(aZ) ? 0 : parseInt(aZ, 10), Da(QZ) || Da(aZ) || Da(sZ) ? 0 : parseInt(sZ, 10), GZ, pZ),
-           major: QZ,
-           minor: aZ,
-           patch: sZ
-         }
+       unquote(kk) {
+         return this.literal ? kk : kk.replace(/\\([nrt\\])/g, ((kk, ek) => "n" == ek ? "\n" : "r" == ek ? "\r" : "t" == ek ? "\t" : "\\"))
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4169-L4174` → after: `L5502-L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5502-L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5502-L5503) · [Before (L4169-L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4169-L4174)

```diff
- 
-       function ka(ZZ, fZ, QZ) {
-         const aZ = Ua(ZZ);
-         if (!aZ) return !1;
-         const sZ = Ua(fZ);
-         return !!sZ && (Da(aZ.major) || QZ.push(Ya(">=", aZ.version)), Da(sZ.major) || QZ.push(Da(sZ.minor) ? Ya("<", sZ.version.increment("major")) : Da(sZ.patch) ? Ya("<", sZ.version.increment("minor")) : Ya("<=", sZ.version)), !0)
+       eq(kk) {
+         return this.search == kk.search && this.replace == kk.replace && this.caseSensitive == kk.caseSensitive && this.regexp == kk.regexp && this.wholeWord == kk.wholeWord && this.test == kk.test
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4176-L4219` → after: `L5505-L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5505-L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5505-L5506) · [Before (L4176-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4176-L4219)

```diff
- 
-       function Va(ZZ, fZ, QZ) {
-         const aZ = Ua(fZ);
-         if (!aZ) return !1;
-         const {
-           version: sZ,
-           major: GZ,
-           minor: pZ,
-           patch: yZ
-         } = aZ;
-         if (Da(GZ)) "<" !== ZZ && ">" !== ZZ || QZ.push(Ya("<", ea.zero));
-         else switch (ZZ) {
-           case "~":
-             QZ.push(Ya(">=", sZ)), QZ.push(Ya("<", sZ.increment(Da(pZ) ? "major" : "minor")));
-             break;
-           case "^":
- ... (28 more removed lines; see GitHub link above)
+       create() {
+         return this.regexp ? new rk(this) : new Zk(this)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4221-L4223` → after: `L5508-L5514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5508-L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5508-L5514) · [Before (L4221-L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4221-L4223)

```diff
- 
-       function Da(ZZ) {
-         return "*" === ZZ || "x" === ZZ || "X" === ZZ
+       getCursor(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Ck = arguments.length > 2 ? arguments[2] : void 0,
+           Xk = kk.doc ? kk : Sk.n.create({
+             doc: kk
+           });
+         return null == Ck && (Ck = Xk.doc.length), this.regexp ? ak(this, Xk, ek, Ck) : fk(this, Xk, ek, Ck)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4226-L4229` → after: `L5523-L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5523-L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5523-L5554) · [Before (L4226-L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4226-L4229)

```diff
-       function Ya(ZZ, fZ) {
-         return {
-           operator: ZZ,
-           operand: fZ
+     function fk(kk, ek, Ck, Xk) {
+       let Tk;
+       var wk, Gk;
+       return kk.wholeWord && (wk = ek.doc, Gk = ek.charCategorizer(ek.selection.main.head), Tk = (kk, ek, Ck, Xk) => ((Xk > kk || Xk + Ck.length < ek) && (Xk = Math.max(0, kk - 2), Ck = wk.sliceString(Xk, Math.min(wk.length, ek + 2))), (Gk(qk(Ck, kk - Xk)) != Sk.h.Word || Gk(bk(C … [truncated]
+         return (Xk, Sk, Tk, wk) => {
+           if (Ck && !Ck(Xk, Sk, Tk, wk)) return !1;
+           let ik = Xk >= wk && Sk <= wk + Tk.length ? Tk.slice(Xk - wk, Sk - wk) : ek.doc.sliceString(Xk, Sk);
+           return kk(ik, ek, Xk, Sk)
+         }
+       }(kk.test, ek, Tk)), new ik(ek.doc, kk.unquoted, Ck, Xk, kk.caseSensitive ? void 0 : kk => kk.toLowerCase(), Tk)
+     }
+     class Zk extends nk {
+       constructor(kk) {
+         super(kk)
+       }
+       nextMatch(kk, ek, Ck) {
+ ... (16 more added lines; see GitHub link above)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4232-L4236` → after: `L5557-L5559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5557-L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5557-L5559) · [Before (L4232-L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4232-L4236)

```diff
- 
-       function Oa(ZZ, fZ) {
-         for (const QZ of fZ)
-           if (!Fa(ZZ, QZ.operator, QZ.operand)) return !1;
-         return !0
+       prevMatch(kk, ek, Ck) {
+         let Xk = this.prevMatchInRange(kk, 0, ek);
+         return Xk || (Xk = this.prevMatchInRange(kk, Math.max(0, Ck - this.spec.unquoted.length), kk.doc.length)), !Xk || Xk.from == ek && Xk.to == Ck ? null : Xk
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4238-L4253` → after: `L5561-L5569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5561-L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5561-L5569) · [Before (L4238-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4238-L4253)

```diff
- 
-       function Fa(ZZ, fZ, QZ) {
-         const aZ = ZZ.compareTo(QZ);
-         switch (fZ) {
-           case "<":
-             return aZ < 0;
-           case "<=":
-             return aZ <= 0;
-           case ">":
-             return aZ > 0;
-           case ">=":
-             return aZ >= 0;
-           case "=":
-             return 0 === aZ;
-           default:
-             return oa.assertNever(fZ)
+       getReplacement(kk) {
+         return this.spec.unquote(this.spec.replace)
+       }
+       matchAll(kk, ek) {
+         let Ck = fk(this.spec, kk, 0, kk.doc.length),
+           Xk = [];
+         for (; !Ck.next().done;) {
+           if (Xk.length >= ek) return null;
+           Xk.push(Ck.value)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4256-L4258` → after: `L5573-L5624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5573-L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5573-L5624) · [Before (L4256-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4256-L4258)

```diff
- 
-       function Ta(ZZ) {
-         return XZ(ZZ, Ra).join(" ")
+       highlight(kk, ek, Ck, Xk) {
+         let Sk = fk(this.spec, kk, Math.max(0, ek - this.spec.unquoted.length), Math.min(Ck + this.spec.unquoted.length, kk.doc.length));
+         for (; !Sk.next().done;) Xk(Sk.value.from, Sk.value.to)
+       }
+     }
+ 
+     function ak(kk, ek, Ck, Xk) {
+       let Tk;
+       var wk;
+       return kk.wholeWord && (wk = ek.charCategorizer(ek.selection.main.head), Tk = (kk, ek, Ck) => !Ck[0].length || (wk(qk(Ck.input, Ck.index)) != Sk.h.Word || wk(bk(Ck.input, Ck.index)) != Sk.h.Word) && (wk(bk(Ck.input, Ck.index + Ck[0].length)) != Sk.h.Word || wk(qk(Ck.input,  … [truncated]
+         return (Xk, Sk, Tk) => (!Ck || Ck(Xk, Sk, Tk)) && kk(Tk[0], ek, Xk, Sk)
+       }(kk.test, ek, Tk)), new Yk(ek.doc, kk.search, {
+         ignoreCase: !kk.caseSensitive,
+         test: Tk
+       }, Ck, Xk)
+     }
+ ... (36 more added lines; see GitHub link above)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4260-L4293` → after: `L5626-L5632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5626-L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5626-L5632) · [Before (L4260-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4260-L4293)

```diff
- 
-       function Ra(ZZ) {
-         return `${ZZ.operator}${ZZ.operand}`
-       }
-       var ma = function() {
-           const ZZ = function() {
-             if (ha()) try {
-               const {
-                 performance: ZZ
-               } = QZ(55209);
-               if (ZZ) return {
-                 shouldWriteNativeEvents: !1,
-                 performance: ZZ
-               }
-             } catch {}
-             if ("object" === typeof performance) return {
- ... (18 more removed lines; see GitHub link above)
+       matchAll(kk, ek) {
+         let Ck = ak(this.spec, kk, 0, kk.doc.length),
+           Xk = [];
+         for (; !Ck.next().done;) {
+           if (Xk.length >= ek) return null;
+           Xk.push(Ck.value)
+         }
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4296-L4297` → after: `L5635-L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5635-L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5635-L5693) · [Before (L4296-L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4296-L4297)

```diff
-       var wa, ja, Ba = la ? () => la.now() : Date.now,
-         Zs = {};
+       highlight(kk, ek, Ck, Xk) {
+         let Sk = ak(this.spec, kk, Math.max(0, ek - 250), Math.min(Ck + 250, kk.doc.length));
+         for (; !Sk.next().done;) Xk(Sk.value.from, Sk.value.to)
+       }
+     }
+     const Mk = Sk.C.define(),
+       jk = Sk.C.define(),
+       Lk = Sk.D.define({
+         create: kk => new zk(Ok(kk).create(), null),
+         update(kk, ek) {
+           for (let Ck of ek.effects) Ck.is(Mk) ? kk = new zk(Ck.value.create(), kk.panel) : Ck.is(jk) && (kk = new zk(kk.query, Ck.value ? mk : null));
+           return kk
+         },
+         provide: kk => Xk.gb.from(kk, (kk => kk.panel))
+       });
+     class zk {
+ ... (43 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4299-L4300` → after: `L5695-L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5695-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5695-L5698) · [Before (L4299-L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4299-L4300)

```diff
-       function fs(ZZ, fZ, QZ, aZ) {
-         return ZZ ? Qs(fZ, QZ, aZ) : Gs
+     function sk(kk) {
+       return ek => {
+         let Ck = ek.state.field(Lk, !1);
+         return Ck && Ck.query.spec.valid ? kk(ek, Ck) : Bk(ek)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4302-L4310` → after: `L5700-L5783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5700-L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5700-L5783) · [Before (L4302-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4302-L4310)

```diff
- 
-       function Qs(ZZ, fZ, QZ) {
-         let aZ = 0;
-         return {
-           enter: function() {
-             1 === ++aZ && Is(fZ)
-           },
-           exit: function() {
-             0 === --aZ ? (Is(QZ), Cs(ZZ, fZ, QZ)) : aZ < 0 && oa.fail("enter/exit count does not match.")
+     }
+     const Ik = sk(((kk, ek) => {
+         let {
+           query: Ck
+         } = ek, {
+           to: Xk
+         } = kk.state.selection.main, Tk = Ck.nextMatch(kk.state, Xk, Xk);
+         if (!Tk) return !1;
+         let wk = Sk.j.single(Tk.from, Tk.to),
+           ik = kk.state.facet(lk);
+         return kk.dispatch({
+           selection: wk,
+           effects: [oe(kk, Tk), ik.scrollToMatch(wk.main, kk)],
+           userEvent: "select.search"
+         }), Nk(kk), !0
+       })),
+ ... (68 more added lines; see GitHub link above)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4313-L4332` → after: `L5928-L5974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5928-L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5928-L5974) · [Before (L4313-L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4313-L4332)

```diff
-       }
-       sZ(Zs, {
-         clearMarks: () => hs,
-         clearMeasures: () => zs,
-         createTimer: () => Qs,
-         createTimerIf: () => fs,
-         disable: () => cs,
-         enable: () => ns,
-         forEachMark: () => qs,
-         forEachMeasure: () => us,
-         getCount: () => Ks,
-         getDuration: () => vs,
-         isEnabled: () => os,
-         mark: () => Is,
-         measure: () => Cs,
-         nullTimer: () => Gs
- ... (4 more removed lines; see GitHub link above)
+       }, {
+         key: "Mod-d",
+         run: kk => {
+           let {
+             state: ek,
+             dispatch: Ck
+           } = kk, {
+             Ld: Tk
+           } = ek.selection;
+           if (Tk.some((kk => kk.from === kk.to))) return (kk => {
+             let {
+               state: ek,
+               dispatch: Ck
+             } = kk, {
+               selection: Xk
+             } = ek, Tk = Sk.j.create(Xk.Ld.map((kk => ek.wordAt(kk.head) || Sk.j.cursor(kk.head))), Xk.mainIndex);
+ ... (31 more added lines; see GitHub link above)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4334-L4338` → after: `L5976-L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5976-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5976-L5981) · [Before (L4334-L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4334-L4338)

```diff
-         ps = !1,
-         ys = Ba(),
-         rs = new Map,
-         Ns = new Map,
-         gs = new Map;
+         preventDefault: !0
+       }];
+     class ee {
+       constructor(kk) {
+         this.view = kk;
+         let ek = this.query = kk.state.field(Lk).query.spec;
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4340-L4343` → after: `L5983-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5983-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L5983-L5989) · [Before (L4340-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4340-L4343)

```diff
-       function Is(ZZ) {
-         if (ps) {
-           const fZ = Ns.get(ZZ) ?? 0;
-           Ns.set(ZZ, fZ + 1), rs.set(ZZ, Ba()), null == ja || ja.mark(ZZ), "function" === typeof onProfilerEvent && onProfilerEvent(ZZ)
+         function Ck(kk, ek, Ck) {
+           return (0, Tk.c)("button", {
+             class: "cm-button",
+             name: kk,
+             onclick: ek,
+             type: "button"
+           }, Ck)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4347-L4352` → after: `L6071-L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6071-L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6071-L6252) · [Before (L4347-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4347-L4352)

```diff
-       function Cs(ZZ, fZ, QZ) {
-         if (ps) {
-           const aZ = (void 0 !== QZ ? rs.get(QZ) : void 0) ?? Ba(),
-             sZ = (void 0 !== fZ ? rs.get(fZ) : void 0) ?? ys,
-             GZ = gs.get(ZZ) || 0;
-           gs.set(ZZ, GZ + (aZ - sZ)), null == ja || ja.measure(ZZ, fZ, QZ)
+     function Ce(kk, ek) {
+       return kk.state.phrase(ek)
+     }
+     const Xe = 30,
+       Se = /[\s\.,:;?!]/;
+ 
+     function oe(kk, ek) {
+       let {
+         from: Ck,
+         to: Sk
+       } = ek, Tk = kk.state.doc.lineAt(Ck), wk = kk.state.doc.lineAt(Sk).to, ik = Math.max(Tk.from, Ck - Xe), Gk = Math.min(wk, Sk + Xe), Vk = kk.state.sliceDoc(ik, Gk);
+       if (ik != Tk.from)
+         for (let Xk = 0; Xk < Xe; Xk++)
+           if (!Se.test(Vk[Xk + 1]) && Se.test(Vk[Xk])) {
+             Vk = Vk.slice(Xk);
+             break
+ ... (166 more added lines; see GitHub link above)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4355-L4357` → after: `L6321-L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6321-L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6321-L6322) · [Before (L4355-L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4355-L4357)

```diff
- 
-       function Ks(ZZ) {
-         return Ns.get(ZZ) || 0
+       updateDOM(kk, ek, Ck) {
+         return !1
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4359-L4361` → after: `L6324-L6334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6324-L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6324-L6334) · [Before (L4359-L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4359-L4361)

```diff
- 
-       function vs(ZZ) {
-         return gs.get(ZZ) || 0
+       compare(kk) {
+         return this == kk || this.constructor == kk.constructor && this.eq(kk)
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       get lineBreaks() {
+         return 0
+       }
+       ignoreEvent(kk) {
+         return !0
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4364-L4365` → after: `L6447-L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6447-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6447-L6455) · [Before (L4364-L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4364-L4365)

```diff
-       function us(ZZ) {
-         gs.forEach(((fZ, QZ) => ZZ(QZ, fZ)))
+     function zk(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         {
+           inclusiveStart: Ck,
+           inclusiveEnd: Xk
+         } = kk;
+       return null == Ck && (Ck = kk.inclusive), null == Xk && (Xk = kk.inclusive), {
+         start: null !== Ck && void 0 !== Ck ? Ck : ek,
+         end: null !== Xk && void 0 !== Xk ? Xk : ek
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4368-L4369` → after: `L6459-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6459-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6459-L6470) · [Before (L4368-L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4368-L4369)

```diff
-       function qs(ZZ) {
-         rs.forEach(((fZ, QZ) => ZZ(QZ)))
+     function hk(kk, ek, Ck) {
+       let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         Sk = Ck.length - 1;
+       Sk >= 0 && Ck[Sk] + Xk >= kk ? Ck[Sk] = Math.max(Ck[Sk], ek) : Ck.push(kk, ek)
+     }
+     Lk.prototype.point = !0;
+     class Dk extends Xk.B {
+       constructor(kk, ek) {
+         super(), this.tagName = kk, this.attributes = ek
+       }
+       eq(kk) {
+         return kk == this || kk instanceof Dk && this.tagName == kk.tagName && fk(this.attributes, kk.attributes)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4372-L4373` → after: `L6481-L6598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6481-L6598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6481-L6598) · [Before (L4372-L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4372-L4373)

```diff
-       function zs(ZZ) {
-         void 0 !== ZZ ? gs.delete(ZZ) : gs.clear(), null == ja || ja.clearMeasures(ZZ)
+     function Ek(kk) {
+       let ek;
+       return ek = 11 == kk.nodeType ? kk.getSelection ? kk : kk.ownerDocument : kk, ek.getSelection()
+     }
+ 
+     function sk(kk, ek) {
+       return !!ek && (kk == ek || kk.contains(1 != ek.nodeType ? ek.parentNode : ek))
+     }
+ 
+     function Ik(kk, ek) {
+       if (!ek.anchorNode) return !1;
+       try {
+         return sk(kk, ek.anchorNode)
+       } catch (Ck) {
+         return !1
+       }
+ ... (102 more added lines; see GitHub link above)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4376-L4377` → after: `L6606-L6670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6606-L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6606-L6670) · [Before (L4376-L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4376-L4377)

```diff
-       function hs(ZZ) {
-         void 0 !== ZZ ? (Ns.delete(ZZ), rs.delete(ZZ)) : (Ns.clear(), rs.clear()), null == ja || ja.clearMarks(ZZ)
+     function Xe(kk) {
+       if (kk.setActive) return kk.setActive();
+       if (Ce) return kk.focus(Ce);
+       let ek = [];
+       for (let Ck = kk; Ck && (ek.push(Ck, Ck.scrollTop, Ck.scrollLeft), Ck != Ck.ownerDocument); Ck = Ck.parentNode);
+       if (kk.focus(null == Ce ? {
+           get preventScroll() {
+             return Ce = {
+               preventScroll: !0
+             }, !0
+           }
+         } : void 0), !Ce) {
+         Ce = !1;
+         for (let kk = 0; kk < ek.length;) {
+           let Ck = ek[kk++],
+             Xk = ek[kk++],
+ ... (49 more added lines; see GitHub link above)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4380` → after: `L6674-L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6674-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6674-L6749) · [Before (L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4380)

```diff
-       function os() {
+     function ie(kk, ek) {
+       for (let Ck = kk, Xk = ek;;) {
+         if (3 == Ck.nodeType && Xk < Ck.nodeValue.length) return {
+           node: Ck,
+           offset: Xk
+         };
+         if (1 == Ck.nodeType && Xk < Ck.childNodes.length) {
+           if ("false" == Ck.contentEditable) return null;
+           Ck = Ck.childNodes[Xk], Xk = 0
+         } else {
+           if (!Ck.parentNode || vk(Ck)) return null;
+           Xk = Hk(Ck) + 1, Ck = Ck.parentNode
+         }
+       }
+     }
+     lk.safari && lk.safari_version >= 26 && (Ce = !1);
+ ... (60 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4384-L4387` → after: `L6754-L6759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6754-L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6754-L6759) · [Before (L4384-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4384-L4387)

```diff
-       function ns() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lp;
-         var fZ;
-         return ps || (ps = !0, wa || (wa = xa()), (null == wa ? void 0 : wa.performance) && (ys = wa.performance.timeOrigin, (wa.shouldWriteNativeEvents || (null == (fZ = null == ZZ ? void 0 : ZZ.cpuProfilingEnabled) ? void 0 : fZ.call(ZZ)) || (null == ZZ ? void 0 : ZZ.debugMode) … [truncated]
+     function ye(kk, ek) {
+       if (kk.length != ek.length) return !1;
+       for (let Ck = 0; Ck < kk.length; Ck++) {
+         let Xk = kk[Ck],
+           Sk = ek[Ck];
+         if (Xk.from != Sk.from || Xk.to != Sk.to || Xk.direction != Sk.direction || !ye(Xk.inner, Sk.inner)) return !1
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4390-L4404` → after: `L6765-L6773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6765-L6773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6765-L6773) · [Before (L4390-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4390-L4404)

```diff
-       function cs() {
-         ps && (rs.clear(), Ns.clear(), gs.clear(), ja = void 0, ps = !1)
-       }(ZZ => {
-         let fZ, aZ, sZ = 0,
-           GZ = 0;
-         const pZ = [];
-         let yZ;
-         const rZ = [];
-         let NZ;
-         var gZ;
-         ZZ.startTracing = function(NZ, gZ, IZ) {
-           if (oa.assert(!as, "Tracing already started"), void 0 === fZ) try {
-             fZ = QZ(55216)
-           } catch (qZ) {
-             throw new Error(`tracing requires having fs\n(original error: ${qZ.message||qZ})`)
+     function Re(kk, ek, Ck, Xk, Sk, Tk, wk) {
+       let ik = Xk % 2 ? 2 : 1;
+       if (Xk % 2 == Sk % 2)
+         for (let Gk = ek, Vk = 0; Gk < Ck;) {
+           let ek = !0,
+             Yk = !1;
+           if (Vk == Tk.length || Gk < Tk[Vk].from) {
+             let kk = Ue[Gk];
+             kk != ik && (ek = !1, Yk = 16 == kk)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4406-L4492` → after: `L6775-L6789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6775-L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6775-L6789) · [Before (L4406-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4406-L4492)

```diff
-           aZ = NZ, pZ.length = 0, void 0 === yZ && (yZ = ay(gZ, "legend.json")), fZ.existsSync(gZ) || fZ.mkdirSync(gZ, {
-             recursive: !0
-           });
-           const CZ = "build" === aZ ? `.${process.pid}-${++sZ}` : "server" === aZ ? `.${process.pid}` : "",
-             KZ = ay(gZ, `trace${CZ}.json`),
-             vZ = ay(gZ, `types${CZ}.json`);
-           rZ.push({
-             configFilePath: IZ,
-             tracePath: KZ,
-             typesPath: vZ
-           }), GZ = fZ.openSync(KZ, "w"), as = ZZ;
-           const uZ = {
-             cat: "__metadata",
-             ph: "M",
-             ts: 1e3 * Ba(),
-             pid: 1,
- ... (71 more removed lines; see GitHub link above)
+           let dk = ek || 1 != ik ? null : [],
+             uk = ek ? Xk : Xk + 1,
+             Kk = Gk;
+           kk: for (;;)
+             if (Vk < Tk.length && Kk == Tk[Vk].from) {
+               if (Yk) break kk;
+               let Qk = Tk[Vk];
+               if (!ek)
+                 for (let kk = Qk.to, ek = Vk + 1;;) {
+                   if (kk == Ck) break kk;
+                   if (!(ek < Tk.length && Tk[ek].from == kk)) {
+                     if (Ue[kk] == ik) break kk;
+                     break
+                   }
+                   kk = Tk[ek++].to
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4495-L4501` → after: `L6795-L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6795-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6795-L6826) · [Before (L4495-L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4495-L4501)

```diff
-               let iZ = {};
-               if (1024 & LZ) {
-                 const ZZ = bZ;
-                 iZ = {
-                   reverseMappedSourceType: null == (vZ = ZZ.source) ? void 0 : vZ.id,
-                   reverseMappedMappedType: null == (qZ = ZZ.mappedType) ? void 0 : qZ.id,
-                   reverseMappedConstraintType: null == (zZ = ZZ.constraintType) ? void 0 : zZ.id
+               Kk = Qk.to
+             } else {
+               if (Kk == Ck || (ek ? Ue[Kk] != ik : Ue[Kk] == ik)) break;
+               Kk++
+             } dk ? Re(kk, Gk, Kk, Xk + 1, Sk, dk, wk) : Gk < Kk && wk.push(new Ae(Gk, Kk, uk)), Gk = Kk
+         } else
+           for (let Gk = Ck, Vk = Tk.length; Gk > ek;) {
+             let Ck = !0,
+               Yk = !1;
+             if (!Vk || Gk > Tk[Vk - 1].to) {
+               let kk = Ue[Gk - 1];
+               kk != ik && (Ck = !1, Yk = 16 == kk)
+             }
+             let dk = Ck || 1 != ik ? null : [],
+               uk = Ck ? Xk : Xk + 1,
+               Kk = Gk;
+ ... (16 more added lines; see GitHub link above)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4504-L4510` → after: `L6880-L6889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6880-L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6880-L6889) · [Before (L4504-L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4504-L4510)

```diff
-               let HZ, PZ = {};
-               if (256 & LZ) {
-                 const ZZ = bZ;
-                 PZ = {
-                   evolvingArrayElementType: ZZ.elementType.id,
-                   evolvingArrayFinalType: null == (hZ = ZZ.finalArrayType) ? void 0 : hZ.id
-                 }
+           else if (2 == (Xk = Ue[wk]) || 1 == Xk) {
+             let kk = Xk == Sk;
+             Gk = kk ? 0 : 1;
+             for (let ek = ik - 3; ek >= 0; ek -= 3) {
+               let Ck = Pe[ek + 2];
+               if (2 & Ck) break;
+               if (kk) Pe[ek + 2] |= 2;
+               else {
+                 if (4 & Ck) break;
+                 Pe[ek + 2] |= 4
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4597-L4795` → after: `L6894-L7013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6894-L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L6894-L7013) · [Before (L4597-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4597-L4795)

```diff
-         ZZ.dumpLegend = function() {
-           yZ && fZ.writeFileSync(yZ, JSON.stringify(rZ))
-         }
-       })(ss || (ss = {}));
-       var bs = ss.startTracing,
-         As = ss.dumpLegend,
-         Ws = (ZZ => (ZZ[ZZ.Unknown = 0] = "Unknown", ZZ[ZZ.EndOfFileToken = 1] = "EndOfFileToken", ZZ[ZZ.SingleLineCommentTrivia = 2] = "SingleLineCommentTrivia", ZZ[ZZ.MultiLineCommentTrivia = 3] = "MultiLineCommentTrivia", ZZ[ZZ.NewLineTrivia = 4] = "NewLineTrivia", ZZ[ZZ.White … [truncated]
-         Ss = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Let = 1] = "Let", ZZ[ZZ.Const = 2] = "Const", ZZ[ZZ.Using = 4] = "Using", ZZ[ZZ.AwaitUsing = 6] = "AwaitUsing", ZZ[ZZ.NestedNamespace = 8] = "NestedNamespace", ZZ[ZZ.Synthesized = 16] = "Synthesized", ZZ[ZZ.Namespace = 32] = "N … [truncated]
-         Ls = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Public = 1] = "Public", ZZ[ZZ.Private = 2] = "Private", ZZ[ZZ.Protected = 4] = "Protected", ZZ[ZZ.Readonly = 8] = "Readonly", ZZ[ZZ.Override = 16] = "Override", ZZ[ZZ.Export = 32] = "Export", ZZ[ZZ.Abstract = 64] = "Abstract",  … [truncated]
-         es = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.IntrinsicNamedElement = 1] = "IntrinsicNamedElement", ZZ[ZZ.IntrinsicIndexedElement = 2] = "IntrinsicIndexedElement", ZZ[ZZ.IntrinsicElement = 3] = "IntrinsicElement", ZZ))(es || {}),
-         Ms = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Succeeded = 1] = "Succeeded", ZZ[ZZ.Failed = 2] = "Failed", ZZ[ZZ.ReportsUnmeasurable = 8] = "ReportsUnmeasurable", ZZ[ZZ.ReportsUnreliable = 16] = "ReportsUnreliable", ZZ[ZZ.ReportsMask = 24] = "ReportsMask", ZZ[ZZ.ComplexityO … [truncated]
-         Xs = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Always = 1] = "Always", ZZ[ZZ.Never = 2] = "Never", ZZ[ZZ.Sometimes = 3] = "Sometimes", ZZ))(Xs || {}),
-         ds = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Auto = 1] = "Auto", ZZ[ZZ.Loop = 2] = "Loop", ZZ[ZZ.Unique = 3] = "Unique", ZZ[ZZ.Node = 4] = "Node", ZZ[ZZ.KindMask = 7] = "KindMask", ZZ[ZZ.ReservedInNestedScopes = 8] = "ReservedInNestedScopes", ZZ[ZZ.Optimistic = 16] = "Opt … [truncated]
-         Es = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.HasIndices = 1] = "HasIndices", ZZ[ZZ.Global = 2] = "Global", ZZ[ZZ.IgnoreCase = 4] = "IgnoreCase", ZZ[ZZ.Multiline = 8] = "Multiline", ZZ[ZZ.DotAll = 16] = "DotAll", ZZ[ZZ.Unicode = 32] = "Unicode", ZZ[ZZ.UnicodeSets = 64] = " … [truncated]
-         ts = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.PrecedingLineBreak = 1] = "PrecedingLineBreak", ZZ[ZZ.PrecedingJSDocComment = 2] = "PrecedingJSDocComment", ZZ[ZZ.Unterminated = 4] = "Unterminated", ZZ[ZZ.ExtendedUnicodeEscape = 8] = "ExtendedUnicodeEscape", ZZ[ZZ.Scientific  … [truncated]
-         Hs = (ZZ => (ZZ[ZZ.Unreachable = 1] = "Unreachable", ZZ[ZZ.Start = 2] = "Start", ZZ[ZZ.BranchLabel = 4] = "BranchLabel", ZZ[ZZ.LoopLabel = 8] = "LoopLabel", ZZ[ZZ.Assignment = 16] = "Assignment", ZZ[ZZ.TrueCondition = 32] = "TrueCondition", ZZ[ZZ.FalseCondition = 64] = "F … [truncated]
- ... (183 more removed lines; see GitHub link above)
+       }(kk, Sk, Tk, Xk, ik),
+       function(kk, ek, Ck, Xk) {
+         for (let Sk = 0, Tk = Xk; Sk <= Ck.length; Sk++) {
+           let wk = Sk ? Ck[Sk - 1].to : kk,
+             ik = Sk < Ck.length ? Ck[Sk].from : ek;
+           for (let Gk = wk; Gk < ik;) {
+             let wk = Ue[Gk];
+             if (256 == wk) {
+               let wk = Gk + 1;
+               for (;;)
+                 if (wk == ik) {
+                   if (Sk == Ck.length) break;
+                   wk = Ck[Sk++].to, ik = Sk < Ck.length ? Ck[Sk].from : ek
+                 } else {
+                   if (256 != Ue[wk]) break;
+                   wk++
+ ... (104 more added lines; see GitHub link above)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4797-L4799` → after: `L7015-L7019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7015-L7019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7015-L7019) · [Before (L4797-L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4797-L4799)

```diff
- 
-       function fp() {
-         Error.stackTraceLimit < 100 && (Error.stackTraceLimit = 100)
+       of(kk) {
+         return this.baseExtensions.concat(ge.of({
+           plugin: this,
+           arg: kk
+         }))
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4801-L4806` → after: `L7021-L7034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7021-L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7021-L7034) · [Before (L4801-L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4801-L4806)

```diff
-       var Qp = (ZZ => (ZZ[ZZ.Created = 0] = "Created", ZZ[ZZ.Changed = 1] = "Changed", ZZ[ZZ.Deleted = 2] = "Deleted", ZZ))(Qp || {}),
-         ap = (ZZ => (ZZ[ZZ.High = 2e3] = "High", ZZ[ZZ.Medium = 500] = "Medium", ZZ[ZZ.Low = 250] = "Low", ZZ))(ap || {}),
-         sp = new Date(0);
- 
-       function Gp(ZZ, fZ) {
-         return ZZ.getModifiedTime(fZ) || sp
+       static define(kk, ek) {
+         const {
+           eventHandlers: Ck,
+           eventObservers: Xk,
+           provide: Sk,
+           xe: Tk
+         } = ek || {};
+         return new Ne(Oe++, kk, Ck, Xk, (kk => {
+           let ek = [];
+           return Tk && ek.push(eC.of((ek => {
+             let Ck = ek.plugin(kk);
+             return Ck ? Tk(Ck) : rk.none
+           }))), Sk && ek.push(Sk(kk)), ek
+         }))
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4808-L4814` → after: `L7036-L7037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7036-L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7036-L7037) · [Before (L4808-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4808-L4814)

```diff
- 
-       function pp(ZZ) {
-         return {
-           250: ZZ.Low,
-           500: ZZ.Medium,
-           2e3: ZZ.High
-         }
+       static fromClass(kk, ek) {
+         return Ne.define(((ek, Ck) => new kk(ek, Ck)), ek)
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4816-L4831` → after: `L7039-L7058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7039-L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7039-L7058) · [Before (L4816-L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4816-L4831)

```diff
-       var yp = {
-           Low: 32,
-           Medium: 64,
-           High: 256
-         },
-         rp = pp(yp),
-         Np = pp(yp);
- 
-       function gp(ZZ, fZ, QZ, aZ, sZ) {
-         let GZ = QZ;
-         for (let yZ = fZ.length; aZ && yZ; pZ(), yZ--) {
-           const pZ = fZ[QZ];
-           if (!pZ) continue;
-           if (pZ.isClosed) {
-             fZ[QZ] = void 0;
-             continue
+     }
+     class Be {
+       constructor(kk) {
+         this.spec = kk, this.mustUpdate = null, this.value = null
+       }
+       get plugin() {
+         return this.spec && this.spec.plugin
+       }
+       update(kk) {
+         if (this.value) {
+           if (this.mustUpdate) {
+             let kk = this.mustUpdate;
+             if (this.mustUpdate = null, this.value.update) try {
+               this.value.update(kk)
+             } catch (ek) {
+               if (ve(kk.state, ek, "CodeMirror plugin crashed"), this.value.destroy) try {
+ ... (4 more added lines; see GitHub link above)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4833-L4835` → after: `L7060-L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7060-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7060-L7063) · [Before (L4833-L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4833-L4835)

```diff
-           aZ--;
-           const yZ = vp(pZ, Gp(ZZ, pZ.fileName));
-           pZ.isClosed ? fZ[QZ] = void 0 : (null == sZ || sZ(pZ, QZ, yZ), fZ[QZ] && (GZ < QZ && (fZ[GZ] = pZ, fZ[QZ] = void 0), GZ++))
+         } else if (this.spec) try {
+           this.value = this.spec.plugin.create(kk, this.spec.arg)
+         } catch (ek) {
+           ve(kk.state, ek, "CodeMirror plugin crashed"), this.deactivate()
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4837-L4840` → after: `L7065-L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7065-L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7065-L7072) · [Before (L4837-L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4837-L4840)

```diff
-         return QZ;
- 
-         function pZ() {
-           ++QZ === fZ.length && (GZ < QZ && (fZ.length = GZ), QZ = 0, GZ = 0)
+         return this
+       }
+       destroy(kk) {
+         var ek;
+         if (null === (ek = this.value) || void 0 === ek ? void 0 : ek.destroy) try {
+           this.value.destroy()
+         } catch (Ck) {
+           ve(kk.state, Ck, "CodeMirror plugin crashed")
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4844-L4859` → after: `L7087-L7108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7087-L7108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7087-L7108) · [Before (L4844-L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4844-L4859)

```diff
-       function Ip(ZZ) {
-         const fZ = [],
-           QZ = [],
-           aZ = pZ(250),
-           sZ = pZ(500),
-           GZ = pZ(2e3);
-         return function(QZ, aZ, sZ) {
-           const GZ = {
-             fileName: QZ,
-             callback: aZ,
-             unchangedPolls: 0,
-             mtime: Gp(ZZ, QZ)
-           };
-           return fZ.push(GZ), IZ(GZ, sZ), {
-             close: () => {
-               GZ.isClosed = !0, BQ(fZ, GZ)
+     function TC(kk, ek) {
+       let Ck = kk.state.facet(oC);
+       if (!Ck.length) return Ck;
+       let Sk = Ck.map((ek => ek instanceof Function ? ek(kk) : ek)),
+         Tk = [];
+       return Xk.z.spans(Sk, ek.from, ek.to, {
+         point() {},
+         span(kk, Ck, Xk, Sk) {
+           let wk = kk - ek.from,
+             ik = Ck - ek.from,
+             Gk = Tk;
+           for (let Tk = Xk.length - 1; Tk >= 0; Tk--, Sk--) {
+             let kk, Ck = Xk[Tk].spec.bidiIsolate;
+             if (null == Ck && (Ck = ae(ek.text, wk, ik)), Sk > 0 && Gk.length && (kk = Gk[Gk.length - 1]).to == wk && kk.direction == Ck) kk.to = ik, Gk = kk.inner;
+             else {
+               let kk = {
+ ... (6 more added lines; see GitHub link above)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4877-L4891` → after: `L7116-L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7116-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7116-L7147) · [Before (L4877-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4877-L4891)

```diff
-         function NZ(fZ, aZ, sZ, GZ) {
-           return gp(ZZ, fZ, sZ, GZ, (function(ZZ, sZ, GZ) {
-             GZ ? (ZZ.unchangedPolls = 0, fZ !== QZ && (fZ[sZ] = void 0, pZ = ZZ, QZ.push(pZ), CZ(250))) : ZZ.unchangedPolls !== Np[aZ] ? ZZ.unchangedPolls++ : fZ === QZ ? (ZZ.unchangedPolls = 1, fZ[sZ] = void 0, IZ(ZZ, 250)) : 2e3 !== aZ && (ZZ.unchangedPolls++, fZ[sZ] = void 0,  … [truncated]
-             var pZ
-           }))
-         }
- 
-         function gZ(ZZ) {
-           switch (ZZ) {
-             case 250:
-               return aZ;
-             case 500:
-               return sZ;
-             case 2e3:
-               return GZ
+     function iC(kk) {
+       let ek = 0,
+         Ck = 0,
+         Xk = 0,
+         Sk = 0;
+       for (let Tk of kk.state.facet(wC)) {
+         let wk = Tk(kk);
+         wk && (null != wk.left && (ek = Math.max(ek, wk.left)), null != wk.right && (Ck = Math.max(Ck, wk.right)), null != wk.top && (Xk = Math.max(Xk, wk.top)), null != wk.bottom && (Sk = Math.max(Sk, wk.bottom)))
+       }
+       return {
+         left: ek,
+         right: Ck,
+         top: Xk,
+         bottom: Sk
+       }
+     }
+ ... (16 more added lines; see GitHub link above)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4894-L4904` → after: `L7150-L7175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7150-L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7150-L7175) · [Before (L4894-L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4894-L4904)

```diff
- 
-         function IZ(ZZ, fZ) {
-           gZ(fZ).push(ZZ), CZ(fZ)
-         }
- 
-         function CZ(ZZ) {
-           gZ(ZZ).pollScheduled || KZ(ZZ)
-         }
- 
-         function KZ(fZ) {
-           gZ(fZ).pollScheduled = ZZ.setTimeout(250 === fZ ? rZ : yZ, fZ, 250 === fZ ? "pollLowPollingIntervalQueue" : "pollPollingIntervalQueue", gZ(fZ))
+         return kk.splice(ek, 0, Ck), kk
+       }
+       static extendWithRanges(kk, ek) {
+         if (0 == ek.length) return kk;
+         let Ck = [];
+         for (let Xk = 0, Sk = 0, Tk = 0;;) {
+           let wk = Xk < kk.length ? kk[Xk].fromB : 1e9,
+             ik = Sk < ek.length ? ek[Sk] : 1e9,
+             Gk = Math.min(wk, ik);
+           if (1e9 == Gk) break;
+           let Vk = Gk + Tk,
+             Yk = Gk,
+             dk = Vk;
+           for (;;)
+             if (Sk < ek.length && ek[Sk] <= Yk) {
+               let Ck = ek[Sk + 1];
+ ... (10 more added lines; see GitHub link above)
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4907-L4937` → after: `L7179-L7255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7179-L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7179-L7255) · [Before (L4907-L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4907-L4937)

```diff
- 
-       function Cp(ZZ, fZ, QZ, aZ) {
-         const sZ = Bf(),
-           GZ = aZ ? new Map : void 0,
-           pZ = new Map,
-           yZ = Za(fZ);
-         return function(fZ, aZ, rZ, NZ) {
-           const gZ = yZ(fZ);
-           1 === sZ.add(gZ, aZ).length && GZ && GZ.set(gZ, QZ(fZ) || sp);
-           const IZ = lp(gZ) || ".",
-             CZ = pZ.get(IZ) || function(fZ, aZ, rZ) {
-               const NZ = ZZ(fZ, 1, ((ZZ, aZ) => {
-                 if (!pQ(aZ)) return;
-                 const pZ = py(aZ, fZ),
-                   rZ = yZ(pZ),
-                   NZ = pZ && sZ.get(rZ);
- ... (15 more removed lines; see GitHub link above)
+     }
+     class YC {
+       constructor(kk, ek, Ck) {
+         this.view = kk, this.state = ek, this.transactions = Ck, this.flags = 0, this.startState = kk.state, this.changes = Xk.ChangeSet.empty(this.startState.doc.length);
+         for (let Xk of Ck) this.changes = this.changes.compose(Xk.changes);
+         let Sk = [];
+         this.changes.iterChangedRanges(((kk, ek, Ck, Xk) => Sk.push(new VC(kk, ek, Ck, Xk)))), this.changedRanges = Sk
+       }
+       static create(kk, ek, Ck) {
+         return new YC(kk, ek, Ck)
+       }
+       get viewportChanged() {
+         return (4 & this.flags) > 0
+       }
+       get viewportMoved() {
+         return (8 & this.flags) > 0
+ ... (61 more added lines; see GitHub link above)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4939` → after: `L7257-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7257-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7257-L7261) · [Before (L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4939)

```diff
-           }
+             for (let Ck in ek) {
+               let Xk = ek[Ck];
+               "style" == Ck ? kk.style.cssText = Xk : kk.getAttribute(Ck) != Xk && kk.setAttribute(Ck, Xk)
+             }
+           }(this.dom, kk)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4942-L4956` → after: `L7264-L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7264-L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7264-L7283) · [Before (L4942-L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4942-L4956)

```diff
- 
-       function Kp(ZZ, fZ, QZ, aZ, sZ) {
-         const GZ = Za(fZ)(QZ),
-           pZ = ZZ.get(GZ);
-         return pZ ? pZ.callbacks.push(aZ) : ZZ.set(GZ, {
-           watcher: sZ(((fZ, QZ, aZ) => {
-             var sZ;
-             return null == (sZ = ZZ.get(GZ)) ? void 0 : sZ.callbacks.slice().forEach((ZZ => ZZ(fZ, QZ, aZ)))
-           })),
-           callbacks: [aZ]
-         }), {
-           close: () => {
-             const fZ = ZZ.get(GZ);
-             fZ && xQ(fZ.callbacks, aZ) && !fZ.callbacks.length && (ZZ.delete(GZ), Rm(fZ))
-           }
+       toString() {
+         return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
+       }
+       destroy() {
+         this.parent = null
+       }
+       setDOM(kk) {
+         this.dom = kk, kk.cmTile = this
+       }
+       get posAtStart() {
+         return this.parent ? this.parent.posBefore(this) : 0
+       }
+       get posAtEnd() {
+         return this.posAtStart + this.length
+       }
+       posBefore(kk) {
+ ... (4 more added lines; see GitHub link above)
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4959-L4963` → after: `L7287-L7288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7287-L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7287-L7288) · [Before (L4959-L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4959-L4963)

```diff
- 
-       function vp(ZZ, fZ) {
-         const QZ = ZZ.mtime.getTime(),
-           aZ = fZ.getTime();
-         return QZ !== aZ && (ZZ.mtime = fZ, ZZ.callback(ZZ.fileName, qp(QZ, aZ), fZ), !0)
+       posAfter(kk) {
+         return this.posBefore(kk) + kk.length
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4965-L4967` → after: `L7290-L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7290-L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7290-L7291) · [Before (L4965-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4965-L4967)

```diff
- 
-       function qp(ZZ, fZ) {
-         return 0 === ZZ ? 0 : 0 === fZ ? 2 : 1
+       covers(kk) {
+         return !0
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4969-L4973` → after: `L7293-L7294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7293-L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7293-L7294) · [Before (L4969-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4969-L4973)

```diff
-       var zp = ["/node_modules/.", "/.git", "/.#"],
-         hp = gQ;
- 
-       function op(ZZ) {
-         return hp(ZZ)
+       coordsIn(kk, ek) {
+         return null
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4975-L4977` → after: `L7296-L7299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7296-L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7296-L7299) · [Before (L4975-L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4975-L4977)

```diff
- 
-       function np(ZZ) {
-         hp = ZZ
+       domPosFor(kk, ek) {
+         let Ck = Hk(this.dom),
+           Xk = this.length ? kk > 0 : ek > 0;
+         return new Ge(this.parent.dom, Ck + (Xk ? 1 : 0), 0 == kk || kk == this.length)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4979-L5000` → after: `L7301-L7368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7301-L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7301-L7368) · [Before (L4979-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4979-L5000)

```diff
- 
-       function Jp(ZZ) {
-         let {
-           watchDirectory: fZ,
-           useCaseSensitiveFileNames: QZ,
-           getCurrentDirectory: aZ,
-           getAccessibleSortedChildDirectories: sZ,
-           fileSystemEntryExists: GZ,
-           realpath: pZ,
-           setTimeout: yZ,
-           clearTimeout: rZ
-         } = ZZ;
-         const gZ = new Map,
-           IZ = Bf(),
-           CZ = new Map;
-         let KZ;
- ... (6 more removed lines; see GitHub link above)
+       markDirty(kk) {
+         this.flags &= -3, kk && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
+       }
+       get overrideDOMText() {
+         return null
+       }
+       get root() {
+         for (let kk = this; kk; kk = kk.parent)
+           if (kk instanceof JC) return kk;
+         return null
+       }
+       static get(kk) {
+         return kk.cmTile
+       }
+     }
+     class KC extends uC {
+ ... (52 more added lines; see GitHub link above)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5002-L5035` → after: `L7370-L7386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7370-L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7370-L7386) · [Before (L5002-L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5002-L5035)

```diff
-           vZ ? vZ.refCount++ : (vZ = {
-             watcher: fZ(ZZ, (fZ => {
-               var aZ;
-               cZ(fZ, QZ) || ((null == QZ ? void 0 : QZ.synchronousWatchDirectory) ? ((null == (aZ = gZ.get(pZ)) ? void 0 : aZ.targetWatcher) || zZ(ZZ, pZ, fZ), JZ(ZZ, pZ, QZ)) : function(ZZ, fZ, QZ, aZ) {
-                 const sZ = gZ.get(fZ);
-                 if (sZ && GZ(ZZ, 1)) return void
-                 function(ZZ, fZ, QZ, aZ) {
-                   const sZ = CZ.get(fZ);
-                   sZ ? sZ.fileNames.push(QZ) : CZ.set(fZ, {
-                     dirName: ZZ,
-                     options: aZ,
-                     fileNames: [QZ]
-                   });
-                   KZ && (rZ(KZ), KZ = void 0);
-                   KZ = yZ(hZ, 1e3, "timerToUpdateChildWatches")
-                 }(ZZ, fZ, QZ, aZ);
- ... (18 more removed lines; see GitHub link above)
+           if (ek && this.owns(ek)) return ek;
+           kk = kk.parentNode
+         }
+       }
+       blockTiles(kk) {
+         for (let ek = [], Ck = this, Xk = 0, Sk = 0;;)
+           if (Xk == Ck.children.length) {
+             if (!ek.length) return;
+             Ck = Ck.parent, Ck.breakAfter && Sk++, Xk = ek.pop()
+           } else {
+             let Tk = Ck.children[Xk++];
+             if (Tk instanceof PC) ek.push(Xk), Ck = Tk, Xk = 0;
+             else {
+               let ek = Sk + Tk.length,
+                 Ck = kk(Tk, Sk);
+               if (void 0 !== Ck) return Ck;
+ ... (1 more added lines; see GitHub link above)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5039-L5059` → after: `L7409-L7483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7409-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7409-L7483) · [Before (L5039-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5039-L5059)

```diff
- 
-         function zZ(ZZ, fZ, QZ, aZ) {
-           var sZ, GZ;
-           let pZ, yZ;
-           pQ(QZ) ? pZ = QZ : yZ = QZ, IZ.forEach(((ZZ, QZ) => {
-             if ((!yZ || !0 !== yZ.get(QZ)) && (QZ === fZ || sa(fZ, QZ) && fZ[QZ.length] === Mp))
-               if (yZ)
-                 if (aZ) {
-                   const ZZ = yZ.get(QZ);
-                   ZZ ? ZZ.push(...aZ) : yZ.set(QZ, aZ.slice())
-                 } else yZ.set(QZ, !0);
-             else ZZ.forEach((ZZ => {
-               let {
-                 callback: fZ
-               } = ZZ;
-               return fZ(pZ)
- ... (5 more removed lines; see GitHub link above)
+       }
+     }
+     class PC extends KC {
+       constructor(kk, ek) {
+         super(kk), this.wrapper = ek
+       }
+       isBlock() {
+         return !0
+       }
+       covers(kk) {
+         return !!this.children.length && (kk < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
+       }
+       get domAttrs() {
+         return this.wrapper.attributes
+       }
+       static of (kk, ek) {
+ ... (59 more added lines; see GitHub link above)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5062-L5102` → after: `L7489-L7562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7489-L7562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7489-L7562) · [Before (L5062-L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5062-L5102)

```diff
-         function hZ() {
-           var ZZ;
-           KZ = void 0, op(`sysLog:: onTimerToUpdateChildWatches:: ${CZ.size}`);
-           const fZ = Ba(),
-             QZ = new Map;
-           for (; !KZ && CZ.size;) {
-             const fZ = CZ.entries().next();
-             oa.assert(!fZ.done);
-             const {
-               value: [aZ, {
-                 dirName: sZ,
-                 options: GZ,
-                 fileNames: pZ
-               }]
-             } = fZ;
-             CZ.delete(aZ);
- ... (25 more removed lines; see GitHub link above)
+     function cC(kk, ek) {
+       let Ck = kk.coordsIn(0, 1),
+         Xk = ek.coordsIn(0, 1);
+       return Ck && Xk && Xk.top < Ck.bottom
+     }
+     class AC extends KC {
+       constructor(kk, ek) {
+         super(kk), this.mark = ek
+       }
+       get domAttrs() {
+         return this.mark.attrs
+       }
+       static of (kk, ek) {
+         let Ck = new AC(ek || document.createElement(kk.tagName), kk);
+         return ek || (Ck.flags |= 4), Ck
+       }
+ ... (58 more added lines; see GitHub link above)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5104-L5118` → after: `L7564-L7633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7564-L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7564-L7633) · [Before (L5104-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5104-L5118)

```diff
- 
-         function JZ(ZZ, fZ, QZ) {
-           const aZ = gZ.get(fZ);
-           if (!aZ) return !1;
-           const yZ = yy(pZ(ZZ));
-           let rZ, IZ;
-           return 0 === vZ(yZ, ZZ) ? rZ = Ka(GZ(ZZ, 1) ? VZ(sZ(ZZ), (fZ => {
-             const aZ = py(fZ, ZZ);
-             return cZ(aZ, QZ) || 0 !== vZ(aZ, yy(pZ(aZ))) ? void 0 : aZ
-           })) : NZ, aZ.childWatches, ((ZZ, fZ) => vZ(ZZ, fZ.dirName)), (function(ZZ) {
-             CZ(qZ(ZZ, QZ))
-           }), pb, CZ) : aZ.targetWatcher && 0 === vZ(yZ, aZ.targetWatcher.dirName) ? (rZ = !1, oa.assert(aZ.childWatches === NZ)) : (nZ(aZ), aZ.targetWatcher = qZ(yZ, QZ, void 0, ZZ), aZ.childWatches.forEach(pb), rZ = !0), aZ.childWatches = IZ || NZ, rZ;
- 
-           function CZ(ZZ) {
-             (IZ || (IZ = [])).push(ZZ)
+       }
+       get overrideDOMText() {
+         if (!this.length) return Xk.F.empty;
+         let {
+           root: kk
+         } = this;
+         if (!kk) return Xk.F.empty;
+         let ek = this.posAtStart;
+         return kk.view.state.doc.slice(ek, ek + this.length)
+       }
+       destroy() {
+         super.destroy(), this.widget.destroy(this.dom)
+       }
+       static of (kk, ek, Ck, Xk, Sk) {
+         return Sk || (Sk = kk.toDOM(ek), kk.editable || (Sk.contentEditable = "false")), new UC(Sk, Ck, kk, Xk)
+       }
+ ... (54 more added lines; see GitHub link above)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5121-L5126` → after: `L7636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7636) · [Before (L5121-L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5121-L5126)

```diff
- 
-         function cZ(ZZ, fZ) {
-           return mZ(zp, (fZ => function(ZZ, fZ) {
-             return !!ZZ.includes(fZ) || !QZ && uZ(ZZ).includes(fZ)
-           }(ZZ, fZ))) || bp(ZZ, fZ, QZ, aZ)
-         }
+         return this.tile = Xk, this.index = Sk, this.beforeBreak = Tk, this
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5128-L5131` → after: `L7638-L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7638-L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7638-L7639) · [Before (L5128-L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5128-L5131)

```diff
-       var cp = (ZZ => (ZZ[ZZ.File = 0] = "File", ZZ[ZZ.Directory = 1] = "Directory", ZZ))(cp || {});
- 
-       function bp(ZZ, fZ, QZ, aZ) {
-         return ((null == fZ ? void 0 : fZ.excludeDirectories) || (null == fZ ? void 0 : fZ.excludeFiles)) && (XV(ZZ, null == fZ ? void 0 : fZ.excludeFiles, QZ, aZ()) || XV(ZZ, null == fZ ? void 0 : fZ.excludeDirectories, QZ, aZ()))
+       get root() {
+         return this.parents.length ? this.parents[0].tile : this.tile
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5133-L5138` → after: `L7641-L7675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7641-L7675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7641-L7675) · [Before (L5133-L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5133-L5138)

```diff
- 
-       function Ap(ZZ, fZ, QZ, aZ, sZ) {
-         return (GZ, pZ) => {
-           if ("rename" === GZ) {
-             const GZ = pZ ? yy(ay(ZZ, pZ)) : ZZ;
-             pZ && bp(GZ, QZ, aZ, sZ) || fZ(GZ)
+     }
+     class pC {
+       constructor(kk, ek, Ck, Xk) {
+         this.from = kk, this.to = ek, this.wrapper = Ck, this.rank = Xk
+       }
+     }
+     class nC {
+       constructor(kk, ek, Ck) {
+         this.cache = kk, this.root = ek, this.blockWrappers = Ck, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
+       }
+       addText(kk, ek, Ck, Xk) {
+         var Sk;
+         this.flushBuffer();
+         let Tk = this.ensureMarks(ek, Ck),
+           wk = Tk.lastChild;
+         if (wk && wk.isText() && !(8 & wk.flags) && wk.length + kk.length < 512) {
+ ... (19 more added lines; see GitHub link above)
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5142-L5181` → after: `L7684-L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7684-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7684-L7725) · [Before (L5142-L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5142-L5181)

```diff
- 
-       function Wp(ZZ) {
-         let {
-           pollingWatchFileWorker: fZ,
-           getModifiedTime: QZ,
-           setTimeout: aZ,
-           clearTimeout: sZ,
-           fsWatchWorker: GZ,
-           fileSystemEntryExists: pZ,
-           useCaseSensitiveFileNames: yZ,
-           getCurrentDirectory: rZ,
-           fsSupportsRecursiveFsWatch: NZ,
-           getAccessibleSortedChildDirectories: gZ,
-           realpath: IZ,
-           tscWatchFile: CZ,
-           useNonPollingWatchers: KZ,
- ... (24 more removed lines; see GitHub link above)
+       addInlineWidget(kk, ek, Ck) {
+         let Xk = this.afterWidget && 48 & kk.flags && (48 & this.afterWidget.flags) == (48 & kk.flags);
+         Xk || this.flushBuffer();
+         let Sk = this.ensureMarks(ek, Ck);
+         Xk || 16 & kk.flags || Sk.append(this.getBuffer(1)), Sk.append(kk), this.pos += kk.length, this.afterWidget = kk
+       }
+       addMark(kk, ek, Ck) {
+         this.flushBuffer(), this.ensureMarks(ek, Ck).append(kk), this.pos += kk.length, this.afterWidget = null
+       }
+       addBlockWidget(kk) {
+         this.getBlockPos().append(kk), this.pos += kk.length, this.lastBlock = kk, this.endLine()
+       }
+       continueWidget(kk) {
+         (this.afterWidget || this.lastBlock).length += kk, this.pos += kk
+       }
+       addLineStart(kk, ek) {
+ ... (26 more added lines; see GitHub link above)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5183-L5228` → after: `L7727-L7757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7727-L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7727-L7757) · [Before (L5183-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5183-L5228)

```diff
-         };
- 
-         function SZ(ZZ, fZ, aZ, sZ) {
-           sZ = function(ZZ, fZ) {
-             if (ZZ && void 0 !== ZZ.watchFile) return ZZ;
-             switch (CZ) {
-               case "PriorityPollingInterval":
-                 return {
-                   watchFile: 1
-                 };
-               case "DynamicPriorityPolling":
-                 return {
-                   watchFile: 2
-                 };
-               case "UseFsEvents":
-                 return MZ(4, 1, ZZ);
- ... (30 more removed lines; see GitHub link above)
+         }
+         return Xk
+       }
+       endLine() {
+         if (this.curLine) {
+           this.flushBuffer();
+           let kk = this.curLine.lastChild;
+           kk && bC(this.curLine, !1) && ("BR" == kk.dom.nodeName || !kk.isWidget() || lk.ios && bC(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(LC, 0, 32) || new UC(LC.toDOM(), 0, LC, 32)), this.curLine = this.afterWidget = null
+         }
+       }
+       updateBlockWrappers() {
+         this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
+         for (let kk = this.wrappers.length - 1; kk >= 0; kk--) this.wrappers[kk].to < this.pos && this.wrappers.splice(kk, 1);
+         for (let kk = this.blockWrappers; kk.value && kk.from <= this.pos; kk.next())
+           if (kk.to >= this.pos) {
+             let ek = new pC(kk.from, kk.to, kk.value, kk.rank),
+ ... (15 more added lines; see GitHub link above)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5231-L5236` → after: `L7760-L7818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7760-L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7760-L7818) · [Before (L5231-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5231-L5236)

```diff
- 
-         function LZ() {
-           return JZ || (JZ = Ip({
-             getModifiedTime: QZ,
-             setTimeout: aZ
-           }))
+         return ek
+       }
+       blockPosCovered() {
+         let kk = this.lastBlock;
+         return null != kk && !kk.breakAfter && (!kk.isWidget() || (160 & kk.flags) > 0)
+       }
+       getBuffer(kk) {
+         let ek = 2 | (kk < 0 ? 16 : 32),
+           Ck = this.cache.find(RC, void 0, 1);
+         return Ck && (Ck.flags = ek), Ck || new RC(ek)
+       }
+       flushBuffer() {
+         !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
+       }
+     }
+     class fC {
+ ... (43 more added lines; see GitHub link above)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5238-L5261` → after: `L7820-L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7820-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7820-L7828) · [Before (L5238-L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5238-L5261)

```diff
- 
-         function eZ() {
-           return cZ || (cZ = function(ZZ) {
-             const fZ = [];
-             let QZ, aZ = 0;
-             return function(QZ, aZ) {
-               const sZ = {
-                 fileName: QZ,
-                 callback: aZ,
-                 mtime: Gp(ZZ, QZ)
-               };
-               return fZ.push(sZ), GZ(), {
-                 close: () => {
-                   sZ.isClosed = !0, BQ(fZ, sZ)
-                 }
-               }
- ... (8 more removed lines; see GitHub link above)
+         return null
+       }
+       findWidget(kk, ek, Ck) {
+         let Xk = this.buckets[0];
+         if (Xk.length)
+           for (let Sk = 0, Tk = 0;; Sk++) {
+             if (Sk == Xk.length) {
+               if (Tk) return null;
+               Tk = 1, Sk = 0
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5263-L5273` → after: `L7830-L7831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7830-L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7830-L7831) · [Before (L5263-L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5263-L5273)

```diff
-           }({
-             getModifiedTime: QZ,
-             setTimeout: aZ
-           }))
-         }
- 
-         function MZ(ZZ, fZ, QZ) {
-           const aZ = null == QZ ? void 0 : QZ.fallbackPolling;
-           return {
-             watchFile: ZZ,
-             fallbackPolling: void 0 === aZ ? fZ : aZ
+             let wk = Xk[Sk];
+             if (!this.reused.has(wk) && (0 == Tk ? wk.widget.compare(kk) : wk.widget.constructor == kk.constructor && kk.updateDOM(wk.dom, this.view, wk.widget))) return Xk.splice(Sk, 1), Sk < this.index[0] && this.index[0]--, wk.widget == kk && wk.length == ek && (497 & wk.flags … [truncated]
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5276-L5308` → after: `L7855-L7863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7855-L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7855-L7863) · [Before (L5276-L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5276-L5308)

```diff
- 
-         function XZ(ZZ, fZ, QZ, aZ) {
-           oa.assert(!QZ);
-           const sZ = function(ZZ) {
-               if (ZZ && void 0 !== ZZ.watchDirectory) return ZZ;
-               switch (vZ) {
-                 case "RecursiveDirectoryUsingFsWatchFile":
-                   return {
-                     watchDirectory: 1
-                   };
-                 case "RecursiveDirectoryUsingDynamicPriorityPolling":
-                   return {
-                     watchDirectory: 2
-                   };
-                 default:
-                   const fZ = null == ZZ ? void 0 : ZZ.fallbackPolling;
- ... (17 more removed lines; see GitHub link above)
+       }
+       run(kk, ek) {
+         let Ck = ek && this.getCompositionContext(ek.text);
+         for (let Xk = 0, Sk = 0, Tk = 0;;) {
+           let wk = Tk < kk.length ? kk[Tk++] : null,
+             ik = wk ? wk.fromA : this.old.root.length;
+           if (ik > Xk) {
+             let kk = ik - Xk;
+             this.preserve(kk, !Tk, !wk), Xk = ik, Sk += kk
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5311-L5340` → after: `L7868-L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7868-L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7868-L7875) · [Before (L5311-L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5311-L5340)

```diff
- 
-         function dZ(ZZ, QZ, aZ, sZ) {
-           return Kp(hZ, yZ, ZZ, QZ, (QZ => fZ(ZZ, QZ, aZ, sZ)))
-         }
- 
-         function EZ(ZZ, fZ, aZ, sZ, rZ, NZ) {
-           return Kp(sZ ? nZ : oZ, yZ, ZZ, aZ, (aZ => function(ZZ, fZ, aZ, sZ, yZ, rZ) {
-             let NZ, gZ;
-             uZ && (NZ = ZZ.substring(ZZ.lastIndexOf(Mp)), gZ = NZ.slice(Mp.length));
-             let IZ = pZ(ZZ, fZ) ? KZ() : oZ();
-             return {
-               close: () => {
-                 IZ && (IZ.close(), IZ = void 0)
-               }
-             };
- 
- ... (14 more removed lines; see GitHub link above)
+         return this.builder.curLine && this.builder.endLine(), this.builder.root
+       }
+       preserve(kk, ek, Ck) {
+         let Xk = function(kk) {
+             let ek = [];
+             for (let Ck = kk.parents.length; Ck > 1; Ck--) {
+               let Xk = Ck == kk.parents.length ? kk.tile : kk.parents[Ck].tile;
+               Xk instanceof AC && ek.push(Xk.mark)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5342-L5345` → after: `L7877-L7883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7877-L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7877-L7883) · [Before (L5342-L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5342-L5345)

```diff
- 
-             function vZ(fZ, sZ) {
-               let GZ;
-               if (sZ && TQ(sZ, "~") && (GZ = sZ, sZ = sZ.slice(0, sZ.length - 1)), "rename" !== fZ || sZ && sZ !== gZ && !TQ(sZ, NZ)) GZ && aZ(fZ, GZ), aZ(fZ, sZ);
+             return ek
+           }(this.old),
+           Sk = this.openMarks;
+         this.old.advance(kk, Ck ? 1 : -1, {
+           skip: (kk, ek, Ck) => {
+             if (kk.isWidget())
+               if (this.openWidget) this.builder.continueWidget(Ck - ek);
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5347-L5348` → after: `L7885-L7886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7885-L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7885-L7886) · [Before (L5347-L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5347-L5348)

```diff
-                 const pZ = QZ(ZZ) || sp;
-                 GZ && aZ(fZ, GZ, pZ), aZ(fZ, sZ, pZ), uZ ? CZ(pZ === sp ? oZ : KZ) : pZ === sp && CZ(oZ)
+                 let Tk = Ck > 0 || ek < kk.length ? UC.of(kk.widget, this.view, Ck - ek, 496 & kk.flags, this.cache.maybeReuse(kk)) : this.cache.reuse(kk);
+                 256 & Tk.flags ? (Tk.flags &= -2, this.builder.addBlockWidget(Tk)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Tk, Xk, Sk), Sk = Xk.length)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5351-L5361` → after: `L7895-L7948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7895-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7895-L7948) · [Before (L5351-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5351-L5361)

```diff
- 
-             function hZ() {
-               return SZ(ZZ, function(ZZ) {
-                 return (fZ, QZ, aZ) => ZZ(1 === QZ ? "change" : "rename", "", aZ)
-               }(aZ), yZ, rZ)
-             }
- 
-             function oZ() {
-               return SZ(ZZ, ((fZ, sZ, GZ) => {
-                 0 === sZ && (GZ || (GZ = QZ(ZZ) || sp), GZ !== sp && (aZ("rename", "", GZ), CZ(KZ)))
-               }), yZ, rZ)
+             this.openWidget = !1
+           },
+           enter: kk => {
+             kk.isLine() ? this.builder.addLineStart(kk.attrs, this.cache.maybeReuse(kk)) : (this.cache.add(kk), kk instanceof AC && Xk.unshift(kk.mark)), this.openWidget = !1
+           },
+           leave: kk => {
+             kk.isLine() ? Xk.length && (Xk.length = Sk = 0) : kk instanceof AC && (Xk.shift(), Sk = Math.min(Sk, Xk.length))
+           },
+           break: () => {
+             this.builder.addBreak(), this.openWidget = !1
+           }
+         }), this.text.skip(kk)
+       }
+       emit(kk, ek) {
+         let Ck = null,
+           Sk = this.builder,
+ ... (38 more added lines; see GitHub link above)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5363` → after: `L7950-L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7950-L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7950-L7966) · [Before (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5363)

```diff
-           }(ZZ, fZ, aZ, sZ, rZ, NZ)))
+           });
+         Sk.addLineStartIfNotCovered(Ck), this.openWidget = wk > Tk, this.openMarks = wk
+       }
+       forward(kk, ek) {
+         let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         ek - kk <= 10 ? this.old.advance(ek - kk, Ck, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(ek - kk - 10, -1), this.old.advance(5, Ck, this.reuseWalker))
+       }
+       getCompositionContext(kk) {
+         let ek = [],
+           Ck = null;
+         for (let Xk = kk.parentNode;; Xk = Xk.parentNode) {
+           let kk = uC.get(Xk);
+           if (Xk == this.view.contentDOM) break;
+           kk instanceof AC ? ek.push(kk) : (null === kk || void 0 === kk ? void 0 : kk.isLine()) ? Ck = kk : kk instanceof PC || ("DIV" != Xk.nodeName || Ck || Xk == this.view.contentDOM ? Ck || ek.push(AC.of(new Mk({
+             tagName: Xk.nodeName.toLowerCase(),
+             attributes: ak(Xk)
+ ... (1 more added lines; see GitHub link above)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5365-L5370` → after: `L7968-L7970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7968-L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7968-L7970) · [Before (L5365-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5365-L5370)

```diff
- 
-         function tZ(ZZ, fZ, aZ) {
-           let sZ = QZ(ZZ) || sp;
-           return GZ(ZZ, fZ, ((fZ, GZ, pZ) => {
-             "change" === fZ && (pZ || (pZ = QZ(ZZ) || sp), pZ.getTime() === sZ.getTime()) || (sZ = pZ || QZ(ZZ) || sp, aZ(fZ, GZ, sZ))
-           }))
+         return {
+           line: Ck,
+           marks: ek
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5374-L5376` → after: `L7975-L8005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7975-L8005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L7975-L8005) · [Before (L5374-L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5374-L5376)

```diff
-       function Sp(ZZ) {
-         const fZ = ZZ.writeFile;
-         ZZ.writeFile = (QZ, aZ, sZ) => ZJ(QZ, aZ, !!sZ, ((QZ, aZ, sZ) => fZ.call(ZZ, QZ, aZ, sZ)), (fZ => ZZ.createDirectory(fZ)), (fZ => ZZ.directoryExists(fZ)))
+     function bC(kk, ek) {
+       let Ck = kk => {
+         for (let Xk of kk.children)
+           if ((ek ? Xk.isText() : Xk.length) || Ck(Xk)) return !0;
+         return !1
+       };
+       return Ck(kk)
+     }
+     const rC = {
+       class: "cm-line"
+     };
+ 
+     function MC(kk) {
+       let ek = uC.get(kk);
+       return ek && ek.setDOM(kk.cloneNode()), kk
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5378-L5389` → after: `L8007-L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8007-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8007-L8055) · [Before (L5378-L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5378-L5389)

```diff
-       var Lp = (() => {
-         let ZZ;
-         return ha() && (ZZ = function() {
-           const ZZ = /^native |^\([^)]+\)$|^(?:internal[\\/]|[\w\s]+(?:\.js)?$)/,
-             fZ = QZ(55216),
-             sZ = QZ(55220),
-             GZ = QZ(55222);
-           let pZ, yZ;
-           try {
-             pZ = QZ(55230)
-           } catch {
-             pZ = void 0
+     }
+     jC.inline = new jC("span"), jC.block = new jC("div");
+     const LC = new class extends qk {
+       toDOM() {
+         return document.createElement("br")
+       }
+       get isHidden() {
+         return !0
+       }
+       get editable() {
+         return !0
+       }
+     };
+     class zC {
+       constructor(kk) {
+         this.view = kk, this.xe = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = rk.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidth … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5391-L5640` → after: `L8057-L8142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8057-L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8057-L8142) · [Before (L5391-L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5391-L5640)

```diff
-           let rZ = "./profile.cpuprofile";
-           const NZ = "darwin" === process.platform,
-             gZ = "linux" === process.platform || NZ,
-             IZ = {
-               throwIfNoEntry: !1
-             },
-             CZ = GZ.platform(),
-             KZ = function() {
-               return "win32" !== CZ && "win64" !== CZ && !SZ((ZZ = aZ, ZZ.replace(/\w/g, (ZZ => {
-                 const fZ = ZZ.toUpperCase();
-                 return ZZ === fZ ? ZZ.toLowerCase() : fZ
-               }))));
-               var ZZ
-             }(),
-             vZ = fZ.realpathSync.native ? "win32" === process.platform ? function(ZZ) {
-               return ZZ.length < 260 ? fZ.realpathSync.native(ZZ) : fZ.realpathSync(ZZ)
- ... (234 more removed lines; see GitHub link above)
+         }(this.view, kk.changes, Sk) : null;
+         if (this.domChanged = null, this.hasComposition) {
+           let {
+             from: ek,
+             to: Xk
+           } = this.hasComposition;
+           Ck = new VC(ek, Xk, kk.changes.mapPos(ek, -1), kk.changes.mapPos(Xk, 1)).addToSet(Ck.slice())
+         }
+         this.hasComposition = Tk ? {
+           from: Tk.range.fromB,
+           to: Tk.range.toB
+         } : null, (lk.ie || lk.chrome) && !Tk && kk && kk.state.doc.lines != kk.startState.doc.lines && (this.forceSelection = !0);
+         let wk = this.xe,
+           ik = this.blockWrappers;
+         this.updateDeco();
+         let Gk = function(kk, ek, Ck) {
+ ... (70 more added lines; see GitHub link above)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5643-L5646` → after: `L8145-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8145-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8145-L8147) · [Before (L5643-L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5643-L5646)

```diff
-             };
-           return nZ;
- 
-           function JZ(ZZ) {
+               kk.collapse(wk.node, wk.offset), null != Gk.bidiLevel && void 0 !== kk.caretBidiLevel && (kk.caretBidiLevel = Gk.bidiLevel)
+             } else if (kk.extend) {
+             kk.collapse(wk.node, wk.offset);
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5648-L5650` → after: `L8149-L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8149-L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8149-L8196) · [Before (L5648-L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5648-L5650)

```diff
-               return fZ.statSync(ZZ, IZ)
-             } catch {
-               return
+               kk.extend(ik.node, ik.offset)
+             } catch (Vk) {}
+           } else {
+             let ek = document.createRange();
+             Gk.anchor > Gk.head && ([wk, ik] = [ik, wk]), ek.setEnd(ik.node, ik.offset), ek.setStart(wk.node, wk.offset), kk.removeAllRanges(), kk.addRange(ek)
+           } else;
+           var Xk, Tk;
+           Sk && this.view.root.activeElement == ek && (ek.blur(), Ck && Ck.focus())
+         })), this.view.observer.setSelectionRange(wk, ik)), this.impreciseAnchor = wk.precise ? null : new Ge(Yk.anchorNode, Yk.anchorOffset), this.impreciseHead = ik.precise ? null : new Ge(Yk.focusNode, Yk.focusOffset)
+       }
+       suppressWidgetCursorChange(kk, ek) {
+         return this.hasComposition && ek.empty && Wk(kk.focusNode, kk.focusOffset, kk.anchorNode, kk.anchorOffset) && this.posFromDOM(kk.focusNode, kk.focusOffset) == ek.head
+       }
+       enforceCursorAssoc() {
+         if (this.hasComposition) return;
+         let {
+ ... (32 more added lines; see GitHub link above)
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5653-L5684` → after: `L8200-L8206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8200-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8200-L8206) · [Before (L5653-L5684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5653-L5684)

```diff
- 
-           function cZ(QZ) {
-             if (yZ && "stopping" !== yZ) {
-               const aZ = yZ;
-               return yZ.post("Profiler.stop", ((GZ, pZ) => {
-                 let {
-                   profile: NZ
-                 } = pZ;
-                 var gZ;
-                 if (!GZ) {
-                   (null == (gZ = JZ(rZ)) ? void 0 : gZ.isDirectory()) && (rZ = sZ.join(rZ, `${(new Date).toISOString().replace(/:/g,"-")}+P${process.pid}.cpuprofile`));
-                   try {
-                     fZ.mkdirSync(sZ.dirname(rZ), {
-                       recursive: !0
-                     })
-                   } catch {}
- ... (16 more removed lines; see GitHub link above)
+           if (Sk == Ck.dom.firstChild) return Xk;
+           for (; Sk && !uC.get(Sk);) Sk = Sk.nextSibling;
+           if (!Sk) return Xk + Ck.length;
+           for (let kk = 0, ek = Xk;; kk++) {
+             let Xk = Ck.children[kk];
+             if (Xk.dom == Sk) return ek;
+             ek += Xk.length + Xk.breakAfter
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5686-L5701` → after: `L8208-L8256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8208-L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8208-L8256) · [Before (L5686-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5686-L5701)

```diff
- 
-           function bZ(ZZ) {
-             try {
-               const QZ = fZ.readdirSync(ZZ || ".", {
-                   withFileTypes: !0
-                 }),
-                 aZ = [],
-                 sZ = [];
-               for (const fZ of QZ) {
-                 const QZ = "string" === typeof fZ ? fZ : fZ.name;
-                 if ("." === QZ || ".." === QZ) continue;
-                 let GZ;
-                 if ("string" === typeof fZ || fZ.isSymbolicLink()) {
-                   if (GZ = JZ(ay(ZZ, QZ)), !GZ) continue
-                 } else GZ = fZ;
-                 GZ.isFile() ? aZ.push(QZ) : GZ.isDirectory() && sZ.push(QZ)
+         }
+       }
+       domAtPos(kk, ek) {
+         let {
+           tile: Ck,
+           offset: Xk
+         } = this.tile.resolveBlock(kk, ek);
+         return Ck.isWidget() ? Ck.domPosFor(kk, ek) : Ck.domIn(Xk, ek)
+       }
+       inlineDOMNearPos(kk, ek) {
+         let Ck, Xk, Sk = -1,
+           Tk = !1,
+           wk = -1,
+           ik = !1;
+         return this.tile.blockTiles(((ek, Gk) => {
+           if (ek.isWidget()) {
+ ... (33 more added lines; see GitHub link above)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5703-L5705` → after: `L8258-L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8258-L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8258-L8265) · [Before (L5703-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5703-L5705)

```diff
-               return aZ.sort(), sZ.sort(), {
-                 files: aZ,
-                 directories: sZ
+               if ((Ck -= Xk.length) < 0) break
+             } else if (ek.isText() && Ck < ek.length) {
+               let kk = (0, Xk.W)(ek.text, Ck);
+               if (kk == Ck) return null;
+               let Sk = Se(ek.dom, Ck, kk).getClientRects();
+               for (let ek = 0; ek < Sk.length; ek++) {
+                 let kk = Sk[ek];
+                 if (ek == Sk.length - 1 || kk.top < kk.bottom && kk.left < kk.right) return kk
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5707-L5708` → after: `L8267-L8299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8267-L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8267-L8299) · [Before (L5707-L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5707-L5708)

```diff
-             } catch {
-               return KS
+             } return null
+         }(ek, Ck)
+       }
+       measureVisibleLineHeights(kk) {
+         let ek = [],
+           {
+             from: Ck,
+             to: Xk
+           } = kk,
+           Sk = this.view.contentDOM.clientWidth,
+           Tk = Sk > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
+           wk = -1,
+           ik = this.view.textDirection == Ve.LTR,
+           Gk = 0,
+           Vk = (kk, Yk, dk) => {
+             for (let uk = 0; uk < kk.children.length && !(Yk > Xk); uk++) {
+ ... (17 more added lines; see GitHub link above)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5710-L5721` → after: `L8301-L8318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8301-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8301-L8318) · [Before (L5710-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5710-L5721)

```diff
-           }
- 
-           function WZ(ZZ, fZ) {
-             const QZ = JZ(ZZ);
-             if (!QZ) return !1;
-             switch (fZ) {
-               case 0:
-                 return QZ.isFile();
-               case 1:
-                 return QZ.isDirectory();
-               default:
-                 return !1
+           };
+         return Vk(this.tile, 0, null), ek
+       }
+       textDirectionAt(kk) {
+         let {
+           tile: ek
+         } = this.tile.resolveBlock(kk, 1);
+         return "rtl" == getComputedStyle(ek.dom).direction ? Ve.RTL : Ve.LTR
+       }
+       measureTextSize() {
+         let kk = this.tile.blockTiles((kk => {
+           if (kk.isLine() && kk.children.length && kk.length <= 20) {
+             let ek, Ck = 0;
+             for (let Xk of kk.children) {
+               if (!Xk.isText() || /[^ -~]/.test(Xk.text)) return;
+               let kk = tk(Xk.dom);
+ ... (2 more added lines; see GitHub link above)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5723-L5733` → after: `L8320-L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8320-L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8320-L8323) · [Before (L5723-L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5723-L5733)

```diff
-           }
- 
-           function SZ(ZZ) {
-             return WZ(ZZ, 0)
-           }
- 
-           function LZ(ZZ) {
-             try {
-               return vZ(ZZ)
-             } catch {
-               return ZZ
+             if (Ck) return {
+               lineHeight: kk.dom.getBoundingClientRect().height,
+               charWidth: Ck / kk.length,
+               textHeight: ek
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5736-L5750` → after: `L8326-L8337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8326-L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8326-L8337) · [Before (L5736-L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5736-L5750)

```diff
- 
-           function eZ(ZZ) {
-             var fZ;
-             return null == (fZ = JZ(ZZ)) ? void 0 : fZ.mtime
-           }
- 
-           function MZ(ZZ) {
-             const fZ = pZ.createHash("sha256");
-             return fZ.update(ZZ), fZ.digest("hex")
-           }
-         }()), ZZ && Sp(ZZ), ZZ
-       })();
- 
-       function ep(ZZ) {
-         Lp = ZZ
+         }));
+         if (kk) return kk;
+         let ek, Ck, Xk, Sk = document.createElement("div");
+         return Sk.className = "cm-line", Sk.style.width = "99999px", Sk.style.position = "absolute", Sk.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
+           this.tile.dom.appendChild(Sk);
+           let kk = tk(Sk.firstChild)[0];
+           ek = Sk.getBoundingClientRect().height, Ck = kk && kk.width ? kk.width / 27 : 7, Xk = kk && kk.height ? kk.height : ek, Sk.remove()
+         })), {
+           lineHeight: ek,
+           charWidth: Ck,
+           textHeight: Xk
+         }
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5752-L5771` → after: `L8339-L8352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8339-L8352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8339-L8352) · [Before (L5752-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5752-L5771)

```diff
-       Lp && Lp.getEnvironmentVariable && (! function(ZZ) {
-         if (!ZZ.getEnvironmentVariable) return;
-         const fZ = function(ZZ, fZ) {
-           const aZ = QZ("TSC_WATCH_POLLINGINTERVAL");
-           return !!aZ && (sZ("Low"), sZ("Medium"), sZ("High"), !0);
- 
-           function sZ(ZZ) {
-             fZ[ZZ] = aZ[ZZ] || fZ[ZZ]
-           }
-         }(0, ap);
- 
-         function QZ(fZ) {
-           let QZ;
-           return aZ("Low"), aZ("Medium"), aZ("High"), QZ;
- 
-           function aZ(aZ) {
- ... (4 more removed lines; see GitHub link above)
+       computeBlockGapDeco() {
+         let kk = [],
+           ek = this.view.viewState;
+         for (let Ck = 0, Xk = 0;; Xk++) {
+           let Sk = Xk == ek.viewports.length ? null : ek.viewports[Xk],
+             Tk = Sk ? Sk.from - 1 : this.view.state.doc.length;
+           if (Tk > Ck) {
+             let Xk = (ek.lineBlockAt(Tk).bottom - ek.lineBlockAt(Ck).top) / this.view.scaleY;
+             kk.push(rk.replace({
+               widget: new IC(Xk),
+               block: !0,
+               inclusive: !0,
+               isBlockGap: !0
+             }).range(Ck, Tk))
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5774-L5790` → after: `L8357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8357) · [Before (L5774-L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5774-L5790)

```diff
- 
-         function aZ(ZZ, aZ) {
-           const sZ = QZ(ZZ);
-           return (fZ || sZ) && pp(sZ ? {
-             ...aZ,
-             ...sZ
-           } : aZ)
-         }
-         rp = aZ("TSC_WATCH_POLLINGCHUNKSIZE", yp) || rp, Np = aZ("TSC_WATCH_UNCHANGEDPOLLTHRESHOLDS", yp) || Np
-       }(Lp), oa.setAssertionLevel(/^development$/i.test(Lp.getEnvironmentVariable("NODE_ENV")) ? 1 : 0)), Lp && Lp.debugMode && (oa.isDebugging = !0);
-       var Mp = "/",
-         Xp = "\\",
-         dp = "://",
-         Ep = /\\/g;
- 
-       function tp(ZZ) {
- ... (1 more removed lines; see GitHub link above)
+         return rk.set(kk)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5792-L5794` → after: `L8359-L8368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8359-L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8359-L8368) · [Before (L5792-L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5792-L5794)

```diff
- 
-       function ip(ZZ) {
-         return Rp(ZZ) < 0
+       updateDeco() {
+         let kk = 1,
+           ek = this.view.state.facet(eC).map((ek => (this.dynamicDecorationMap[kk++] = "function" == typeof ek) ? ek(this.view) : ek)),
+           Ck = !1,
+           Sk = this.view.state.facet(XC).map(((kk, ek) => {
+             let Xk = "function" == typeof kk;
+             return Xk && (Ck = !0), Xk ? kk(this.view) : kk
+           }));
+         for (Sk.length && (this.dynamicDecorationMap[kk++] = Ck, ek.push(Xk.z.join(Sk))), this.xe = [this.editContextFormatting, ...ek, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; kk < this.xe.length;) this.dynamicDecorationMap[kk++] = !1;
+         this.blockWrappers = this.view.state.facet(CC).map((kk => "function" == typeof kk ? kk(this.view) : kk))
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5796-L5798` → after: `L8370-L8471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8370-L8471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8370-L8471) · [Before (L5796-L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5796-L5798)

```diff
- 
-       function Hp(ZZ) {
-         return Rp(ZZ) > 0
+       scrollIntoView(kk) {
+         var ek;
+         if (kk.isSnapshot) {
+           let ek = this.view.viewState.lineBlockAt(kk.range.head);
+           return this.view.scrollDOM.scrollTop = ek.top - kk.yMargin, void(this.view.scrollDOM.scrollLeft = kk.xMargin)
+         }
+         for (let Yk of this.view.state.facet(Ie)) try {
+           if (Yk(this.view, kk.range, kk)) return !0
+         } catch (Vk) {
+           ve(this.view.state, Vk, "scroll handler")
+         }
+         let Ck, {
+             range: Xk
+           } = kk,
+           Sk = this.coordsAt(Xk.head, null !== (ek = Xk.assoc) && void 0 !== ek ? ek : Xk.empty ? 0 : Xk.head > Xk.anchor ? -1 : 1);
+         if (!Sk) return;
+ ... (86 more added lines; see GitHub link above)
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5800-L5803` → after: `L8473-L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8473-L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8473-L8475) · [Before (L5800-L5803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5800-L5803)

```diff
- 
-       function Pp(ZZ) {
-         const fZ = Rp(ZZ);
-         return fZ > 0 && fZ === ZZ.length
+       lineHasWidget(kk) {
+         let ek = kk => kk.isWidget() || kk.children.some(ek);
+         return ek(this.tile.resolveBlock(kk, 1).tile)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5805-L5807` → after: `L8477-L8478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8477-L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8477-L8478) · [Before (L5805-L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5805-L5807)

```diff
- 
-       function Up(ZZ) {
-         return 0 !== Rp(ZZ)
+       destroy() {
+         hC(this.tile)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5810-L5811` → after: `L8482-L8486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8482-L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8482-L8486) · [Before (L5810-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5810-L5811)

```diff
-       function kp(ZZ) {
-         return /^\.\.?(?:$|[\\/])/.test(ZZ)
+     function hC(kk, ek) {
+       let Ck = null === ek || void 0 === ek ? void 0 : ek.get(kk);
+       if (1 != Ck) {
+         null == Ck && kk.destroy();
+         for (let Ck of kk.children) hC(Ck, ek)
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5814-L5815` → after: `L8490-L8502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8490-L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8490-L8502) · [Before (L5814-L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5814-L5815)

```diff
-       function Vp(ZZ) {
-         return !Up(ZZ) && !kp(ZZ)
+     function DC(kk, ek) {
+       let Ck = kk.observer.selectionRange;
+       if (!Ck.focusNode) return null;
+       let Xk = we(Ck.focusNode, Ck.focusOffset),
+         Sk = ie(Ck.focusNode, Ck.focusOffset),
+         Tk = Xk || Sk;
+       if (Sk && Xk && Sk.node != Xk.node) {
+         let ek = uC.get(Sk.node);
+         if (!ek || ek.isText() && ek.text != Sk.node.nodeValue) Tk = Sk;
+         else if (kk.docView.lastCompositionAfterCursor) {
+           let kk = uC.get(Xk.node);
+           !kk || kk.isText() && kk.text != Xk.node.nodeValue || (Tk = Sk)
+         }
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5817-L5819` → after: `L8504-L8509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8504-L8509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8504-L8509) · [Before (L5817-L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5817-L5819)

```diff
- 
-       function Dp(ZZ) {
-         return xp(ZZ).includes(".")
+       if (kk.docView.lastCompositionAfterCursor = Tk != Xk, !Tk) return null;
+       let wk = ek - Tk.offset;
+       return {
+         from: wk,
+         to: wk + Tk.node.nodeValue.length,
+         node: Tk.node
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5821-L5823` → after: `L8511-L8514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8511-L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8511-L8514) · [Before (L5821-L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5821-L5823)

```diff
- 
-       function Yp(ZZ, fZ) {
-         return ZZ.length > fZ.length && TQ(ZZ, fZ)
+     }
+     let EC = class {
+       constructor() {
+         this.changes = []
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5825-L5829` → after: `L8516-L8517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8516-L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8516-L8517) · [Before (L5825-L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5825-L5829)

```diff
- 
-       function Op(ZZ, fZ) {
-         for (const QZ of fZ)
-           if (Yp(ZZ, QZ)) return !0;
-         return !1
+       compareRange(kk, ek) {
+         hk(kk, ek, this.changes)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5831-L5833` → after: `L8519-L8520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8519-L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8519-L8520) · [Before (L5831-L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5831-L5833)

```diff
- 
-       function Fp(ZZ) {
-         return ZZ.length > 0 && tp(ZZ.charCodeAt(ZZ.length - 1))
+       comparePoint(kk, ek) {
+         hk(kk, ek, this.changes)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5835-L5837` → after: `L8522-L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8522-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8522-L8523) · [Before (L5835-L5837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5835-L5837)

```diff
- 
-       function Tp(ZZ) {
-         return ZZ >= 97 && ZZ <= 122 || ZZ >= 65 && ZZ <= 90
+       boundChange(kk) {
+         hk(kk, kk, this.changes)
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5839-L5879` → after: `L8525-L8528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8525-L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8525-L8528) · [Before (L5839-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5839-L5879)

```diff
- 
-       function Rp(ZZ) {
-         if (!ZZ) return 0;
-         const fZ = ZZ.charCodeAt(0);
-         if (47 === fZ || 92 === fZ) {
-           if (ZZ.charCodeAt(1) !== fZ) return 1;
-           const QZ = ZZ.indexOf(47 === fZ ? Mp : Xp, 2);
-           return QZ < 0 ? ZZ.length : QZ + 1
-         }
-         if (Tp(fZ) && 58 === ZZ.charCodeAt(1)) {
-           const fZ = ZZ.charCodeAt(2);
-           if (47 === fZ || 92 === fZ) return 3;
-           if (2 === ZZ.length) return 2
-         }
-         const QZ = ZZ.indexOf(dp);
-         if (-1 !== QZ) {
- ... (25 more removed lines; see GitHub link above)
+     };
+     class sC {
+       constructor() {
+         this.changes = []
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5881-L5884` → after: `L8530-L8531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8530-L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8530-L8531) · [Before (L5881-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5881-L5884)

```diff
- 
-       function mp(ZZ) {
-         const fZ = Rp(ZZ);
-         return fZ < 0 ? ~fZ : fZ
+       compareRange(kk, ek) {
+         hk(kk, ek, this.changes)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5886-L5889` → after: `L8533-L8535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8533-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8533-L8535) · [Before (L5886-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5886-L5889)

```diff
- 
-       function lp(ZZ) {
-         const fZ = mp(ZZ = fy(ZZ));
-         return fZ === ZZ.length ? ZZ : (ZZ = Iy(ZZ)).slice(0, Math.max(fZ, ZZ.lastIndexOf(Mp)))
+       comparePoint() {}
+       boundChange(kk) {
+         hk(kk, kk, this.changes)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5891-L5896` → after: `L8537-L8540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8537-L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8537-L8540) · [Before (L5891-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5891-L5896)

```diff
- 
-       function xp(ZZ, fZ, QZ) {
-         if (mp(ZZ = fy(ZZ)) === ZZ.length) return "";
-         const aZ = (ZZ = Iy(ZZ)).slice(Math.max(mp(ZZ), ZZ.lastIndexOf(Mp) + 1)),
-           sZ = void 0 !== fZ && void 0 !== QZ ? jp(aZ, fZ, QZ) : void 0;
-         return sZ ? aZ.slice(0, aZ.length - sZ.length) : aZ
+     }
+     class IC extends qk {
+       constructor(kk) {
+         super(), this.height = kk
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5898-L5903` → after: `L8542-L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8542-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8542-L8544) · [Before (L5898-L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5898-L5903)

```diff
- 
-       function wp(ZZ, fZ, QZ) {
-         if (sa(fZ, ".") || (fZ = "." + fZ), ZZ.length >= fZ.length && 46 === ZZ.charCodeAt(ZZ.length - fZ.length)) {
-           const aZ = ZZ.slice(ZZ.length - fZ.length);
-           if (QZ(aZ, fZ)) return aZ
-         }
+       toDOM() {
+         let kk = document.createElement("div");
+         return kk.className = "cm-gap", this.updateDOM(kk), kk
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5905-L5917` → after: `L8546-L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8546-L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8546-L8547) · [Before (L5905-L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5905-L5917)

```diff
- 
-       function jp(ZZ, fZ, QZ) {
-         if (fZ) return function(ZZ, fZ, QZ) {
-           if ("string" === typeof fZ) return wp(ZZ, fZ, QZ) || "";
-           for (const aZ of fZ) {
-             const fZ = wp(ZZ, aZ, QZ);
-             if (fZ) return fZ
-           }
-           return ""
-         }(Iy(ZZ), fZ, QZ ? bQ : AQ);
-         const aZ = xp(ZZ),
-           sZ = aZ.lastIndexOf(".");
-         return sZ >= 0 ? aZ.substring(sZ) : ""
+       eq(kk) {
+         return kk.height == this.height
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5919-L5925` → after: `L8549-L8550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8549-L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8549-L8550) · [Before (L5919-L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5919-L5925)

```diff
- 
-       function Bp(ZZ) {
-         return function(ZZ, fZ) {
-           const QZ = ZZ.substring(0, fZ),
-             aZ = ZZ.substring(fZ).split(Mp);
-           return aZ.length && !Jf(aZ) && aZ.pop(), [QZ, ...aZ]
-         }(ZZ = ay(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "", ZZ), mp(ZZ))
+       updateDOM(kk) {
+         return kk.style.height = this.height + "px", !0
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5927-L5930` → after: `L8552-L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8552-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8552-L8553) · [Before (L5927-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5927-L5930)

```diff
- 
-       function Zy(ZZ, fZ) {
-         if (0 === ZZ.length) return "";
-         return (ZZ[0] && Cy(ZZ[0])) + ZZ.slice(1, fZ).join(Mp)
+       get editable() {
+         return !0
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5932-L5934` → after: `L8555-L8559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8555-L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8555-L8559) · [Before (L5932-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5932-L5934)

```diff
- 
-       function fy(ZZ) {
-         return ZZ.includes("\\") ? ZZ.replace(Ep, Mp) : ZZ
+       get estimatedHeight() {
+         return this.height
+       }
+       ignoreEvent() {
+         return !1
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5937-L5950` → after: `L8563-L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8563-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8563-L8571) · [Before (L5937-L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5937-L5950)

```diff
-       function Qy(ZZ) {
-         if (!mZ(ZZ)) return [];
-         const fZ = [ZZ[0]];
-         for (let QZ = 1; QZ < ZZ.length; QZ++) {
-           const aZ = ZZ[QZ];
-           if (aZ && "." !== aZ) {
-             if (".." === aZ)
-               if (fZ.length > 1) {
-                 if (".." !== fZ[fZ.length - 1]) {
-                   fZ.pop();
-                   continue
-                 }
-               } else if (fZ[0]) continue;
-             fZ.push(aZ)
+     function tC(kk, ek, Ck) {
+       let Xk = kk.lineBlockAt(ek);
+       if (Array.isArray(Xk.type)) {
+         let kk;
+         for (let Sk of Xk.type) {
+           if (Sk.from > ek) break;
+           if (!(Sk.to < ek)) {
+             if (Sk.from < ek && Sk.to > ek) return Sk;
+             kk && (Sk.type != bk.Text || kk.type == Sk.type && !(Ck < 0 ? Sk.from < ek : Sk.to > ek)) || (kk = Sk)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5953` → after: `L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8574) · [Before (L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5953)

```diff
-         return fZ
+         return kk || Xk
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5956-L5960` → after: `L8579-L8596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8579-L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8579-L8596) · [Before (L5956-L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5956-L5960)

```diff
-       function ay(ZZ) {
-         ZZ && (ZZ = fy(ZZ));
-         for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
-         for (let sZ of QZ) sZ && (sZ = fy(sZ), ZZ = ZZ && 0 === mp(sZ) ? Cy(ZZ) + sZ : sZ);
-         return ZZ
+     function WC(kk, ek, Ck, Xk) {
+       let Sk = kk.state.doc.lineAt(ek.head),
+         Tk = kk.bidiSpans(Sk),
+         wk = kk.textDirectionAt(Sk.from);
+       for (let ik = ek, Gk = null;;) {
+         let ek = Ze(Sk, Tk, wk, ik, Ck),
+           Vk = fe;
+         if (!ek) {
+           if (Sk.number == (Ck ? kk.state.doc.lines : 1)) return ik;
+           Vk = "\n", Sk = kk.state.doc.line(Sk.number + (Ck ? 1 : -1)), Tk = kk.bidiSpans(Sk), ek = kk.visualLineSide(Sk, !Ck)
+         }
+         if (Gk) {
+           if (!Gk(Vk)) return ik
+         } else {
+           if (!Xk) return ek;
+           Gk = Xk(Vk)
+ ... (2 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5963-L5965` → after: `L8600-L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8600-L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8600-L8626) · [Before (L5963-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5963-L5965)

```diff
-       function sy(ZZ) {
-         for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
-         return yy(mZ(QZ) ? ay(ZZ, ...QZ) : fy(ZZ))
+     function HC(kk, ek, Ck) {
+       for (;;) {
+         let Xk = 0;
+         for (let Sk of kk) Sk.between(ek - 1, ek + 1, ((kk, Sk, Tk) => {
+           if (ek > kk && ek < Sk) {
+             let Tk = Xk || Ck || (ek - kk < Sk - ek ? -1 : 1);
+             ek = Tk < 0 ? kk : Sk, Xk = Tk
+           }
+         }));
+         if (!Xk) return ek
+       }
+     }
+ 
+     function vC(kk, ek) {
+       let Ck = null;
+       for (let Sk = 0; Sk < ek.Ld.length; Sk++) {
+ ... (11 more added lines; see GitHub link above)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5968-L5969` → after: `L8631-L8637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8631-L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8631-L8637) · [Before (L5968-L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5968-L5969)

```diff
-       function Gy(ZZ, fZ) {
-         return Qy(Bp(ZZ, fZ))
+     function mC(kk, ek, Ck) {
+       let Sk = HC(kk.state.facet(SC).map((ek => ek(kk))), Ck.from, ek.head > Ck.from ? -1 : 1);
+       return Sk == Ck.from ? Ck : Xk.j.cursor(Sk, Sk < Ck.from ? 1 : -1)
+     }
+     class OC {
+       constructor(kk, ek) {
+         this.pos = kk, this.assoc = ek
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L5972-L6000` → after: `L8641-L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8641-L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8641-L8673) · [Before (L5972-L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L5972-L6000)

```diff
-       function py(ZZ, fZ) {
-         let QZ = mp(ZZ);
-         0 === QZ && fZ ? QZ = mp(ZZ = ay(fZ, ZZ)) : ZZ = fy(ZZ);
-         const aZ = ry(ZZ);
-         if (void 0 !== aZ) return aZ.length > QZ ? Iy(aZ) : aZ;
-         const sZ = ZZ.length,
-           GZ = ZZ.substring(0, QZ);
-         let pZ, yZ = QZ,
-           rZ = yZ,
-           NZ = yZ,
-           gZ = 0 !== QZ;
-         for (; yZ < sZ;) {
-           rZ = yZ;
-           let fZ = ZZ.charCodeAt(yZ);
-           for (; 47 === fZ && yZ + 1 < sZ;) yZ++, fZ = ZZ.charCodeAt(yZ);
-           yZ > rZ && (pZ ?? (pZ = ZZ.substring(0, rZ - 1)), rZ = yZ);
- ... (13 more removed lines; see GitHub link above)
+     function gC(kk, ek, Ck, Sk) {
+       let Tk, wk = kk.contentDOM.getBoundingClientRect(),
+         ik = wk.top + kk.viewState.paddingTop,
+         {
+           x: Gk,
+           y: Vk
+         } = ek,
+         Yk = Vk - ik;
+       for (;;) {
+         if (Yk < 0) return new OC(0, 1);
+         if (Yk > kk.viewState.docHeight) return new OC(kk.state.doc.length, -1);
+         if (Tk = kk.elementAtHeight(Yk), null == Sk) break;
+         if (Tk.type == bk.Text) {
+           if (Sk < 0 ? Tk.to < kk.viewport.from : Tk.from > kk.viewport.to) break;
+           let ek = kk.docView.coordsAt(Sk < 0 ? Tk.from : Tk.to, Sk > 0 ? -1 : 1);
+           if (ek && (Sk < 0 ? ek.top <= Yk + ik : ek.bottom >= Yk + ik)) break
+ ... (17 more added lines; see GitHub link above)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6004-L6007` → after: `L8676-L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8676-L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8676-L8682) · [Before (L6004-L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6004-L6007)

```diff
- 
-       function yy(ZZ) {
-         let fZ = ry(ZZ = fy(ZZ));
-         return void 0 !== fZ ? fZ : (fZ = py(ZZ, ""), fZ && Fp(ZZ) ? Cy(fZ) : fZ)
+       if (Tk.type != bk.Text) return Yk < (Tk.top + Tk.bottom) / 2 ? new OC(Tk.from, 1) : new OC(Tk.to, -1);
+       let dk = kk.docView.lineAt(Tk.from, 2);
+       return dk && dk.length == Tk.length || (dk = kk.docView.lineAt(Tk.from, -2)), new NC(kk, Gk, Vk, kk.textDirectionAt(Tk.from)).scanTile(dk, Tk.from)
+     }
+     class NC {
+       constructor(kk, ek, Ck, Xk) {
+         this.view = kk, this.x = ek, this.y = Ck, this.baseDir = Xk, this.line = null, this.spans = null
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6009-L6013` → after: `L8684-L8685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8684-L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8684-L8685) · [Before (L6009-L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6009-L6013)

```diff
- 
-       function ry(ZZ) {
-         if (!qy.test(ZZ)) return ZZ;
-         let fZ = ZZ.replace(/\/\.\//g, "/");
-         return fZ.startsWith("./") && (fZ = fZ.slice(2)), fZ === ZZ || (ZZ = fZ, qy.test(ZZ)) ? void 0 : ZZ
+       bidiSpansAt(kk) {
+         return (!this.line || this.line.from > kk || this.line.to < kk) && (this.line = this.view.state.doc.lineAt(kk), this.spans = this.view.bidiSpans(this.line)), this
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6015-L6018` → after: `L8687-L8692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8687-L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8687-L8692) · [Before (L6015-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6015-L6018)

```diff
- 
-       function Ny(ZZ, fZ) {
-         return 0 === (QZ = Gy(ZZ, fZ)).length ? "" : QZ.slice(1).join(Mp);
-         var QZ
+       baseDirAt(kk, ek) {
+         let {
+           line: Ck,
+           spans: Xk
+         } = this.bidiSpansAt(kk);
+         return Xk[Ae.find(Xk, kk - Ck.from, -1, ek)].level == this.baseDir
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6020-L6022` → after: `L8694-L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8694-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8694-L8699) · [Before (L6020-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6020-L6022)

```diff
- 
-       function gy(ZZ, fZ, QZ) {
-         return QZ(Hp(ZZ) ? yy(ZZ) : py(ZZ, fZ))
+       dirAt(kk, ek) {
+         let {
+           line: Ck,
+           spans: Xk
+         } = this.bidiSpansAt(kk);
+         return Xk[Ae.find(Xk, kk - Ck.from, -1, ek)].dir
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6024-L6026` → after: `L8701-L8706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8701-L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8701-L8706) · [Before (L6024-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6024-L6026)

```diff
- 
-       function Iy(ZZ) {
-         return Fp(ZZ) ? ZZ.substr(0, ZZ.length - 1) : ZZ
+       bidiIn(kk, ek) {
+         let {
+           spans: Ck,
+           line: Xk
+         } = this.bidiSpansAt(kk);
+         return Ck.length > 1 || Ck.length && (Ck[0].level != this.baseDir || Ck[0].to + Xk.from < ek)
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6028-L6030` → after: `L8708-L8757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8708-L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8708-L8757) · [Before (L6028-L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6028-L6030)

```diff
- 
-       function Cy(ZZ) {
-         return Fp(ZZ) ? ZZ : ZZ + Mp
+       scan(kk, ek) {
+         let Ck, Xk, Sk, Tk = 0,
+           wk = kk.length - 1,
+           ik = new Set,
+           Gk = this.bidiIn(kk[0], kk[wk]),
+           Vk = -1,
+           Yk = 1e9;
+         kk: for (; Tk < wk;) {
+           let dk = wk - Tk,
+             uk = Tk + wk >> 1;
+           ek: if (ik.has(uk)) {
+             let kk = Tk + Math.floor(Math.random() * dk);
+             for (let ek = 0; ek < dk; ek++) {
+               if (!ik.has(kk)) {
+                 uk = kk;
+                 break ek
+ ... (34 more added lines; see GitHub link above)
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6032-L6034` → after: `L8759-L8815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8759-L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8759-L8815) · [Before (L6032-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6032-L6034)

```diff
- 
-       function Ky(ZZ) {
-         return Up(ZZ) || kp(ZZ) ? ZZ : "./" + ZZ
+       scanText(kk, ek) {
+         let Ck = [];
+         for (let Tk = 0; Tk < kk.length; Tk = (0, Xk.W)(kk.text, Tk)) Ck.push(ek + Tk);
+         Ck.push(ek + kk.length);
+         let Sk = this.scan(Ck, (Xk => {
+           let Sk = Ck[Xk] - ek,
+             Tk = Ck[Xk + 1] - ek;
+           return Se(kk.dom, Sk, Tk).getClientRects()
+         }));
+         return Sk.after ? new OC(Ck[Sk.i + 1], -1) : new OC(Ck[Sk.i], 1)
+       }
+       scanTile(kk, ek) {
+         if (!kk.length) return new OC(ek, 1);
+         if (1 == kk.children.length) {
+           let Ck = kk.children[0];
+           if (Ck.isText()) return this.scanText(Ck, ek);
+ ... (41 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6036-L6039` → after: `L8817-L8827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8817-L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8817-L8827) · [Before (L6036-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6036-L6039)

```diff
- 
-       function vy(ZZ, fZ, QZ, aZ) {
-         const sZ = void 0 !== QZ && void 0 !== aZ ? jp(ZZ, QZ, aZ) : jp(ZZ);
-         return sZ ? ZZ.slice(0, ZZ.length - sZ.length) + (sa(fZ, ".") ? fZ : "." + fZ) : ZZ
+       readTextNode(kk) {
+         let ek = kk.nodeValue;
+         for (let Ck of this.points) Ck.node == kk && (Ck.pos = this.text.length + Math.min(Ck.offset, ek.length));
+         for (let Ck = 0, Xk = this.lineSeparator ? null : /\r\n?|\n/g;;) {
+           let Sk, Tk = -1,
+             wk = 1;
+           if (this.lineSeparator ? (Tk = ek.indexOf(this.lineSeparator, Ck), wk = this.lineSeparator.length) : (Sk = Xk.exec(ek)) && (Tk = Sk.index, wk = Sk[0].length), this.append(ek.slice(Ck, Tk < 0 ? ek.length : Tk)), Tk < 0) break;
+           if (this.lineBreak(), wk > 1)
+             for (let ek of this.points) ek.node == kk && ek.pos > this.text.length && (ek.pos -= wk - 1);
+           Ck = Tk + wk
+         }
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6041-L6044` → after: `L8829-L8835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8829-L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8829-L8835) · [Before (L6041-L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6041-L6044)

```diff
- 
-       function uy(ZZ, fZ) {
-         const QZ = jP(ZZ);
-         return QZ ? ZZ.slice(0, ZZ.length - QZ.length) + (sa(fZ, ".") ? fZ : "." + fZ) : vy(ZZ, fZ)
+       readNode(kk) {
+         let ek = uC.get(kk),
+           Ck = ek && ek.overrideDOMText;
+         if (null != Ck) {
+           this.findPointInside(kk, Ck.length);
+           for (let kk = Ck.iter(); !kk.next().done;) kk.lineBreak ? this.lineBreak() : this.append(kk.value)
+         } else 3 == kk.nodeType ? this.readTextNode(kk) : "BR" == kk.nodeName ? kk.nextSibling && this.lineBreak() : 1 == kk.nodeType && this.readRange(kk.firstChild, null)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6046-L6066` → after: `L8837-L8838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8837-L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8837-L8838) · [Before (L6046-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6046-L6066)

```diff
-       var qy = /\/\/|(?:^|\/)\.\.?(?:$|\/)/;
- 
-       function zy(ZZ, fZ, QZ) {
-         if (ZZ === fZ) return 0;
-         if (void 0 === ZZ) return -1;
-         if (void 0 === fZ) return 1;
-         const aZ = ZZ.substring(0, mp(ZZ)),
-           sZ = fZ.substring(0, mp(fZ)),
-           GZ = XQ(aZ, sZ);
-         if (0 !== GZ) return GZ;
-         const pZ = ZZ.substring(aZ.length),
-           yZ = fZ.substring(sZ.length);
-         if (!qy.test(pZ) && !qy.test(yZ)) return QZ(pZ, yZ);
-         const rZ = Qy(Bp(ZZ)),
-           NZ = Qy(Bp(fZ)),
-           gZ = Math.min(rZ.length, NZ.length);
- ... (5 more removed lines; see GitHub link above)
+       findPointBefore(kk, ek) {
+         for (let Ck of this.points) Ck.node == kk && kk.childNodes[Ck.offset] == ek && (Ck.pos = this.text.length)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6068-L6070` → after: `L8840-L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8840-L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8840-L8841) · [Before (L6068-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6068-L6070)

```diff
- 
-       function hy(ZZ, fZ) {
-         return zy(ZZ, fZ, EQ)
+       findPointInside(kk, ek) {
+         for (let Ck of this.points)(3 == kk.nodeType ? Ck.node == kk : kk.contains(Ck.node)) && (Ck.pos = this.text.length + (kX(kk, Ck.node, Ck.offset) ? ek : 0))
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6073-L6074` → after: `L8845-L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8845-L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8845-L8849) · [Before (L6073-L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6073-L6074)

```diff
-       function oy(ZZ, fZ) {
-         return zy(ZZ, fZ, XQ)
+     function kX(kk, ek, Ck) {
+       for (;;) {
+         if (!ek || Ck < Ok(ek)) return !1;
+         if (ek == kk) return !0;
+         Ck = Hk(ek) + 1, ek = ek.parentNode
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6077-L6078` → after: `L8853-L8858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8853-L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8853-L8858) · [Before (L6077-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6077-L6078)

```diff
-       function ny(ZZ, fZ, QZ, aZ) {
-         return "string" === typeof QZ ? (ZZ = ay(QZ, ZZ), fZ = ay(QZ, fZ)) : "boolean" === typeof QZ && (aZ = QZ), zy(ZZ, fZ, tQ(aZ))
+     function eX(kk, ek) {
+       let Ck;
+       for (; kk != ek && kk; kk = kk.nextSibling) {
+         let ek = uC.get(kk);
+         if (!(null === ek || void 0 === ek ? void 0 : ek.isWidget())) return !1;
+         ek && (Ck || (Ck = [])).push(ek)
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6080-L6089` → after: `L8860-L8917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8860-L8917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8860-L8917) · [Before (L6080-L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6080-L6089)

```diff
- 
-       function Jy(ZZ, fZ, QZ, aZ) {
-         if ("string" === typeof QZ ? (ZZ = ay(QZ, ZZ), fZ = ay(QZ, fZ)) : "boolean" === typeof QZ && (aZ = QZ), void 0 === ZZ || void 0 === fZ) return !1;
-         if (ZZ === fZ) return !0;
-         const sZ = Qy(Bp(ZZ)),
-           GZ = Qy(Bp(fZ));
-         if (GZ.length < sZ.length) return !1;
-         const pZ = aZ ? bQ : AQ;
-         for (let yZ = 0; yZ < sZ.length; yZ++) {
-           if (!(0 === yZ ? bQ : pZ)(sZ[yZ], GZ[yZ])) return !1
+       if (Ck)
+         for (let Xk of Ck) {
+           let kk = Xk.overrideDOMText;
+           if (null === kk || void 0 === kk ? void 0 : kk.length) return !1
+         }
+       return !0
+     }
+     class CX {
+       constructor(kk, ek) {
+         this.node = kk, this.offset = ek, this.pos = -1
+       }
+     }
+     class XX {
+       constructor(kk, ek, Ck, Sk) {
+         this.typeOver = Sk, this.bounds = null, this.text = "", this.domChanged = ek > -1;
+         let {
+ ... (42 more added lines; see GitHub link above)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6100-L6105` → after: `L8922-L8936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8922-L8936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8922-L8936) · [Before (L6100-L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6100-L6105)

```diff
-       function by(ZZ, fZ, QZ, aZ) {
-         const sZ = Qy(Bp(ZZ)),
-           GZ = Qy(Bp(fZ));
-         let pZ;
-         for (pZ = 0; pZ < sZ.length && pZ < GZ.length; pZ++) {
-           if (!(0 === pZ ? bQ : QZ)(aZ(sZ[pZ]), aZ(GZ[pZ]))) break
+     function SX(kk, ek, Ck, Xk) {
+       if (kk.isComposite()) {
+         let Sk = -1,
+           Tk = -1,
+           wk = -1,
+           ik = -1;
+         for (let Gk = 0, Vk = Xk, Yk = Xk; Gk < kk.children.length; Gk++) {
+           let Xk = kk.children[Gk],
+             dk = Vk + Xk.length;
+           if (Vk < ek && dk > Ck) return SX(Xk, ek, Ck, Vk);
+           if (dk >= ek && -1 == Sk && (Sk = Gk, Tk = Vk), Vk > Ck && Xk.dom.parentNode == kk.dom) {
+             wk = Gk, ik = Yk;
+             break
+           }
+           Yk = dk, Vk = dk + Xk.breakAfter
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6107-L6111` → after: `L8938-L9122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8938-L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L8938-L9122) · [Before (L6107-L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6107-L6111)

```diff
-         if (0 === pZ) return GZ;
-         const yZ = GZ.slice(pZ),
-           rZ = [];
-         for (; pZ < sZ.length; pZ++) rZ.push("..");
-         return ["", ...rZ, ...yZ]
+         return {
+           from: Tk,
+           to: ik < 0 ? Xk + kk.length : ik,
+           startDOM: (Sk ? kk.children[Sk - 1].dom.nextSibling : null) || kk.dom.firstChild,
+           endDOM: wk < kk.children.length && wk >= 0 ? kk.children[wk].dom : null
+         }
+       }
+       return kk.isText() ? {
+         from: Xk,
+         to: Xk + kk.length,
+         startDOM: kk.dom,
+         endDOM: kk.dom.nextSibling
+       } : null
+     }
+ 
+     function oX(kk, ek) {
+ ... (169 more added lines; see GitHub link above)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6113-L6116` → after: `L9124-L9135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9124-L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9124-L9135) · [Before (L6113-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6113-L6116)

```diff
- 
-       function Ay(ZZ, fZ, QZ) {
-         oa.assert(mp(ZZ) > 0 === mp(fZ) > 0, "Paths must either both be absolute or both be relative");
-         return Zy(by(ZZ, fZ, "boolean" === typeof QZ && QZ ? bQ : AQ, "function" === typeof QZ ? QZ : vQ))
+       runHandlers(kk, ek) {
+         let Ck = this.handlers[kk];
+         if (Ck) {
+           for (let kk of Ck.observers) kk(this.view, ek);
+           for (let kk of Ck.handlers) {
+             if (ek.defaultPrevented) break;
+             if (kk(this.view, ek)) {
+               ek.preventDefault();
+               break
+             }
+           }
+         }
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6118-L6120` → after: `L9137-L9149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9137-L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9137-L9149) · [Before (L6118-L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6118-L6120)

```diff
- 
-       function Wy(ZZ, fZ, QZ) {
-         return Hp(ZZ) ? Ly(fZ, ZZ, fZ, QZ, !1) : ZZ
+       ensureHandlers(kk) {
+         let ek = YX(kk),
+           Ck = this.handlers,
+           Xk = this.view.contentDOM;
+         for (let Sk in ek)
+           if ("scroll" != Sk) {
+             let kk = !ek[Sk].handlers.length,
+               Tk = Ck[Sk];
+             Tk && kk != !Tk.handlers.length && (Xk.removeEventListener(Sk, this.handleEvent), Tk = null), Tk || Xk.addEventListener(Sk, this.handleEvent, {
+               passive: kk
+             })
+           } for (let Sk in Ck) "scroll" == Sk || ek[Sk] || Xk.removeEventListener(Sk, this.handleEvent);
+         this.handlers = ek
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6122-L6124` → after: `L9151-L9155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9151-L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9151-L9155) · [Before (L6122-L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6122-L6124)

```diff
- 
-       function Sy(ZZ, fZ, QZ) {
-         return Ky(Ay(lp(ZZ), fZ, QZ))
+       keydown(kk) {
+         if (this.lastKeyCode = kk.keyCode, this.lastKeyTime = Date.now(), 9 == kk.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
+         if (this.tabFocusMode > 0 && 27 != kk.keyCode && KX.indexOf(kk.keyCode) < 0 && (this.tabFocusMode = -1), lk.android && lk.chrome && !kk.synthetic && (13 == kk.keyCode || 8 == kk.keyCode)) return this.view.observer.delayAndroidKey(kk.key, kk.keyCode), !0;
+         let ek;
+         return !lk.ios || kk.synthetic || kk.altKey || kk.metaKey || kk.shiftKey || !((ek = dX.find((ek => ek.keyCode == kk.keyCode))) && !kk.ctrlKey || uX.indexOf(kk.key) > -1 && kk.ctrlKey) ? (229 != kk.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = ek  … [truncated]
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6126-L6134` → after: `L9157-L9159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9157-L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9157-L9159) · [Before (L6126-L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6126-L6134)

```diff
- 
-       function Ly(ZZ, fZ, QZ, aZ, sZ) {
-         const GZ = by(sy(QZ, ZZ), sy(QZ, fZ), AQ, aZ),
-           pZ = GZ[0];
-         if (sZ && Hp(pZ)) {
-           const ZZ = pZ.charAt(0) === Mp ? "file://" : "file:///";
-           GZ[0] = ZZ + pZ
-         }
-         return Zy(GZ)
+       flushIOSKey(kk) {
+         let ek = this.pendingIOSKey;
+         return !!ek && (!("Enter" == ek.key && kk && kk.from < kk.to && /^\S+$/.test(kk.insert.toString())) && (this.pendingIOSKey = void 0, oe(this.view.contentDOM, ek.key, ek.keyCode, ek instanceof KeyboardEvent ? ek : void 0)))
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6136-L6144` → after: `L9161-L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9161-L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9161-L9162) · [Before (L6136-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6136-L6144)

```diff
- 
-       function ey(ZZ, fZ) {
-         for (;;) {
-           const QZ = fZ(ZZ);
-           if (void 0 !== QZ) return QZ;
-           const aZ = lp(ZZ);
-           if (aZ === ZZ) return;
-           ZZ = aZ
-         }
+       ignoreDuringComposition(kk) {
+         return !(!/^key/.test(kk.type) || kk.synthetic) && (this.composing > 0 || !!(lk.safari && !lk.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6146-L6148` → after: `L9164-L9165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9164-L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9164-L9165) · [Before (L6146-L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6146-L6148)

```diff
- 
-       function My(ZZ) {
-         return TQ(ZZ, "/node_modules")
+       startMouseSelection(kk) {
+         this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = kk
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6150-L6160` → after: `L9167-L9168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9167-L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9167-L9168) · [Before (L6150-L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6150-L6160)

```diff
- 
-       function Xy(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-         return {
-           code: ZZ,
-           category: fZ,
-           key: QZ,
-           message: aZ,
-           reportsUnnecessary: sZ,
-           elidedInCompatabilityPyramid: GZ,
-           reportsDeprecated: pZ
-         }
+       update(kk) {
+         this.view.observer.update(kk), this.mouseSelection && this.mouseSelection.update(kk), this.draggedContent && kk.docChanged && (this.draggedContent = this.draggedContent.map(kk.changes)), kk.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6162-L8287` → after: `L9170-L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9170-L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9170-L9171) · [Before (L6162-L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L6162-L8287)

```diff
-       var dy = {
-         Unterminated_string_literal: Xy(1002, 1, "Unterminated_string_literal_1002", "Unterminated string literal."),
-         Identifier_expected: Xy(1003, 1, "Identifier_expected_1003", "Identifier expected."),
-         _0_expected: Xy(1005, 1, "_0_expected_1005", "'{0}' expected."),
-         A_file_cannot_have_a_reference_to_itself: Xy(1006, 1, "A_file_cannot_have_a_reference_to_itself_1006", "A file cannot have a reference to itself."),
-         The_parser_expected_to_find_a_1_to_match_the_0_token_here: Xy(1007, 1, "The_parser_expected_to_find_a_1_to_match_the_0_token_here_1007", "The parser expected to find a '{1}' to match the '{0}' token here."),
-         Trailing_comma_not_allowed: Xy(1009, 1, "Trailing_comma_not_allowed_1009", "Trailing comma not allowed."),
-         Asterisk_Slash_expected: Xy(1010, 1, "Asterisk_Slash_expected_1010", "'*/' expected."),
-         An_element_access_expression_should_take_an_argument: Xy(1011, 1, "An_element_access_expression_should_take_an_argument_1011", "An element access expression should take an argument."),
-         Unexpected_token: Xy(1012, 1, "Unexpected_token_1012", "Unexpected token."),
-         A_rest_parameter_or_binding_pattern_may_not_have_a_trailing_comma: Xy(1013, 1, "A_rest_parameter_or_binding_pattern_may_not_have_a_trailing_comma_1013", "A rest parameter or binding pattern may not have a trailing comma."),
-         A_rest_parameter_must_be_last_in_a_parameter_list: Xy(1014, 1, "A_rest_parameter_must_be_last_in_a_parameter_list_1014", "A rest parameter must be last in a parameter list."),
-         Parameter_cannot_have_question_mark_and_initializer: Xy(1015, 1, "Parameter_cannot_have_question_mark_and_initializer_1015", "Parameter cannot have question mark and initializer."),
-         A_required_parameter_cannot_follow_an_optional_parameter: Xy(1016, 1, "A_required_parameter_cannot_follow_an_optional_parameter_1016", "A required parameter cannot follow an optional parameter."),
-         An_index_signature_cannot_have_a_rest_parameter: Xy(1017, 1, "An_index_signature_cannot_have_a_rest_parameter_1017", "An index signature cannot have a rest parameter."),
-         An_index_signature_parameter_cannot_have_an_accessibility_modifier: Xy(1018, 1, "An_index_signature_parameter_cannot_have_an_accessibility_modifier_1018", "An index signature parameter cannot have an accessibility modifier."),
- ... (2110 more removed lines; see GitHub link above)
+       destroy() {
+         this.mouseSelection && this.mouseSelection.destroy()
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8290-L8475` → after: `L9175-L9180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9175-L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9175-L9180) · [Before (L8290-L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8290-L8475)

```diff
-       function ty(ZZ) {
-         return 32 === ZZ || Ey(ZZ)
-       }
-       var iy = {
-           abstract: 128,
-           accessor: 129,
-           any: 133,
-           as: 130,
-           asserts: 131,
-           assert: 132,
-           bigint: 163,
-           boolean: 136,
-           break: 83,
-           case: 84,
-           catch: 85,
-           class: 86,
- ... (170 more removed lines; see GitHub link above)
+     function VX(kk, ek) {
+       return (Ck, Xk) => {
+         try {
+           return ek.call(kk, Xk, Ck)
+         } catch (Sk) {
+           ve(Ck.state, Sk)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8480-L8494` → after: `L9185-L9186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9185-L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9185-L9186) · [Before (L8480-L8494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8480-L8494)

```diff
-       function ly(ZZ, fZ) {
-         return my(ZZ, fZ >= 2 ? Yy : Vy)
-       }
- 
-       function xy(ZZ) {
-         const fZ = [];
-         return ZZ.forEach(((ZZ, QZ) => {
-           fZ[ZZ] = QZ
-         })), fZ
-       }
-       var wy = xy(Py);
- 
-       function jy(ZZ) {
-         return wy[ZZ]
-       }
+     function YX(kk) {
+       let ek = Object.create(null);
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8497` → after: `L9189-L9192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9189-L9192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9189-L9192) · [Before (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8497)

```diff
-         return Py.get(ZZ)
+         return ek[kk] || (ek[kk] = {
+           observers: [],
+           handlers: []
+         })
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8499-L8502` → after: `L9194-L9259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9194-L9259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9194-L9259) · [Before (L8499-L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8499-L8502)

```diff
-       var Zr = xy(Uy);
- 
-       function fr(ZZ) {
-         return Zr[ZZ]
+       for (let Xk of kk) {
+         let kk = Xk.spec,
+           ek = kk && kk.plugin.domEventHandlers,
+           Sk = kk && kk.plugin.domEventObservers;
+         if (ek)
+           for (let Tk in ek) {
+             let kk = ek[Tk];
+             kk && Ck(Tk).handlers.push(VX(Xk.value, kk))
+           }
+         if (Sk)
+           for (let Tk in Sk) {
+             let kk = Sk[Tk];
+             kk && Ck(Tk).observers.push(VX(Xk.value, kk))
+           }
+       }
+       for (let Xk in PX) Ck(Xk).handlers.push(PX[Xk]);
+ ... (50 more added lines; see GitHub link above)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8504-L8506` → after: `L9261-L9262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9261-L9262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9261-L9262) · [Before (L8504-L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8504-L8506)

```diff
- 
-       function Qr(ZZ) {
-         return Uy.get(ZZ)
+       start(kk) {
+         !1 === this.dragging && this.select(kk)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8508-L8510` → after: `L9264-L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9264-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9264-L9268) · [Before (L8508-L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8508-L8510)

```diff
- 
-       function ar(ZZ) {
-         const fZ = [];
+       move(kk) {
+         if (0 == kk.buttons) return this.destroy();
+         if (this.dragging || null == this.dragging && (ek = this.startEvent, Ck = kk, Math.max(Math.abs(ek.clientX - Ck.clientX), Math.abs(ek.clientY - Ck.clientY)) < 10)) return;
+         var ek, Ck;
+         this.select(this.lastEvent = kk);
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8512` → after: `L9270-L9387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9270-L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9270-L9387) · [Before (L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8512)

```diff
-           aZ = 0;
+           Sk = 0,
+           Tk = 0,
+           wk = 0,
+           ik = this.view.win.innerWidth,
+           Gk = this.view.win.innerHeight;
+         this.scrollParents.x && ({
+           left: Tk,
+           right: ik
+         } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
+           top: wk,
+           bottom: Gk
+         } = this.scrollParents.y.getBoundingClientRect());
+         let Vk = iC(this.view);
+         kk.clientX - Vk.left <= Tk + 6 ? Xk = -QX(Tk - kk.clientX) : kk.clientX + Vk.right >= ik - 6 && (Xk = QX(kk.clientX - ik)), kk.clientY - Vk.top <= wk + 6 ? Sk = -QX(wk - kk.clientY) : kk.clientY + Vk.bottom >= Gk - 6 && (Sk = QX(kk.clientY - Gk)), this.setScrollSpeed(Xk,  … [truncated]
+       }
+       up(kk) {
+ ... (102 more added lines; see GitHub link above)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8514-L8522` → after: `L9389-L9582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9389-L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9389-L9582) · [Before (L8514-L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8514-L8522)

```diff
-           const sZ = ZZ.charCodeAt(QZ);
-           switch (QZ++, sZ) {
-             case 13:
-               10 === ZZ.charCodeAt(QZ) && QZ++;
-             case 10:
-               fZ.push(aZ), aZ = QZ;
-               break;
-             default:
-               sZ > 127 && Kr(sZ) && (fZ.push(aZ), aZ = QZ)
+           let kk = (0, Xk.W)(Tk.text, Gk);
+           if (Sk(Tk.text.slice(Gk, kk)) != Vk) break;
+           Gk = kk
+         }
+         return Xk.j.range(ik + Tk.from, Gk + Tk.from)
+       }(kk.state, ek, Ck);
+       {
+         let Sk = kk.docView.lineAt(ek, Ck),
+           Tk = kk.state.doc.lineAt(Sk ? Sk.posAtEnd : ek),
+           wk = Sk ? Sk.posAtStart : Tk.from,
+           ik = Sk ? Sk.posAtEnd : Tk.to;
+         return ik < kk.state.doc.length && ik == Tk.to && ik++, Xk.j.range(wk, ik)
+       }
+     }
+     xX.scroll = kk => {
+       kk.inputState.lastScrollTop = kk.scrollDOM.scrollTop, kk.inputState.lastScrollLeft = kk.scrollDOM.scrollLeft
+ ... (178 more added lines; see GitHub link above)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8527-L8529` → after: `L9659-L9665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9659-L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9659-L9665) · [Before (L8527-L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8527-L8529)

```diff
- 
-       function sr(ZZ, fZ, QZ, aZ) {
-         return ZZ.getPositionOfLineAndCharacter ? ZZ.getPositionOfLineAndCharacter(fZ, QZ, aZ) : Gr(pr(ZZ), fZ, QZ, ZZ.text, aZ)
+       let Sk;
+       if (lk.chrome && lk.android && (Sk = dX.find((kk => kk.inputType == ek.inputType))) && (kk.observer.delayAndroidKey(Sk.key, Sk.keyCode), "Backspace" == Sk.key || "Delete" == Sk.key)) {
+         let ek = (null === (Xk = window.visualViewport) || void 0 === Xk ? void 0 : Xk.height) || 0;
+         setTimeout((() => {
+           var Ck;
+           ((null === (Ck = window.visualViewport) || void 0 === Ck ? void 0 : Ck.height) || 0) > ek + 10 && kk.hasFocus && (kk.contentDOM.blur(), kk.focus())
+         }), 100)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8532-L8535` → after: `L9673-L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9673-L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9673-L9678) · [Before (L8532-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8532-L8535)

```diff
-       function Gr(ZZ, fZ, QZ, aZ, sZ) {
-         (fZ < 0 || fZ >= ZZ.length) && (sZ ? fZ = fZ < 0 ? 0 : fZ >= ZZ.length ? ZZ.length - 1 : fZ : oa.fail(`Bad line number. Line: ${fZ}, lineStarts.length: ${ZZ.length} , line map is correct? ${void 0!==aZ?sf(ZZ,ar(aZ)):"unknown"}`));
-         const GZ = ZZ[fZ] + QZ;
-         return sZ ? GZ > ZZ[fZ + 1] ? ZZ[fZ + 1] : "string" === typeof aZ && GZ > aZ.length ? aZ.length : GZ : (fZ < ZZ.length - 1 ? oa.assert(GZ < ZZ[fZ + 1]) : void 0 !== aZ && oa.assert(GZ <= aZ.length), GZ)
+     function zX() {
+       LX = !1
+     }
+     class hX {
+       constructor(kk) {
+         this.lineWrapping = kk, this.doc = Xk.F.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8537-L8539` → after: `L9680-L9682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9680-L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9680-L9682) · [Before (L8537-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8537-L8539)

```diff
- 
-       function pr(ZZ) {
-         return ZZ.lineMap || (ZZ.lineMap = ar(ZZ.text))
+       heightForGap(kk, ek) {
+         let Ck = this.doc.lineAt(ek).number - this.doc.lineAt(kk).number + 1;
+         return this.lineWrapping && (Ck += Math.max(0, Math.ceil((ek - kk - Ck * this.lineLength * .5) / this.lineLength))), this.lineHeight * Ck
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8541-L8546` → after: `L9684-L9698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9684-L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9684-L9698) · [Before (L8541-L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8541-L8546)

```diff
- 
-       function yr(ZZ, fZ) {
-         const QZ = rr(ZZ, fZ);
-         return {
-           line: QZ,
-           character: fZ - ZZ[QZ]
+       heightForLine(kk) {
+         if (!this.lineWrapping) return this.lineHeight;
+         return (1 + Math.max(0, Math.ceil((kk - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
+       }
+       setDoc(kk) {
+         return this.doc = kk, this
+       }
+       mustRefreshForWrapping(kk) {
+         return jX.indexOf(kk) > -1 != this.lineWrapping
+       }
+       mustRefreshForHeights(kk) {
+         let ek = !1;
+         for (let Ck = 0; Ck < kk.length; Ck++) {
+           let Xk = kk[Ck];
+           Xk < 0 ? Ck++ : this.heightSamples[Math.floor(10 * Xk)] || (ek = !0, this.heightSamples[Math.floor(10 * Xk)] = !0)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8549-L8552` → after: `L9702-L9712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9702-L9712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9702-L9712) · [Before (L8549-L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8549-L8552)

```diff
- 
-       function rr(ZZ, fZ, QZ) {
-         let aZ = ef(ZZ, fZ, vQ, SQ, QZ);
-         return aZ < 0 && (aZ = ~aZ - 1, oa.assert(-1 !== aZ, "position cannot precede the beginning of the file")), aZ
+       refresh(kk, ek, Ck, Xk, Sk, Tk) {
+         let wk = jX.indexOf(kk) > -1,
+           ik = Math.abs(ek - this.lineHeight) > .3 || this.lineWrapping != wk || Math.abs(Ck - this.charWidth) > .1;
+         if (this.lineWrapping = wk, this.lineHeight = ek, this.charWidth = Ck, this.textHeight = Xk, this.lineLength = Sk, ik) {
+           this.heightSamples = {};
+           for (let kk = 0; kk < Tk.length; kk++) {
+             let ek = Tk[kk];
+             ek < 0 ? kk++ : this.heightSamples[Math.floor(10 * ek)] = !0
+           }
+         }
+         return ik
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8554-L8563` → after: `L9714-L9717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9714-L9717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9714-L9717) · [Before (L8554-L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8554-L8563)

```diff
- 
-       function Nr(ZZ, fZ, QZ) {
-         if (fZ === QZ) return 0;
-         const aZ = pr(ZZ),
-           sZ = Math.min(fZ, QZ),
-           GZ = sZ === QZ,
-           pZ = GZ ? fZ : QZ,
-           yZ = rr(aZ, sZ),
-           rZ = rr(aZ, pZ, yZ);
-         return GZ ? yZ - rZ : rZ - yZ
+     }
+     class DX {
+       constructor(kk, ek) {
+         this.from = kk, this.heights = ek, this.index = 0
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8565-L8567` → after: `L9719-L9720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9719-L9720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9719-L9720) · [Before (L8565-L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8565-L8567)

```diff
- 
-       function gr(ZZ, fZ) {
-         return yr(pr(ZZ), fZ)
+       get more() {
+         return this.index < this.heights.length
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8569-L8571` → after: `L9722-L9725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9722-L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9722-L9725) · [Before (L8569-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8569-L8571)

```diff
- 
-       function Ir(ZZ) {
-         return Cr(ZZ) || Kr(ZZ)
+     }
+     class EX {
+       constructor(kk, ek, Ck, Xk, Sk) {
+         this.from = kk, this.length = ek, this.top = Ck, this.height = Xk, this._content = Sk
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8573-L8575` → after: `L9727-L9728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9727-L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9727-L9728) · [Before (L8573-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8573-L8575)

```diff
- 
-       function Cr(ZZ) {
-         return 32 === ZZ || 9 === ZZ || 11 === ZZ || 12 === ZZ || 160 === ZZ || 133 === ZZ || 5760 === ZZ || ZZ >= 8192 && ZZ <= 8203 || 8239 === ZZ || 8287 === ZZ || 12288 === ZZ || 65279 === ZZ
+       get type() {
+         return "number" == typeof this._content ? bk.Text : Array.isArray(this._content) ? this._content : this._content.type
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8577-L8579` → after: `L9730-L9731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9730-L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9730-L9731) · [Before (L8577-L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8577-L8579)

```diff
- 
-       function Kr(ZZ) {
-         return 10 === ZZ || 13 === ZZ || 8232 === ZZ || 8233 === ZZ
+       get to() {
+         return this.from + this.length
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8581-L8583` → after: `L9733-L9734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9733-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9733-L9734) · [Before (L8581-L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8581-L8583)

```diff
- 
-       function vr(ZZ) {
-         return ZZ >= 48 && ZZ <= 57
+       get bottom() {
+         return this.top + this.height
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8585-L8587` → after: `L9736-L9737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9736-L9737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9736-L9737) · [Before (L8585-L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8585-L8587)

```diff
- 
-       function ur(ZZ) {
-         return vr(ZZ) || ZZ >= 65 && ZZ <= 70 || ZZ >= 97 && ZZ <= 102
+       get widget() {
+         return this._content instanceof Lk ? this._content.widget : null
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8589-L8591` → after: `L9739-L9740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9739-L9740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9739-L9740) · [Before (L8589-L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8589-L8591)

```diff
- 
-       function qr(ZZ) {
-         return ZZ >= 65 && ZZ <= 90 || ZZ >= 97 && ZZ <= 122
+       get widgetLineBreaks() {
+         return "number" == typeof this._content ? this._content : 0
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8593-L8595` → after: `L9742-L9744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9742-L9744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9742-L9744) · [Before (L8593-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8593-L8595)

```diff
- 
-       function zr(ZZ) {
-         return qr(ZZ) || vr(ZZ) || 95 === ZZ
+       join(kk) {
+         let ek = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(kk._content) ? kk._content : [kk]);
+         return new EX(this.from, this.length + kk.length, this.top, this.height + kk.height, ek)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8597-L8599` → after: `L9746-L9754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9746-L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9746-L9754) · [Before (L8597-L8599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8597-L8599)

```diff
- 
-       function hr(ZZ) {
-         return ZZ >= 48 && ZZ <= 55
+     }
+     var sX = function(kk) {
+       return kk[kk.ByPos = 0] = "ByPos", kk[kk.ByHeight = 1] = "ByHeight", kk[kk.ByPosNoHeight = 2] = "ByPosNoHeight", kk
+     }(sX || (sX = {}));
+     const IX = .001;
+     class tX {
+       constructor(kk, ek) {
+         let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.length = kk, this.height = ek, this.flags = Ck
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8601-L8620` → after: `L9756-L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9756-L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9756-L9817) · [Before (L8601-L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8601-L8620)

```diff
- 
-       function or(ZZ, fZ) {
-         const QZ = ZZ.charCodeAt(fZ);
-         switch (QZ) {
-           case 13:
-           case 10:
-           case 9:
-           case 11:
-           case 12:
-           case 32:
-           case 47:
-           case 60:
-           case 124:
-           case 61:
-           case 62:
-             return !0;
- ... (4 more removed lines; see GitHub link above)
+       get outdated() {
+         return (2 & this.flags) > 0
+       }
+       set outdated(kk) {
+         this.flags = (kk ? 2 : 0) | -3 & this.flags
+       }
+       setHeight(kk) {
+         this.height != kk && (Math.abs(this.height - kk) > IX && (LX = !0), this.height = kk)
+       }
+       replace(kk, ek, Ck) {
+         return tX.of(Ck)
+       }
+       decomposeLeft(kk, ek) {
+         ek.push(this)
+       }
+       decomposeRight(kk, ek) {
+ ... (46 more added lines; see GitHub link above)
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8624-L8686` → after: `L9824-L10168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9824-L10168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L9824-L10168) · [Before (L8624-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8624-L8686)

```diff
-       function nr(ZZ, fZ, QZ, aZ, sZ) {
-         if (pS(fZ)) return fZ;
-         let GZ = !1;
-         for (;;) {
-           const pZ = ZZ.charCodeAt(fZ);
-           switch (pZ) {
-             case 13:
-               10 === ZZ.charCodeAt(fZ + 1) && fZ++;
-             case 10:
-               if (fZ++, QZ) return fZ;
-               GZ = !!sZ;
-               continue;
-             case 9:
-             case 11:
-             case 12:
-             case 32:
- ... (47 more removed lines; see GitHub link above)
+     function WX(kk, ek) {
+       return kk == ek ? kk : (kk.constructor != ek.constructor && (LX = !0), ek)
+     }
+     tX.prototype.size = 1;
+     const HX = rk.replace({});
+     class vX extends tX {
+       constructor(kk, ek, Ck) {
+         super(kk, ek), this.deco = Ck, this.spaceAbove = 0
+       }
+       mainBlock(kk, ek) {
+         return new EX(ek, this.length, kk + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
+       }
+       blockAt(kk, ek, Ck, Xk) {
+         return this.spaceAbove && kk < Ck + this.spaceAbove ? new EX(Xk, 0, Ck, this.spaceAbove, HX) : this.mainBlock(Ck, Xk)
+       }
+       lineAt(kk, ek, Ck, Xk, Sk) {
+ ... (329 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8688` → after: `L10170-L10200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10170-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10170-L10200) · [Before (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8688)

```diff
-           return fZ
+           Vk = "absolute" == Ck.position || "fixed" == Ck.position ? ek.offsetParent : ek.parentNode
+         } else {
+           if (11 != Vk.nodeType) break;
+           Vk = Vk.host
+         } return {
+         left: Tk - Ck.left,
+         right: Math.max(Tk, wk) - Ck.left,
+         top: ik - (Ck.top + ek),
+         bottom: Math.max(ik, Gk) - (Ck.top + ek)
+       }
+     }
+ 
+     function eS(kk, ek) {
+       let Ck = kk.getBoundingClientRect();
+       return {
+         left: 0,
+ ... (15 more added lines; see GitHub link above)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8691-L8699` → after: `L10204-L10256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10204-L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10204-L10256) · [Before (L8691-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8691-L8699)

```diff
-       var Jr = 7;
- 
-       function cr(ZZ, fZ) {
-         if (oa.assert(fZ >= 0), 0 === fZ || Kr(ZZ.charCodeAt(fZ - 1))) {
-           const QZ = ZZ.charCodeAt(fZ);
-           if (fZ + Jr < ZZ.length) {
-             for (let aZ = 0; aZ < Jr; aZ++)
-               if (ZZ.charCodeAt(fZ + aZ) !== QZ) return !1;
-             return 61 === QZ || 32 === ZZ.charCodeAt(fZ + Jr)
+       draw(kk, ek) {
+         return rk.replace({
+           widget: new XS(this.displaySize * (ek ? kk.scaleY : kk.scaleX), ek)
+         }).range(this.from, this.to)
+       }
+     }
+     class XS extends qk {
+       constructor(kk, ek) {
+         super(), this.size = kk, this.vertical = ek
+       }
+       eq(kk) {
+         return kk.size == this.size && kk.vertical == this.vertical
+       }
+       toDOM() {
+         let kk = document.createElement("div");
+         return this.vertical ? kk.style.height = this.size + "px" : (kk.style.width = this.size + "px", kk.style.height = "2px", kk.style.display = "inline-block"), kk
+ ... (37 more added lines; see GitHub link above)
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8702` → after: `L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10259) · [Before (L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8702)

```diff
-         return !1
+         return this.viewports = kk.sort(((kk, ek) => kk.from - ek.from)), this.updateScaler()
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8704-L8715` → after: `L10261-L10332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10261-L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10261-L10332) · [Before (L8704-L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8704-L8715)

```diff
- 
-       function br(ZZ, fZ, QZ) {
-         QZ && QZ(dy.Merge_conflict_marker_encountered, fZ, Jr);
-         const aZ = ZZ.charCodeAt(fZ),
-           sZ = ZZ.length;
-         if (60 === aZ || 62 === aZ)
-           for (; fZ < sZ && !Kr(ZZ.charCodeAt(fZ));) fZ++;
-         else
-           for (oa.assert(124 === aZ || 61 === aZ); fZ < sZ;) {
-             const QZ = ZZ.charCodeAt(fZ);
-             if ((61 === QZ || 62 === QZ) && QZ !== aZ && cr(ZZ, fZ)) break;
-             fZ++
+       updateScaler() {
+         let kk = this.scaler;
+         return this.scaler = this.heightMap.height <= 7e6 ? iS : new VS(this.heightOracle, this.heightMap, this.viewports), kk.eq(this.scaler) ? 0 : 2
+       }
+       updateViewportLines() {
+         this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (kk => {
+           this.viewportLines.push(YS(kk, this.scaler))
+         }))
+       }
+       update(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.state = kk.state;
+         let Ck = this.stateDeco;
+         this.stateDeco = GS(this.state);
+         let Sk = kk.changedRanges,
+           Tk = VC.extendWithRanges(Sk, function(kk, ek, Ck) {
+ ... (56 more added lines; see GitHub link above)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8717` → after: `L10334-L10342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10334-L10342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10334-L10342) · [Before (L8717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8717)

```diff
-         return fZ
+           Pk > 0 && xk > 0 ? Yk = Math.max(Pk, xk) : Pk < 0 && xk < 0 && (Yk = Math.min(Pk, xk)), zX();
+           for (let Ck of this.viewports) {
+             let Tk = Ck.from == this.viewport.from ? ek : kk.docView.measureVisibleLineHeights(Ck);
+             this.heightMap = (wk ? tX.empty().applyChanges(this.stateDeco, Xk.F.empty, this.heightOracle, [new VC(0, 0, 0, kk.state.doc.length)]) : this.heightMap).updateHeight(Sk, 0, wk, new DX(Ck.from, Tk))
+           }
+           LX && (Vk |= 2)
+         }
+         let yk = !this.viewportIsAppropriate(this.viewport, Yk) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
+         return yk && (2 & Vk && (Vk |= this.updateScaler()), this.viewport = this.getViewport(Yk, this.scrollTarget), Vk |= this.updateForViewport()), (2 & Vk || yk) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updat … [truncated]
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8719-L8722` → after: `L10344-L10345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10344-L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10344-L10345) · [Before (L8719-L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8719-L8722)

```diff
-       var Ar = /^#!.*/;
- 
-       function Wr(ZZ, fZ) {
-         return oa.assert(0 === fZ), Ar.test(ZZ)
+       get visibleTop() {
+         return this.scaler.fromDOM(this.pixelViewport.top)
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8724-L8726` → after: `L10347-L10348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10347-L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10347-L10348) · [Before (L8724-L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8724-L8726)

```diff
- 
-       function Sr(ZZ, fZ) {
-         return fZ += Ar.exec(ZZ)[0].length
+       get visibleBottom() {
+         return this.scaler.fromDOM(this.pixelViewport.bottom)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8728-L8736` → after: `L10350-L10367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10350-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10350-L10367) · [Before (L8728-L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8728-L8736)

```diff
- 
-       function Lr(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-         let yZ, rZ, NZ, gZ, IZ = !1,
-           CZ = aZ,
-           KZ = pZ;
-         if (0 === QZ) {
-           CZ = !0;
-           const ZZ = Hr(fZ);
-           ZZ && (QZ = ZZ.length)
+       getViewport(kk, ek) {
+         let Ck = .5 - Math.max(-.5, Math.min(.5, kk / 1e3 / 2)),
+           Xk = this.heightMap,
+           Sk = this.heightOracle,
+           {
+             visibleTop: Tk,
+             visibleBottom: wk
+           } = this,
+           ik = new oS(Xk.lineAt(Tk - 1e3 * Ck, sX.ByHeight, Sk, 0, 0).from, Xk.lineAt(wk + 1e3 * (1 - Ck), sX.ByHeight, Sk, 0, 0).to);
+         if (ek) {
+           let {
+             head: kk
+           } = ek.range;
+           if (kk < ik.from || kk > ik.to) {
+             let Ck, Tk = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
+               wk = Xk.lineAt(kk, sX.ByPos, Sk, 0, 0);
+ ... (2 more added lines; see GitHub link above)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8738-L8778` → after: `L10369-L10420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10369-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10369-L10420) · [Before (L8738-L8778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8738-L8778)

```diff
-         ZZ: for (; QZ >= 0 && QZ < fZ.length;) {
-           const pZ = fZ.charCodeAt(QZ);
-           switch (pZ) {
-             case 13:
-               10 === fZ.charCodeAt(QZ + 1) && QZ++;
-             case 10:
-               if (QZ++, aZ) break ZZ;
-               CZ = !0, IZ && (gZ = !0);
-               continue;
-             case 9:
-             case 11:
-             case 12:
-             case 32:
-               QZ++;
-               continue;
-             case 47:
- ... (25 more removed lines; see GitHub link above)
+         return ik
+       }
+       mapViewport(kk, ek) {
+         let Ck = ek.mapPos(kk.from, -1),
+           Xk = ek.mapPos(kk.to, 1);
+         return new oS(this.heightMap.lineAt(Ck, sX.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Xk, sX.ByPos, this.heightOracle, 0, 0).to)
+       }
+       viewportIsAppropriate(kk) {
+         let {
+           from: ek,
+           to: Ck
+         } = kk, Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (!this.inView) return !0;
+         let {
+           top: Sk
+         } = this.heightMap.lineAt(ek, sX.ByPos, this.heightOracle, 0, 0), {
+ ... (36 more added lines; see GitHub link above)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8780-L8784` → after: `L10422-L10447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10422-L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10422-L10447) · [Before (L8780-L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8780-L8784)

```diff
-               break ZZ;
-             default:
-               if (pZ > 127 && Ir(pZ)) {
-                 IZ && Kr(pZ) && (gZ = !0), QZ++;
-                 continue
+               let kk = this.gapSize(Vk, Sk, wk, Yk);
+               Kk = new CS(Sk, wk, kk, Ck || kk < 2e6 ? kk : 2e6)
+             }
+             ik.push(Kk)
+           },
+           Vk = ek => {
+             if (ek.length < wk || ek.type != bk.Text) return;
+             let Tk = function(kk, ek, Ck) {
+               let Sk = [],
+                 Tk = kk,
+                 wk = 0;
+               Xk.z.spans(Ck, kk, ek, {
+                 span() {},
+                 point(kk, ek) {
+                   kk > Tk && (Sk.push({
+                     from: Tk,
+ ... (10 more added lines; see GitHub link above)
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8786-L8789` → after: `L10449-L10478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10449-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10449-L10478) · [Before (L8786-L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8786-L8789)

```diff
-               break ZZ
-           }
-         }
-         return IZ && (KZ = sZ(yZ, rZ, NZ, gZ, GZ, KZ)), KZ
+             }(ek.from, ek.to, this.stateDeco);
+             if (Tk.total < wk) return;
+             let ik, Vk, Yk = this.scrollTarget ? this.scrollTarget.range.head : null;
+             if (Ck) {
+               let kk, Ck, Xk = Sk / this.heightOracle.lineLength * this.heightOracle.lineHeight;
+               if (null != Yk) {
+                 let Sk = wS(Tk, Yk),
+                   wk = ((this.visibleBottom - this.visibleTop) / 2 + Xk) / ek.height;
+                 kk = Sk - wk, Ck = Sk + wk
+               } else kk = (this.visibleTop - ek.top - Xk) / ek.height, Ck = (this.visibleBottom - ek.top + Xk) / ek.height;
+               ik = TS(Tk, kk), Vk = TS(Tk, Ck)
+             } else {
+               let Ck = Tk.total * this.heightOracle.charWidth,
+                 Xk = Sk * this.heightOracle.charWidth,
+                 wk = 0;
+               if (Ck > 2e6)
+ ... (14 more added lines; see GitHub link above)
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8791-L8793` → after: `L10480-L10482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10480-L10482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10480-L10482) · [Before (L8791-L8793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8791-L8793)

```diff
- 
-       function er(ZZ, fZ, QZ, aZ) {
-         return Lr(!1, ZZ, fZ, !1, QZ, aZ)
+       gapSize(kk, ek, Ck, Xk) {
+         let Sk = wS(Xk, Ck) - wS(Xk, ek);
+         return this.heightOracle.lineWrapping ? kk.height * Sk : Xk.total * this.heightOracle.charWidth * Sk
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8795-L8797` → after: `L10484-L10485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10484-L10485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10484-L10485) · [Before (L8795-L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8795-L8797)

```diff
- 
-       function Mr(ZZ, fZ, QZ, aZ) {
-         return Lr(!1, ZZ, fZ, !0, QZ, aZ)
+       updateLineGaps(kk) {
+         CS.same(kk, this.lineGaps) || (this.lineGaps = kk, this.lineGapDeco = rk.set(kk.map((kk => kk.draw(this, this.heightOracle.lineWrapping)))))
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8799-L8801` → after: `L10487-L10508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10487-L10508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10487-L10508) · [Before (L8799-L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8799-L8801)

```diff
- 
-       function Xr(ZZ, fZ, QZ, aZ, sZ) {
-         return Lr(!0, ZZ, fZ, !1, QZ, aZ, sZ)
+       computeVisibleRanges(kk) {
+         let ek = this.stateDeco;
+         this.lineGaps.length && (ek = ek.concat(this.lineGapDeco));
+         let Ck = [];
+         Xk.z.spans(ek, this.viewport.from, this.viewport.to, {
+           span(kk, ek) {
+             Ck.push({
+               from: kk,
+               to: ek
+             })
+           },
+           point() {}
+         }, 20);
+         let Sk = 0;
+         if (Ck.length != this.pCk.length) Sk = 12;
+         else
+ ... (6 more added lines; see GitHub link above)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8803-L8805` → after: `L10510-L10511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10510-L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10510-L10511) · [Before (L8803-L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8803-L8805)

```diff
- 
-       function dr(ZZ, fZ, QZ, aZ, sZ) {
-         return Lr(!0, ZZ, fZ, !0, QZ, aZ, sZ)
+       lineBlockAt(kk) {
+         return kk >= this.viewport.from && kk <= this.viewport.to && this.viewportLines.find((ek => ek.from <= kk && ek.to >= kk)) || YS(this.heightMap.lineAt(kk, sX.ByPos, this.heightOracle, 0, 0), this.scaler)
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8807-L8815` → after: `L10513-L10514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10513-L10514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10513-L10514) · [Before (L8807-L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8807-L8815)

```diff
- 
-       function Er(ZZ, fZ, QZ, aZ, sZ) {
-         let GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : [];
-         return GZ.push({
-           kind: QZ,
-           pos: ZZ,
-           end: fZ,
-           hasTrailingNewLine: aZ
-         }), GZ
+       lineBlockAtHeight(kk) {
+         return kk >= this.viewportLines[0].top && kk <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((ek => ek.top <= kk && ek.bottom >= kk)) || YS(this.heightMap.lineAt(this.scaler.fromDOM(kk), sX.ByHeight, this.heightOracle, 0, 0), this.sc … [truncated]
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8817-L8819` → after: `L10516-L10517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10516-L10517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10516-L10517) · [Before (L8817-L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8817-L8819)

```diff
- 
-       function tr(ZZ, fZ) {
-         return Xr(ZZ, fZ, Er, void 0, void 0)
+       getScrollOffset() {
+         return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8821-L8823` → after: `L10519-L10521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10519-L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10519-L10521) · [Before (L8821-L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8821-L8823)

```diff
- 
-       function ir(ZZ, fZ) {
-         return dr(ZZ, fZ, Er, void 0, void 0)
+       scrollAnchorAt(kk) {
+         let ek = this.lineBlockAtHeight(kk + 8);
+         return ek.from >= this.viewport.from || this.viewportLines[0].top - kk > 200 ? ek : this.viewportLines[0]
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8825-L8828` → after: `L10523-L10524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10523-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10523-L10524) · [Before (L8825-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8825-L8828)

```diff
- 
-       function Hr(ZZ) {
-         const fZ = Ar.exec(ZZ);
-         if (fZ) return fZ[0]
+       elementAtHeight(kk) {
+         return YS(this.heightMap.blockAt(this.scaler.fromDOM(kk), this.heightOracle, 0, 0), this.scaler)
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8830-L8832` → after: `L10526-L10527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10526-L10527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10526-L10527) · [Before (L8830-L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8830-L8832)

```diff
- 
-       function Pr(ZZ, fZ) {
-         return qr(ZZ) || 36 === ZZ || 95 === ZZ || ZZ > 127 && ly(ZZ, fZ)
+       get docHeight() {
+         return this.scaler.toDOM(this.heightMap.height)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8834-L8838` → after: `L10529-L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10529-L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10529-L10530) · [Before (L8834-L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8834-L8838)

```diff
- 
-       function Ur(ZZ, fZ, QZ) {
-         return zr(ZZ) || 36 === ZZ || 1 === QZ && (45 === ZZ || 58 === ZZ) || ZZ > 127 && function(ZZ, fZ) {
-           return my(ZZ, fZ >= 2 ? Oy : Dy)
-         }(ZZ, fZ)
+       get contentHeight() {
+         return this.docHeight + this.paddingTop + this.paddingBottom
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8840-L8846` → after: `L10532-L10535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10532-L10535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10532-L10535) · [Before (L8840-L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8840-L8846)

```diff
- 
-       function kr(ZZ, fZ, QZ) {
-         let aZ = Dr(ZZ, 0);
-         if (!Pr(aZ, fZ)) return !1;
-         for (let sZ = Yr(aZ); sZ < ZZ.length; sZ += Yr(aZ))
-           if (!Ur(aZ = Dr(ZZ, sZ), fZ, QZ)) return !1;
-         return !0
+     }
+     class oS {
+       constructor(kk, ek) {
+         this.from = kk, this.to = ek
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8849-L8854` → after: `L10539-L10588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10539-L10588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10539-L10588) · [Before (L8849-L8854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8849-L8854)

```diff
-       function Vr(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           aZ = arguments.length > 4 ? arguments[4] : void 0,
-           sZ = arguments.length > 5 ? arguments[5] : void 0;
-         var GZ, pZ, yZ, rZ, NZ, gZ, IZ, KZ, vZ = arguments.length > 3 ? arguments[3] : void 0,
-           uZ = 0,
+     function TS(kk, ek) {
+       let {
+         total: Ck,
+         Ld: Xk
+       } = kk;
+       if (ek <= 0) return Xk[0].from;
+       if (ek >= 1) return Xk[Xk.length - 1].to;
+       let Sk = Math.floor(Ck * ek);
+       for (let Tk = 0;; Tk++) {
+         let {
+           from: kk,
+           to: ek
+         } = Xk[Tk], Ck = ek - kk;
+         if (Sk <= Ck) return kk + Sk;
+         Sk -= Ck
+       }
+ ... (34 more added lines; see GitHub link above)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8857-L9141` → after: `L10591-L10646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10591-L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10591-L10646) · [Before (L8857-L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L8857-L9141)

```diff
-         jZ(vZ, sZ, arguments.length > 6 ? arguments[6] : void 0);
-         var hZ = {
-           getTokenFullStart: () => yZ,
-           getStartPos: () => yZ,
-           getTokenEnd: () => GZ,
-           getTextPos: () => GZ,
-           getToken: () => NZ,
-           getTokenStart: () => rZ,
-           getTokenPos: () => rZ,
-           getTokenText: () => vZ.substring(rZ, GZ),
-           getTokenValue: () => gZ,
-           hasUnicodeEscape: () => 0 !== (1024 & IZ),
-           hasExtendedUnicodeEscape: () => 0 !== (8 & IZ),
-           hasPrecedingLineBreak: () => 0 !== (1 & IZ),
-           hasPrecedingJSDocComment: () => 0 !== (2 & IZ),
-           hasPrecedingJSDocLeadingAsterisks: () => 0 !== (32768 & IZ),
- ... (269 more removed lines; see GitHub link above)
+         this.viewports = Ck.map((Ck => {
+           let {
+             from: Sk,
+             to: Tk
+           } = Ck, wk = ek.lineAt(Sk, sX.ByPos, kk, 0, 0).top, ik = ek.lineAt(Tk, sX.ByPos, kk, 0, 0).bottom;
+           return Xk += ik - wk, {
+             from: Sk,
+             to: Tk,
+             top: wk,
+             bottom: ik,
+             domTop: 0,
+             domBottom: 0
+           }
+         })), this.scale = (7e6 - Xk) / (ek.height - Xk);
+         for (let wk of this.viewports) wk.domTop = Tk + (wk.top - Sk) * this.scale, Tk = wk.domBottom = wk.domTop + (wk.bottom - wk.top), Sk = wk.bottom
+       }
+ ... (40 more added lines; see GitHub link above)
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9143-L9577` → after: `L10648-L10796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR10648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L10648-L10796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L10648-L10796) · [Before (L9143-L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9143-L9577)

```diff
-                     function iZ(ZZ) {
-                       return 93 === ZZ || -1 === ZZ || GZ >= pZ
-                     }
- 
-                     function HZ() {
-                       for (oa.assertEqual(JZ(GZ - 1), 91), 94 === cZ(GZ) && GZ++;;) {
-                         if (iZ(cZ(GZ))) return;
-                         const ZZ = GZ,
-                           fZ = YZ();
-                         if (45 === cZ(GZ)) {
-                           if (iZ(cZ(++GZ))) return;
-                           !fZ && zZ && bZ(dy.A_character_class_range_must_not_be_bounded_by_another_character_class, ZZ, GZ - 1 - ZZ);
-                           const QZ = GZ,
-                             aZ = YZ();
-                           if (!aZ && zZ) {
-                             bZ(dy.A_character_class_range_must_not_be_bounded_by_another_character_class, QZ, GZ - QZ);
- ... (419 more removed lines; see GitHub link above)
+     function xS(kk, ek, Ck) {
+       return new Sk.c(ek, {
+         finish: ek => /&/.test(ek) ? ek.replace(/&\w*/, (ek => {
+           if ("&" == ek) return kk;
+           if (!Ck || !Ck[ek]) throw new RangeError(`Unsupported selector: ${ek}`);
+           return Ck[ek]
+         })) : kk + " " + ek
+       })
+     }
+     const cS = xS("." + KS, {
+         "&": {
+           position: "relative !important",
+           boxSizing: "border-box",
+           "&.cm-focused": {
+             outline: "1px dotted #212121"
+           },
+ ... (133 more added lines; see GitHub link above)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9580-L9591` → after: `L11018-L11037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11018-L11037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11018-L11037) · [Before (L9580-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9580-L9591)

```diff
- 
-         function AZ() {
-           let ZZ = GZ,
-             fZ = !1,
-             QZ = !1,
-             aZ = "";
-           for (;;) {
-             const sZ = JZ(GZ);
-             if (95 !== sZ) {
-               if (!vr(sZ)) break;
-               fZ = !0, QZ = !1, GZ++
-             } else IZ |= 512, fZ ? (fZ = !1, QZ = !0, aZ += vZ.substring(ZZ, GZ)) : (IZ |= 16384, bZ(QZ ? dy.Multiple_consecutive_numeric_separators_are_not_permitted : dy.Numeric_separators_are_not_allowed_here, GZ, 1)), ZZ = ++GZ
+       }
+       onSelectionChange(kk) {
+         let ek = this.selectionChanged;
+         if (!this.readSelectionRange() || this.delayedAndroidKey) return;
+         let {
+           view: Ck
+         } = this, Xk = this.selectionRange;
+         if (Ck.state.facet(me) ? Ck.root.activeElement != this.dom : !Ik(this.dom, Xk)) return;
+         let Sk = Xk.anchorNode && Ck.docView.tile.nearest(Xk.anchorNode);
+         Sk && Sk.isWidget() && Sk.widget.ignoreEvent(kk) ? ek || (this.selectionChanged = !1) : (lk.ie && lk.ie_version <= 11 || lk.android && lk.chrome) && !Ck.state.selection.main.empty && Xk.focusNode && Wk(Xk.focusNode, Xk.focusOffset, Xk.anchorNode, Xk.anchorOffset) ? this.f … [truncated]
+       }
+       readSelectionRange() {
+         let {
+           view: kk
+         } = this, ek = Ek(kk.root);
+         if (!ek) return !1;
+ ... (4 more added lines; see GitHub link above)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9593-L9594` → after: `L11039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11039) · [Before (L9593-L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9593-L9594)

```diff
-           return 95 === JZ(GZ - 1) && (IZ |= 16384, bZ(dy.Numeric_separators_are_not_allowed_here, GZ - 1, 1)), aZ + vZ.substring(ZZ, GZ)
-         }
+           let Ck = null;
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9596-L9600` → after: `L11041-L11052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11041-L11052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11041-L11052) · [Before (L9596-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9596-L9600)

```diff
-         function WZ() {
-           let ZZ, fZ, QZ, aZ = GZ;
-           if (48 === JZ(GZ))
-             if (95 === JZ(++GZ)) IZ |= 16896, bZ(dy.Numeric_separators_are_not_allowed_here, GZ, 1), GZ--, ZZ = AZ();
-             else if (LZ()) {
+           function Xk(kk) {
+             kk.preventDefault(), kk.stopImmediatePropagation(), Ck = kk.getTargetRanges()[0]
+           }
+           return kk.contentDOM.addEventListener("beforeinput", Xk, !0), kk.dom.ownerDocument.execCommand("indent"), kk.contentDOM.removeEventListener("beforeinput", Xk, !0), Ck ? lS(kk, Ck) : null
+         }(this.view, ek) || ek;
+         if (!Ck || this.selectionRange.eq(Ck)) return !1;
+         let Xk = Ik(this.dom, Ck);
+         return Xk && !this.selectionChanged && kk.inputState.lastFocusTime > Date.now() - 200 && kk.inputState.lastTouchTime < Date.now() - 300 && function(kk, ek) {
+           let Ck = ek.focusNode,
+             Xk = ek.focusOffset;
+           if (!Ck || ek.anchorNode != Ck || ek.anchorOffset != Xk) return !1;
+           for (Xk = Math.min(Xk, Ok(Ck));;)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9602-L9605` → after: `L11054-L11059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11054-L11059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11054-L11059) · [Before (L9602-L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9602-L9605)

```diff
-               gZ = "" + parseInt(gZ, 8), IZ |= 32;
-               const ZZ = 41 === NZ,
-                 fZ = (ZZ ? "-" : "") + "0o" + (+gZ).toString(8);
-               return ZZ && aZ--, bZ(dy.Octal_literals_are_not_allowed_Use_the_syntax_0, aZ, GZ - aZ, fZ), 9
+               if (1 != Ck.nodeType) return !1;
+               let kk = Ck.childNodes[Xk - 1];
+               "false" == kk.contentEditable ? Xk-- : (Ck = kk, Xk = Ok(Ck))
+             } else {
+               if (Ck == kk) return !0;
+               Xk = Hk(Ck), Ck = Ck.parentNode
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9607-L9640` → after: `L11061-L11080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11061-L11080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11061-L11080) · [Before (L9607-L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9607-L9640)

```diff
-             ZZ = "0"
-           } else IZ |= 8192, ZZ = "" + +gZ;
-           else ZZ = AZ();
-           46 === JZ(GZ) && (GZ++, fZ = AZ());
-           let sZ, pZ = GZ;
-           if (69 === JZ(GZ) || 101 === JZ(GZ)) {
-             GZ++, IZ |= 16, 43 !== JZ(GZ) && 45 !== JZ(GZ) || GZ++;
-             const ZZ = GZ,
-               fZ = AZ();
-             fZ ? (QZ = vZ.substring(pZ, ZZ) + fZ, pZ = GZ) : bZ(dy.Digit_expected)
-           }
-           if (512 & IZ ? (sZ = ZZ, fZ && (sZ += "." + fZ), QZ && (sZ += QZ)) : sZ = vZ.substring(aZ, pZ), 8192 & IZ) return bZ(dy.Decimals_with_leading_zeros_are_not_allowed, aZ, pZ - aZ), gZ = "" + +sZ, 9;
-           if (void 0 !== fZ || 16 & IZ) return SZ(aZ, void 0 === fZ && !!(16 & IZ)), gZ = "" + +sZ, 9;
-           {
-             gZ = sZ;
-             const ZZ = VZ();
- ... (18 more removed lines; see GitHub link above)
+         }(this.dom, Ck) ? (this.view.inputState.lastFocusTime = 0, kk.docView.updateSelection(), !1) : (this.selectionRange.setRange(Ck), Xk && (this.selectionChanged = !0), !0)
+       }
+       setSelectionRange(kk, ek) {
+         this.selectionRange.set(kk.node, kk.offset, ek.node, ek.offset), this.selectionChanged = !1
+       }
+       clearSelectionRange() {
+         this.selectionRange.set(null, 0, null, 0)
+       }
+       listenForScroll() {
+         this.parentCheck = -1;
+         let kk = 0,
+           ek = null;
+         for (let Ck = this.dom; Ck;)
+           if (1 == Ck.nodeType) !ek && kk < this.scrollTargets.length && this.scrollTargets[kk] == Ck ? kk++ : ek || (ek = this.scrollTargets.slice(0, kk)), ek && ek.push(Ck), Ck = Ck.assignedSlot || Ck.parentNode;
+           else {
+             if (11 != Ck.nodeType) break;
+ ... (4 more added lines; see GitHub link above)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9642-L9644` → after: `L11082-L11088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11082-L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11082-L11088) · [Before (L9642-L9644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9642-L9644)

```diff
- 
-         function eZ(ZZ, fZ) {
-           return MZ(ZZ, !0, fZ)
+       }
+       ignore(kk) {
+         if (!this.active) return kk();
+         try {
+           return this.stop(), kk()
+         } finally {
+           this.start(), this.clear()
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9646-L9657` → after: `L11090-L11106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11090-L11106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11090-L11106) · [Before (L9646-L9657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9646-L9657)

```diff
- 
-         function MZ(ZZ, fZ, QZ) {
-           let aZ = [],
-             sZ = !1,
-             pZ = !1;
-           for (; aZ.length < ZZ || fZ;) {
-             let ZZ = JZ(GZ);
-             if (QZ && 95 === ZZ) IZ |= 512, sZ ? (sZ = !1, pZ = !0) : bZ(pZ ? dy.Multiple_consecutive_numeric_separators_are_not_permitted : dy.Numeric_separators_are_not_allowed_here, GZ, 1), GZ++;
-             else {
-               if (sZ = QZ, ZZ >= 65 && ZZ <= 70) ZZ += 32;
-               else if (!(ZZ >= 48 && ZZ <= 57 || ZZ >= 97 && ZZ <= 102)) break;
-               aZ.push(ZZ), GZ++, pZ = !1
+       }
+       start() {
+         this.active || (this.observer.observe(this.dom, AS), yS && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
+       }
+       stop() {
+         this.active && (this.active = !1, this.observer.disconnect(), yS && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
+       }
+       clear() {
+         this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
+       }
+       delayAndroidKey(kk, ek) {
+         var Ck;
+         if (!this.delayedAndroidKey) {
+           let kk = () => {
+             let kk = this.delayedAndroidKey;
+             if (kk) {
+ ... (1 more added lines; see GitHub link above)
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9659-L9660` → after: `L11108-L11109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11108-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11108-L11109) · [Before (L9659-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9659-L9660)

```diff
-           }
-           return aZ.length < ZZ && (aZ = []), 95 === JZ(GZ - 1) && bZ(dy.Numeric_separators_are_not_allowed_here, GZ - 1, 1), String.fromCharCode(...aZ)
+           };
+           this.flushingAndroidKey = this.view.win.requestAnimationFrame(kk)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9662-L9686` → after: `L11111-L11143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11111-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11111-L11143) · [Before (L9662-L9686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9662-L9686)

```diff
- 
-         function XZ() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           const fZ = JZ(GZ);
-           let QZ = "",
-             aZ = ++GZ;
-           for (;;) {
-             if (GZ >= pZ) {
-               QZ += vZ.substring(aZ, GZ), IZ |= 4, bZ(dy.Unterminated_string_literal);
-               break
-             }
-             const sZ = JZ(GZ);
-             if (sZ === fZ) {
-               QZ += vZ.substring(aZ, GZ), GZ++;
-               break
-             }
- ... (9 more removed lines; see GitHub link above)
+         this.delayedAndroidKey && "Enter" != kk || (this.delayedAndroidKey = {
+           key: kk,
+           keyCode: ek,
+           force: this.lastChange < Date.now() - 50 || !!(null === (Ck = this.delayedAndroidKey) || void 0 === Ck ? void 0 : Ck.force)
+         })
+       }
+       clearDelayedAndroidKey() {
+         this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1
+       }
+       flushSoon() {
+         this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame((() => {
+           this.delayedFlush = -1, this.flush()
+         })))
+       }
+       forceFlush() {
+         this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush()
+ ... (17 more added lines; see GitHub link above)
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9688-L9709` → after: `L11145-L11148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11145-L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11145-L11148) · [Before (L9688-L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9688-L9709)

```diff
- 
-         function dZ(ZZ) {
-           const fZ = 96 === JZ(GZ);
-           let QZ, aZ = ++GZ,
-             sZ = "";
-           for (;;) {
-             if (GZ >= pZ) {
-               sZ += vZ.substring(aZ, GZ), IZ |= 4, bZ(dy.Unterminated_template_literal), QZ = fZ ? 15 : 18;
-               break
-             }
-             const yZ = JZ(GZ);
-             if (96 === yZ) {
-               sZ += vZ.substring(aZ, GZ), GZ++, QZ = fZ ? 15 : 18;
-               break
-             }
-             if (36 === yZ && GZ + 1 < pZ && 123 === JZ(GZ + 1)) {
- ... (6 more removed lines; see GitHub link above)
+         return {
+           from: ek,
+           to: Ck,
+           typeOver: Xk
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9711-L9782` → after: `L11150-L11183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11150-L11183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11150-L11183) · [Before (L9711-L9782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9711-L9782)

```diff
- 
-         function EZ(fZ) {
-           const QZ = GZ;
-           if (++GZ >= pZ) return bZ(dy.Unexpected_end_of_text), "";
-           const aZ = JZ(GZ);
-           switch (GZ++, aZ) {
-             case 48:
-               if (GZ >= pZ || !vr(JZ(GZ))) return "\0";
-             case 49:
-             case 50:
-             case 51:
-               GZ < pZ && hr(JZ(GZ)) && GZ++;
-             case 52:
-             case 53:
-             case 54:
-             case 55:
- ... (56 more removed lines; see GitHub link above)
+       }
+       readChange() {
+         let {
+           from: kk,
+           to: ek,
+           typeOver: Ck
+         } = this.processRecords(), Xk = this.selectionChanged && Ik(this.dom, this.selectionRange);
+         if (kk < 0 && !Xk) return null;
+         kk > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
+         let Sk = new XX(this.view, kk, ek, Ck);
+         return this.view.docView.domChanged = {
+           newSel: Sk.newSel ? Sk.newSel.main : null
+         }, Sk
+       }
+       flush() {
+         let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+ ... (18 more added lines; see GitHub link above)
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9786-L9803` → after: `L11212-L11264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11212-L11264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11212-L11264) · [Before (L9786-L9803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9786-L9803)

```diff
-         function tZ(ZZ) {
-           const fZ = GZ,
-             QZ = GZ += 3,
-             aZ = eZ(1, !1),
-             sZ = aZ ? parseInt(aZ, 16) : -1;
-           let yZ = !1;
-           return sZ < 0 ? (ZZ && bZ(dy.Hexadecimal_digit_expected), yZ = !0) : sZ > 1114111 && (ZZ && bZ(dy.An_extended_Unicode_escape_value_must_be_between_0x0_and_0x10FFFF_inclusive, QZ, GZ - QZ), yZ = !0), GZ >= pZ ? (ZZ && bZ(dy.Unexpected_end_of_text), yZ = !0) : 125 === JZ( … [truncated]
-         }
- 
-         function iZ() {
-           if (GZ + 5 < pZ && 117 === JZ(GZ + 1)) {
-             const ZZ = GZ;
-             GZ += 2;
-             const fZ = function(ZZ, fZ) {
-               const QZ = MZ(ZZ, !1, fZ);
-               return QZ ? parseInt(QZ, 16) : -1
- ... (2 more removed lines; see GitHub link above)
+     function RS(kk, ek, Ck) {
+       for (; ek;) {
+         let Xk = uC.get(ek);
+         if (Xk && Xk.parent == kk) return Xk;
+         let Sk = ek.parentNode;
+         ek = Sk != kk.dom ? Sk : Ck > 0 ? ek.nextSibling : ek.previousSibling
+       }
+       return null
+     }
+ 
+     function lS(kk, ek) {
+       let Ck = ek.startContainer,
+         Xk = ek.startOffset,
+         Sk = ek.endContainer,
+         Tk = ek.endOffset,
+         wk = kk.docView.domAtPos(kk.state.selection.main.anchor, 1);
+ ... (37 more added lines; see GitHub link above)
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9805-L9814` → after: `L11266-L11285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11266-L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11266-L11285) · [Before (L9805-L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9805-L9814)

```diff
-           return -1
-         }
- 
-         function HZ() {
-           if (117 === oZ(GZ + 1) && 123 === oZ(GZ + 2)) {
-             const ZZ = GZ;
-             GZ += 3;
-             const fZ = eZ(1, !1),
-               QZ = fZ ? parseInt(fZ, 16) : -1;
-             return GZ = ZZ, QZ
+           let dk = {
+             from: Yk.from + ik,
+             to: Yk.toA + ik,
+             insert: Xk.F.of(Ck.text.slice(Yk.from, Yk.toB).split("\n"))
+           };
+           if ((lk.mac || lk.android) && dk.from == wk - 1 && /^\. ?$/.test(Ck.text) && "off" == kk.contentDOM.getAttribute("autocorrect") && (dk = {
+               from: ik,
+               to: Gk,
+               insert: Xk.F.of([Ck.text.replace(".", " ")])
+             }), this.pendingContextChange = dk, !kk.state.readOnly) {
+             let ek = this.to - this.from + (dk.to - dk.from + dk.insert.length);
+             TX(kk, dk, Xk.j.single(this.toEditorPos(Ck.selectionStart, ek), this.toEditorPos(Ck.selectionEnd, ek)))
+           }
+           this.pendingContextChange && (this.revertPending(kk.state), this.setSelection(kk.state)), dk.from < dk.to && !dk.insert.length && kk.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(ek.text.slice(Math.max(0, Ck.updateRangeStart - 1), Math.min(ek.text.l … [truncated]
+         }, this.handlers.characterboundsupdate = Ck => {
+           let Xk = [],
+ ... (4 more added lines; see GitHub link above)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9816-L9829` → after: `L11287-L11302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11287-L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11287-L11302) · [Before (L9816-L9829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9816-L9829)

```diff
-           return -1
-         }
- 
-         function PZ() {
-           let fZ = "",
-             QZ = GZ;
-           for (; GZ < pZ;) {
-             let aZ = oZ(GZ);
-             if (Ur(aZ, ZZ)) GZ += Yr(aZ);
-             else {
-               if (92 !== aZ) break;
-               if (aZ = HZ(), aZ >= 0 && Ur(aZ, ZZ)) {
-                 fZ += tZ(!0), QZ = GZ;
-                 continue
+           ek.updateCharacterBounds(Ck.rangeStart, Xk)
+         }, this.handlers.textformatupdate = ek => {
+           let Ck = [];
+           for (let kk of ek.getTextFormats()) {
+             let ek = kk.underlineStyle,
+               Xk = kk.underlineThickness;
+             if (!/none/i.test(ek) && !/none/i.test(Xk)) {
+               let Sk = this.toEditorPos(kk.rangeStart),
+                 Tk = this.toEditorPos(kk.rangeEnd);
+               if (Sk < Tk) {
+                 let kk = `text-decoration: underline ${/^[a-z]/.test(ek)?ek+" ":"Dashed"==ek?"dashed ":"Squiggle"==ek?"wavy ":""}${/thin/i.test(Xk)?1:2}px`;
+                 Ck.push(rk.mark({
+                   attributes: {
+                     style: kk
+                   }
+                 }).range(Sk, Tk))
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9835-L9845` → after: `L11306-L11316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11306-L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11306-L11316) · [Before (L9835-L9845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9835-L9845)

```diff
-           return fZ += vZ.substring(QZ, GZ), fZ
-         }
- 
-         function UZ() {
-           const ZZ = gZ.length;
-           if (ZZ >= 2 && ZZ <= 12) {
-             const ZZ = gZ.charCodeAt(0);
-             if (ZZ >= 97 && ZZ <= 122) {
-               const ZZ = Hy.get(gZ);
-               if (void 0 !== ZZ) return NZ = ZZ
-             }
+           kk.dispatch({
+             effects: He.of(rk.set(Ck))
+           })
+         }, this.handlers.compositionstart = () => {
+           kk.inputState.composing < 0 && (kk.inputState.composing = 0, kk.inputState.compositionFirstChange = !0)
+         }, this.handlers.compositionend = () => {
+           if (kk.inputState.composing = -1, kk.inputState.compositionFirstChange = null, this.composing) {
+             let {
+               drifted: ek
+             } = this.composing;
+             this.composing = null, ek && this.reset(kk.state)
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9847-L9859` → after: `L11318-L11324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11318-L11324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11318-L11324) · [Before (L9847-L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9847-L9859)

```diff
-           return NZ = 80
-         }
- 
-         function kZ(ZZ) {
-           let fZ = "",
-             QZ = !1,
-             aZ = !1;
-           for (;;) {
-             const sZ = JZ(GZ);
-             if (95 !== sZ) {
-               if (QZ = !0, !vr(sZ) || sZ - 48 >= ZZ) break;
-               fZ += vZ[GZ], GZ++, aZ = !1
-             } else IZ |= 512, QZ ? (QZ = !1, aZ = !0) : bZ(aZ ? dy.Multiple_consecutive_numeric_separators_are_not_permitted : dy.Numeric_separators_are_not_allowed_here, GZ, 1), GZ++
+         };
+         for (let Ck in this.handlers) ek.addEventListener(Ck, this.handlers[Ck]);
+         this.measureReq = {
+           read: kk => {
+             this.editContext.updateControlBounds(kk.contentDOM.getBoundingClientRect());
+             let ek = Ek(kk.root);
+             ek && ek.rangeCount && this.editContext.updateSelectionBounds(ek.getRangeAt(0).getBoundingClientRect())
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9863-L9868` → after: `L11327-L11337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11327-L11337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11327-L11337) · [Before (L9863-L9868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9863-L9868)

```diff
- 
-         function VZ() {
-           if (110 === JZ(GZ)) return gZ += "n", 384 & IZ && (gZ = WS(gZ) + "n"), GZ++, 10;
-           {
-             const ZZ = 128 & IZ ? parseInt(gZ.slice(2), 2) : 256 & IZ ? parseInt(gZ.slice(2), 8) : +gZ;
-             return gZ = "" + ZZ, 9
+       }
+       applyEdits(kk) {
+         let ek = 0,
+           Ck = !1,
+           Xk = this.pendingContextChange;
+         return kk.changes.iterChanges(((Sk, Tk, wk, ik, Gk) => {
+           if (Ck) return;
+           let Vk = Gk.length - (Tk - Sk);
+           if (Xk && Tk >= Xk.to) {
+             if (Xk.from == Sk && Xk.to == Tk && Xk.insert.eq(Gk)) return Xk = this.pendingContextChange = null, ek += Vk, void(this.to += Vk);
+             Xk = null, this.revertPending(kk.state)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9870-L10124` → after: `L11339-L11342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11339-L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11339-L11342) · [Before (L9870-L10124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L9870-L10124)

```diff
-         }
- 
-         function DZ() {
-           for (yZ = GZ, IZ = 0;;) {
-             if (rZ = GZ, GZ >= pZ) return NZ = 1;
-             const aZ = oZ(GZ);
-             if (0 === GZ && 35 === aZ && Wr(vZ, GZ)) {
-               if (GZ = Sr(vZ, GZ), fZ) continue;
-               return NZ = 6
-             }
-             switch (aZ) {
-               case 10:
-               case 13:
-                 if (IZ |= 1, fZ) {
-                   GZ++;
-                   continue
- ... (239 more removed lines; see GitHub link above)
+           if (Sk += ek, (Tk += ek) <= this.from) this.from += Vk, this.to += Vk;
+           else if (Sk < this.to) {
+             if (Sk < this.from || Tk > this.to || this.to - this.from + Gk.length > 3e4) return void(Ck = !0);
+             this.editContext.updateText(this.toContextPos(Sk), this.toContextPos(Tk), Gk.toString()), this.to += Vk
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10126-L10229` → after: `L11344-L11345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11344-L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11344-L11345) · [Before (L10126-L10229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10126-L10229)

```diff
-           return gZ = vZ.substring(yZ, GZ), -1 === QZ ? 13 : 12
-         }
- 
-         function mZ() {
-           switch (yZ = GZ, JZ(GZ)) {
-             case 34:
-             case 39:
-               return gZ = XZ(!0), NZ = 11;
-             default:
-               return DZ()
-           }
-         }
- 
-         function lZ() {
-           if (yZ = rZ = GZ, IZ = 0, GZ >= pZ) return NZ = 1;
-           const fZ = oZ(GZ);
- ... (88 more removed lines; see GitHub link above)
+           ek += Vk
+         })), Xk && !Ck && this.revertPending(kk.state), !Ck
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10231-L10233` → after: `L11347-L11350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11347-L11350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11347-L11350) · [Before (L10231-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10231-L10233)

```diff
- 
-       function Dr(ZZ, fZ) {
-         return ZZ.codePointAt(fZ)
+       update(kk) {
+         let ek = this.pendingContextChange,
+           Ck = kk.startState.selection.main;
+         this.composing && (this.composing.drifted || !kk.changes.touchesRange(Ck.from, Ck.to) && kk.transactions.some((kk => !kk.isUserEvent("input.type") && kk.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = kk.changes.mapP … [truncated]
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10235-L10237` → after: `L11352-L11356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11352-L11356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11352-L11356) · [Before (L10235-L10237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10235-L10237)

```diff
- 
-       function Yr(ZZ) {
-         return ZZ >= 65536 ? 2 : -1 === ZZ ? 0 : 1
+       resetRange(kk) {
+         let {
+           head: ek
+         } = kk.selection.main;
+         this.from = Math.max(0, ek - 1e4), this.to = Math.min(kk.doc.length, ek + 1e4)
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10239-L10247` → after: `L11358-L11359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11358-L11359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11358-L11359) · [Before (L10239-L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10239-L10247)

```diff
-       var Or = String.fromCodePoint ? ZZ => String.fromCodePoint(ZZ) : function(ZZ) {
-         if (oa.assert(0 <= ZZ && ZZ <= 1114111), ZZ <= 65535) return String.fromCharCode(ZZ);
-         const fZ = Math.floor((ZZ - 65536) / 1024) + 55296,
-           QZ = (ZZ - 65536) % 1024 + 56320;
-         return String.fromCharCode(fZ, QZ)
-       };
- 
-       function Fr(ZZ) {
-         return Or(ZZ)
+       reset(kk) {
+         this.resetRange(kk), this.editContext.updateText(0, this.editContext.text.length, kk.doc.sliceString(this.from, this.to)), this.setSelection(kk)
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10249-L10266` → after: `L11361-L11363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11361-L11363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11361-L11363) · [Before (L10249-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10249-L10266)

```diff
-       var Tr = new Map(Object.entries({
-           General_Category: "General_Category",
-           gc: "General_Category",
-           Script: "Script",
-           sc: "Script",
-           Script_Extensions: "Script_Extensions",
-           scx: "Script_Extensions"
-         })),
-         Rr = new Set(["ASCII", "ASCII_Hex_Digit", "AHex", "Alphabetic", "Alpha", "Any", "Assigned", "Bidi_Control", "Bidi_C", "Bidi_Mirrored", "Bidi_M", "Case_Ignorable", "CI", "Cased", "Changes_When_Casefolded", "CWCF", "Changes_When_Casemapped", "CWCM", "Changes_When_Lowercased … [truncated]
-         mr = new Set(["Basic_Emoji", "Emoji_Keycap_Sequence", "RGI_Emoji_Modifier_Sequence", "RGI_Emoji_Flag_Sequence", "RGI_Emoji_Tag_Sequence", "RGI_Emoji_ZWJ_Sequence", "RGI_Emoji"]),
-         lr = {
-           General_Category: new Set(["C", "Other", "Cc", "Control", "cntrl", "Cf", "Format", "Cn", "Unassigned", "Co", "Private_Use", "Cs", "Surrogate", "L", "Letter", "LC", "Cased_Letter", "Ll", "Lowercase_Letter", "Lm", "Modifier_Letter", "Lo", "Other_Letter", "Lt", "Titlecase_ … [truncated]
-           Script: new Set(["Adlm", "Adlam", "Aghb", "Caucasian_Albanian", "Ahom", "Arab", "Arabic", "Armi", "Imperial_Aramaic", "Armn", "Armenian", "Avst", "Avestan", "Bali", "Balinese", "Bamu", "Bamum", "Bass", "Bassa_Vah", "Batk", "Batak", "Beng", "Bengali", "Bhks", "Bhaiksuki" … [truncated]
-           Script_Extensions: void 0
-         };
- 
- ... (2 more removed lines; see GitHub link above)
+       revertPending(kk) {
+         let ek = this.pendingContextChange;
+         this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(ek.from), this.toContextPos(ek.from + ek.insert.length), kk.doc.sliceString(ek.from, ek.to))
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10268-L10270` → after: `L11365-L11369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11365-L11369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11365-L11369) · [Before (L10268-L10270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10268-L10270)

```diff
- 
-       function wr(ZZ) {
-         return af(ZZ, rA, CA)
+       setSelection(kk) {
+         let {
+           main: ek
+         } = kk.selection, Ck = this.toContextPos(Math.max(this.from, Math.min(this.to, ek.anchor))), Xk = this.toContextPos(ek.head);
+         this.editContext.selectionStart == Ck && this.editContext.selectionEnd == Xk || this.editContext.updateSelection(Ck, Xk)
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10272-L10304` → after: `L11371-L11375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11371-L11375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11371-L11375) · [Before (L10272-L10304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10272-L10304)

```diff
-       lr.Script_Extensions = lr.Script;
-       var jr = new Map([
-         [99, "lib.esnext.full.d.ts"],
-         [11, "lib.es2024.full.d.ts"],
-         [10, "lib.es2023.full.d.ts"],
-         [9, "lib.es2022.full.d.ts"],
-         [8, "lib.es2021.full.d.ts"],
-         [7, "lib.es2020.full.d.ts"],
-         [6, "lib.es2019.full.d.ts"],
-         [5, "lib.es2018.full.d.ts"],
-         [4, "lib.es2017.full.d.ts"],
-         [3, "lib.es2016.full.d.ts"],
-         [2, "lib.es6.d.ts"]
-       ]);
- 
-       function Br(ZZ) {
- ... (17 more removed lines; see GitHub link above)
+       rangeIsValid(kk) {
+         let {
+           head: ek
+         } = kk.selection.main;
+         return !(this.from > 0 && ek - this.from < 500 || this.to < kk.doc.length && this.to - ek < 500 || this.to - this.from > 3e4)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10306-L10308` → after: `L11377-L11381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11377-L11381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11377-L11381) · [Before (L10306-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10306-L10308)

```diff
- 
-       function ZN(ZZ) {
-         return ZZ.start + ZZ.length
+       toEditorPos(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
+         kk = Math.min(kk, ek);
+         let Ck = this.composing;
+         return Ck && Ck.drifted ? Ck.editorBase + (kk - Ck.contextBase) : kk + this.from
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10310-L10312` → after: `L11383-L11385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11383-L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11383-L11385) · [Before (L10310-L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10310-L10312)

```diff
- 
-       function fN(ZZ) {
-         return 0 === ZZ.length
+       toContextPos(kk) {
+         let ek = this.composing;
+         return ek && ek.drifted ? ek.contextBase + (kk - ek.editorBase) : kk - this.from
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10314-L10316` → after: `L11387-L11388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11387-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11387-L11388) · [Before (L10314-L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10314-L10316)

```diff
- 
-       function QN(ZZ, fZ) {
-         return fZ >= ZZ.start && fZ < ZN(ZZ)
+       destroy() {
+         for (let kk in this.handlers) this.editContext.removeEventListener(kk, this.handlers[kk])
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10318-L10320` → after: `L11390-L11393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11390-L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11390-L11393) · [Before (L10318-L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10318-L10320)

```diff
- 
-       function aN(ZZ, fZ) {
-         return fZ >= ZZ.pos && fZ <= ZZ.end
+     }
+     class nS {
+       get state() {
+         return this.viewState.state
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10322-L10324` → after: `L11395-L11396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11395-L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11395-L11396) · [Before (L10322-L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10322-L10324)

```diff
- 
-       function sN(ZZ, fZ) {
-         return fZ.start >= ZZ.start && ZN(fZ) <= ZN(ZZ)
+       get viewport() {
+         return this.viewState.viewport
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10326-L10328` → after: `L11398-L11399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11398-L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11398-L11399) · [Before (L10326-L10328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10326-L10328)

```diff
- 
-       function GN(ZZ, fZ) {
-         return fZ.pos >= ZZ.start && fZ.end <= ZN(ZZ)
+       get pCk() {
+         return this.viewState.pCk
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10330-L10332` → after: `L11401-L11402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11401-L11402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11401-L11402) · [Before (L10330-L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10330-L10332)

```diff
- 
-       function pN(ZZ, fZ) {
-         return fZ.start >= ZZ.pos && ZN(fZ) <= ZZ.end
+       get inView() {
+         return this.viewState.inView
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10334-L10336` → after: `L11404-L11405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11404-L11405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11404-L11405) · [Before (L10334-L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10334-L10336)

```diff
- 
-       function yN(ZZ, fZ) {
-         return void 0 !== rN(ZZ, fZ)
+       get composing() {
+         return !!this.inputState && this.inputState.composing > 0
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10338-L10341` → after: `L11407-L11408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11407-L11408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11407-L11408) · [Before (L10338-L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10338-L10341)

```diff
- 
-       function rN(ZZ, fZ) {
-         const QZ = vN(ZZ, fZ);
-         return QZ && 0 === QZ.length ? void 0 : QZ
+       get compositionStarted() {
+         return !!this.inputState && this.inputState.composing >= 0
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10343-L10345` → after: `L11410-L11411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11410-L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11410-L11411) · [Before (L10343-L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10343-L10345)

```diff
- 
-       function NN(ZZ, fZ) {
-         return IN(ZZ.start, ZZ.length, fZ.start, fZ.length)
+       get root() {
+         return this._root
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10347-L10349` → after: `L11413-L11414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11413-L11414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11413-L11414) · [Before (L10347-L10349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10347-L10349)

```diff
- 
-       function gN(ZZ, fZ, QZ) {
-         return IN(ZZ.start, ZZ.length, fZ, QZ)
+       get win() {
+         return this.dom.ownerDocument.defaultView || window
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10351-L10353` → after: `L11416-L11433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11416-L11433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11416-L11433) · [Before (L10351-L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10351-L10353)

```diff
- 
-       function IN(ZZ, fZ, QZ, aZ) {
-         return QZ <= ZZ + fZ && QZ + aZ >= ZZ
+       constructor() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         var ek;
+         this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollD … [truncated]
+         let {
+           dispatch: Ck
+         } = kk;
+         this.dispatchTransactions = kk.dispatchTransactions || Ck && (kk => kk.forEach((kk => Ck(kk, this)))) || (kk => this.update(kk)), this.dispatch = this.dispatch.bind(this), this._root = kk.root || function(kk) {
+           for (; kk;) {
+             if (kk && (9 == kk.nodeType || 11 == kk.nodeType && kk.host)) return kk;
+             kk = kk.assignedSlot || kk.parentNode
+           }
+           return null
+         }(kk.parent) || document, this.viewState = new SS(this, kk.state || Xk.n.create(kk)), kk.scrollTo && kk.scrollTo.is(We) && (this.viewState.scrollTarget = kk.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(ge).map((kk => new Be(kk)));
+         for (let Xk of this.plugins) Xk.update(this);
+         this.observer = new US(this), this.inputState = new GX(this), this.inputState.ensureHandlers(this.plugins), this.docView = new zC(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (ek = document.fonts) || void 0 === ek ? … [truncated]
+ ... (2 more added lines; see GitHub link above)
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10355-L10357` → after: `L11435-L11438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11435-L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11435-L11438) · [Before (L10355-L10357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10355-L10357)

```diff
- 
-       function CN(ZZ, fZ) {
-         return fZ <= ZN(ZZ) && fZ >= ZZ.start
+       dispatch() {
+         for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
+         let Sk = 1 == ek.length && ek[0] instanceof Xk.J ? ek : 1 == ek.length && Array.isArray(ek[0]) ? ek[0] : [this.state.update(...ek)];
+         this.dispatchTransactions(Sk, this)
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10359-L10361` → after: `L11440-L11484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11440-L11484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11440-L11484) · [Before (L10359-L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10359-L10361)

```diff
- 
-       function KN(ZZ, fZ) {
-         return gN(fZ, ZZ.pos, ZZ.end - ZZ.pos)
+       update(kk) {
+         if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
+         let ek, Ck = !1,
+           Sk = !1,
+           Tk = this.state;
+         for (let Xk of kk) {
+           if (Xk.startState != Tk) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
+           Tk = Xk.state
+         }
+         if (this.destroyed) return void(this.viewState.state = Tk);
+         let wk = this.hasFocus,
+           ik = 0,
+           Gk = null;
+         kk.some((kk => kk.annotation(qX))) ? (this.inputState.notifiedFocused = wk, ik = 1) : wk != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = wk, Gk = bX(Tk, wk), Gk || (ik = 1));
+         let Vk = this.observer.delayedAndroidKey,
+           Yk = null;
+ ... (29 more added lines; see GitHub link above)
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10363-L10367` → after: `L11486-L11499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11486-L11499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11486-L11499) · [Before (L10363-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10363-L10367)

```diff
- 
-       function vN(ZZ, fZ) {
-         const QZ = Math.max(ZZ.start, fZ.start),
-           aZ = Math.min(ZN(ZZ), ZN(fZ));
-         return QZ <= aZ ? zN(QZ, aZ) : void 0
+       setState(kk) {
+         if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
+         if (this.destroyed) return void(this.viewState.state = kk);
+         this.updateState = 2;
+         let ek = this.hasFocus;
+         try {
+           for (let kk of this.plugins) kk.destroy(this);
+           this.viewState = new SS(this, kk), this.plugins = kk.facet(ge).map((kk => new Be(kk))), this.pluginMap.clear();
+           for (let kk of this.plugins) kk.update(this);
+           this.docView.destroy(), this.docView = new zC(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
+         } finally {
+           this.updateState = 0
+         }
+         ek && this.focus(), this.requestMeasure()
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10369-L10378` → after: `L11501-L11527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11501-L11527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11501-L11527) · [Before (L10369-L10378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10369-L10378)

```diff
- 
-       function uN(ZZ) {
-         ZZ = ZZ.filter((ZZ => ZZ.length > 0)).sort(((ZZ, fZ) => ZZ.start !== fZ.start ? ZZ.start - fZ.start : ZZ.length - fZ.length));
-         const fZ = [];
-         let QZ = 0;
-         for (; QZ < ZZ.length;) {
-           let aZ = ZZ[QZ],
-             sZ = QZ + 1;
-           for (; sZ < ZZ.length && NN(aZ, ZZ[sZ]);) {
-             aZ = zN(Math.min(aZ.start, ZZ[sZ].start), Math.max(ZN(aZ), ZN(ZZ[sZ]))), sZ++
+       updatePlugins(kk) {
+         let ek = kk.startState.facet(ge),
+           Ck = kk.state.facet(ge);
+         if (ek != Ck) {
+           let Xk = [];
+           for (let Sk of Ck) {
+             let Ck = ek.indexOf(Sk);
+             if (Ck < 0) Xk.push(new Be(Sk));
+             else {
+               let ek = this.plugins[Ck];
+               ek.mustUpdate = kk, Xk.push(ek)
+             }
+           }
+           for (let ek of this.plugins) ek.mustUpdate != kk && ek.destroy(this);
+           this.plugins = Xk, this.pluginMap.clear()
+         } else
+ ... (11 more added lines; see GitHub link above)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10384-L10390` → after: `L11531-L11594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11531-L11594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11531-L11594) · [Before (L10384-L10390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10384-L10390)

```diff
- 
-       function qN(ZZ, fZ) {
-         if (ZZ < 0) throw new Error("start < 0");
-         if (fZ < 0) throw new Error("length < 0");
-         return {
-           start: ZZ,
-           length: fZ
+       measure() {
+         let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this.destroyed) return;
+         if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
+         this.measureScheduled = 0, kk && this.observer.forceFlush();
+         let ek = null,
+           Ck = this.viewState.scrollParent,
+           Xk = this.viewState.getScrollOffset(),
+           {
+             scrollAnchorPos: Sk,
+             scrollAnchorHeight: Tk
+           } = this.viewState;
+         Math.abs(Xk - this.viewState.scrollOffset) > 1 && (Tk = -1), this.viewState.scrollAnchorHeight = -1;
+         try {
+           for (let kk = 0;; kk++) {
+             if (Tk < 0)
+ ... (48 more added lines; see GitHub link above)
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10393-L10395` → after: `L11599-L11600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11599-L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11599-L11600) · [Before (L10393-L10395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10393-L10395)

```diff
- 
-       function zN(ZZ, fZ) {
-         return qN(ZZ, fZ - ZZ)
+       get themeClasses() {
+         return KS + " " + (this.state.facet(uS) ? JS : QS) + " " + this.state.facet(dS)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10397-L10399` → after: `L11602-L11624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11602-L11624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11602-L11624) · [Before (L10397-L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10397-L10399)

```diff
- 
-       function hN(ZZ) {
-         return qN(ZZ.span.start, ZZ.newLength)
+       updateAttrs() {
+         let kk = qS(this, Fe, {
+             class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
+           }),
+           ek = {
+             spellcheck: "false",
+             autocorrect: "off",
+             autocapitalize: "off",
+             writingsuggestions: "false",
+             translate: "no",
+             contenteditable: this.state.facet(me) ? "true" : "false",
+             class: "cm-content",
+             style: `${lk.tabSize}: ${this.state.tabSize}`,
+             role: "textbox",
+             "aria-multiline": "true"
+           };
+ ... (7 more added lines; see GitHub link above)
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10401-L10403` → after: `L11626-L11632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11626-L11632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11626-L11632) · [Before (L10401-L10403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10401-L10403)

```diff
- 
-       function oN(ZZ) {
-         return fN(ZZ.span) && 0 === ZZ.newLength
+       showAnnouncements(kk) {
+         let ek = !0;
+         for (let Ck of kk)
+           for (let kk of Ck.effects)
+             if (kk.is(nS.announce)) {
+               ek && (this.announceDOM.textContent = ""), ek = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = kk.value
+             }
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10405-L10411` → after: `L11634-L11639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11634-L11639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11634-L11639) · [Before (L10405-L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10405-L10411)

```diff
- 
-       function nN(ZZ, fZ) {
-         if (fZ < 0) throw new Error("newLength < 0");
-         return {
-           span: ZZ,
-           newLength: fZ
-         }
+       mountStyles() {
+         this.styleModules = this.state.facet(GC);
+         let kk = this.state.facet(nS.cspNonce);
+         Sk.c.mount(this.root, this.styleModules.concat(cS).reverse(), kk ? {
+           nonce: kk
+         } : void 0)
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10413-L10430` → after: `L11641-L11651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11641-L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11641-L11651) · [Before (L10413-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10413-L10430)

```diff
-       var JN = nN(qN(0, 0), 0);
- 
-       function cN(ZZ) {
-         if (0 === ZZ.length) return JN;
-         if (1 === ZZ.length) return ZZ[0];
-         const fZ = ZZ[0];
-         let QZ = fZ.span.start,
-           aZ = ZN(fZ.span),
-           sZ = QZ + fZ.newLength;
-         for (let GZ = 1; GZ < ZZ.length; GZ++) {
-           const fZ = ZZ[GZ],
-             pZ = QZ,
-             yZ = aZ,
-             rZ = sZ,
-             NZ = fZ.span.start,
-             gZ = ZN(fZ.span),
- ... (2 more removed lines; see GitHub link above)
+       readMeasured() {
+         if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
+         0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
+       }
+       requestMeasure(kk) {
+         if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), kk) {
+           if (this.measureRequests.indexOf(kk) > -1) return;
+           if (null != kk.key)
+             for (let ek = 0; ek < this.measureRequests.length; ek++)
+               if (this.measureRequests[ek].key === kk.key) return void(this.measureRequests[ek] = kk);
+           this.measureRequests.push(kk)
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10434-L10438` → after: `L11654-L11656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11654-L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11654-L11656) · [Before (L10434-L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10434-L10438)

```diff
- 
-       function bN(ZZ) {
-         if (ZZ && 169 === ZZ.kind)
-           for (let fZ = ZZ; fZ; fZ = fZ.parent)
-             if (EI(fZ) || DI(fZ) || 265 === fZ.kind) return fZ
+       plugin(kk) {
+         let ek = this.pluginMap.get(kk);
+         return (void 0 === ek || ek && ek.plugin != kk) && this.pluginMap.set(kk, ek = this.plugins.find((ek => ek.plugin == kk)) || null), ek && ek.update(this).value
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10440-L10442` → after: `L11658-L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11658-L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11658-L11659) · [Before (L10440-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10440-L10442)

```diff
- 
-       function AN(ZZ, fZ) {
-         return OX(ZZ) && LJ(ZZ, 31) && 177 === fZ.kind
+       get documentTop() {
+         return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10444-L10446` → after: `L11661-L11665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11661-L11665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11661-L11665) · [Before (L10444-L10446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10444-L10446)

```diff
- 
-       function WN(ZZ) {
-         return !!BI(ZZ) && oZ(ZZ.elements, SN)
+       get documentPadding() {
+         return {
+           top: this.viewState.paddingTop,
+           bottom: this.viewState.paddingBottom
+         }
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10448-L10450` → after: `L11667-L11668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11667-L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11667-L11668) · [Before (L10448-L10450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10448-L10450)

```diff
- 
-       function SN(ZZ) {
-         return !!aE(ZZ) || WN(ZZ.name)
+       get scaleX() {
+         return this.viewState.scaleX
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10452-L10456` → after: `L11670-L11671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11670-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11670-L11671) · [Before (L10452-L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10452-L10456)

```diff
- 
-       function LN(ZZ) {
-         let fZ = ZZ.parent;
-         for (; Xd(fZ.parent);) fZ = fZ.parent.parent;
-         return fZ.parent
+       get scaleY() {
+         return this.viewState.scaleY
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10458-L10462` → after: `L11673-L11674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11673-L11674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11673-L11674) · [Before (L10458-L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10458-L10462)

```diff
- 
-       function eN(ZZ, fZ) {
-         Xd(ZZ) && (ZZ = LN(ZZ));
-         let QZ = fZ(ZZ);
-         return 261 === ZZ.kind && (ZZ = ZZ.parent), ZZ && 262 === ZZ.kind && (QZ |= fZ(ZZ), ZZ = ZZ.parent), ZZ && 244 === ZZ.kind && (QZ |= fZ(ZZ)), QZ
+       elementAtHeight(kk) {
+         return this.readMeasured(), this.viewState.elementAtHeight(kk)
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10464-L10466` → after: `L11676-L11677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11676-L11677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11676-L11677) · [Before (L10464-L10466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10464-L10466)

```diff
- 
-       function MN(ZZ) {
-         return eN(ZZ, VJ)
+       lineBlockAtHeight(kk) {
+         return this.readMeasured(), this.viewState.lineBlockAtHeight(kk)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10468-L10470` → after: `L11679-L11680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11679-L11680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11679-L11680) · [Before (L10468-L10470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10468-L10470)

```diff
- 
-       function XN(ZZ) {
-         return eN(ZZ, DJ)
+       get viewportLineBlocks() {
+         return this.viewState.viewportLines
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10472-L10474` → after: `L11682-L11683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11682-L11683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11682-L11683) · [Before (L10472-L10474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10472-L10474)

```diff
- 
-       function dN(ZZ) {
-         return eN(ZZ, EN)
+       lineBlockAt(kk) {
+         return this.viewState.lineBlockAt(kk)
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10476-L10478` → after: `L11685-L11686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11685-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11685-L11686) · [Before (L10476-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10476-L10478)

```diff
- 
-       function EN(ZZ) {
-         return ZZ.flags
+       get contentHeight() {
+         return this.viewState.contentHeight
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10480-L10501` → after: `L11688-L11697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11688-L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11688-L11697) · [Before (L10480-L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10480-L10501)

```diff
-       var tN = ["cs", "de", "es", "fr", "it", "ja", "ko", "pl", "pt-br", "ru", "tr", "zh-cn", "zh-tw"];
- 
-       function iN(ZZ, fZ, QZ) {
-         const aZ = ZZ.toLowerCase(),
-           sZ = /^([a-z]+)(?:[_-]([a-z]+))?$/.exec(aZ);
-         if (!sZ) return void(QZ && QZ.push(aA(dy.Locale_must_be_of_the_form_language_or_language_territory_For_example_0_or_1, "en", "ja-jp")));
-         const GZ = sZ[1],
-           pZ = sZ[2];
- 
-         function yZ(ZZ, QZ, aZ) {
-           let sZ = ay(lp(yy(fZ.getExecutingFilePath())), ZZ);
-           if (QZ && (sZ = sZ + "-" + QZ), sZ = fZ.resolvePath(ay(sZ, "diagnosticMessages.generated.json")), !fZ.fileExists(sZ)) return !1;
-           let GZ = "";
-           try {
-             GZ = fZ.readFile(sZ)
-           } catch {
- ... (6 more removed lines; see GitHub link above)
+       moveByChar(kk, ek, Ck) {
+         return mC(this, kk, WC(this, kk, ek, Ck))
+       }
+       moveByGroup(kk, ek) {
+         return mC(this, kk, WC(this, kk, ek, (ek => function(kk, ek, Ck) {
+           let Sk = kk.state.charCategorizer(ek),
+             Tk = Sk(Ck);
+           return kk => {
+             let ek = Sk(kk);
+             return Tk == Xk.h.Space && (Tk = ek), Tk == ek
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10503-L10505` → after: `L11699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11699) · [Before (L10503-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10503-L10505)

```diff
-           return !0
-         }
-         AZ(tN, aZ) && !yZ(GZ, pZ, QZ) && yZ(GZ, void 0, QZ), kQ(ZZ)
+         }(this, kk.head, ek))))
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10507-L10524` → after: `L11701-L11705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11701-L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11701-L11705) · [Before (L10507-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10507-L10524)

```diff
- 
-       function HN(ZZ, fZ) {
-         if (ZZ)
-           for (; void 0 !== ZZ.original;) ZZ = ZZ.original;
-         return ZZ && fZ ? fZ(ZZ) ? ZZ : void 0 : ZZ
-       }
- 
-       function PN(ZZ, fZ) {
-         for (; ZZ;) {
-           const QZ = fZ(ZZ);
-           if ("quit" === QZ) return;
-           if (QZ) return ZZ;
-           ZZ = ZZ.parent
-         }
-       }
- 
- ... (2 more removed lines; see GitHub link above)
+       visualLineSide(kk, ek) {
+         let Ck = this.bidiSpans(kk),
+           Sk = this.textDirectionAt(kk.from),
+           Tk = Ck[ek ? Ck.length - 1 : 0];
+         return Xk.j.cursor(Tk.side(ek, Sk) + kk.from, Tk.forward(!ek, Sk) ? 1 : -1)
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10526-L10532` → after: `L11707-L11751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11707-L11751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11707-L11751) · [Before (L10526-L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10526-L10532)

```diff
- 
-       function kN(ZZ, fZ) {
-         if (void 0 === ZZ || UN(ZZ)) return ZZ;
-         for (ZZ = ZZ.original; ZZ;) {
-           if (UN(ZZ)) return !fZ || fZ(ZZ) ? ZZ : void 0;
-           ZZ = ZZ.original
-         }
+       moveToLineBoundary(kk, ek) {
+         return function(kk, ek, Ck, Sk) {
+           let Tk = tC(kk, ek.head, ek.assoc || -1),
+             wk = Sk && Tk.type == bk.Text && (kk.lineWrapping || Tk.widgetLineBreaks) ? kk.coordsAtPos(ek.assoc < 0 && ek.head > Tk.from ? ek.head - 1 : ek.head) : null;
+           if (wk) {
+             let ek = kk.dom.getBoundingClientRect(),
+               Sk = kk.textDirectionAt(Tk.from),
+               ik = kk.posAtCoords({
+                 x: Ck == (Sk == Ve.LTR) ? ek.right - 1 : ek.left + 1,
+                 y: (wk.top + wk.bottom) / 2
+               });
+             if (null != ik) return Xk.j.cursor(ik, Ck ? -1 : 1)
+           }
+           return Xk.j.cursor(Ck ? Tk.to : Tk.from, Ck ? -1 : 1)
+         }(this, kk, ek, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10534-L10536` → after: `L11753-L11755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11753-L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11753-L11755) · [Before (L10534-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10534-L10536)

```diff
- 
-       function VN(ZZ) {
-         return ZZ.length >= 2 && 95 === ZZ.charCodeAt(0) && 95 === ZZ.charCodeAt(1) ? "_" + ZZ : ZZ
+       domAtPos(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return this.docView.domAtPos(kk, ek)
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10538-L10541` → after: `L11757-L11759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11757-L11759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11757-L11759) · [Before (L10538-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10538-L10541)

```diff
- 
-       function DN(ZZ) {
-         const fZ = ZZ;
-         return fZ.length >= 3 && 95 === fZ.charCodeAt(0) && 95 === fZ.charCodeAt(1) && 95 === fZ.charCodeAt(2) ? fZ.substr(1) : fZ
+       posAtDOM(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.docView.posFromDOM(kk, ek)
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10543-L10545` → after: `L11761-L11765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11761-L11765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11761-L11765) · [Before (L10543-L10545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10543-L10545)

```diff
- 
-       function YN(ZZ) {
-         return DN(ZZ.escapedText)
+       posAtCoords(kk) {
+         let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this.readMeasured();
+         let Ck = gC(this, kk, ek);
+         return Ck && Ck.pos
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10547-L10550` → after: `L11767-L11769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11767-L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11767-L11769) · [Before (L10547-L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10547-L10550)

```diff
- 
-       function ON(ZZ) {
-         const fZ = By(ZZ.escapedText);
-         return fZ ? rQ(fZ, uo) : void 0
+       posAndSideAtCoords(kk) {
+         let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return this.readMeasured(), gC(this, kk, ek)
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10552-L10554` → after: `L11771-L11778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11771-L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11771-L11778) · [Before (L10552-L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10552-L10554)

```diff
- 
-       function FN(ZZ) {
-         return ZZ.valueDeclaration && bI(ZZ.valueDeclaration) ? YN(ZZ.valueDeclaration.name) : DN(ZZ.escapedName)
+       coordsAtPos(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.readMeasured();
+         let Ck = this.docView.coordsAt(kk, ek);
+         if (!Ck || Ck.left == Ck.right) return Ck;
+         let Xk = this.state.doc.lineAt(kk),
+           Sk = this.bidiSpans(Xk);
+         return gk(Ck, Sk[Ae.find(Sk, kk - Xk.from, -1, ek)].dir == Ve.LTR == ek > 0)
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10556-L10580` → after: `L11780-L11781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11780-L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11780-L11781) · [Before (L10556-L10580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10556-L10580)

```diff
- 
-       function TN(ZZ) {
-         const fZ = ZZ.parent.parent;
-         if (fZ) {
-           if (YC(fZ)) return RN(fZ);
-           switch (fZ.kind) {
-             case 244:
-               if (fZ.declarationList && fZ.declarationList.declarations[0]) return RN(fZ.declarationList.declarations[0]);
-               break;
-             case 245:
-               let ZZ = fZ.expression;
-               switch (227 === ZZ.kind && 64 === ZZ.operatorToken.kind && (ZZ = ZZ.left), ZZ.kind) {
-                 case 212:
-                   return ZZ.name;
-                 case 213:
-                   const fZ = ZZ.argumentExpression;
- ... (9 more removed lines; see GitHub link above)
+       coordsForChar(kk) {
+         return this.readMeasured(), this.docView.coordsForChar(kk)
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10582-L10585` → after: `L11783-L11784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11783-L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11783-L11784) · [Before (L10582-L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10582-L10585)

```diff
- 
-       function RN(ZZ) {
-         const fZ = jN(ZZ);
-         return fZ && AX(fZ) ? fZ : void 0
+       get defaultCharacterWidth() {
+         return this.viewState.heightOracle.charWidth
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10587-L10589` → after: `L11786-L11787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11786-L11787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11786-L11787) · [Before (L10587-L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10587-L10589)

```diff
- 
-       function mN(ZZ, fZ) {
-         return !(!xN(ZZ) || !AX(ZZ.name) || YN(ZZ.name) !== YN(fZ)) || !(!uE(ZZ) || !mZ(ZZ.declarationList.declarations, (ZZ => mN(ZZ, fZ))))
+       get defaultLineHeight() {
+         return this.viewState.heightOracle.lineHeight
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10591-L10593` → after: `L11789-L11790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11789-L11790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11789-L11790) · [Before (L10591-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10591-L10593)

```diff
- 
-       function lN(ZZ) {
-         return ZZ.name || TN(ZZ)
+       get textDirection() {
+         return this.viewState.defaultTextDirection
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10595-L10597` → after: `L11792-L11793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11792-L11793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11792-L11793) · [Before (L10595-L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10595-L10597)

```diff
- 
-       function xN(ZZ) {
-         return !!ZZ.name
+       textDirectionAt(kk) {
+         return !this.state.facet(Ee) || kk < this.viewport.from || kk > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(kk))
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10599-L10643` → after: `L11795-L11796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11795-L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11795-L11796) · [Before (L10599-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10599-L10643)

```diff
- 
-       function wN(ZZ) {
-         switch (ZZ.kind) {
-           case 80:
-             return ZZ;
-           case 349:
-           case 342: {
-             const {
-               name: fZ
-             } = ZZ;
-             if (167 === fZ.kind) return fZ.right;
-             break
-           }
-           case 214:
-           case 227: {
-             const fZ = ZZ;
- ... (29 more removed lines; see GitHub link above)
+       get lineWrapping() {
+         return this.viewState.heightOracle.lineWrapping
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10645-L10647` → after: `L11798-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11798-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11798-L11805) · [Before (L10645-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10645-L10647)

```diff
- 
-       function jN(ZZ) {
-         if (void 0 !== ZZ) return wN(ZZ) || (Yd(ZZ) || Od(ZZ) || QE(ZZ) ? BN(ZZ) : void 0)
+       bidiSpans(kk) {
+         if (kk.length > fS) return ne(kk.length);
+         let ek, Ck = this.textDirectionAt(kk.from);
+         for (let Sk of this.bidiCache)
+           if (Sk.from == kk.from && Sk.dir == Ck && (Sk.fresh || ye(Sk.isolates, ek = TC(this, kk)))) return Sk.order;
+         ek || (ek = TC(this, kk));
+         let Xk = pe(kk.text, Ck, ek);
+         return this.bidiCache.push(new aS(kk.from, kk.to, Ck, ek, !0, Xk)), Xk
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10649-L10657` → after: `L11807-L11809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11807-L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11807-L11809) · [Before (L10649-L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10649-L10657)

```diff
- 
-       function BN(ZZ) {
-         if (ZZ.parent) {
-           if (Xt(ZZ.parent) || Xd(ZZ.parent)) return ZZ.parent.name;
-           if (wd(ZZ.parent) && ZZ === ZZ.parent.right) {
-             if (AX(ZZ.parent.left)) return ZZ.parent.left;
-             if (Lb(ZZ.parent.left)) return wz(ZZ.parent.left)
-           } else if (tE(ZZ.parent) && AX(ZZ.parent.name)) return ZZ.parent.name
-         }
+       get hasFocus() {
+         var kk;
+         return (this.dom.ownerDocument.hasFocus() || lk.safari && (null === (kk = this.inputState) || void 0 === kk ? void 0 : kk.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10659-L10661` → after: `L11811-L11814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11811-L11814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11811-L11814) · [Before (L10659-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10659-L10661)

```diff
- 
-       function Zg(ZZ) {
-         if (HJ(ZZ)) return LZ(ZZ.modifiers, FX)
+       focus() {
+         this.observer.ignore((() => {
+           Xe(this.contentDOM), this.docView.updateSelection()
+         }))
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10663-L10665` → after: `L11816-L11817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11816-L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11816-L11817) · [Before (L10663-L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10663-L10665)

```diff
- 
-       function fg(ZZ) {
-         if (LJ(ZZ, 98303)) return LZ(ZZ.modifiers, eI)
+       setRoot(kk) {
+         this._root != kk && (this._root = kk, this.observer.setWindow((9 == kk.nodeType ? kk : kk.ownerDocument).defaultView || window), this.mountStyles())
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10667-L10680` → after: `L11819-L11822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11819-L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11819-L11822) · [Before (L10667-L10680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10667-L10680)

```diff
- 
-       function Qg(ZZ, fZ) {
-         if (ZZ.name) {
-           if (AX(ZZ.name)) {
-             const QZ = ZZ.name.escapedText;
-             return dg(ZZ.parent, fZ).filter((ZZ => ui(ZZ) && AX(ZZ.name) && ZZ.name.escapedText === QZ))
-           } {
-             const QZ = ZZ.parent.parameters.indexOf(ZZ);
-             oa.assert(QZ > -1, "Parameters should always be in their parents' parameter list");
-             const aZ = dg(ZZ.parent, fZ).filter(ui);
-             if (QZ < aZ.length) return [aZ[QZ]]
-           }
-         }
-         return NZ
+       destroy() {
+         this.root.activeElement == this.contentDOM && this.contentDOM.blur();
+         for (let kk of this.plugins) kk.destroy(this);
+         this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10682-L10684` → after: `L11824-L11827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11824-L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11824-L11827) · [Before (L10682-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10682-L10684)

```diff
- 
-       function ag(ZZ) {
-         return Qg(ZZ, !1)
+       static scrollIntoView(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         var Ck, Sk, Tk, wk;
+         return We.of(new te("number" == typeof kk ? Xk.j.cursor(kk) : kk, null !== (Ck = ek.y) && void 0 !== Ck ? Ck : "nearest", null !== (Sk = ek.x) && void 0 !== Sk ? Sk : "nearest", null !== (Tk = ek.yMargin) && void 0 !== Tk ? Tk : 5, null !== (wk = ek.xMargin) && void 0 !== … [truncated]
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10686-L10688` → after: `L11829-L11834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11829-L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11829-L11834) · [Before (L10686-L10688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10686-L10688)

```diff
- 
-       function sg(ZZ) {
-         return Qg(ZZ, !0)
+       scrollSnapshot() {
+         let {
+           scrollTop: kk,
+           scrollLeft: ek
+         } = this.scrollDOM, Ck = this.viewState.scrollAnchorAt(kk);
+         return We.of(new te(Xk.j.cursor(Ck.from), "start", "start", Ck.top - kk, ek, !0))
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10690-L10693` → after: `L11836-L11837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11836-L11837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11836-L11837) · [Before (L10690-L10693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10690-L10693)

```diff
- 
-       function Gg(ZZ, fZ) {
-         const QZ = ZZ.name.escapedText;
-         return dg(ZZ.parent, fZ).filter((ZZ => ni(ZZ) && ZZ.typeParameters.some((ZZ => ZZ.name.escapedText === QZ))))
+       setTabFocusMode(kk) {
+         null == kk ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof kk ? this.inputState.tabFocusMode = kk ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + kk)
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10695-L10697` → after: `L11839-L11842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11839-L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11839-L11842) · [Before (L10695-L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10695-L10697)

```diff
- 
-       function pg(ZZ) {
-         return Gg(ZZ, !1)
+       static domEventHandlers(kk) {
+         return Ne.define((() => ({})), {
+           eventHandlers: kk
+         })
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10699-L10701` → after: `L11844-L11847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11844-L11847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11844-L11847) · [Before (L10699-L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10699-L10701)

```diff
- 
-       function yg(ZZ) {
-         return Gg(ZZ, !0)
+       static domEventObservers(kk) {
+         return Ne.define((() => ({})), {
+           eventObservers: kk
+         })
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10703-L10705` → after: `L11849-L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11849-L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11849-L11852) · [Before (L10703-L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10703-L10705)

```diff
- 
-       function rg(ZZ) {
-         return !!tg(ZZ, ui)
+       static theme(kk, ek) {
+         let Ck = Sk.c.newName(),
+           Xk = [dS.of(Ck), GC.of(xS(`.${Ck}`, kk))];
+         return ek && ek.dark && Xk.push(uS.of(!0)), Xk
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10707-L10709` → after: `L11854-L11855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11854-L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11854-L11855) · [Before (L10707-L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10707-L10709)

```diff
- 
-       function Ng(ZZ) {
-         return tg(ZZ, fi)
+       static baseTheme(kk) {
+         return Xk.v.lowest(GC.of(xS("." + KS, kk, PS)))
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10711-L10713` → after: `L11857-L11875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11857-L11875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11857-L11875) · [Before (L10711-L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10711-L10713)

```diff
- 
-       function gg(ZZ) {
-         return ig(ZZ, Ai)
+       static findFromDOM(kk) {
+         var ek;
+         let Ck = kk.querySelector(".cm-content"),
+           Xk = Ck && uC.get(Ck) || uC.get(kk);
+         return (null === (ek = null === Xk || void 0 === Xk ? void 0 : Xk.root) || void 0 === ek ? void 0 : ek.view) || null
+       }
+     }
+     nS.styleModule = GC, nS.inputHandler = Le, nS.clipboardInputFilter = he, nS.clipboardOutputFilter = De, nS.scrollHandler = Ie, nS.focusChangeEffect = ze, nS.perLineTextDirection = Ee, nS.exceptionSink = Me, nS.updateListener = je, nS.editable = me, nS.mouseSelectionStyle = re … [truncated]
+       combine: kk => {
+         let ek = 5,
+           Ck = 5;
+         for (let Xk of kk) "number" == typeof Xk ? ek = Ck = Xk : ({
+           x: ek,
+           y: Ck
+         } = Xk);
+         return {
+ ... (3 more added lines; see GitHub link above)
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10715-L10717` → after: `L11877-L11886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11877-L11886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11877-L11886) · [Before (L10715-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10715-L10717)

```diff
- 
-       function Ig(ZZ) {
-         return tg(ZZ, ai)
+     }), nS.scrollMargins = wC, nS.darkTheme = uS, nS.cspNonce = Xk.o.define({
+       combine: kk => kk.length ? kk[0] : ""
+     }), nS.contentAttributes = kC, nS.editorAttributes = Fe, nS.lineWrapping = nS.contentAttributes.of({
+       class: "cm-lineWrapping"
+     }), nS.announce = Xk.C.define();
+     const fS = 4096,
+       ZS = {};
+     class aS {
+       constructor(kk, ek, Ck, Xk, Sk, Tk) {
+         this.from = kk, this.to = ek, this.dir = Ck, this.isolates = Xk, this.fresh = Sk, this.order = Tk
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10719-L10721` → after: `L11888-L11896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11888-L11896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11888-L11896) · [Before (L10719-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10719-L10721)

```diff
- 
-       function Cg(ZZ) {
-         return tg(ZZ, Gi)
+       static update(kk, ek) {
+         if (ek.empty && !kk.some((kk => kk.fresh))) return kk;
+         let Ck = [],
+           Xk = kk.length ? kk[kk.length - 1].dir : Ve.LTR;
+         for (let Sk = Math.max(0, kk.length - 10); Sk < kk.length; Sk++) {
+           let Tk = kk[Sk];
+           Tk.dir != Xk || ek.touchesRange(Tk.from, Tk.to) || Ck.push(new aS(ek.mapPos(Tk.from, 1), ek.mapPos(Tk.to, -1), Tk.dir, Tk.isolates, !1, Tk.order))
+         }
+         return Ck
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10723-L10725` → after: `L11898-L12036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11898-L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L11898-L12036) · [Before (L10723-L10725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10723-L10725)

```diff
- 
-       function Kg(ZZ) {
-         return tg(ZZ, Gi, !0)
+     }
+ 
+     function qS(kk, ek, Ck) {
+       for (let Xk = kk.state.facet(ek), Sk = Xk.length - 1; Sk >= 0; Sk--) {
+         let ek = Xk[Sk],
+           Tk = "function" == typeof ek ? ek(kk) : ek;
+         Tk && pk(Tk, Ck)
+       }
+       return Ck
+     }
+     const bS = lk.mac ? "mac" : lk.windows ? "win" : lk.linux ? "linux" : "key";
+ 
+     function rS(kk, ek, Ck) {
+       return ek.altKey && (kk = "Alt-" + kk), ek.ctrlKey && (kk = "Ctrl-" + kk), ek.metaKey && (kk = "Meta-" + kk), !1 !== Ck && ek.shiftKey && (kk = "Shift-" + kk), kk
+     }
+     const MS = Xk.v.default(nS.domEventHandlers({
+ ... (123 more added lines; see GitHub link above)
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10727-L10729` → after: `L12038-L12040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12038-L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12038-L12040) · [Before (L10727-L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10727-L10729)

```diff
- 
-       function vg(ZZ) {
-         return tg(ZZ, yi)
+       draw() {
+         let kk = document.createElement("div");
+         return kk.className = this.className, this.adjust(kk), kk
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10731-L10733` → after: `L12042-L12043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12042-L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12042-L12043) · [Before (L10731-L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10731-L10733)

```diff
- 
-       function ug(ZZ) {
-         return tg(ZZ, yi, !0)
+       update(kk, ek) {
+         return ek.className == this.className && (this.adjust(kk), !0)
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10735-L10737` → after: `L12045-L12046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12045-L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12045-L12046) · [Before (L10735-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10735-L10737)

```diff
- 
-       function qg(ZZ) {
-         return tg(ZZ, ri)
+       adjust(kk) {
+         kk.style.left = this.left + "px", kk.style.top = this.top + "px", null != this.width && (kk.style.width = this.width + "px"), kk.style.height = this.height + "px"
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10739-L10741` → after: `L12048-L12049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12048-L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12048-L12049) · [Before (L10739-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10739-L10741)

```diff
- 
-       function zg(ZZ) {
-         return tg(ZZ, ri, !0)
+       eq(kk) {
+         return this.left == kk.left && this.top == kk.top && this.width == kk.width && this.height == kk.height && this.className == kk.className
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10744-L10746` → after: `L12084-L12086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12084-L12086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12084-L12086) · [Before (L10744-L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10744-L10746)

```diff
-       function hg(ZZ) {
-         return tg(ZZ, Ni)
-       }
+           function xk(kk, Ck, Xk, Sk) {
+             return new tS(ek, kk - Gk.left, Ck - Gk.top, Math.max(0, Xk - kk), Sk - Ck)
+           }
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10748-L10750` → after: `L12088-L12096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12088-L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12088-L12096) · [Before (L10748-L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10748-L10750)

```diff
-       function og(ZZ) {
-         return tg(ZZ, Ni, !0)
-       }
+           function ck(kk) {
+             let {
+               top: ek,
+               bottom: Ck,
+               horizontal: Xk
+             } = kk, Sk = [];
+             for (let Tk = 0; Tk < Xk.length; Tk += 2) Sk.push(xk(Xk[Tk], ek, Xk[Tk + 1], Ck));
+             return Sk
+           }
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L10752-L10754` → after: `L12098-L12101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L12098-L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L12098-L12101) · [Before (L10752-L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L10752-L10754)

```diff
-       function ng(ZZ) {
-         return tg(ZZ, gi, !0)
-       }
+           function Ak(ek, Ck, Xk) {
+             let Sk = 1e9,
+               wk = -1e9,
+               ik = [];
```
