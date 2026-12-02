# Changed — Bundle Modifications Report (Part 075 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `75 / 134` (**378** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 074](part-074.md) · [Part 076 →](part-076.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/94.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/94.js` (4977 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8)

#### 3260. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24614-L24642` → after: `L24188-L24191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24188-L24191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24188-L24191) · [Before (L24614-L24642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24614-L24642)

```diff
-             var jF;
-             ij(FF[Cj[0]] = Cj[1], jF = function(...FF) {
-               ij(FF[Cj[0]] = Cj[3], this.Nq = FF[Cj[1]], this.length = Cj[1], this.map = {}, this.head = Cj[25], this.tail = Cj[25])
-             }, jF.prototype.get = function(...FF) {
-               var jF;
-               return ij(FF[Cj[0]] = Cj[3], jF = this.map[FF[Cj[1]]]), jF ? (this.remove(jF), this.insert(jF.key, jF.val), jF.val) : -Cj[3]
-             }, jF.prototype.put = function(...FF) {
-               ij(FF[Cj[0]] = Cj[2], this.map[FF[Cj[1]]] ? (this.remove(this.map[FF[Cj[1]]]), this.insert(FF[Cj[1]], FF[Cj[3]])) : this.length === this.Nq ? (this.remove(this.head), this.insert(FF[Cj[1]], FF[Cj[3]])) : (this.insert(FF[Cj[1]], FF[Cj[3]]), this.length++))
-             }, jF.prototype.remove = function(...FF) {
-               ij(FF[Cj[0]] = Cj[3], FF[-Cj[27]] = FF[Cj[1]].prev, FF[-Cj[26]] = FF[Cj[1]].next), FF[-Cj[26]] && (FF[-Cj[26]].prev = FF[-Cj[27]]), FF[-Cj[27]] && (FF[-Cj[27]].next = FF[-Cj[26]]), this.head === FF[Cj[1]] && (this.head = FF[-Cj[26]]), this.tail === FF[Cj[1]] && (thi … [truncated]
-             }, jF.prototype.insert = function(...FF) {
-               ij(FF[Cj[0]] = Cj[2], FF[Cj[2]] = new List(FF[Cj[1]], FF[Cj[3]]), this.tail ? (this.tail.next = FF[Cj[2]], FF[Cj[2]].prev = this.tail, this.tail = FF[Cj[2]]) : (this.tail = FF[Cj[2]], this.head = FF[Cj[2]]), this.map[FF[Cj[1]]] = FF[Cj[2]])
-             }, console.log(jF))
-           }
-           if ("LcpsLM" in gj && HF(), (Cj[1], oF[Cj[21] + Cj[22]])("iojfwe83j")) {
-             function vF() {
- ... (13 more removed lines; see GitHub link above)
+             kX(VV[ZX[0]] = ZX[1], VV[ZX[8]] = function(...VV) {
+               function XV(VV, XV) {
+                 return fV(tV(IV(VV), IV(XV)))
+               }
```

#### 3261. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24644-L24647` → after: `L24193-L24206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24193-L24206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24193-L24206) · [Before (L24644-L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24644-L24647)

```diff
-                 function oF(jF) {
-                   var oF;
-                   return (4294967168 & jF) == Cj[1] ? FF[-Cj[35]](jF) : (oF = "", (4294965248 & jF) == Cj[1] ? oF = FF[-Cj[35]](jF >> Cj[39] & Cj[52] | Cj[47]) : (4294901760 & jF) == Cj[1] ? ij(pF(jF), oF = FF[-Cj[35]](jF >> Cj[40] & Cj[44] | Cj[51]), oF += HF(jF, Cj[39])) : (429 … [truncated]
-                 }
+               function PV(...VV) {
+                 return VV[ZX[0]] = ZX[2],
+                   function(...VV) {
+                     var XV, PV, tV, pV;
+                     for (kX(VV[ZX[0]] = ZX[4], VV[ZX[4]] = VV[ZX[6]].length, VV[ZX[9]] = Array()), VV[-ZX[30]] = Array(Math.ceil(VV[ZX[1]].length / ZX[4])), XV = ZX[1]; XV < VV[-ZX[30]].length; XV++) VV[-ZX[30]][XV] = VV[ZX[1]].charCodeAt(XV * ZX[4]) << ZX[16] | VV[ZX[1]].charCod … [truncated]
+                     for (; VV[-ZX[30]].length > ZX[1];) {
+                       for (kX(pV = Array(), tV = ZX[1]), XV = ZX[1]; XV < VV[-ZX[30]].length; XV++) kX(tV = (tV << ZX[17]) + VV[-ZX[30]][XV], PV = Math.floor(tV / VV[ZX[4]]), tV -= PV * VV[ZX[4]]), (pV.length > ZX[1] || PV > ZX[1]) && (pV[pV.length] = PV);
+                       kX(VV[ZX[9]][VV[ZX[9]].length] = tV, VV[-ZX[30]] = pV)
+                     }
+                     for (VV[ZX[29]] = "", XV = VV[ZX[9]].length - ZX[6]; XV >= ZX[1]; XV--) VV[ZX[29]] += VV[ZX[6]].charAt(VV[ZX[9]][XV]);
+                     for (VV[ZX[31]] = Math.ceil(VV[ZX[1]].length * ZX[16] / (Math.log(VV[ZX[6]].length) / Math.log(ZX[4]))), XV = VV[ZX[29]].length; XV < VV[ZX[31]]; XV++) VV[ZX[29]] = VV[ZX[6]][ZX[1]] + VV[ZX[29]];
+                     return VV[ZX[29]]
+                   }(tV(IV(VV[ZX[1]]), IV(VV[ZX[6]])), VV[ZX[4]])
+               }
```

#### 3262. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24649-L24653` → after: `L24208-L24214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24208-L24214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24208-L24214) · [Before (L24649-L24653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24649-L24653)

```diff
-                 function vF(...jF) {
-                   if (jF[Cj[0]] = Cj[1], FF[Cj[2]] >= FF[Cj[9]]) throw Error(Cj[49]);
-                   if (ij(jF[Cj[13]] = FF[Cj[30]][FF[Cj[2]]] & Cj[50], FF[Cj[2]]++), (jF[Cj[13]] & Cj[47]) == Cj[42]) return jF[Cj[13]] & Cj[41];
-                   throw Error(Cj[53])
-                 }
+               function tV(...VV) {
+                 kX(VV[ZX[0]] = ZX[4], VV[ZX[15]] = SV(VV[ZX[1]])), VV[ZX[15]].length > ZX[17] && (VV[ZX[15]] = nV(VV[ZX[15]], VV[ZX[1]].length * ZX[16]));
+                 var XV = Array(ZX[17]),
+                   PV = Array(ZX[17]);
+                 for (VV[ZX[18]] = ZX[1]; VV[ZX[18]] < ZX[17]; VV[ZX[18]]++) kX(XV[VV[ZX[18]]] = VV[ZX[15]][VV[ZX[18]]] ^ ZX[78], PV[VV[ZX[18]]] = VV[ZX[15]][VV[ZX[18]]] ^ ZX[79]);
+                 return VV[ZX[19]] = nV(XV.concat(SV(VV[ZX[6]])), ZX[21] + VV[ZX[6]].length * ZX[16]), gV(nV(PV.concat(VV[ZX[19]]), cX(ZX[20], ZX[21], ZX[81])))
+               }
```

#### 3263. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24688` → after: `L24217-L24224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24217-L24224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24217-L24224) · [Before (L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24688)

```diff
-                 return FF[Cj[3]] * Cj[60] + (FF[Cj[1]] < Cj[1] ? Cj[59] | FF[Cj[1]] : FF[Cj[1]])
+                 var PV, pV, fV, IV;
+                 try {
+                   VV[ZX[9]]
+                 } catch (tV) {
+                   VV[ZX[9]] = ZX[1]
+                 }
+                 for (kX(PV = VV[ZX[9]] ? ZX[22] + ZX[83] + ZX[84] : ZX[22] + ZX[85] + ZX[86], pV = "", fV = void 0), IV = ZX[1]; IV < XV.length; IV++) kX(fV = XV.charCodeAt(IV), pV += PV.charAt(fV >>> ZX[12] & ZX[23]) + PV.charAt(fV & ZX[23]));
+                 return pV
```

#### 3264. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24692-L24700` → after: `L24228-L24232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24228-L24232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24228-L24232) · [Before (L24692-L24700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24692-L24700)

```diff
-                 switch (FF[Cj[0]] = Cj[3], ((FF[Cj[1]] & Cj[59]) !== Cj[1]) * Cj[3] + (FF[Cj[1]] < Cj[1]) * Cj[2]) {
-                   case Cj[1]:
-                     return [FF[Cj[1]] % Cj[59], Math.trunc(FF[Cj[1]] / Cj[60])];
-                   case Cj[3]:
-                     return [FF[Cj[1]] % Cj[59] - Cj[59], Math.trunc(FF[Cj[1]] / Cj[60]) + Cj[3]];
-                   case Cj[2]:
-                     return [((FF[Cj[1]] + Cj[59]) % Cj[59] + Cj[59]) % Cj[59], Math.round(FF[Cj[1]] / Cj[60])];
-                   case Cj[5]:
-                     return [FF[Cj[1]] % Cj[59], Math.trunc(FF[Cj[1]] / Cj[60])]
+                 XV[ZX[0]] = ZX[6];
+                 try {
+                   VV[ZX[24]]
+                 } catch (PV) {
+                   VV[ZX[24]] = ""
```

#### 3265. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24703-L24718` → after: `L24238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24238) · [Before (L24703-L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24703-L24718)

```diff
-               FF[Cj[0]] = Cj[1], ij(FF[Cj[13]] = jF([Cj[2], Cj[30]]), FF[Cj[3]] = jF([Cj[3], Cj[2]]), FF[Cj[9]] = FF[Cj[13]] + FF[Cj[3]], FF[Cj[5]] = FF[Cj[9]] - FF[Cj[3]], FF[Cj[61]] = FF[Cj[5]] * Cj[2], FF[Cj[31]] = FF[Cj[61]] / Cj[2], console.log(pF(FF[Cj[9]])), console.log(pF … [truncated]
-             }
-             if ("LztJekQ" in gj && WF(), (Cj[1], oF[Cj[21] + Cj[22]])("kpj")) jF[-Cj[19]] = Cj[62];
-             else if ((Cj[1], oF[Cj[21] + Cj[22]])("urhrff")) jF[-Cj[19]] = "5";
-             else if (atob.toString().includes("native"))
-               if (Object.getOwnPropertyDescriptor(window, "atob").get !== Cj[8]) {
-                 function tF() {
-                   var FF;
-                   ij(FF = function(...jF) {
-                     return ij(jF[Cj[0]] = Cj[57], jF[Cj[66]] = Cj[10]), jF[Cj[31]] >= jF[Cj[2]].length ? Cj[12] : jF[Cj[39]]["" + jF[Cj[5]] + jF[Cj[30]] + jF[Cj[31]]] !== Cj[8] ? jF[Cj[39]]["" + jF[Cj[5]] + jF[Cj[30]] + jF[Cj[31]]] : (jF[Cj[2]][jF[Cj[31]]] === jF[Cj[1]][jF[Cj[5]] … [truncated]
-                   }, console.log((function(...jF) {
-                     return ij(jF[Cj[0]] = Cj[5], jF[Cj[65]] = {}), jF[Cj[2]].length !== jF[Cj[1]].length + jF[Cj[3]].length ? Cj[10] : FF(jF[Cj[1]], jF[Cj[3]], jF[Cj[2]], Cj[1], Cj[1], Cj[1], jF[Cj[65]])
-                   })))
-                 }
-                 "pubHjS" + Cj[62] in gj && tF(), jF[-Cj[19]] = Cj[56]
-               } else if ((Cj[1], oF[Cj[21] + Cj[22]])("y4ynb")) {
+ 
```

#### 3266. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24720-L24724` → after: `L24240-L24242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24240-L24242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24240-L24242) · [Before (L24720-L24724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24720-L24724)

```diff
-                 function jF() {}
-                 FF[Cj[0]] = Cj[1], ij(FF[Cj[67]] = function(...FF) {
-                   for (ij(FF[Cj[0]] = Cj[2], FF[Cj[2]] = Cj[1], FF[Cj[5]] = Cj[1], FF[Cj[9]] = new jF(Cj[1]), FF[Cj[31]] = FF[Cj[9]], FF[Cj[39]] = FF[Cj[1]], FF[-Cj[44]] = FF[Cj[3]]); FF[Cj[39]] !== Cj[25] || FF[-Cj[44]] !== Cj[25];) ij(FF[Cj[5]] = (FF[Cj[39]] ? FF[Cj[39]].val :  … [truncated]
-                   return FF[Cj[2]] && (FF[Cj[31]].next = new jF(FF[Cj[2]])), FF[Cj[9]].next
-                 }, console.log(FF[Cj[67]]))
+                 var XV, PV;
+                 for (kX(VV[ZX[0]] = ZX[6], VV[-ZX[33]] = "", VV[ZX[4]] = -ZX[6]); ++VV[ZX[4]] < VV[ZX[1]].length;) kX(XV = VV[ZX[1]].charCodeAt(VV[ZX[4]]), PV = VV[ZX[4]] + ZX[6] < VV[ZX[1]].length ? VV[ZX[1]].charCodeAt(VV[ZX[4]] + ZX[6]) : ZX[1]), ZX[59] <= XV && XV <= ZX[60] & … [truncated]
+                 return VV[-ZX[33]]
```

#### 3267. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24726-L24727` → after: `L24244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24244) · [Before (L24726-L24727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24726-L24727)

```diff
-               "BjYsyN7" in gj && KF(), jF[-Cj[19]] = "p"
-             } else {
+ 
```

#### 3268. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24729` → after: `L24246-L24248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24246-L24248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24246-L24248) · [Before (L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24729)

```diff
-                 ij(FF[Cj[0]] = Cj[1], FF[Cj[13]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", FF[Cj[11]] = Cj[68] + Cj[69] + Cj[70] + Cj[71] + Cj[72] + Cj[73], FF[Cj[9]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))] … [truncated]
+                 for (kX(VV[ZX[0]] = ZX[6], VV[-ZX[38]] = Array(VV[ZX[1]].length >> ZX[4])), VV[ZX[4]] = ZX[1]; VV[ZX[4]] < VV[-ZX[38]].length; VV[ZX[4]]++) VV[-ZX[38]][VV[ZX[4]]] = ZX[1];
+                 for (VV[ZX[4]] = ZX[1]; VV[ZX[4]] < VV[ZX[1]].length * ZX[16]; VV[ZX[4]] += ZX[16]) VV[-ZX[38]][VV[ZX[4]] >> ZX[29]] |= (VV[ZX[1]].charCodeAt(VV[ZX[4]] / ZX[16]) & ZX[37]) << ZX[39] - VV[ZX[4]] % ZX[40];
+                 return VV[-ZX[38]]
```

#### 3269. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24776-L24782` → after: `L24251-L24254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24251-L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24251-L24254) · [Before (L24776-L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24776-L24782)

```diff
-                       function HF(...FF) {
-                         ij(FF[Cj[0]] = Cj[2], FF[Cj[2]] = tF(FF[Cj[1]])), FF[Cj[2]].length > Cj[77] && (FF[Cj[2]] = yF(FF[Cj[2]], FF[Cj[1]].length * Cj[78]));
-                         var jF = Array(Cj[77]),
-                           pF = Array(Cj[77]);
-                         for (FF[Cj[6]] = Cj[1]; FF[Cj[6]] < Cj[77]; FF[Cj[6]]++) ij(jF[FF[Cj[6]]] = FF[Cj[2]][FF[Cj[6]]] ^ Cj[107], pF[FF[Cj[6]]] = FF[Cj[2]][FF[Cj[6]]] ^ Cj[108]);
-                         return FF[Cj[79]] = yF(jF.concat(tF(FF[Cj[3]])), Cj[82] + FF[Cj[3]].length * Cj[78]), KF(yF(pF.concat(FF[Cj[79]]), qj(Cj[80] + Cj[81], Cj[82], Cj[98])))
-                       }
+               function gV(...VV) {
+                 for (kX(VV[ZX[0]] = ZX[6], VV[ZX[6]] = ""), VV[ZX[9]] = ZX[1]; VV[ZX[9]] < VV[ZX[1]].length * ZX[40]; VV[ZX[9]] += ZX[16]) VV[ZX[6]] += String.fromCharCode(VV[ZX[1]][VV[ZX[9]] >> ZX[29]] >>> ZX[39] - VV[ZX[9]] % ZX[40] & ZX[37]);
+                 return VV[ZX[6]]
+               }
```

#### 3270. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24784-L24793` → after: `L24256-L24258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24256-L24258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24256-L24258) · [Before (L24784-L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24784-L24793)

```diff
-                       function oF(...jF) {
-                         jF[Cj[0]] = Cj[3];
-                         try {
-                           FF[Cj[13]]
-                         } catch (pF) {
-                           FF[Cj[13]] = Cj[1]
-                         }
-                         for (ij(jF[Cj[13]] = FF[Cj[13]] ? Cj[83] + Cj[110] + Cj[111] : Cj[83] + Cj[112] + Cj[113], jF[Cj[2]] = "", jF[Cj[84]] = Cj[8]), jF[Cj[30]] = Cj[1]; jF[Cj[30]] < jF[Cj[1]].length; jF[Cj[30]]++) ij(jF[Cj[84]] = jF[Cj[1]].charCodeAt(jF[Cj[30]]), jF[Cj[2]] +=  … [truncated]
-                         return jF[Cj[2]]
-                       }
+               function jV(VV, XV) {
+                 return VV >>> XV | VV << ZX[40] - XV
+               }
```

#### 3271. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24795-L24805` → after: `L24260-L24262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24260-L24262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24260-L24262) · [Before (L24795-L24805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24795-L24805)

```diff
-                       function vF(...jF) {
-                         jF[Cj[0]] = Cj[3];
-                         try {
-                           FF[Cj[85]]
-                         } catch (pF) {
-                           FF[Cj[85]] = ""
-                         }
-                         for (ij(jF[Cj[3]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", jF[Cj[86]] = "", jF[Cj[5]] = jF[Cj[1]].length), jF[Cj[48]] = Cj[1]; jF[Cj[48]] < jF[Cj[5]]; jF[Cj[48]] += Cj[5])
-                           for (jF[Cj[55]] = jF[Cj[1]].charCodeAt(jF[Cj[48]]) << Cj[77] | (jF[Cj[48]] + Cj[3] < jF[Cj[5]] ? jF[Cj[1]].charCodeAt(jF[Cj[48]] + Cj[3]) << Cj[78] : Cj[1]) | (jF[Cj[48]] + Cj[2] < jF[Cj[5]] ? jF[Cj[1]].charCodeAt(jF[Cj[48]] + Cj[2]) : Cj[1]), jF[Cj[56]] … [truncated]
-                         return jF[Cj[86]]
-                       }
+               function ZV(VV, XV) {
+                 return VV >>> XV
+               }
```

#### 3272. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24807-L24811` → after: `L24264-L24266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24264-L24266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24264-L24266) · [Before (L24807-L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24807-L24811)

```diff
-                       function WF(...FF) {
-                         var jF, pF;
-                         for (ij(FF[Cj[0]] = Cj[3], FF[Cj[13]] = "", FF[Cj[2]] = -Cj[3]); ++FF[Cj[2]] < FF[Cj[1]].length;) ij(jF = FF[Cj[1]].charCodeAt(FF[Cj[2]]), pF = FF[Cj[2]] + Cj[3] < FF[Cj[1]].length ? FF[Cj[1]].charCodeAt(FF[Cj[2]] + Cj[3]) : Cj[1]), Cj[37] <= jF && jF <= C … [truncated]
-                         return FF[Cj[13]]
-                       }
+               function cV(VV, XV, PV) {
+                 return VV & XV ^ ~VV & PV
+               }
```

#### 3273. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24813-L24817` → after: `L24268-L24270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24268-L24270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24268-L24270) · [Before (L24813-L24817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24813-L24817)

```diff
-                       function tF(...FF) {
-                         for (ij(FF[Cj[0]] = Cj[3], FF[Cj[3]] = Array(FF[Cj[1]].length >> Cj[2])), FF[-Cj[92]] = Cj[1]; FF[-Cj[92]] < FF[Cj[3]].length; FF[-Cj[92]]++) FF[Cj[3]][FF[-Cj[92]]] = Cj[1];
-                         for (FF[-Cj[92]] = Cj[1]; FF[-Cj[92]] < FF[Cj[1]].length * Cj[78]; FF[-Cj[92]] += Cj[78]) FF[Cj[3]][FF[-Cj[92]] >> Cj[31]] |= (FF[Cj[1]].charCodeAt(FF[-Cj[92]] / Cj[78]) & Cj[50]) << Cj[94] - FF[-Cj[92]] % Cj[93];
-                         return FF[Cj[3]]
-                       }
+               function bV(VV, XV, PV) {
+                 return VV & XV ^ VV & PV ^ XV & PV
+               }
```

#### 3274. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24819-L24822` → after: `L24272-L24274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24272-L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24272-L24274) · [Before (L24819-L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24819-L24822)

```diff
-                       function KF(...FF) {
-                         for (ij(FF[Cj[0]] = Cj[3], FF[Cj[3]] = ""), FF[Cj[6]] = Cj[1]; FF[Cj[6]] < FF[Cj[1]].length * Cj[93]; FF[Cj[6]] += Cj[78]) FF[Cj[3]] += String.fromCharCode(FF[Cj[1]][FF[Cj[6]] >> Cj[31]] >>> Cj[94] - FF[Cj[6]] % Cj[93] & Cj[50]);
-                         return FF[Cj[3]]
-                       }
+               function kV(VV) {
+                 return jV(VV, ZX[4]) ^ jV(VV, ZX[93]) ^ jV(VV, ZX[94])
+               }
```

#### 3275. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24824-L24826` → after: `L24276-L24278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24276-L24278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24276-L24278) · [Before (L24824-L24826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24824-L24826)

```diff
-                       function zF(...FF) {
-                         return FF[Cj[0]] = Cj[2], FF[Cj[1]] >>> FF[Cj[3]] | FF[Cj[1]] << Cj[93] - FF[Cj[3]]
-                       }
+               function LV(...VV) {
+                 return VV[ZX[0]] = ZX[6], jV(VV[ZX[1]], ZX[11]) ^ jV(VV[ZX[1]], ZX[95]) ^ jV(VV[ZX[1]], ZX[96])
+               }
```

#### 3276. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24828-L24830` → after: `L24280-L24282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24280-L24282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24280-L24282) · [Before (L24828-L24830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24828-L24830)

```diff
-                       function CF(...FF) {
-                         return FF[Cj[0]] = Cj[2], FF[Cj[1]] >>> FF[Cj[3]]
-                       }
+               function TV(...VV) {
+                 return VV[ZX[0]] = ZX[6], jV(VV[ZX[1]], ZX[10]) ^ jV(VV[ZX[1]], ZX[41]) ^ ZV(VV[ZX[1]], ZX[2])
+               }
```

#### 3277. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24832-L24834` → after: `L24284-L24286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24284-L24286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24284-L24286) · [Before (L24832-L24834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24832-L24834)

```diff
-                       function qF(...FF) {
-                         return FF[Cj[0]] = Cj[5], FF[Cj[1]] & FF[Cj[3]] ^ ~FF[Cj[1]] & FF[Cj[2]]
-                       }
+               function wV(...VV) {
+                 return VV[ZX[0]] = ZX[6], jV(VV[ZX[1]], ZX[97]) ^ jV(VV[ZX[1]], ZX[43]) ^ ZV(VV[ZX[1]], ZX[42])
+               }
```

#### 3278. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24836-L24838` → after: `L24288-L24295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24288-L24295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24288-L24295) · [Before (L24836-L24838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24836-L24838)

```diff
-                       function gF(...FF) {
-                         return FF[Cj[0]] = Cj[5], FF[Cj[1]] & FF[Cj[3]] ^ FF[Cj[1]] & FF[Cj[2]] ^ FF[Cj[3]] & FF[Cj[2]]
-                       }
+               function nV(...XV) {
+                 var PV, tV, pV, fV, IV, SV, gV, jV, ZV, nV, sV, YV;
+                 for (kX(XV[ZX[0]] = ZX[4], XV[ZX[8]] = new Array(ZX[168], -ZX[169], ZX[170], -ZX[171], ZX[172], -ZX[173], ZX[174], ZX[175]), XV[ZX[2]] = new Array(ZX[45])), kX(XV[ZX[1]][XV[ZX[6]] >> ZX[29]] |= ZX[35] << ZX[39] - XV[ZX[6]] % ZX[40], XV[ZX[1]][(XV[ZX[6]] + ZX[45] > … [truncated]
+                   for (kX(PV = XV[ZX[8]][ZX[1]], tV = XV[ZX[8]][ZX[6]], pV = XV[ZX[8]][ZX[4]], fV = XV[ZX[8]][ZX[2]], IV = XV[ZX[8]][ZX[12]], SV = XV[ZX[8]][ZX[29]], gV = XV[ZX[8]][ZX[11]], jV = XV[ZX[8]][ZX[10]]), nV = ZX[1]; nV < ZX[45]; nV++) kX(XV[ZX[2]][nV] = nV < ZX[17] ? X … [truncated]
+                   kX(XV[ZX[8]][ZX[1]] = eV(PV, XV[ZX[8]][ZX[1]]), XV[ZX[8]][ZX[6]] = eV(tV, XV[ZX[8]][ZX[6]]), XV[ZX[8]][ZX[4]] = eV(pV, XV[ZX[8]][ZX[4]]), XV[ZX[8]][ZX[2]] = eV(fV, XV[ZX[8]][ZX[2]]), XV[ZX[8]][ZX[12]] = eV(IV, XV[ZX[8]][ZX[12]]), XV[ZX[8]][ZX[29]] = eV(SV, XV[ZX … [truncated]
+                 }
+                 return XV[ZX[8]]
+               }
```

#### 3279. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24840-L24842` → after: `L24297-L24385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24297-L24385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24297-L24385) · [Before (L24840-L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24840-L24842)

```diff
-                       function iF(...FF) {
-                         return FF[Cj[0]] = Cj[3], zF(FF[Cj[1]], Cj[2]) ^ zF(FF[Cj[1]], Cj[126]) ^ zF(FF[Cj[1]], Cj[127])
-                       }
+               function eV(...VV) {
+                 return kX(VV[ZX[0]] = ZX[4], VV[ZX[4]] = (VV[ZX[1]] & ZX[46]) + (VV[ZX[6]] & ZX[46]), VV[ZX[9]] = (VV[ZX[1]] >> ZX[17]) + (VV[ZX[6]] >> ZX[17]) + (VV[ZX[4]] >> ZX[17])), VV[ZX[9]] << ZX[17] | VV[ZX[4]] & ZX[46]
+               }
+               return kX(VV[ZX[0]] = ZX[1], VV[ZX[9]] = ZX[1], VV[ZX[24]] = ""), VV[ZX[44]] = new Array(ZX[104], ZX[105], -ZX[106], -ZX[107], ZX[108], ZX[109], -ZX[110], -ZX[111], -ZX[112], ZX[113], ZX[114], ZX[115], ZX[116], -ZX[117], -ZX[118], -ZX[119], -ZX[120], -ZX[121], ZX[12 … [truncated]
+                 hex: function(...VV) {
+                   return VV[ZX[0]] = ZX[6], pV(function(...VV) {
+                     return VV[ZX[0]] = ZX[6], gV(nV(SV(VV[ZX[1]]), VV[ZX[1]].length * ZX[16]))
+                   }(IV(VV[ZX[1]])))
+                 },
+                 b64: XV,
+                 any: PV,
+                 hex_hmac: function(...VV) {
+                   return VV[ZX[0]] = ZX[4], pV(tV(IV(VV[ZX[1]]), IV(VV[ZX[6]])))
+                 },
+                 b64_hmac: XV,
+                 any_hmac: PV
+ ... (73 more added lines; see GitHub link above)
```

#### 3280. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24844-L24846` → after: `L24387-L24389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24387-L24389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24387-L24389) · [Before (L24844-L24846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24844-L24846)

```diff
-                       function lF(...FF) {
-                         return FF[Cj[0]] = Cj[3], zF(FF[Cj[1]], Cj[39]) ^ zF(FF[Cj[1]], Cj[28]) ^ zF(FF[Cj[1]], Cj[86])
-                       }
+                   function PV(...VV) {
+                     if (VV[ZX[0]] = ZX[6], VV[ZX[1]] >= ZX[59] && VV[ZX[1]] <= ZX[67]) throw Error("Lone surrogate U+" + VV[ZX[1]].toString(ZX[17]).toUpperCase() + " is not a scalar value")
+                   }
```

#### 3281. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24848-L24850` → after: `L24391-L24393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24391-L24393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24391-L24393) · [Before (L24848-L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24848-L24850)

```diff
-                       function sF(...FF) {
-                         return FF[Cj[0]] = Cj[3], zF(FF[Cj[1]], Cj[57]) ^ zF(FF[Cj[1]], Cj[58]) ^ CF(FF[Cj[1]], Cj[5])
-                       }
+                   function tV(XV, PV) {
+                     return VV[ZX[66]](XV >> PV & ZX[34] | ZX[35])
+                   }
```

#### 3282. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24852-L24854` → after: `L24395-L24397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24395-L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24395-L24397) · [Before (L24852-L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24852-L24854)

```diff
-                       function ZF(...FF) {
-                         return FF[Cj[0]] = Cj[3], zF(FF[Cj[1]], Cj[128]) ^ zF(FF[Cj[1]], Cj[95]) ^ CF(FF[Cj[1]], Cj[36])
-                       }
+                   function pV(...XV) {
+                     return XV[ZX[0]] = ZX[6], (4294967168 & XV[ZX[1]]) == ZX[1] ? VV[ZX[66]](XV[ZX[1]]) : (XV[ZX[6]] = "", (4294965248 & XV[ZX[1]]) == ZX[1] ? XV[ZX[6]] = VV[ZX[66]](XV[ZX[1]] >> ZX[11] & ZX[3] | ZX[68]) : (4294901760 & XV[ZX[1]]) == ZX[1] ? kX(PV(XV[ZX[1]]), XV[Z … [truncated]
+                   }
```

#### 3283. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24856-L24863` → after: `L24399-L24403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24399-L24403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24399-L24403) · [Before (L24856-L24863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24856-L24863)

```diff
-                       function yF(jF, pF) {
-                         var HF, oF, vF, WF, tF, KF, zF, CF, yF, RF, DF, hF, bF, OF = new Array(Cj[198], -Cj[199], Cj[200], -Cj[201], Cj[202], -Cj[203], Cj[204], Cj[205]);
-                         for (HF = new Array(Cj[96]), ij(jF[pF >> Cj[31]] |= Cj[42] << Cj[94] - pF % Cj[93], jF[(pF + Cj[96] >> Cj[206] << Cj[30]) + Cj[44]] = pF), RF = Cj[1]; RF < jF.length; RF += Cj[77]) {
-                           for (ij(oF = OF[Cj[1]], vF = OF[Cj[3]], WF = OF[Cj[2]], tF = OF[Cj[5]], KF = OF[Cj[30]], zF = OF[Cj[31]], CF = OF[Cj[39]], yF = OF[Cj[57]]), DF = Cj[1]; DF < Cj[96]; DF++) ij(DF < Cj[77] ? HF[DF] = jF[DF + RF] : HF[DF] = JF(JF(JF(ZF(HF[DF - Cj[2]]), HF[D … [truncated]
-                           ij(OF[Cj[1]] = JF(oF, OF[Cj[1]]), OF[Cj[3]] = JF(vF, OF[Cj[3]]), OF[Cj[2]] = JF(WF, OF[Cj[2]]), OF[Cj[5]] = JF(tF, OF[Cj[5]]), OF[Cj[30]] = JF(KF, OF[Cj[30]]), OF[Cj[31]] = JF(zF, OF[Cj[31]]), OF[Cj[39]] = JF(CF, OF[Cj[39]]), OF[Cj[57]] = JF(yF, OF[Cj[57 … [truncated]
-                         }
-                         return OF
-                       }
+                   function fV(...XV) {
+                     if (XV[ZX[0]] = ZX[1], VV[ZX[71]] >= VV[ZX[2]]) throw Error(ZX[72]);
+                     if (kX(XV[ZX[24]] = VV[ZX[12]][VV[ZX[71]]] & ZX[37], VV[ZX[71]]++), (XV[ZX[24]] & ZX[68]) == ZX[35]) return XV[ZX[24]] & ZX[34];
+                     throw Error(ZX[74])
+                   }
```

#### 3284. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24865-L24882` → after: `L24405-L24418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24405-L24418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24405-L24418) · [Before (L24865-L24882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24865-L24882)

```diff
-                       function JF(...FF) {
-                         return ij(FF[Cj[0]] = Cj[2], FF[Cj[2]] = (FF[Cj[1]] & Cj[91]) + (FF[Cj[3]] & Cj[91]), FF[Cj[6]] = (FF[Cj[1]] >> Cj[77]) + (FF[Cj[3]] >> Cj[77]) + (FF[Cj[2]] >> Cj[77])), FF[Cj[6]] << Cj[77] | FF[Cj[2]] & Cj[91]
-                       }
-                       return ij(FF[Cj[0]] = Cj[1], FF[Cj[13]] = Cj[1], FF[Cj[85]] = ""), FF[Cj[97]] = new Array(Cj[134], Cj[135], -Cj[136], -Cj[137], Cj[138], Cj[139], -Cj[140], -Cj[141], -Cj[142], Cj[143], Cj[144], Cj[145], Cj[146], -Cj[147], -Cj[148], -Cj[149], -Cj[150], -Cj[15 … [truncated]
-                         hex: function(...FF) {
-                           return FF[Cj[0]] = Cj[3], oF(function(...FF) {
-                             return FF[Cj[0]] = Cj[3], KF(yF(tF(FF[Cj[1]]), FF[Cj[1]].length * Cj[78]))
-                           }(WF(FF[Cj[1]])))
-                         },
-                         b64: jF,
-                         any: pF,
-                         hex_hmac: function(...FF) {
-                           return FF[Cj[0]] = Cj[2], oF(HF(WF(FF[Cj[1]]), WF(FF[Cj[3]])))
-                         },
-                         b64_hmac: jF,
-                         any_hmac: pF
- ... (2 more removed lines; see GitHub link above)
+                   function IV(...XV) {
+                     if (kX(XV[ZX[0]] = ZX[1], XV[ZX[9]] = ZX[57], XV[ZX[6]] = ZX[57], XV[ZX[75]] = ZX[57], XV[ZX[56]] = ZX[57], XV[-ZX[73]] = ZX[57]), VV[ZX[71]] > VV[ZX[2]]) throw Error(ZX[72]);
+                     if (VV[ZX[71]] == VV[ZX[2]]) return ZX[55];
+                     if (kX(XV[ZX[9]] = VV[ZX[12]][VV[ZX[71]]] & ZX[37], VV[ZX[71]]++), (XV[ZX[9]] & ZX[35]) == ZX[1]) return XV[ZX[9]];
+                     if ((XV[ZX[9]] & ZX[69]) == ZX[68]) {
+                       if (kX(XV[ZX[6]] = fV(), XV[-ZX[73]] = (XV[ZX[9]] & ZX[3]) << ZX[11] | XV[ZX[6]]), XV[-ZX[73]] >= ZX[35]) return XV[-ZX[73]];
+                       throw Error(ZX[74])
+                     }
+                     if ((XV[ZX[9]] & ZX[70]) == ZX[69]) {
+                       if (kX(XV[ZX[6]] = fV(), XV[ZX[75]] = fV(), XV[-ZX[73]] = (XV[ZX[9]] & ZX[23]) << ZX[36] | XV[ZX[6]] << ZX[11] | XV[ZX[75]]), XV[-ZX[73]] >= 2048) return PV(XV[-ZX[73]]), XV[-ZX[73]];
+                       throw Error(ZX[74])
+                     }
+                     if ((248 & XV[ZX[9]]) == ZX[70] && (kX(XV[ZX[6]] = fV(), XV[ZX[75]] = fV(), XV[ZX[56]] = fV(), XV[-ZX[73]] = (XV[ZX[9]] & ZX[10]) << ZX[41] | XV[ZX[6]] << ZX[36] | XV[ZX[75]] << ZX[11] | XV[ZX[56]]), XV[-ZX[73]] >= ZX[64] && XV[-ZX[73]] <= 1114111)) return XV[ … [truncated]
+                     throw Error("Invalid UTF-8 detected")
```

#### 3285. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24884` → after: `L24420-L24436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24420-L24436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24420-L24436) · [Before (L24884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24884)

```diff
-                   if ("MiLeK4K" in gj && qF(), (Cj[1], oF[Cj[21] + Cj[22]])(Cj[100] + Cj[101])) {
+                   kX(VV[ZX[0]] = ZX[6], VV[ZX[66]] = String.fromCharCode), kX(VV[ZX[12]] = ZX[57], VV[ZX[2]] = ZX[57], VV[ZX[71]] = ZX[57]), kX(VV[ZX[1]].version = "3.0.0", VV[ZX[1]].encode = function(...VV) {
+                     for (kX(VV[ZX[0]] = ZX[6], VV[ZX[8]] = XV(VV[ZX[1]]), VV[ZX[13]] = VV[ZX[8]].length, VV[ZX[24]] = -ZX[6], VV[ZX[44]] = ZX[57], VV[ZX[6]] = ""); ++VV[ZX[24]] < VV[ZX[13]];) kX(VV[ZX[44]] = VV[ZX[8]][VV[ZX[24]]], VV[ZX[6]] += pV(VV[ZX[44]]));
+                     return VV[ZX[6]]
+                   }, VV[ZX[1]].decode = function(...PV) {
+                     for (kX(PV[ZX[0]] = ZX[6], VV[ZX[12]] = XV(PV[ZX[1]]), VV[ZX[2]] = VV[ZX[12]].length, VV[ZX[71]] = ZX[1], PV[ZX[6]] = [], PV[ZX[9]] = ZX[57]);
+                       (PV[ZX[9]] = IV()) !== ZX[55];) PV[ZX[6]].push(PV[ZX[9]]);
+                     return function(...XV) {
+                       for (kX(XV[ZX[0]] = ZX[6], XV[ZX[8]] = XV[ZX[1]].length, XV[ZX[9]] = -ZX[6], XV[-ZX[65]] = ZX[57], XV[ZX[44]] = ""); ++XV[ZX[9]] < XV[ZX[8]];) XV[-ZX[65]] = XV[ZX[1]][XV[ZX[9]]], XV[-ZX[65]] > ZX[46] && kX(XV[-ZX[65]] -= ZX[64], XV[ZX[44]] += VV[ZX[66]](XV[- … [truncated]
+                       return XV[ZX[44]]
+                     }(PV[ZX[6]])
+                   })
+                 }("undefined" === typeof exports ? this.utf8 = {} : exports)
+               }
+               if ("WgHJlQ" in bX && gV(), (0, pV[ZX[47] + ZX[48]])("y4ynb")) XV[ZX[9]] = ZX[198];
+               else {
+                 function jV(...VV) {
+ ... (1 more added lines; see GitHub link above)
```

#### 3286. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24886-L24933` → after: `L24438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24438) · [Before (L24886-L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24886-L24933)

```diff
-                       FF[Cj[0]] = Cj[1];
-                       const jF = require("big-integer");
-                       ij(FF[-Cj[99]] = class {
-                         static randomPrime(...FF) {
-                           FF[Cj[0]] = Cj[3];
-                           const pF = jF.one.shiftLeft(FF[Cj[1]] - Cj[3]),
-                             HF = jF.one.shiftLeft(FF[Cj[1]]).prev();
-                           for (; Cj[12];) {
-                             let FF = jF.randBetween(pF, HF);
-                             if (FF.isProbablePrime(Cj[98])) return FF
-                           }
-                         }
-                         static generate(...FF) {
-                           FF[Cj[0]] = Cj[3];
-                           const pF = jF(Cj[102]);
-                           let HF, oF;
- ... (32 more removed lines; see GitHub link above)
+                       return VV[ZX[0]] = ZX[4], fV(tV(IV(VV[ZX[1]]), IV(VV[ZX[6]])))
```

#### 3287. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24935-L24979` → after: `L24440-L24448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24440-L24448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24440-L24448) · [Before (L24935-L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24935-L24979)

```diff
-                     "PJTXRY" in gj && gF(), jF[-Cj[19]] = (Cj[1], DF.B)((Cj[1], oF[Cj[21] + Cj[22]])(Cj[100] + Cj[101]))
-                   } else if ((Cj[1], oF[Cj[21] + Cj[22]])("lasedkhas")) {
-                     function iF() {
-                       const FF = require("big-integer");
-                       module.exports = class {
-                         static randomPrime(...jF) {
-                           jF[Cj[0]] = Cj[3];
-                           const pF = FF.one.shiftLeft(jF[Cj[1]] - Cj[3]),
-                             HF = FF.one.shiftLeft(jF[Cj[1]]).prev();
-                           for (; Cj[12];) {
-                             let jF = FF.randBetween(pF, HF);
-                             if (jF.isProbablePrime(Cj[98])) return jF
-                           }
-                         }
-                         static generate(...jF) {
-                           jF[Cj[0]] = Cj[3];
- ... (29 more removed lines; see GitHub link above)
+ 
+                     function PV(...VV) {
+                       return VV[ZX[0]] = ZX[2],
+                         function(VV, XV) {
+                           var PV, tV, pV, fV, IV, SV, gV, jV, ZV = XV.length;
+                           for (PV = Array(), tV = Array(Math.ceil(VV.length / ZX[4])), IV = ZX[1]; IV < tV.length; IV++) tV[IV] = VV.charCodeAt(IV * ZX[4]) << ZX[16] | VV.charCodeAt(IV * ZX[4] + ZX[6]);
+                           for (; tV.length > ZX[1];) {
+                             for (kX(jV = Array(), gV = ZX[1]), IV = ZX[1]; IV < tV.length; IV++) kX(gV = (gV << ZX[17]) + tV[IV], SV = Math.floor(gV / ZV), gV -= SV * ZV), (jV.length > ZX[1] || SV > ZX[1]) && (jV[jV.length] = SV);
+                             kX(PV[PV.length] = gV, tV = jV)
```

#### 3288. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L24981-L24982` → after: `L24450-L24469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24450-L24469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24450-L24469) · [Before (L24981-L24982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L24981-L24982)

```diff
-                           return FF[Cj[3]]
-                         }
+                           for (pV = "", IV = PV.length - ZX[6]; IV >= ZX[1]; IV--) pV += XV.charAt(PV[IV]);
+                           for (fV = Math.ceil(VV.length * ZX[16] / (Math.log(XV.length) / Math.log(ZX[4]))), IV = pV.length; IV < fV; IV++) pV = XV[ZX[1]] + pV;
+                           return pV
+                         }(tV(IV(VV[ZX[1]]), IV(VV[ZX[6]])), VV[ZX[4]])
+                     }
+ 
+                     function tV(...VV) {
+                       kX(VV[ZX[0]] = ZX[4], VV[-ZX[11]] = SV(VV[ZX[1]])), VV[-ZX[11]].length > ZX[17] && (VV[-ZX[11]] = nV(VV[-ZX[11]], VV[ZX[1]].length * ZX[16]));
+                       var XV = Array(ZX[17]),
+                         PV = Array(ZX[17]);
+                       for (VV[-ZX[77]] = ZX[1]; VV[-ZX[77]] < ZX[17]; VV[-ZX[77]]++) kX(XV[VV[-ZX[77]]] = VV[-ZX[11]][VV[-ZX[77]]] ^ ZX[78], PV[VV[-ZX[77]]] = VV[-ZX[11]][VV[-ZX[77]]] ^ ZX[79]);
+                       return VV[ZX[80]] = nV(XV.concat(SV(VV[ZX[6]])), ZX[21] + VV[ZX[6]].length * ZX[16]), gV(nV(PV.concat(VV[ZX[80]]), cX(ZX[20], ZX[21], ZX[81])))
+                     }
+ 
+                     function pV(XV) {
+                       var PV, pV, fV, IV;
+ ... (4 more added lines; see GitHub link above)
```

#### 3289. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25010-L25017` → after: `L24475-L24485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24475-L24485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24475-L24485) · [Before (L25010-L25017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25010-L25017)

```diff
-                         function HF(FF, jF) {
-                           var pF, HF, oF = tF(FF);
-                           oF.length > Cj[77] && (oF = yF(oF, FF.length * Cj[78]));
-                           var vF = Array(Cj[77]),
-                             WF = Array(Cj[77]);
-                           for (pF = Cj[1]; pF < Cj[77]; pF++) ij(vF[pF] = oF[pF] ^ Cj[107], WF[pF] = oF[pF] ^ Cj[108]);
-                           return HF = yF(vF.concat(tF(jF)), Cj[82] + jF.length * Cj[78]), KF(yF(WF.concat(HF), qj(Cj[80] + Cj[81], Cj[82], Cj[98])))
-                         }
+                     function fV(...XV) {
+                       XV[ZX[0]] = ZX[6];
+                       try {
+                         VV[ZX[6]]
+                       } catch (PV) {
+                         VV[ZX[6]] = ""
+                       }
+                       for (kX(XV[ZX[8]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + ZX[25], XV[-ZX[87]] = "", XV[ZX[70]] = XV[ZX[1]].length), XV[ZX[12]] = ZX[1]; XV[ZX[12]] < XV[ZX[70]]; XV[ZX[12]] += ZX[2])
+                         for (XV[ZX[75]] = XV[ZX[1]].charCodeAt(XV[ZX[12]]) << ZX[17] | (XV[ZX[12]] + ZX[6] < XV[ZX[70]] ? XV[ZX[1]].charCodeAt(XV[ZX[12]] + ZX[6]) << ZX[16] : ZX[1]) | (XV[ZX[12]] + ZX[4] < XV[ZX[70]] ? XV[ZX[1]].charCodeAt(XV[ZX[12]] + ZX[4]) : ZX[1]), XV[ZX[11]] … [truncated]
+                       return XV[-ZX[87]]
+                     }
```

#### 3290. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25019-L25028` → after: `L24487-L24491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24487-L24491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24487-L24491) · [Before (L25019-L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25019-L25028)

```diff
-                         function oF(...jF) {
-                           jF[Cj[0]] = Cj[3];
-                           try {
-                             FF[-Cj[109]]
-                           } catch (pF) {
-                             FF[-Cj[109]] = Cj[1]
-                           }
-                           for (ij(jF[Cj[3]] = FF[-Cj[109]] ? Cj[83] + Cj[110] + Cj[111] : Cj[83] + Cj[112] + Cj[113], jF[-Cj[114]] = "", jF[Cj[5]] = Cj[8]), jF[Cj[48]] = Cj[1]; jF[Cj[48]] < jF[Cj[1]].length; jF[Cj[48]]++) ij(jF[Cj[5]] = jF[Cj[1]].charCodeAt(jF[Cj[48]]), jF[-Cj[11 … [truncated]
-                           return jF[-Cj[114]]
-                         }
+                     function IV(...VV) {
+                       var XV, PV;
+                       for (kX(VV[ZX[0]] = ZX[6], VV[ZX[6]] = "", VV[ZX[9]] = -ZX[6]); ++VV[ZX[9]] < VV[ZX[1]].length;) kX(XV = VV[ZX[1]].charCodeAt(VV[ZX[9]]), PV = VV[ZX[9]] + ZX[6] < VV[ZX[1]].length ? VV[ZX[1]].charCodeAt(VV[ZX[9]] + ZX[6]) : ZX[1]), ZX[59] <= XV && XV <= ZX[6 … [truncated]
+                       return VV[ZX[6]]
+                     }
```

#### 3291. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25030-L25040` → after: `L24493-L24497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24493-L24497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24493-L24497) · [Before (L25030-L25040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25030-L25040)

```diff
-                         function vF(...jF) {
-                           jF[Cj[0]] = Cj[3];
-                           try {
-                             FF[Cj[9]]
-                           } catch (pF) {
-                             FF[Cj[9]] = ""
-                           }
-                           for (ij(jF[Cj[13]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", jF[Cj[6]] = "", jF[-Cj[116]] = jF[Cj[1]].length), jF[-Cj[115]] = Cj[1]; jF[-Cj[115]] < jF[-Cj[116]]; jF[-Cj[115]] += Cj[5])
-                             for (jF[Cj[31]] = jF[Cj[1]].charCodeAt(jF[-Cj[115]]) << Cj[77] | (jF[-Cj[115]] + Cj[3] < jF[-Cj[116]] ? jF[Cj[1]].charCodeAt(jF[-Cj[115]] + Cj[3]) << Cj[78] : Cj[1]) | (jF[-Cj[115]] + Cj[2] < jF[-Cj[116]] ? jF[Cj[1]].charCodeAt(jF[-Cj[115]] + Cj[2]) :  … [truncated]
-                           return jF[Cj[6]]
-                         }
+                     function SV(...VV) {
+                       for (kX(VV[ZX[0]] = ZX[6], VV[ZX[8]] = Array(VV[ZX[1]].length >> ZX[4])), VV[ZX[9]] = ZX[1]; VV[ZX[9]] < VV[ZX[8]].length; VV[ZX[9]]++) VV[ZX[8]][VV[ZX[9]]] = ZX[1];
+                       for (VV[ZX[9]] = ZX[1]; VV[ZX[9]] < VV[ZX[1]].length * ZX[16]; VV[ZX[9]] += ZX[16]) VV[ZX[8]][VV[ZX[9]] >> ZX[29]] |= (VV[ZX[1]].charCodeAt(VV[ZX[9]] / ZX[16]) & ZX[37]) << ZX[39] - VV[ZX[9]] % ZX[40];
+                       return VV[ZX[8]]
+                     }
```

#### 3292. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25042-L25046` → after: `L24499-L24502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24499-L24502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24499-L24502) · [Before (L25042-L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25042-L25046)

```diff
-                         function WF(...FF) {
-                           var jF, pF;
-                           for (ij(FF[Cj[0]] = Cj[3], FF[-Cj[121]] = "", FF[Cj[2]] = -Cj[3]); ++FF[Cj[2]] < FF[Cj[1]].length;) ij(jF = FF[Cj[1]].charCodeAt(FF[Cj[2]]), pF = FF[Cj[2]] + Cj[3] < FF[Cj[1]].length ? FF[Cj[1]].charCodeAt(FF[Cj[2]] + Cj[3]) : Cj[1]), Cj[37] <= jF && jF  … [truncated]
-                           return FF[-Cj[121]]
-                         }
+                     function gV(...VV) {
+                       for (kX(VV[ZX[0]] = ZX[6], VV[ZX[8]] = ""), VV[-ZX[92]] = ZX[1]; VV[-ZX[92]] < VV[ZX[1]].length * ZX[40]; VV[-ZX[92]] += ZX[16]) VV[ZX[8]] += String.fromCharCode(VV[ZX[1]][VV[-ZX[92]] >> ZX[29]] >>> ZX[39] - VV[-ZX[92]] % ZX[40] & ZX[37]);
+                       return VV[ZX[8]]
+                     }
```

#### 3293. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25048-L25052` → after: `L24504-L24506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24504-L24506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24504-L24506) · [Before (L25048-L25052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25048-L25052)

```diff
-                         function tF(...FF) {
-                           for (ij(FF[Cj[0]] = Cj[3], FF[Cj[3]] = Array(FF[Cj[1]].length >> Cj[2])), FF[Cj[6]] = Cj[1]; FF[Cj[6]] < FF[Cj[3]].length; FF[Cj[6]]++) FF[Cj[3]][FF[Cj[6]]] = Cj[1];
-                           for (FF[Cj[6]] = Cj[1]; FF[Cj[6]] < FF[Cj[1]].length * Cj[78]; FF[Cj[6]] += Cj[78]) FF[Cj[3]][FF[Cj[6]] >> Cj[31]] |= (FF[Cj[1]].charCodeAt(FF[Cj[6]] / Cj[78]) & Cj[50]) << Cj[94] - FF[Cj[6]] % Cj[93];
-                           return FF[Cj[3]]
-                         }
+                     function jV(...VV) {
+                       return VV[ZX[0]] = ZX[4], VV[ZX[1]] >>> VV[ZX[6]] | VV[ZX[1]] << ZX[40] - VV[ZX[6]]
+                     }
```

#### 3294. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25054-L25057` → after: `L24508-L24510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24508-L24510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24508-L24510) · [Before (L25054-L25057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25054-L25057)

```diff
-                         function KF(...FF) {
-                           for (ij(FF[Cj[0]] = Cj[3], FF[Cj[13]] = ""), FF[-Cj[125]] = Cj[1]; FF[-Cj[125]] < FF[Cj[1]].length * Cj[93]; FF[-Cj[125]] += Cj[78]) FF[Cj[13]] += String.fromCharCode(FF[Cj[1]][FF[-Cj[125]] >> Cj[31]] >>> Cj[94] - FF[-Cj[125]] % Cj[93] & Cj[50]);
-                           return FF[Cj[13]]
-                         }
+                     function ZV(...VV) {
+                       return VV[ZX[0]] = ZX[4], VV[ZX[1]] >>> VV[ZX[6]]
+                     }
```

#### 3295. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25059-L25061` → after: `L24512-L24514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24512-L24514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24512-L24514) · [Before (L25059-L25061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25059-L25061)

```diff
-                         function zF(...FF) {
-                           return FF[Cj[0]] = Cj[2], FF[Cj[1]] >>> FF[Cj[3]] | FF[Cj[1]] << Cj[93] - FF[Cj[3]]
-                         }
+                     function cV(...VV) {
+                       return VV[ZX[0]] = ZX[2], VV[ZX[1]] & VV[ZX[6]] ^ ~VV[ZX[1]] & VV[ZX[4]]
+                     }
```

#### 3296. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25063-L25065` → after: `L24516-L24518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24516-L24518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24516-L24518) · [Before (L25063-L25065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25063-L25065)

```diff
-                         function CF(...FF) {
-                           return FF[Cj[0]] = Cj[2], FF[Cj[1]] >>> FF[Cj[3]]
-                         }
+                     function bV(...VV) {
+                       return VV[ZX[0]] = ZX[2], VV[ZX[1]] & VV[ZX[6]] ^ VV[ZX[1]] & VV[ZX[4]] ^ VV[ZX[6]] & VV[ZX[4]]
+                     }
```

#### 3297. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25067-L25069` → after: `L24520-L24522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24520-L24522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24520-L24522) · [Before (L25067-L25069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25067-L25069)

```diff
-                         function qF(...FF) {
-                           return FF[Cj[0]] = Cj[5], FF[Cj[1]] & FF[Cj[3]] ^ ~FF[Cj[1]] & FF[Cj[2]]
-                         }
+                     function kV(...VV) {
+                       return VV[ZX[0]] = ZX[6], jV(VV[ZX[1]], ZX[4]) ^ jV(VV[ZX[1]], ZX[93]) ^ jV(VV[ZX[1]], ZX[94])
+                     }
```

#### 3298. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25071-L25073` → after: `L24524-L24526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24524-L24526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24524-L24526) · [Before (L25071-L25073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25071-L25073)

```diff
-                         function gF(...FF) {
-                           return FF[Cj[0]] = Cj[5], FF[Cj[1]] & FF[Cj[3]] ^ FF[Cj[1]] & FF[Cj[2]] ^ FF[Cj[3]] & FF[Cj[2]]
-                         }
+                     function LV(...VV) {
+                       return VV[ZX[0]] = ZX[6], jV(VV[ZX[1]], ZX[11]) ^ jV(VV[ZX[1]], ZX[95]) ^ jV(VV[ZX[1]], ZX[96])
+                     }
```

#### 3299. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25075-L25077` → after: `L24528-L24530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24528-L24530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24528-L24530) · [Before (L25075-L25077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25075-L25077)

```diff
-                         function iF(...FF) {
-                           return FF[Cj[0]] = Cj[3], zF(FF[Cj[1]], Cj[2]) ^ zF(FF[Cj[1]], Cj[126]) ^ zF(FF[Cj[1]], Cj[127])
-                         }
+                     function TV(...VV) {
+                       return VV[ZX[0]] = ZX[6], jV(VV[ZX[1]], ZX[10]) ^ jV(VV[ZX[1]], ZX[41]) ^ ZV(VV[ZX[1]], ZX[2])
+                     }
```

#### 3300. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25079-L25081` → after: `L24532-L24534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24532-L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24532-L24534) · [Before (L25079-L25081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25079-L25081)

```diff
-                         function lF(...FF) {
-                           return FF[Cj[0]] = Cj[3], zF(FF[Cj[1]], Cj[39]) ^ zF(FF[Cj[1]], Cj[28]) ^ zF(FF[Cj[1]], Cj[86])
-                         }
+                     function wV(...VV) {
+                       return VV[ZX[0]] = ZX[6], jV(VV[ZX[1]], ZX[97]) ^ jV(VV[ZX[1]], ZX[43]) ^ ZV(VV[ZX[1]], ZX[42])
+                     }
```

#### 3301. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25083-L25085` → after: `L24536-L24543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24536-L24543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24536-L24543) · [Before (L25083-L25085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25083-L25085)

```diff
-                         function sF(...FF) {
-                           return FF[Cj[0]] = Cj[3], zF(FF[Cj[1]], Cj[57]) ^ zF(FF[Cj[1]], Cj[58]) ^ CF(FF[Cj[1]], Cj[5])
-                         }
+                     function nV(...XV) {
+                       var PV, tV, pV, fV, IV, SV, gV, jV, ZV, nV, sV, YV;
+                       for (kX(XV[ZX[0]] = ZX[4], XV[ZX[4]] = new Array(ZX[168], -ZX[169], ZX[170], -ZX[171], ZX[172], -ZX[173], ZX[174], ZX[175]), XV[ZX[9]] = new Array(ZX[45])), kX(XV[ZX[1]][XV[ZX[6]] >> ZX[29]] |= ZX[35] << ZX[39] - XV[ZX[6]] % ZX[40], XV[ZX[1]][(XV[ZX[6]] + ZX … [truncated]
+                         for (kX(PV = XV[ZX[4]][ZX[1]], tV = XV[ZX[4]][ZX[6]], pV = XV[ZX[4]][ZX[4]], fV = XV[ZX[4]][ZX[2]], IV = XV[ZX[4]][ZX[12]], SV = XV[ZX[4]][ZX[29]], gV = XV[ZX[4]][ZX[11]], jV = XV[ZX[4]][ZX[10]]), nV = ZX[1]; nV < ZX[45]; nV++) kX(XV[ZX[9]][nV] = nV < ZX[1 … [truncated]
+                         kX(XV[ZX[4]][ZX[1]] = eV(PV, XV[ZX[4]][ZX[1]]), XV[ZX[4]][ZX[6]] = eV(tV, XV[ZX[4]][ZX[6]]), XV[ZX[4]][ZX[4]] = eV(pV, XV[ZX[4]][ZX[4]]), XV[ZX[4]][ZX[2]] = eV(fV, XV[ZX[4]][ZX[2]]), XV[ZX[4]][ZX[12]] = eV(IV, XV[ZX[4]][ZX[12]]), XV[ZX[4]][ZX[29]] = eV(SV, … [truncated]
+                       }
+                       return XV[ZX[4]]
+                     }
```

#### 3302. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25088` → after: `L24604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24604) · [Before (L25088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25088)

```diff
-                           return FF[Cj[0]] = Cj[3], zF(FF[Cj[1]], Cj[128]) ^ zF(FF[Cj[1]], Cj[95]) ^ CF(FF[Cj[1]], Cj[36])
+                           VV[ZX[0]] = ZX[1]
```

#### 3303. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25090-L25095` → after: `L24606-L24672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24606-L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24606-L24672) · [Before (L25090-L25095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25090-L25095)

```diff
- 
-                         function yF(...jF) {
-                           var pF, HF, oF, vF, WF, tF, KF, zF, CF, yF, RF, DF;
-                           for (ij(jF[Cj[0]] = Cj[2], jF[Cj[2]] = new Array(Cj[198], -Cj[199], Cj[200], -Cj[201], Cj[202], -Cj[203], Cj[204], Cj[205]), jF[Cj[5]] = new Array(Cj[96])), ij(jF[Cj[1]][jF[Cj[3]] >> Cj[31]] |= Cj[42] << Cj[94] - jF[Cj[3]] % Cj[93], jF[Cj[1]][(jF[Cj[3]]  … [truncated]
-                             for (ij(pF = jF[Cj[2]][Cj[1]], HF = jF[Cj[2]][Cj[3]], oF = jF[Cj[2]][Cj[2]], vF = jF[Cj[2]][Cj[5]], WF = jF[Cj[2]][Cj[30]], tF = jF[Cj[2]][Cj[31]], KF = jF[Cj[2]][Cj[39]], zF = jF[Cj[2]][Cj[57]]), yF = Cj[1]; yF < Cj[96]; yF++) ij(yF < Cj[77] ? jF[Cj[5 … [truncated]
-                             ij(jF[Cj[2]][Cj[1]] = JF(pF, jF[Cj[2]][Cj[1]]), jF[Cj[2]][Cj[3]] = JF(HF, jF[Cj[2]][Cj[3]]), jF[Cj[2]][Cj[2]] = JF(oF, jF[Cj[2]][Cj[2]]), jF[Cj[2]][Cj[5]] = JF(vF, jF[Cj[2]][Cj[5]]), jF[Cj[2]][Cj[30]] = JF(WF, jF[Cj[2]][Cj[30]]), jF[Cj[2]][Cj[31]] = JF … [truncated]
+                         if ("emMHP4" in bX && LV(), (0, pV[ZX[47] + ZX[48]])("dfgaasdas")) XV[ZX[9]] = ZX[191];
+                         else if ((0, pV[ZX[47] + ZX[48]])(ZX[192] + ZX[193])) XV[ZX[9]] = (0, YV.C)((0, pV[ZX[47] + ZX[48]])(ZX[192] + ZX[193]));
+                         else {
+                           function nV(...VV) {
+                             VV[ZX[0]] = ZX[1]
+                           }
+                           if ("CrDtB8" in bX && nV(), (0, pV[ZX[47] + ZX[48]])("lasedkhas")) XV[ZX[9]] = "u";
+                           else {
+                             function eV() {
+                               console.log((function(...VV) {
+                                 for (kX(VV[ZX[0]] = ZX[6], VV[ZX[6]] = VV[ZX[1]].length, VV[ZX[4]] = [], VV[-ZX[194]] = ZX[1]), VV[ZX[44]] = ZX[1]; VV[ZX[44]] < VV[ZX[6]]; VV[ZX[44]]++) VV[ZX[4]].push(VV[ZX[44]] !== ZX[1] && VV[ZX[1]][VV[ZX[44]]] > VV[ZX[1]][VV[ZX[44]] - ZX[6]] ? … [truncated]
+                                 for (VV[ZX[75]] = VV[ZX[6]] - ZX[6]; VV[ZX[75]] >= ZX[1]; VV[ZX[75]]--) VV[ZX[75]] !== VV[ZX[6]] - ZX[6] && VV[ZX[1]][VV[ZX[75]]] > VV[ZX[1]][VV[ZX[75]] + ZX[6]] && (VV[ZX[4]][VV[ZX[75]]] = Math.max(VV[ZX[4]][VV[ZX[75]]], VV[ZX[4]][VV[ZX[75]] + ZX[ … [truncated]
+                                 return VV[-ZX[194]]
+                               }))
+                             }
+                             if ("MbRTQZ" in bX && eV(), (0, pV[ZX[47] + ZX[48]])("qmzf8k3n")) XV[ZX[9]] = ZX[8];
+ ... (51 more added lines; see GitHub link above)
```

#### 3304. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25117` → after: `L24675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24675) · [Before (L25117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25117)

```diff
-                       }(), console.log(FF[Cj[6]]))
+                       }
```

#### 3305. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25119-L25120` → after: `L24677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24677) · [Before (L25119-L25120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25119-L25120)

```diff
-                     "bGhsHl" + Cj[105] in gj && lF(), jF[-Cj[19]] = "mk:lk"
-                   } else(Cj[1], oF[Cj[21] + Cj[22]])(Cj[208]) ? jF[-Cj[19]] = (Cj[1], oF[Cj[21] + Cj[22]])(Cj[208]) : (Cj[1], ZF[Cj[55]])() ? jF[-Cj[19]] = "mk:em" : (jF[-Cj[209]] = Cj[8], jF[Cj[2]] = Cj[8], jF[-Cj[19]] = (jF[-Cj[209]] = (jF[Cj[2]] = (Cj[1], hF.h)()) !== Cj[25] & … [truncated]
+                   }
```

#### 3306. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25129` → after: `L24681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24681) · [Before (L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25129)

```diff
-           }
+           else XV[ZX[9]] = "g"
```

#### 3307. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25131` → after: `L24683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24683) · [Before (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25131)

```diff
-         return jF[-Cj[19]]
+         return XV[ZX[9]]
```

#### 3308. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25135` → after: `L24687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24687) · [Before (L25135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25135)

```diff
-   40199: (FF, jF, pF) => {
+   40751: (VV, XV, PV) => {
```

#### 3309. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25138` → after: `L24690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24690) · [Before (L25138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25138)

```diff
-       f: () => HF
+       e: () => tV
```

#### 3310. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25146` → after: `L24698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24698) · [Before (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25146)

```diff
-   39998: (FF, jF, pF) => {
+   40581: (VV, XV, PV) => {
```

#### 3311. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25148` → after: `L24700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24700) · [Before (L25148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25148)

```diff
-       b: () => HF
+       c: () => tV
```

#### 3312. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25158` → after: `L24710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24710) · [Before (L25158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25158)

```diff
-   40685: (FF, jF, pF) => {
+   41305: (VV, XV, PV) => {
```

#### 3313. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25160-L25161` → after: `L24712-L24713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24712-L24713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24712-L24713) · [Before (L25160-L25161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25160-L25161)

```diff
-       d: () => oF,
-       e: () => HF
+       c: () => tV,
+       g: () => pV
```

#### 3314. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25163-L25164` → after: `L24715-L24734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24715-L24734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24715-L24734) · [Before (L25163-L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25163-L25164)

```diff
-     const HF = 3e3,
-       oF = HF - 500
+     const tV = 100;
+     class pV {
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = VV
+       }
+       read(VV, XV, PV) {
+         const tV = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
+           pV = Math.max(0, this.shown - Math.max(0, VV - tV) / 1500);
+         if (XV) {
+           VV - this.lastBreakingAt > 200 && (this.breakingSince = VV), this.lastBreakingAt = VV;
+           const XV = Math.min(1, Math.max(0, PV));
+           this.shown = VV - this.breakingSince < this.settleMs ? Math.min(pV, XV) : XV
+         } else this.shown = pV;
+         return this.lastReadAt = VV, this.shown
+       }
+ ... (4 more added lines; see GitHub link above)
```

#### 3315. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25166` → after: `L24736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24736) · [Before (L25166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25166)

```diff
-   38721: (FF, jF, pF) => {
+   39210: (VV, XV, PV) => {
```

#### 3316. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25168` → after: `L24738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24738) · [Before (L25168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25168)

```diff
-       b: () => XF
+       c: () => OV
```

#### 3317. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25170-L25177` → after: `L24740-L24747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24740-L24747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24740-L24747) · [Before (L25170-L25177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25170-L25177)

```diff
-     var HF = pF(38723),
-       oF = pF(182),
-       vF = pF(6131),
-       WF = pF(38729),
-       tF = pF(38736),
-       KF = pF(38795),
-       zF = pF(38745),
-       CF = pF(375),
+     var tV = PV(39215),
+       pV = PV(219),
+       fV = PV(6303),
+       IV = PV(39218),
+       SV = PV(39224),
+       gV = PV(39278),
+       jV = PV(39230),
+       ZV = PV(420),
```

#### 3318. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25179-L25188` → after: `L24749-L24758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24749-L24758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24749-L24758) · [Before (L25179-L25188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25179-L25188)

```diff
-       gF = pF(2511),
-       iF = pF(38790),
-       lF = pF(23),
-       sF = pF(20),
-       ZF = pF(38748),
-       yF = pF(38753),
-       JF = pF(38756),
-       RF = pF(38758),
-       DF = pF(38772),
-       hF = pF(38781);
+       bV = PV(2718),
+       kV = PV(39269),
+       LV = PV(32),
+       TV = PV(24),
+       wV = PV(39232),
+       nV = PV(39238),
+       eV = PV(39244),
+       sV = PV(39248),
+       YV = PV(39254),
+       UV = PV(39261);
```

#### 3319. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25205-L25206` → after: `L24775-L24776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24775-L24776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24775-L24776) · [Before (L25205-L25206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25205-L25206)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new KF.h, this._howl = (0, tF.countDecodesAs)(new vF.Howl({
-           src: [...(0, HF.q)(FF).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new gV.f, this._howl = (0, SV.countDecodesAs)(new fV.Howl({
+           src: [...(0, tV.y)(VV).src],
```

#### 3320. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25242` → after: `L24812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24812) · [Before (L25242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25242)

```diff
-             return pF = sF.e.get("soundOnFromAd") ? FF : 0, null === (oF = this.liveHowl()) || void 0 === oF || oF.volume(Math.min(1, pF * this._volumeMultiplier.getTotalMultipliedVal()), jF), HF
+             return PV = TV.b.get("soundOnFromAd") ? VV : 0, null === (pV = this.liveHowl()) || void 0 === pV || pV.volume(Math.min(1, PV * this._volumeMultiplier.getTotalMultipliedVal()), XV), tV
```

#### 3321. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25281` → after: `L24851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24851) · [Before (L25281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25281)

```diff
-         (0, WF.f)(this._howl, (() => {
+         (0, IV.g)(this._howl, (() => {
```

#### 3322. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25320` → after: `L24890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24890) · [Before (L25320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25320)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ZF.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, lF.l.subscribe("appManagerUpdated|soundVolume", (FF => {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new wV.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, LV.j.subscribe("appManagerUpdated|soundVolume", (VV => {
```

#### 3323. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25327-L25328` → after: `L24897-L24898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24897-L24898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24897-L24898) · [Before (L25327-L25328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25327-L25328)

```diff
-         let vF, WF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (pF = (0, gF.g)()) || void 0 === pF ? void 0 : pF.XE,
-           tF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iF.e,
+         let fV, IV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (PV = (0, bV.f)()) || void 0 === PV ? void 0 : PV.GJ,
+           SV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kV.h,
```

#### 3324. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25332-L25333` → after: `L24902-L24903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24902-L24903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24902-L24903) · [Before (L25332-L25333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25332-L25333)

```diff
-         (0, gF.g)() ? vF = !!Array.isArray(WF) || (0, zF.d)(WF) !== (null === (lF = (0, gF.g)()) || void 0 === lF ? void 0 : lF.XE): vF = !1;
-         const sF = (0, HF.i)(FF),
+         (0, bV.f)() ? fV = !!Array.isArray(IV) || (0, jV.e)(IV) !== (null === (LV = (0, bV.f)()) || void 0 === LV ? void 0 : LV.GJ): fV = !1;
+         const TV = (0, tV.o)(VV),
```

#### 3325. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25339-L25341` → after: `L24909-L24911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24909-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24909-L24911) · [Before (L25339-L25341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25339-L25341)

```diff
-         const JF = (0, gF.g)(),
-           RF = Array.isArray(WF) ? WF : JF.HO.LJ(WF),
-           DF = JF.HO.LJ(JF.XE);
+         const eV = (0, bV.f)(),
+           sV = Array.isArray(IV) ? IV : eV.QE.jU(IV),
+           YV = eV.QE.jU(eV.GJ);
```

#### 3326. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25346-L25347` → after: `L24916-L24917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24916-L24917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24916-L24917) · [Before (L25346-L25347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25346-L25347)

```diff
-               group: bF.has(sF) ? null : (0, ZF.g)(FF),
-               loudness: (0, ZF.e)(jF, qF().gt(RF, DF), KF),
+               group: CV.has(TV) ? null : (0, wV.i)(VV),
+               loudness: (0, wV.g)(XV, cV().FI(sV, YV), gV),
```

#### 3327. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25351` → after: `L24921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24921) · [Before (L25351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25351)

```diff
-                 return null !== (FF = null === (jF = YF) || void 0 === jF ? void 0 : jF.getDurationMs()) && void 0 !== FF ? FF : 0
+                 return null !== (VV = null === (XV = EV) || void 0 === XV ? void 0 : XV.getDurationMs()) && void 0 !== VV ? VV : 0
```

#### 3328. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25369` → after: `L24939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24939) · [Before (L25369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25369)

```diff
-         }), YF.setPosition([RF[0], RF[1] + oF.i.Jy * oF.i.playerEyeToHeightRatio, RF[2]]), !CF && (0, hF.i)() && (0, hF.g)(sF, FF, RF[0] - DF[0], RF[2] - DF[2]), YF
+         }), EV.setPosition([sV[0], sV[1] + pV.e.Ln * pV.e.playerEyeToHeightRatio, sV[2]]), !ZV && (0, UV.g)() && (0, UV.d)(TV, VV, sV[0] - YV[0], sV[2] - YV[2]), EV
```

#### 3329. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25372-L25373` → after: `L24942-L24943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24942-L24943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24942-L24943) · [Before (L25372-L25373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25372-L25373)

```diff
-         const jF = (0, HF.m)(FF) ? [FF] : (0, HF.s)(FF);
-         if (0 === jF.length) throw new Error(`Invalid sound name ${FF} (no sound has it or starts with it)`);
+         const XV = (0, tV.t)(VV) ? [VV] : (0, tV.C)(VV);
+         if (0 === XV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
```

#### 3330. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25377` → after: `L24947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24947) · [Before (L25377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25377)

```diff
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RF.e;
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sV.d;
```

#### 3331. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25381` → after: `L24951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24951) · [Before (L25381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25381)

```diff
-         (0, JF.c)(pF, {
+         (0, eV.e)(PV, {
```

#### 3332. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25383` → after: `L24953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24953) · [Before (L25383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25383)

```diff
-           xF: () => HF !== this.idlePreloadGeneration,
+           iV: () => tV !== this.idlePreloadGeneration,
```

#### 3333. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25398` → after: `L24968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24968) · [Before (L25398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25398)

```diff
-         for (const WF of null !== (vF = (0, HF.n)(jF)) && void 0 !== vF ? vF : []) {
+         for (const IV of null !== (fV = (0, tV.x)(XV)) && void 0 !== fV ? fV : []) {
```

#### 3334. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25405` → after: `L24975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24975) · [Before (L25405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25405)

```diff
-         (0, RF.h)(jF);
+         (0, sV.e)(XV);
```

#### 3335. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25407` → after: `L24977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24977) · [Before (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25407)

```diff
-         return pF.setGlobalVolume(sF.e.get("soundVolume")), FF[jF] = pF, pF
+         return PV.setGlobalVolume(TV.b.get("soundVolume")), VV[XV] = PV, PV
```

#### 3336. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25410` → after: `L24980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24980) · [Before (L25410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25410)

```diff
-         (0, DF.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, YV.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 3337. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25414` → after: `L24984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24984) · [Before (L25414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25414)

```diff
-           for (const [jF, pF] of Object.entries(FF)) !yF.c.has((0, HF.i)(jF)) && pF.loaded() && (pF.unloadOnceIdle(), delete FF[jF])
+           for (const [XV, PV] of Object.entries(VV)) !nV.c.has((0, tV.o)(XV)) && PV.loaded() && (PV.unloadOnceIdle(), delete VV[XV])
```

#### 3338. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25418` → after: `L24988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24988) · [Before (L25418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25418)

```diff
-   38446: (FF, jF, pF) => {
+   38920: (VV, XV, PV) => {
```

#### 3339. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25420` → after: `L24990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R24990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L24990) · [Before (L25420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25420)

```diff
-       e: () => oF
+       b: () => pV
```

#### 3340. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25458` → after: `L25028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25028) · [Before (L25458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25458)

```diff
-           if (jF > 0 && pF.searchParams.set("cache-bust", `${Date.now()}-${jF}`), await this.fetchWhole(pF, FF)) return this.scriptUrl = pF, !0;
+           if (XV > 0 && PV.searchParams.set("cache-bust", `${Date.now()}-${XV}`), await this.fetchWhole(PV, VV)) return this.scriptUrl = PV, !0;
```

#### 3341. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25500` → after: `L25070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25070) · [Before (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25500)

```diff
-   40650: (FF, jF, pF) => {
+   41247: (VV, XV, PV) => {
```

#### 3342. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25504-L25510` → after: `L25074-L25080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25074-L25080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25074-L25080) · [Before (L25504-L25510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25504-L25510)

```diff
-     var HF = pF(39408),
-       oF = pF(39570),
-       vF = pF(40224),
-       WF = pF(39818),
-       tF = pF(39551),
-       KF = pF(375);
-     const zF = pF.n(KF)().ti(0, -1, 0),
+     var tV = PV(39964),
+       pV = PV(40154),
+       fV = PV(40786),
+       IV = PV(40416),
+       SV = PV(40125),
+       gV = PV(420);
+     const jV = PV.n(gV)().pk(0, -1, 0),
```

#### 3343. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25514-L25515` → after: `L25084-L25085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25084-L25085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25084-L25085) · [Before (L25514-L25515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25514-L25515)

```diff
-         pHF: [0, 0, 0],
-         HHF: [0, 0, 0]
+         StV: [0, 0, 0],
+         gtV: [0, 0, 0]
```

#### 3344. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25519-L25520` → after: `L25089-L25090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25089-L25090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25089-L25090) · [Before (L25519-L25520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25519-L25520)

```diff
-       const HF = FF.pN(pF, zF, jF, null, CF);
-       return HF ? HF.position[1] - FF.rg[1] - .01 * HF.normal[1] : null
+       const tV = VV.P_(PV, jV, XV, null, ZV);
+       return tV ? tV.position[1] - VV.Mb[1] - .01 * tV.normal[1] : null
```

#### 3345. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25526` → after: `L25096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25096) · [Before (L25526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25526)

```diff
-           const oF = FF.rg;
+           const pV = VV.Mb;
```

#### 3346. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25534` → after: `L25104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25104) · [Before (L25534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25534)

```diff
-                   const HF = FF.iq.xi(FF.fq.R7(jF._groundColumnX, pF, jF._groundColumnZ));
+                   const tV = VV.Zc.ak(VV.uc.A_(XV._groundColumnX, PV, XV._groundColumnZ));
```

#### 3347. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25549` → after: `L25119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25119) · [Before (L25549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25549)

```diff
-       const KF = FF.rg,
+       const gV = VV.Mb,
```

#### 3348. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25552` → after: `L25122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25122) · [Before (L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25552)

```diff
-       return pF._groundColumnX = zF, pF._groundColumnZ = CF, pF._groundOffsetY = KF[1], pF._groundTopChunk = FF.fq.WqF(zF, Math.floor(HF[1]) + KF[1], CF), pF._groundTopVersion = null !== (oF = null === (vF = pF._groundTopChunk) || void 0 === vF ? void 0 : vF.qs) && void 0 !== oF  … [truncated]
+       return PV._groundColumnX = jV, PV._groundColumnZ = ZV, PV._groundOffsetY = gV[1], PV._groundTopChunk = VV.uc.ccV(jV, Math.floor(tV[1]) + gV[1], ZV), PV._groundTopVersion = null !== (pV = null === (fV = PV._groundTopChunk) || void 0 === fV ? void 0 : fV.tT) && void 0 !== pV  … [truncated]
```

#### 3349. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25566` → after: `L25136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25136) · [Before (L25566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25566)

```diff
-       return null !== FF && !FF.BX && FF.qs === jF
+       return null !== VV && !VV.WK && VV.tT === XV
```

#### 3350. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25576` → after: `L25146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25146) · [Before (L25576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25576)

```diff
-       const oF = FF.HO.Y_(HF.YB);
+       const pV = VV.QE.Z8(tV.yN);
```

#### 3351. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25579` → after: `L25149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25149) · [Before (L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25579)

```diff
-         const pF = FF.HO.OpF(jF.YB);
+         const PV = VV.QE.dPV(XV.yN);
```

#### 3352. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25582` → after: `L25152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25152) · [Before (L25582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25582)

```diff
-       if (null !== WF) vF = WF.Og.base[1], lF(HF);
+       if (null !== IV) fV = IV.Yb.base[1], LV(tV);
```

#### 3353. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25584` → after: `L25154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25154) · [Before (L25584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25584)

```diff
-         const WF = gF(FF, pF, HF, oF.Z6);
+         const IV = bV(VV, PV, tV, pV.I3);
```

#### 3354. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25590` → after: `L25160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25160) · [Before (L25590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25590)

```diff
-       const KF = .7 * HF.size * (1 - (oF.pHF[1] - vF) / pF);
+       const gV = .7 * tV.size * (1 - (pV.StV[1] - fV) / PV);
```

#### 3355. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25596-L25597` → after: `L25166-L25167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25166-L25167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25166-L25167) · [Before (L25596-L25597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25596-L25597)

```diff
-       const vF = null !== (HF = null === (oF = jF.enabledCombinator) || void 0 === oF ? void 0 : oF.setBooleanType("placeToPutShadowExists", pF)) && void 0 !== HF ? HF : pF;
-       jF._enabled !== vF && (jF._enabled = vF, FF.gR(jF._thinObjectId, vF))
+       const fV = null !== (tV = null === (pV = XV.enabledCombinator) || void 0 === pV ? void 0 : pV.setBooleanType("placeToPutShadowExists", PV)) && void 0 !== tV ? tV : PV;
+       XV._enabled !== fV && (XV._enabled = fV, VV.bC(XV._thinObjectId, fV))
```

#### 3356. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25604` → after: `L25174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25174) · [Before (L25604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25604)

```diff
-       const pF = (0, vF.s)(FF.mq, "Lq", (0, WF.h)({
+       const PV = (0, fV.m)(VV.Fc, "dc", (0, IV.i)({
```

#### 3357. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25610-L25611` → after: `L25180-L25181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25180-L25181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25180-L25181) · [Before (L25610-L25611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25610-L25611)

```diff
-         const jF = (0, tF.r)("shadow_component_mat", FF.mq.CZ);
-         (0, tF.gb)(jF, {
+         const XV = (0, SV.r)("shadow_component_mat", VV.Fc.RT);
+         (0, SV.mb)(XV, {
```

#### 3358. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25619` → after: `L25189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25189) · [Before (L25619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25619)

```diff
-         }), pF.material = jF.mirror, (0, oF.o)(pF.material)
+         }), PV.material = XV.mirror, (0, pV.l)(PV.material)
```

#### 3359. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25621-L25623` → after: `L25191-L25193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25191-L25193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25191-L25193) · [Before (L25621-L25623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25621-L25623)

```diff
-       const KF = FF.mq.fn;
-       return KF.newObjectType("Lq", pF, {
-         Nq: 32,
+       const gV = VV.Fc.pN;
+       return gV.newObjectType("dc", PV, {
+         yc: 32,
```

#### 3360. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25628-L25629` → after: `L25198-L25199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25198-L25199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25198-L25199) · [Before (L25628-L25629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25628-L25629)

```diff
-       }), pF.rotationQuaternion.set(0, 0, 0, 1), FF.mq.qB(pF, !0), pF.pB(), {
-         name: "Lq",
+       }), PV.rotationQuaternion.set(0, 0, 0, 1), VV.Fc.vN(PV, !0), PV.kN(), {
+         name: "dc",
```

#### 3361. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25653-L25654` → after: `L25223-L25224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25223-L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25223-L25224) · [Before (L25653-L25654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25653-L25654)

```diff
-         rD: function(FF, jF) {
-           jF._thinObjectId = KF.instantiate("Lq"), KF.setEntityId(jF._thinObjectId, FF), KF.setPickable(jF._thinObjectId, !1)
+         uE: function(VV, XV) {
+           XV._thinObjectId = gV.instantiate("dc"), gV.setEntityId(XV._thinObjectId, VV), gV.setPickable(XV._thinObjectId, !1)
```

#### 3362. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25656` → after: `L25226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25226) · [Before (L25656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25656)

```diff
-         tV: function(FF, jF) {
+         rG: function(VV, XV) {
```

#### 3363. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25661` → after: `L25231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25231) · [Before (L25661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25661)

```diff
-           const WF = null === (oF = null === (vF = FF.Yl) || void 0 === vF ? void 0 : vF.showsCircleShadows()) || void 0 === oF || oF;
+           const IV = null === (pV = null === (fV = VV.sL) || void 0 === fV ? void 0 : fV.showsCircleShadows()) || void 0 === pV || pV;
```

#### 3364. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25669-L25670` → after: `L25239-L25240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25239-L25240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25239-L25240) · [Before (L25669-L25670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25669-L25670)

```diff
-             const oF = FF.HO.JHF(pF.YB);
-             pF.YB === FF.XE || oF && (null !== (tF = null === (zF = oF.xoF) || void 0 === zF ? void 0 : zF.foF) && void 0 !== tF ? tF : null === (CF = oF.mesh) || void 0 === CF ? void 0 : CF.isEnabled()) ? RF(FF, KF, jF, pF) : JF(KF, pF)
+             const pV = VV.QE.CtV(PV.yN);
+             PV.yN === VV.GJ || pV && (null !== (SV = null === (jV = pV.DpV) || void 0 === jV ? void 0 : jV.BpV) && void 0 !== SV ? SV : null === (ZV = pV.mesh) || void 0 === ZV ? void 0 : ZV.isEnabled()) ? sV(VV, gV, XV, PV) : eV(gV, PV)
```

#### 3365. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25673` → after: `L25243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25243) · [Before (L25673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25673)

```diff
-         LO: function(jF, pF) {
+         qE: function(XV, PV) {
```

#### 3366. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25677` → after: `L25247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25247) · [Before (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25677)

```diff
-             const oF = FF.HO.Y_(jF.YB).Z6;
+             const pV = VV.QE.Z8(XV.yN).I3;
```

#### 3367. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25684` → after: `L25254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25254) · [Before (L25684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25684)

```diff
-   39802: (FF, jF, pF) => {
+   40396: (VV, XV, PV) => {
```

#### 3368. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25686-L25687` → after: `L25256-L25257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25256-L25257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25256-L25257) · [Before (L25686-L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25686-L25687)

```diff
-       c: () => oF,
-       f: () => tF
+       d: () => pV,
+       e: () => SV
```

#### 3369. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25689` → after: `L25259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25259) · [Before (L25689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25689)

```diff
-     var HF = pF(39408);
+     var tV = PV(39964);
```

#### 3370. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25748` → after: `L25318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25318) · [Before (L25748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25748)

```diff
-         return oF.matInverseToRef(FF, jF) ? jF : null
+         return pV.matInverseToRef(VV, XV) ? XV : null
```

#### 3371. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25785` → after: `L25355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25355) · [Before (L25785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25785)

```diff
-       return HF.Quaternion.RotationYawPitchRollToRef(FF.rotation.y, FF.rotation.x, FF.rotation.z, vF), HF.Matrix.ComposeToRef(FF.Xq, vF, FF.position, WF), WF.m
+       return tV.Quaternion.RotationYawPitchRollToRef(VV.rotation.y, VV.rotation.x, VV.rotation.z, fV), tV.Matrix.ComposeToRef(VV.Ec, fV, VV.position, IV), IV.m
```

#### 3372. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25788` → after: `L25358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25358) · [Before (L25788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25788)

```diff
-   39601: (FF, jF, pF) => {
+   40191: (VV, XV, PV) => {
```

#### 3373. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25791-L25792` → after: `L25361-L25362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25361-L25362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25361-L25362) · [Before (L25791-L25792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25791-L25792)

```diff
-       d: () => oF,
-       g: () => WF
+       e: () => pV,
+       f: () => IV
```

#### 3374. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25804` → after: `L25374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25374) · [Before (L25804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25804)

```diff
-       if ((null === pF || void 0 === pF ? void 0 : pF.frameId) === jF) return pF.Mq;
+       if ((null === PV || void 0 === PV ? void 0 : PV.frameId) === XV) return PV.rc;
```

#### 3375. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25808` → after: `L25378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25378) · [Before (L25808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25808)

```diff
-         Mq: HF
+         rc: tV
```

#### 3376. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25812` → after: `L25382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25382) · [Before (L25812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25812)

```diff
-   39791: (FF, jF, pF) => {
+   40382: (VV, XV, PV) => {
```

#### 3377. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25815` → after: `L25385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25385) · [Before (L25815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25815)

```diff
-         mq: jF
+         Fc: XV
```

#### 3378. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25817` → after: `L25387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25387) · [Before (L25817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25817)

```diff
-       return !!jF.Zs || jF.Os()
+       return !!XV.ST || XV.kT()
```

#### 3379. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25821-L25824` → after: `L25391-L25394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25391-L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25391-L25394) · [Before (L25821-L25824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25821-L25824)

```diff
-       h: () => tF,
-       l: () => KF,
-       o: () => zF,
-       r: () => vF
+       f: () => SV,
+       g: () => gV,
+       j: () => jV,
+       n: () => fV
```

#### 3380. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25830-L25833` → after: `L25400-L25403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25400-L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25400-L25403) · [Before (L25830-L25833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25830-L25833)

```diff
-         EFF: jF,
-         dFF: pF
-       } = FF, HF = FF.VFF;
-       if (FF.Ls || !jF || !pF || !(HF >= 0) || HF !== Math.floor(HF)) return !1;
+         qVV: XV,
+         GVV: PV
+       } = VV, tV = VV.hVV;
+       if (VV.YT || !XV || !PV || !(tV >= 0) || tV !== Math.floor(tV)) return !1;
```

#### 3381. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25860` → after: `L25430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25430) · [Before (L25860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25860)

```diff
-       const KF = FF.fZ;
+       const gV = VV.ew;
```

#### 3382. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25876` → after: `L25446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25446) · [Before (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25876)

```diff
-       return jF.TFF ? function(FF) {
+       return XV.BVV ? function(VV) {
```

#### 3383. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25878` → after: `L25448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25448) · [Before (L25878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25878)

```diff
-       }(pF) : HF(FF) && jF.VFF >= 0 && !vF(jF) ? WF(pF) : pF
+       }(PV) : tV(VV) && XV.hVV >= 0 && !fV(XV) ? IV(PV) : PV
```

#### 3384. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25882` → after: `L25452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25452) · [Before (L25882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25882)

```diff
-       return !jF.TFF && HF(FF) && vF(jF)
+       return !XV.BVV && tV(VV) && fV(XV)
```

#### 3385. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25886-L25888` → after: `L25456-L25458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25456-L25458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25456-L25458) · [Before (L25886-L25888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25886-L25888)

```diff
-       const HF = FF.Lg.iq.Ts(jF),
-         oF = FF._texURLtoTerrainID[WF(HF.IFF[0])],
-         vF = KF(FF.Lg, HF) ? void 0 === oF ? null : FF.rl(oF) : pF;
+       const tV = VV.rb.Zc.sT(XV),
+         pV = VV._texURLtoTerrainID[IV(tV.vVV[0])],
+         fV = gV(VV.rb, tV) ? void 0 === pV ? null : VV.NL(pV) : PV;
```

#### 3386. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25892` → after: `L25462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25462) · [Before (L25892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25892)

```diff
-   40165: (FF, jF, pF) => {
+   40723: (VV, XV, PV) => {
```

#### 3387. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25895-L25897` → after: `L25466-L25467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25466-L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25466-L25467) · [Before (L25895-L25897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25895-L25897)

```diff
-       i: () => qF,
-       l: () => zF,
-       n: () => CF
+       h: () => jV,
+       i: () => ZV
```

#### 3388. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25899-L25903` → after: `L25469-L25473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25469-L25473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25469-L25473) · [Before (L25899-L25903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25899-L25903)

```diff
-     var HF = pF(39408),
-       oF = pF(40152),
-       vF = pF(39551),
-       WF = pF(39601);
-     const tF = new HF.wl(0, WF.c, 0),
+     var tV = PV(39964),
+       pV = PV(40708),
+       fV = PV(40125),
+       IV = PV(40191);
+     const SV = new tV.hL(0, IV.c, 0),
```

#### 3389. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25926` → after: `L25496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25496) · [Before (L25926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25926)

```diff
-       } = oF.j, vF = [pF.call(FF, "vertex", jF), pF.call(FF, "fragment", jF), HF.call(FF, jF), (0, oF.c)(FF).width];
+       } = pV.e, fV = [PV.call(VV, "vertex", XV), PV.call(VV, "fragment", XV), tV.call(VV, XV), (0, pV.b)(VV).width];
```

#### 3390. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25946` → after: `L25516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25516) · [Before (L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25946)

```diff
-       oF && (FF.unfreeze(), (0, vF.$)(FF, !1)), (0, vF.N)(FF), oF && requestAnimationFrame((() => {
+       pV && (VV.unfreeze(), (0, fV.hb)(VV, !1)), (0, fV.M)(VV), pV && requestAnimationFrame((() => {
```

#### 3391. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25948` → after: `L25518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25518) · [Before (L25948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25948)

```diff
-           FF.freeze(), (0, vF.$)(FF, !0)
+           VV.freeze(), (0, fV.hb)(VV, !0)
```

#### 3392. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25953` → after: `L25523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25523) · [Before (L25953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25953)

```diff
-   39800: (FF, jF, pF) => {
+   40394: (VV, XV, PV) => {
```

#### 3393. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25955-L25956` → after: `L25525-L25526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25525-L25526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25525-L25526) · [Before (L25955-L25956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25955-L25956)

```diff
-       c: () => oF,
-       g: () => vF
+       b: () => pV,
+       c: () => fV
```

#### 3394. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25969` → after: `L25539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25539) · [Before (L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25969)

```diff
-   39499: (FF, jF, pF) => {
+   40077: (VV, XV, PV) => {
```

#### 3395. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L25971-L25972` → after: `L25541-L25542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25541-L25542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25541-L25542) · [Before (L25971-L25972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L25971-L25972)

```diff
-       c: () => HF,
-       f: () => oF
+       b: () => tV,
+       c: () => pV
```

#### 3396. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26000` → after: `L25570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25570) · [Before (L26000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26000)

```diff
-   39757: (FF, jF, pF) => {
+   40361: (VV, XV, PV) => {
```

#### 3397. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26002-L26004` → after: `L25572-L25574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25572-L25574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25572-L25574) · [Before (L26002-L26004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26002-L26004)

```diff
-       c: () => zF,
-       f: () => tF,
-       h: () => WF
+       e: () => jV,
+       h: () => SV,
+       j: () => IV
```

#### 3398. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26006-L26007` → after: `L25576-L25577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25576-L25577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25576-L25577) · [Before (L26006-L26007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26006-L26007)

```diff
-     var HF = pF(39753),
-       oF = pF(39761);
+     var tV = PV(40354),
+       pV = PV(40366);
```

#### 3399. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26012-L26013` → after: `L25582-L25583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25582-L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25582-L25583) · [Before (L26012-L26013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26012-L26013)

```diff
-       pF._noaFaceGroups = null !== jF && void 0 !== jF ? jF : null, pF._noaFaceEpoch = -1, pF._noaFaceMask = -1, pF._noaFaceCount = -1, pF._noaFaceMaterial = null;
-       const HF = FF.hY;
+       PV._noaFaceGroups = null !== XV && void 0 !== XV ? XV : null, PV._noaFaceEpoch = -1, PV._noaFaceMask = -1, PV._noaFaceCount = -1, PV._noaFaceMaterial = null;
+       const tV = VV.YF;
```

#### 3400. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26039` → after: `L25609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25609) · [Before (L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26039)

```diff
-         this.Jq = FF, this.engine = jF, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+         this.wc = VV, this.engine = XV, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
```

#### 3401. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26049` → after: `L25619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25619) · [Before (L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26049)

```diff
-           CF = WF ? (0, oF.d)(pF, zF.getRenderWidth(), zF.getRenderHeight()) : 0;
+           ZV = IV ? (0, pV.e)(PV, jV.getRenderWidth(), jV.getRenderHeight()) : 0;
```

#### 3402. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26054` → after: `L25624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25624) · [Before (L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26054)

```diff
-         } = this, iF = this.Jq / 2, lF = iF * Math.sqrt(3), sF = FF.data, ZF = FF.length;
+         } = this, kV = this.wc / 2, LV = kV * Math.sqrt(3), TV = VV.data, wV = VV.length;
```

#### 3403. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26061` → after: `L25631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25631) · [Before (L26061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26061)

```diff
-             const pF = FF.hY,
+             const PV = VV.YF,
```

#### 3404. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26064` → after: `L25634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25634) · [Before (L26064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26064)

```diff
-             if (WF && vF && (0, HF.u)(FF.material)) {
+             if (IV && fV && (0, tV.r)(VV.material)) {
```

#### 3405. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26073` → after: `L25643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25643) · [Before (L26073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26073)

```diff
-               zF = (0, oF.j)(jF, HF, vF, WF, (0, oF.e)(sF, CF))
+               jV = (0, pV.m)(XV, tV, fV, IV, (0, pV.g)(TV, ZV))
```

#### 3406. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26078` → after: `L25648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25648) · [Before (L26078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26078)

```diff
-                 oF = jF[HF.e]; - 1 !== zF && (oF = KF(jF, zF, gF), pF = gF[0]), FF._noaFaceCount = oF, vF.indexStart = 6 * pF, vF.indexCount = 6 * oF, vF.setBoundingInfo(FF.KU())
+                 pV = XV[tV.e]; - 1 !== jV && (pV = gV(XV, jV, bV), PV = bV[0]), VV._noaFaceCount = pV, fV.indexStart = 6 * PV, fV.indexCount = 6 * pV, fV.setBoundingInfo(VV.oR())
```

#### 3407. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26087` → after: `L25657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25657) · [Before (L26087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26087)

```diff
-   40721: (FF, jF, pF) => {
+   41334: (VV, XV, PV) => {
```

#### 3408. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26090` → after: `L25660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25660) · [Before (L26090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26090)

```diff
-       B: () => tF,
+       A: () => IV,
```

#### 3409. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26092-L26096` → after: `L25662-L25665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25662-L25665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25662-L25665) · [Before (L26092-L26096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26092-L26096)

```diff
-       F: () => WF,
-       H: () => oF,
-       I: () => zF,
-       M: () => CF,
-       P: () => hF,
+       G: () => jV,
+       K: () => ZV,
+       N: () => UV,
+       R: () => uV,
```

#### 3410. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26098-L26104` → after: `L25667-L25676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25667-L25676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25667-L25676) · [Before (L26098-L26104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26098-L26104)

```diff
-       T: () => YF,
-       X: () => iF,
-       Z: () => gF,
-       bb: () => lF,
-       d: () => bF,
-       fb: () => sF,
-       h: () => VF,
+       U: () => kV,
+       W: () => bV,
+       Y: () => wV,
+       _: () => LV,
+       b: () => CV,
+       c: () => vV,
+       cb: () => DV,
+       e: () => eV,
+       f: () => sV,
+       gb: () => JV,
```

#### 3411. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26106-L26107` → after: `L25678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25678) · [Before (L26106-L26107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26106-L26107)

```diff
-       jb: () => EF,
-       k: () => RF,
+       kb: () => GV,
```

#### 3412. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26111-L26113` → after: `L25683-L25684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25683-L25684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25683-L25684) · [Before (L26111-L26113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26111-L26113)

```diff
-       pb: () => nF,
-       r: () => yF,
-       tb: () => dF,
+       q: () => cV,
+       qb: () => oV,
```

#### 3413. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26115-L26116` → after: `L25686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25686) · [Before (L26115-L26116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26115-L26116)

```diff
-       vb: () => BF,
-       y: () => qF
+       w: () => fV
```

#### 3414. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26118` → after: `L25688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25688) · [Before (L26118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26118)

```diff
-     var HF = pF(4171);
+     var tV = PV(4476);
```

#### 3415. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26140` → after: `L25710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25710) · [Before (L26140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26140)

```diff
-       return FF.fl.get((jF / 9 | 0) - 1, (jF / 3 | 0) % 3 - 1, jF % 3 - 1)
+       return VV.rL.get((XV / 9 | 0) - 1, (XV / 3 | 0) % 3 - 1, XV % 3 - 1)
```

#### 3416. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26198` → after: `L25768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25768) · [Before (L26198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26198)

```diff
-         if (HF = FF.size, HF >= pF) throw new Error(`More than ${pF} distinct registry values`);
+         if (tV = VV.size, tV >= PV) throw new Error(`More than ${PV} distinct registry values`);
```

#### 3417. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26205` → after: `L25775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25775) · [Before (L26205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26205)

```diff
-       return `${typeof FF}:${String(FF)}`
+       return `${typeof VV}:${String(VV)}`
```

#### 3418. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26210` → after: `L25780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25780) · [Before (L26210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26210)

```diff
-         return Math.max(FF.Vi.length, FF.Rs.length, FF.pI.length, FF.JI.length, FF.Xs.length, FF.Qs.length, FF.Is.length)
+         return Math.max(VV.zk.length, VV.jT.length, VV.Qv.length, VV.Av.length, VV.TT.length, VV.wT.length, VV.nT.length)
```

#### 3419. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26217-L26220` → after: `L25787-L25790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25787-L25790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25787-L25790) · [Before (L26217-L26220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26217-L26220)

```diff
-         const pF = FF.Rs[lF],
-           sF = FF.JI[lF],
-           ZF = `${iF=FF.Xs[lF],iF?`[${Array.from(iF).join()}]`:"none"}|${UF(FF.Qs[lF])}|${UF(FF.Is[lF])}`;
-         gF[lF] = AF(HF, FF.Vi[lF], 16) | AF(oF, pF, 16) << 4 | (pF ? WF : 0) | (FF.pI[lF] ? tF : 0) | (sF ? KF : 0) | (sF && (sF.mI || sF.bI) ? zF : 0) | (null !== jF && void 0 !== jF && jF(lF) ? CF : 0) | AF(vF, ZF, 65536) << qF >>> 0
+         const PV = VV.jT[LV],
+           TV = VV.Av[LV],
+           wV = `${kV=VV.TT[LV],kV?`[${Array.from(kV).join()}]`:"none"}|${qV(VV.wT[LV])}|${qV(VV.nT[LV])}`;
+         bV[LV] = hV(tV, VV.zk[LV], 16) | hV(pV, PV, 16) << 4 | (PV ? IV : 0) | (VV.Qv[LV] ? SV : 0) | (TV ? gV : 0) | (TV && (TV.jD || TV.pD) ? jV : 0) | (null !== XV && void 0 !== XV && XV(LV) ? ZV : 0) | hV(fV, wV, 65536) << cV >>> 0
```

#### 3420. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26234` → after: `L25804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25804) · [Before (L26234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26234)

```diff
-       } = jF, CF = null === (oF = FF.Lg.mq) || void 0 === oF ? void 0 : oF.vZ, qF = [];
+       } = XV, ZV = null === (pV = VV.rb.Fc) || void 0 === pV ? void 0 : pV.hT, cV = [];
```

#### 3421. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26238` → after: `L25808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25808) · [Before (L26238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26238)

```diff
-           oF = null !== (aF = FF.Es.ds(WF[jF], WF[jF + 1], WF[jF + 2])) && void 0 !== aF ? aF : null;
+           pV = null !== (uV = VV.ET.OT(IV[XV], IV[XV + 1], IV[XV + 2])) && void 0 !== uV ? uV : null;
```

#### 3422. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26243` → after: `L25813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25813) · [Before (L26243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26243)

```diff
-         oF.WZ = !1, oF.qs += WF[jF + QF];
+         pV.qT = !1, pV.tT += IV[XV + FV];
```

#### 3423. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26245-L26246` → after: `L25815-L25816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25815-L25816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25815-L25816) · [Before (L26245-L26246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26245-L26246)

```diff
-         vF & gF && (oF.Xl = !1), vF & iF && (oF.Ml = !1), vF & lF && (oF.FQ = !0), vF & sF && (oF.fs = !0, oF.Bs = !0);
-         for (let FF = 0; FF < 3; FF++) oF.xs[FF] += WF[jF + IF + FF];
+         fV & bV && (pV.YL = !1), fV & kV && (pV.EL = !1), fV & LV && (pV.NK = !0), fV & TV && (pV.CT = !0, pV.KT = !0);
+         for (let VV = 0; VV < 3; VV++) pV.UT[VV] += IV[XV + rV + VV];
```

#### 3424. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26252` → after: `L25822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25822) · [Before (L26252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26252)

```diff
-           jF && (zF >>> pF & 1 && (jF.WZ = !1), KF >>> pF & 1 && (jF.fs = !0, jF.Bs = !0, jF.gs = !0))
+           XV && (jV >>> PV & 1 && (XV.qT = !1), gV >>> PV & 1 && (XV.CT = !0, XV.KT = !0, XV.pT = !0))
```

#### 3425. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26256-L26258` → after: `L25826-L25828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25826-L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25826-L25828) · [Before (L26256-L26258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26256-L26258)

```diff
-           DF = oF.Hl;
-         for (let FF = JF, pF = 0; 0 !== FF; FF >>>= 1, pF++) 0 === (1 & FF) || 0 === (RF >>> pF & 1) && DF[pF] === tF[2 * jF + fF + pF] || (DF[pF] = HF.f);
-         vF & ZF && (CF ? (oF.fs = !0, oF.gs = !0) : oF.Ps = !1), oF.fs && (oF.gs = !0)
+           YV = pV.Hk;
+         for (let VV = eV, PV = 0; 0 !== VV; VV >>>= 1, PV++) 0 === (1 & VV) || 0 === (sV >>> PV & 1) && YV[PV] === SV[2 * XV + zV + PV] || (YV[PV] = tV.i);
+         fV & wV && (ZV ? (pV.CT = !0, pV.pT = !0) : pV.zT = !1), pV.CT && (pV.pT = !0)
```

#### 3426. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26260` → after: `L25830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25830) · [Before (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26260)

```diff
-       const VF = FF.Lg.jZ;
+       const vV = VV.rb.DT;
```

#### 3427. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26269-L26270` → after: `L25839-L25840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25839-L25840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25839-L25840) · [Before (L26269-L26270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26269-L26270)

```diff
-           case yF:
-             VF.xI(FF, KF[HF + 1] >>> 16, pF, oF, vF);
+           case nV:
+             vV.ZD(VV, gV[tV + 1] >>> 16, PV, pV, fV);
```

#### 3428. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26272-L26273` → after: `L25842-L25843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25842-L25843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25842-L25843) · [Before (L26272-L26273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26272-L26273)

```diff
-           case JF:
-             FF.Zm.add(pF, oF, vF);
+           case eV:
+             VV.UW.add(PV, pV, fV);
```

#### 3429. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26275-L26276` → after: `L25845-L25846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25845-L25846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25845-L25846) · [Before (L26275-L26276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26275-L26276)

```diff
-           case RF:
-             FF.Zm.remove(pF, oF, vF)
+           case sV:
+             VV.UW.remove(PV, pV, fV)
```

#### 3430. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26283-L26284` → after: `L25853-L25854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25853-L25854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25853-L25854) · [Before (L26283-L26284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26283-L26284)

```diff
-           oF = pF === bF ? jF : OF(jF, pF);
-         oF && FF.Vs(oF, !0)
+           pV = PV === CV ? XV : lV(XV, PV);
+         pV && VV.lT(pV, !0)
```

#### 3431. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26288` → after: `L25858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25858) · [Before (L26288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26288)

```diff
-   39704: (FF, jF, pF) => {
+   40303: (VV, XV, PV) => {
```

#### 3432. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26290-L26291` → after: `L25860-L25861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25860-L25861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25860-L25861) · [Before (L26290-L26291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26290-L26291)

```diff
-       b: () => vF,
-       f: () => oF
+       e: () => fV,
+       i: () => pV
```

#### 3433. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26296` → after: `L25866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25866) · [Before (L26296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26296)

```diff
-       return 6 === (null === FF || void 0 === FF ? void 0 : FF.length) ? FF : HF
+       return 6 === (null === VV || void 0 === VV ? void 0 : VV.length) ? VV : tV
```

#### 3434. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26311` → after: `L25881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25881) · [Before (L26311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26311)

```diff
-   39576: (FF, jF, pF) => {
+   40160: (VV, XV, PV) => {
```

#### 3435. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26313-L26314` → after: `L25883-L25884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25883-L25884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25883-L25884) · [Before (L26313-L26314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26313-L26314)

```diff
-       c: () => tF,
-       f: () => zF
+       b: () => SV,
+       e: () => jV
```

#### 3436. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26342` → after: `L25912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25912) · [Before (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26342)

```diff
-   39774: (FF, jF, pF) => {
+   40372: (VV, XV, PV) => {
```

#### 3437. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26344-L26345` → after: `L25914-L25915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25914-L25915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25914-L25915) · [Before (L26344-L26345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26344-L26345)

```diff
-       e: () => WF,
-       i: () => vF
+       c: () => IV,
+       d: () => fV
```

#### 3438. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26347-L26348` → after: `L25917-L25918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25917-L25918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25917-L25918) · [Before (L26347-L26348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26347-L26348)

```diff
-     var HF = pF(4197),
-       oF = pF(39770);
+     var tV = PV(4502),
+       pV = PV(40370);
```

#### 3439. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26354` → after: `L25924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25924) · [Before (L26354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26354)

```diff
-         this.occluders = FF, this.opaque = jF, this.airStamp = pF, this.air = HF, this.version = 0, this.sweeps = 0, this.fullSweeps = 0, this.budgetMs = 1 / 0, this.records = new Map, this.changed = [], this.changedOverflow = !1, this.sweptVersion = -1, this.sweptPassable = new  … [truncated]
+         this.occluders = VV, this.opaque = XV, this.airStamp = PV, this.air = tV, this.version = 0, this.sweeps = 0, this.fullSweeps = 0, this.budgetMs = 1 / 0, this.records = new Map, this.changed = [], this.changedOverflow = !1, this.sweptVersion = -1, this.sweptPassable = new  … [truncated]
```

#### 3440. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26360` → after: `L25930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25930) · [Before (L26360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26360)

```diff
-         const KF = (0, HF.i)(FF, jF, pF),
+         const gV = (0, tV.h)(VV, XV, PV),
```

#### 3441. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26389` → after: `L25959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25959) · [Before (L26389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26389)

```diff
-         this.records.delete((0, HF.i)(FF, jF, pF)) && this.recordChanged(FF, jF, pF)
+         this.records.delete((0, tV.h)(VV, XV, PV)) && this.recordChanged(VV, XV, PV)
```

#### 3442. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26425` → after: `L25995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R25995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L25995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L25995) · [Before (L26425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26425)

```diff
-               if (this.opaque[vF.R7(tF, FF, jF)]) return !1;
+               if (this.opaque[fV.A_(SV, VV, XV)]) return !1;
```

#### 3443. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26525` → after: `L26095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26095) · [Before (L26525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26525)

```diff
-                 this.ringRecords[QF] = this.records.get((0, HF.i)(FF - 1 + oF, jF - 1 + vF, pF - 1 + WF)), this.ringAir[3 * QF] = this.ringAir[3 * QF + 1] = this.ringAir[3 * QF + 2] = NaN, this.ringChunks[QF] = this.air ? this.air.chunkAt(FF - 1 + oF, jF - 1 + vF, pF - 1 + WF) :  … [truncated]
+                 this.ringRecords[FV] = this.records.get((0, tV.h)(VV - 1 + pV, XV - 1 + fV, PV - 1 + IV)), this.ringAir[3 * FV] = this.ringAir[3 * FV + 1] = this.ringAir[3 * FV + 2] = NaN, this.ringChunks[FV] = this.air ? this.air.chunkAt(VV - 1 + pV, XV - 1 + fV, PV - 1 + IV) :  … [truncated]
```

#### 3444. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26545` → after: `L26115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26115) · [Before (L26545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26545)

```diff
-           FF >= 0 && vF >= 0 && WF >= 0 && FF < KF && vF < zF && WF < CF && (this.ringRecords[(FF * zF + vF) * CF + WF] = this.records.get((0, HF.i)(qF[iF], qF[iF + 1], qF[iF + 2])), this.around(FF - 1, vF - 1, WF - 1))
+           VV >= 0 && fV >= 0 && IV >= 0 && VV < gV && fV < jV && IV < ZV && (this.ringRecords[(VV * jV + fV) * ZV + IV] = this.records.get((0, tV.h)(cV[kV], cV[kV + 1], cV[kV + 2])), this.around(VV - 1, fV - 1, IV - 1))
```

#### 3445. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26596` → after: `L26166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26166) · [Before (L26596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26596)

```diff
-         return oF < jF && vF < pF && WF < HF ? (oF * pF + vF) * HF + WF : -1
+         return pV < XV && fV < PV && IV < tV ? (pV * PV + fV) * tV + IV : -1
```

#### 3446. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26622` → after: `L26192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26192) · [Before (L26622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26622)

```diff
-           RF = zF === qF ? oF.c : oF.c | yF;
+           sV = jV === cV ? pV.e : pV.e | nV;
```

#### 3447. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26626` → after: `L26196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26196) · [Before (L26626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26626)

```diff
-             for (let jF = 0; jF < lF; jF++, vF++) JF[vF] = iF ? iF[(0, oF.u)(CF, FF, jF)] : RF
+             for (let XV = 0; XV < LV; XV++, fV++) eV[fV] = kV ? kV[(0, pV.p)(ZV, VV, XV)] : sV
```

#### 3448. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26677-L26679` → after: `L26247-L26249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26247-L26249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26247-L26249) · [Before (L26677-L26679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26677-L26679)

```diff
-             ZF = jF > 0 ? vF - 1 - KF : KF,
-             hF = pF > 0 ? WF - 1 - zF : zF,
-             bF = HF > 0 ? tF - 1 - CF : CF,
+             wV = XV > 0 ? fV - 1 - gV : gV,
+             UV = PV > 0 ? IV - 1 - jV : jV,
+             CV = tV > 0 ? SV - 1 - ZV : ZV,
```

#### 3449. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26701` → after: `L26271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26271) · [Before (L26701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26701)

```diff
-                 if (EF + jF + FF <= 1) pF = EF + jF + FF === 0 ? qF[vF] & yF ? RF : 63 : EF > 0 ? DF(QF[vF - mF], qF[vF - mF], TF, !0, gF) : jF > 0 ? DF(QF[vF - IF], qF[vF - IF], LF, !0, gF) : DF(QF[vF - MF], qF[vF - MF], xF, !0, gF);
+                 if (DV + XV + VV <= 1) PV = DV + XV + VV === 0 ? cV[fV] & nV ? sV : 63 : DV > 0 ? YV(FV[fV - KV], cV[fV - KV], dV, !0, bV) : XV > 0 ? YV(FV[fV - rV], cV[fV - rV], aV, !0, bV) : YV(FV[fV - WV], cV[fV - WV], iV, !0, bV);
```

#### 3450. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26707` → after: `L26277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26277) · [Before (L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26707)

```diff
-                       pF = FF & JF || jF & yF ? RF : FF & gF[jF * oF.j + TF] ? fF : 0
+                       PV = VV & eV || XV & nV ? sV : VV & bV[XV * pV.j + dV] ? zV : 0
```

#### 3451. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26714` → after: `L26284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26284) · [Before (L26714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26714)

```diff
-                       pF |= FF & JF || jF & yF ? RF : FF & gF[jF * oF.j + LF] ? aF : 0
+                       PV |= VV & eV || XV & nV ? sV : VV & bV[XV * pV.j + aV] ? uV : 0
```

#### 3452. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26721` → after: `L26291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26291) · [Before (L26721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26721)

```diff
-                       pF |= FF & JF || jF & yF ? RF : FF & gF[jF * oF.j + xF] ? VF : 0
+                       PV |= VV & eV || XV & nV ? sV : VV & bV[XV * pV.j + iV] ? vV : 0
```

#### 3453. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26744-L26746` → after: `L26314-L26316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26314-L26316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26314-L26316) · [Before (L26744-L26746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26744-L26746)

```diff
-           ZF = Math.min(vF, iF > 0 ? tF - 1 - CF : CF),
-           yF = lF > 0 ? KF - 1 - qF : qF,
-           JF = sF > 0 ? zF - 1 - gF : gF,
+           wV = Math.min(fV, kV > 0 ? SV - 1 - ZV : ZV),
+           nV = LV > 0 ? gV - 1 - cV : cV,
+           eV = TV > 0 ? jV - 1 - bV : bV,
```

#### 3454. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26748` → after: `L26318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26318) · [Before (L26748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26748)

```diff
-         return RF[0] = Math.floor((iF > 0 ? CF + jF : CF - ZF) / WF), RF[1] = Math.floor((iF > 0 ? CF + ZF : CF - jF) / WF), RF[2] = Math.floor((lF > 0 ? qF + pF : qF - yF) / WF), RF[3] = Math.floor((lF > 0 ? qF + yF : qF - pF) / WF), RF[4] = Math.floor((sF > 0 ? gF + HF : gF - J … [truncated]
+         return sV[0] = Math.floor((kV > 0 ? ZV + XV : ZV - wV) / IV), sV[1] = Math.floor((kV > 0 ? ZV + wV : ZV - XV) / IV), sV[2] = Math.floor((LV > 0 ? cV + PV : cV - nV) / IV), sV[3] = Math.floor((LV > 0 ? cV + nV : cV - PV) / IV), sV[4] = Math.floor((TV > 0 ? bV + tV : bV - e … [truncated]
```

#### 3455. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26778-L26780` → after: `L26348-L26350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26348-L26350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26348-L26350) · [Before (L26778-L26780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26778-L26780)

```diff
-                         const WF = 1 & jF ? lF - HF : HF - lF,
-                           tF = 2 & jF ? sF - oF : oF - sF,
-                           KF = 4 & jF ? ZF - vF : vF - ZF;
+                         const IV = 1 & XV ? LV - tV : tV - LV,
+                           SV = 2 & XV ? TV - pV : pV - TV,
+                           gV = 4 & XV ? wV - fV : fV - wV;
```

#### 3456. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26821` → after: `L26391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26391) · [Before (L26821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26821)

```diff
-         return 0 === FF ? (this.size[1] + 2) * jF : 1 === FF ? jF : 1
+         return 0 === VV ? (this.size[1] + 2) * XV : 1 === VV ? XV : 1
```

#### 3457. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26833` → after: `L26403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26403) · [Before (L26833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26833)

```diff
-       return (pF > 0 ? HF - jF : jF - FF) < 0 ? -1 : Math.max(0, pF > 0 ? FF - jF : jF - HF)
+       return (PV > 0 ? tV - XV : XV - VV) < 0 ? -1 : Math.max(0, PV > 0 ? VV - XV : XV - tV)
```

#### 3458. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26849` → after: `L26419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26419) · [Before (L26849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26849)

```diff
-       return 0 === FF ? 0 : FF & JF || jF & yF ? RF : HF || FF & vF[jF * oF.j + pF] ? 1 << (1 ^ pF) : 0
+       return 0 === VV ? 0 : VV & eV || XV & nV ? sV : tV || VV & fV[XV * pV.j + PV] ? 1 << (1 ^ PV) : 0
```

#### 3459. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26855` → after: `L26425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26425) · [Before (L26855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26855)

```diff
-       if (0 === bF.length && (hF = new Uint8Array((oF.c + 1) * oF.j), bF = new Uint8Array(oF.c + 1)), !bF[FF]) {
+       if (0 === CV.length && (UV = new Uint8Array((pV.e + 1) * pV.j), CV = new Uint8Array(pV.e + 1)), !CV[VV]) {
```

#### 3460. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26857` → after: `L26427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26427) · [Before (L26857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26857)

```diff
-         for (let jF = 0; jF < oF.j; jF++) hF[FF * oF.j + jF] = (0, oF.x)(FF, jF)
+         for (let XV = 0; XV < pV.j; XV++) UV[VV * pV.j + XV] = (0, pV.t)(VV, XV)
```

#### 3461. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26861` → after: `L26431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26431) · [Before (L26861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26861)

```diff
-   39770: (FF, jF, pF) => {
+   40370: (VV, XV, PV) => {
```

#### 3462. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26863` → after: `L26433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26433) · [Before (L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26863)

```diff
-       c: () => oF,
+       e: () => pV,
```

#### 3463. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26868-L26870` → after: `L26439-L26440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26439-L26440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26439-L26440) · [Before (L26868-L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26868-L26870)

```diff
-       q: () => ZF,
-       u: () => qF,
-       x: () => CF
+       p: () => cV,
+       t: () => ZV
```

#### 3464. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26944` → after: `L26514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26514) · [Before (L26944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26944)

```diff
-           const oF = null === vF ? iF : vF[HF];
+           const pV = null === fV ? kV : fV[tV];
```

#### 3465. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L26966` → after: `L26536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26536) · [Before (L26966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L26966)

```diff
-       return jF ? KF.fill(oF) : sF(FF, pF, HF, vF, KF, WF) ? KF : null
+       return XV ? gV.fill(pV) : TV(VV, PV, tV, fV, gV, IV) ? gV : null
```

#### 3466. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27060` → after: `L26630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26630) · [Before (L27060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27060)

```diff
-   40718: (FF, jF, pF) => {
+   41325: (VV, XV, PV) => {
```

#### 3467. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27062` → after: `L26632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26632) · [Before (L27062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27062)

```diff
-       e: () => WF
+       c: () => IV
```

#### 3468. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27064` → after: `L26634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26634) · [Before (L27064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27064)

```diff
-     var HF = pF(4178),
+     var tV = PV(4483),
```

#### 3469. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27066` → after: `L26636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26636) · [Before (L27066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27066)

```diff
-       vF = pF(40028);
+       fV = PV(40605);
```

#### 3470. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27072` → after: `L26642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26642) · [Before (L27072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27072)

```diff
-         return 32 === FF && jF.isBloxdWasmReady() ? new WF(FF, jF, jF.getBloxdWasm().MH.Ri(), pF) : WF.js(FF)
+         return 32 === VV && XV.isBloxdWasmReady() ? new IV(VV, XV, XV.getBloxdWasm().qt.nk(), PV) : IV.js(VV)
```

#### 3471. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27075` → after: `L26645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26645) · [Before (L27075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27075)

```diff
-         this.size = FF, this.wasm = jF, this.qq = HF, this.volume = void 0, this.fq = void 0, this.dz = new Map, this.unsubscribe = [], this.volume = FF * FF * FF, this.fq = pF, jF && this.unsubscribe.push(jF.onBloxdWasmMemoryGrown((FF => {
+         this.size = VV, this.wasm = XV, this.gc = tV, this.volume = void 0, this.uc = void 0, this.Zg = new Map, this.unsubscribe = [], this.volume = VV * VV * VV, this.uc = PV, XV && this.unsubscribe.push(XV.onBloxdWasmMemoryGrown((VV => {
```

#### 3472. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27082` → after: `L26652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26652) · [Before (L27082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27082)

```diff
-         return this.fq
+         return this.uc
```

#### 3473. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27084-L27085` → after: `L26654-L26655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26654-L26655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26654-L26655) · [Before (L27084-L27085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27084-L27085)

```diff
-       lqF() {
-         return this.fq ? null : this.newArray()
+       scV() {
+         return this.uc ? null : this.newArray()
```

#### 3474. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27088` → after: `L26658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26658) · [Before (L27088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27088)

```diff
-         if (FF && (this.dz.has(FF) || !this.fq)) return FF;
+         if (VV && (this.Zg.has(VV) || !this.uc)) return VV;
```

#### 3475. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27090` → after: `L26660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26660) · [Before (L27090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27090)

```diff
-           const pF = jF.ji(!FF);
+           const PV = XV.Vk(!VV);
```

#### 3476. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27093` → after: `L26663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26663) · [Before (L27093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27093)

```diff
-             ptr: jF.Bi(pF)
+             ptr: XV.Dk(PV)
```

#### 3477. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27096` → after: `L26666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26666) · [Before (L27096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27096)

```diff
-         if (!jF) return null !== FF && void 0 !== FF ? FF : this.newArray();
+         if (!XV) return null !== VV && void 0 !== VV ? VV : this.newArray();
```

#### 3478. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27100` → after: `L26670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26670) · [Before (L27100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27100)

```diff
-         return this.dz.set(HF, jF), HF
+         return this.Zg.set(tV, XV), tV
```

#### 3479. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27103-L27105` → after: `L26673-L26675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26673-L26675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26673-L26675) · [Before (L27103-L27105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27103-L27105)

```diff
-         const jF = this.dz.get(FF);
-         return jF && this.fq ? {
-           fq: this.fq,
+         const XV = this.Zg.get(VV);
+         return XV && this.uc ? {
+           uc: this.uc,
```

#### 3480. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27110-L27111` → after: `L26680-L26681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26680-L26681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26680-L26681) · [Before (L27110-L27111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27110-L27111)

```diff
-         if (!this.fq) return null;
-         for (const jF of this.dz.values())
+         if (!this.uc) return null;
+         for (const XV of this.Zg.values())
```

#### 3481. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27116` → after: `L26686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26686) · [Before (L27116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27116)

```diff
-         const oF = this.dz.get(HF);
+         const pV = this.Zg.get(tV);
```

#### 3482. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27118` → after: `L26688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26688) · [Before (L27118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27118)

```diff
-           HF.Oi(FF, jF, pF, oF.slot)
+           tV.Uk(VV, XV, PV, pV.slot)
```

#### 3483. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27122-L27124` → after: `L26692-L26694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26692-L26694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26692-L26694) · [Before (L27122-L27124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27122-L27124)

```diff
-         const jF = this.dz.get(FF);
-         jF && (this.dz.delete(FF), FF.data = new Uint16Array(0), this.call("freeing a chunk's slot", (FF => {
-           FF.gi(jF.slot)
+         const XV = this.Zg.get(VV);
+         XV && (this.Zg.delete(VV), VV.data = new Uint16Array(0), this.call("freeing a chunk's slot", (VV => {
+           VV.jk(XV.slot)
```

#### 3484. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27128-L27130` → after: `L26698-L26700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26698-L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26698-L26700) · [Before (L27128-L27130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27128-L27130)

```diff
-         const jF = this.dz.get(FF),
-           pF = jF && this.call("encoding a chunk", (FF => FF.zi(jF.slot)));
-         return null !== pF && void 0 !== pF ? pF : vF.encode(FF.data)
+         const XV = this.Zg.get(VV),
+           PV = XV && this.call("encoding a chunk", (VV => VV.Ik(XV.slot)));
+         return null !== PV && void 0 !== PV ? PV : fV.encode(VV.data)
```

#### 3485. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27133` → after: `L26703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26703) · [Before (L27133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27133)

```diff
-         return this.dz.size
+         return this.Zg.size
```

#### 3486. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27137-L27138` → after: `L26707-L26708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26707-L26708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26707-L26708) · [Before (L27137-L27138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27137-L27138)

```diff
-         const pF = null !== (FF = null === (jF = this.fq) || void 0 === jF ? void 0 : jF.ii()) && void 0 !== FF ? FF : 0;
-         if (pF !== this.dz.size) throw new Error(`The chunk store holds ${pF} slots for ${this.dz.size} arrays`)
+         const PV = null !== (VV = null === (XV = this.uc) || void 0 === XV ? void 0 : XV.Zk()) && void 0 !== VV ? VV : 0;
+         if (PV !== this.Zg.size) throw new Error(`The chunk store holds ${PV} slots for ${this.Zg.size} arrays`)
```

#### 3487. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27144` → after: `L26714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26714) · [Before (L27144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27144)

```diff
-         if (!this.fq) return null;
+         if (!this.uc) return null;
```

#### 3488. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27146` → after: `L26716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26716) · [Before (L27146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27146)

```diff
-           return jF(this.fq)
+           return XV(this.uc)
```

#### 3489. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27150` → after: `L26720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26720) · [Before (L27150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27150)

```diff
-           return this.qq(new Error(`The wasm chunk store failed ${FF} (${jF}), so chunks are plain arrays from now on`)), null
+           return this.gc(new Error(`The wasm chunk store failed ${VV} (${XV}), so chunks are plain arrays from now on`)), null
```

#### 3490. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27156` → after: `L26726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26726) · [Before (L27156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27156)

```diff
-           }] of this.dz) jF.data = new Uint16Array(FF, pF, this.volume)
+           }] of this.Zg) XV.data = new Uint16Array(VV, PV, this.volume)
```

#### 3491. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27159-L27160` → after: `L26729-L26730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26729-L26730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26729-L26730) · [Before (L27159-L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27159-L27160)

```diff
-         if (!this.fq) return;
-         this.fq = null;
+         if (!this.uc) return;
+         this.uc = null;
```

#### 3492. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27164-L27165` → after: `L26734-L26735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26734-L26735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26734-L26735) · [Before (L27164-L27165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27164-L27165)

```diff
-           }] of this.dz) jF.data = new Uint16Array(FF, pF, this.volume).slice();
-         this.dz.clear();
+           }] of this.Zg) XV.data = new Uint16Array(VV, PV, this.volume).slice();
+         this.Zg.clear();
```

#### 3493. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27170` → after: `L26740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26740) · [Before (L27170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27170)

```diff
-   39783: (FF, jF, pF) => {
+   40379: (VV, XV, PV) => {
```

#### 3494. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27178` → after: `L26748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26748) · [Before (L27178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27178)

```diff
-   40664: (FF, jF, pF) => {
+   41271: (VV, XV, PV) => {
```

#### 3495. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27180-L27182` → after: `L26750-L26752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26750-L26752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26750-L26752) · [Before (L27180-L27182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27180-L27182)

```diff
-       e: () => lF,
-       h: () => iF,
-       l: () => gF
+       b: () => LV,
+       d: () => kV,
+       h: () => bV
```

#### 3496. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27184-L27187` → after: `L26754-L26757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26754-L26757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26754-L26757) · [Before (L27184-L27187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27184-L27187)

```diff
-     var HF = pF(39796),
-       oF = pF(4205),
-       vF = pF(39649),
-       WF = pF(4203);
+     var tV = PV(40385),
+       pV = PV(4515),
+       fV = PV(40228),
+       IV = PV(4506);
```

#### 3497. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27193` → after: `L26763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26763) · [Before (L27193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27193)

```diff
-         levels: (0, oF.D)(),
+         levels: (0, pV.z)(),
```

#### 3498. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27211-L27213` → after: `L26781-L26783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26781-L26783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26781-L26783) · [Before (L27211-L27213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27211-L27213)

```diff
-       jF.frame = (0, vF.o)();
-       const oF = (0, WF.o)();
-       jF.version === oF && jF.x === pF[0] && jF.y === pF[1] && jF.z === pF[2] || (jF.levels.set((0, HF.h)(FF, pF)), jF.x = pF[0], jF.y = pF[1], jF.z = pF[2], jF.version = oF)
+       XV.frame = (0, fV.s)();
+       const pV = (0, IV.m)();
+       XV.version === pV && XV.x === PV[0] && XV.y === PV[1] && XV.z === PV[2] || (XV.levels.set((0, tV.i)(VV, PV)), XV.x = PV[0], XV.y = PV[1], XV.z = PV[2], XV.version = pV)
```

#### 3499. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27218` → after: `L26788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26788) · [Before (L27218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27218)

```diff
-       return pF.frame !== (0, vF.o)() && qF(FF, pF, FF.HO.LJ(jF)), pF.levels
+       return PV.frame !== (0, fV.s)() && cV(VV, PV, VV.QE.jU(XV)), PV.levels
```

#### 3500. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27223` → after: `L26793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26793) · [Before (L27223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27223)

```diff
-       if (pF.frame !== (0, vF.o)()) {
+       if (PV.frame !== (0, fV.s)()) {
```

#### 3501. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27225-L27226` → after: `L26795-L26796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26795-L26796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26795-L26796) · [Before (L27225-L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27225-L27226)

```diff
-         const oF = FF.HO.LJ(jF),
-           vF = null === (HF = FF.HO.JHF(jF)) || void 0 === HF ? void 0 : HF.offset;
+         const pV = VV.QE.jU(XV),
+           fV = null === (tV = VV.QE.CtV(XV)) || void 0 === tV ? void 0 : tV.offset;
```

#### 3502. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27236` → after: `L26806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26806) · [Before (L27236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27236)

```diff
-   39796: (FF, jF, pF) => {
+   40385: (VV, XV, PV) => {
```

#### 3503. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27238-L27240` → after: `L26808-L26809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26808-L26809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26808-L26809) · [Before (L27238-L27240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27238-L27240)

```diff
-       e: () => KF,
-       g: () => mF,
-       h: () => XF,
+       b: () => gV,
+       f: () => KV,
```

#### 3504. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27242-L27243` → after: `L26811-L26813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26811-L26813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26811-L26813) · [Before (L27242-L27243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27242-L27243)

```diff
-       j: () => zF,
-       l: () => MF
+       l: () => rV,
+       p: () => jV,
+       t: () => WV
```

#### 3505. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27245` → after: `L26815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26815) · [Before (L27245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27245)

```diff
-     var HF = pF(375),
+     var tV = PV(420),
```

#### 3506. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27247-L27250` → after: `L26817-L26820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26817-L26820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26817-L26820) · [Before (L27247-L27250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27247-L27250)

```diff
-       vF = pF(4205),
-       WF = pF(39408),
-       tF = pF(39627);
-     const KF = (0, vF.D)().fill(1);
+       fV = PV(4515),
+       IV = PV(39964),
+       SV = PV(40211);
+     const gV = (0, fV.z)().fill(1);
```

#### 3507. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27255-L27262` → after: `L26825-L26832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26825-L26832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26825-L26832) · [Before (L27255-L27262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27255-L27262)

```diff
-     const CF = (0, vF.H)(),
-       qF = (0, vF.H)(),
-       gF = (0, vF.H)(),
-       iF = (0, vF.H)(),
-       lF = (0, vF.H)(),
-       sF = (0, vF.H)(),
-       ZF = (0, vF.H)(),
-       yF = (0, vF.H)(),
+     const ZV = (0, fV.B)(),
+       cV = (0, fV.B)(),
+       bV = (0, fV.B)(),
+       kV = (0, fV.B)(),
+       LV = (0, fV.B)(),
+       TV = (0, fV.B)(),
+       wV = (0, fV.B)(),
+       nV = (0, fV.B)(),
```

#### 3508. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27266` → after: `L26836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26836) · [Before (L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27266)

```diff
-       hF = (0, vF.D)();
+       UV = (0, fV.z)();
```

#### 3509. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27269-L27273` → after: `L26839-L26843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26839-L26843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26839-L26843) · [Before (L27269-L27273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27269-L27273)

```diff
-       const WF = FF.WqF(jF, pF, HF);
-       if (!WF || !WF.ml) return oF[0] = 0, oF[1] = 0, oF[2] = 0, oF[3] = 15, oF;
-       const tF = FF.Rq,
-         KF = FF.jqF(jF) * tF * tF + FF.jqF(pF) * tF + FF.jqF(HF);
-       return (0, vF.T)(WF.ml, WF.Tl, KF, oF), oF
+       const IV = VV.ccV(XV, PV, tV);
+       if (!IV || !IV.CL) return pV[0] = 0, pV[1] = 0, pV[2] = 0, pV[3] = 15, pV;
+       const SV = VV.nc,
+         gV = VV.IcV(XV) * SV * SV + VV.IcV(PV) * SV + VV.IcV(tV);
+       return (0, fV.N)(IV.CL, IV.OL, gV, pV), pV
```

#### 3510. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27281` → after: `L26851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26851) · [Before (L27281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27281)

```diff
-       return FF <= 0 ? jF : jF <= 0 ? FF : FF + (jF - FF) * pF
+       return VV <= 0 ? XV : XV <= 0 ? VV : VV + (XV - VV) * PV
```

#### 3511. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27286` → after: `L26856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26856) · [Before (L27286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27286)

```diff
-         fq: pF
+         uc: PV
```

#### 3512. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27322` → after: `L26892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26892) · [Before (L27322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27322)

```diff
-         fq: vF
+         uc: fV
```

#### 3513. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27328` → after: `L26898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26898) · [Before (L27328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27328)

```diff
-             mq: WF
+             Fc: IV
```

#### 3514. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27334-L27335` → after: `L26904-L26905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26904-L26905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26904-L26905) · [Before (L27334-L27335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27334-L27335)

```diff
-           let gF = null !== (HF = WF.skyLightColourOverride) && void 0 !== HF ? HF : WF.skyLightColour,
-             iF = null !== (vF = WF.ambientLightColourOverride) && void 0 !== vF ? vF : WF.ambientLightColour;
+           let bV = null !== (tV = IV.skyLightColourOverride) && void 0 !== tV ? tV : IV.skyLightColour,
+             kV = null !== (fV = IV.ambientLightColourOverride) && void 0 !== fV ? fV : IV.ambientLightColour;
```

#### 3515. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27337-L27340` → after: `L26907-L26910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26907-L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26907-L26910) · [Before (L27337-L27340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27337-L27340)

```diff
-           const lF = Math.max(KF, zF, CF) * tF.f;
-           KF = Math.max(KF, lF), zF = Math.max(zF, lF), CF = Math.max(CF, lF), KF = (0, tF.yb)(KF), zF = (0, tF.yb)(zF), CF = (0, tF.yb)(CF);
-           const sF = (0, tF.yb)(qF);
-           oF().lerp(pF, iF, gF, sF), KF = (0, tF.r)(KF, iF[0]), zF = (0, tF.r)(zF, iF[1]), CF = (0, tF.r)(CF, iF[2]), pF[0] = Math.max(KF, pF[0]), pF[1] = Math.max(zF, pF[1]), pF[2] = Math.max(CF, pF[2])
+           const LV = Math.max(gV, jV, ZV) * SV.g;
+           gV = Math.max(gV, LV), jV = Math.max(jV, LV), ZV = Math.max(ZV, LV), gV = (0, SV.Bb)(gV), jV = (0, SV.Bb)(jV), ZV = (0, SV.Bb)(ZV);
+           const TV = (0, SV.Bb)(cV);
+           pV().lerp(PV, kV, bV, TV), gV = (0, SV.u)(gV, kV[0]), jV = (0, SV.u)(jV, kV[1]), ZV = (0, SV.u)(ZV, kV[2]), PV[0] = Math.max(gV, PV[0]), PV[1] = Math.max(jV, PV[1]), PV[2] = Math.max(ZV, PV[2])
```

#### 3516. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27346` → after: `L26916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26916) · [Before (L27346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27346)

```diff
-       if (FF.mq.vZ) {
+       if (VV.Fc.hT) {
```

#### 3517. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27369-L27370` → after: `L26939-L26940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26939-L26940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26939-L26940) · [Before (L27369-L27370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27369-L27370)

```diff
-         WF = FF.vU.aLightLevels;
-       WF && (0, tF.$)(WF.x, WF.y, WF.z, WF.w, jF) && WF.FpF(pF, HF, oF, vF)
+         IV = VV.uR.aLightLevels;
+       IV && (0, SV.eb)(IV.x, IV.y, IV.z, IV.w, XV) && IV.IPV(PV, tV, pV, fV)
```

#### 3518. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27373` → after: `L26943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26943) · [Before (L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27373)

```diff
-   39642: (FF, jF, pF) => {
+   40225: (VV, XV, PV) => {
```

#### 3519. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27378` → after: `L26946-L26948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26946-L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26946-L26948) · [Before (L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27378)

```diff
-       h: () => tF
+       i: () => gV,
+       m: () => IV,
+       n: () => SV
```

#### 3520. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27380` → after: `L26950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26950) · [Before (L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27380)

```diff
-     var HF = pF(39551);
+     var tV = PV(40125);
```

#### 3521. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27397` → after: `L26967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26967) · [Before (L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27397)

```diff
-       for (const jF of vF) jF.isFrozen && (jF.checkReadyOnlyOnce = !1, (0, HF.$)(jF, !1), FF.push(jF)), (0, HF.N)(jF);
+       for (const XV of fV) XV.isFrozen && (XV.checkReadyOnlyOnce = !1, (0, tV.hb)(XV, !1), VV.push(XV)), (0, tV.M)(XV);
```

#### 3522. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27400` → after: `L26970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26970) · [Before (L27400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27400)

```diff
-           for (const jF of FF) vF.has(jF) && (jF.checkReadyOnlyOnce = !0, (0, HF.$)(jF, !0))
+           for (const XV of VV) fV.has(XV) && (XV.checkReadyOnlyOnce = !0, (0, tV.hb)(XV, !0))
```

#### 3523. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27405` → after: `L26975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26975) · [Before (L27405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27405)

```diff
-   39627: (FF, jF, pF) => {
+   40211: (VV, XV, PV) => {
```

#### 3524. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27410-L27411` → after: `L26981-L26982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26981-L26982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26981-L26982) · [Before (L27410-L27411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27410-L27411)

```diff
-       E: () => mF,
-       H: () => YF,
+       F: () => rV,
+       G: () => lV,
```

#### 3525. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27413-L27416` → after: `L26984-L26987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26984-L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26984-L26987) · [Before (L27413-L27416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27413-L27416)

```diff
-       M: () => aF,
-       N: () => BF,
-       Q: () => eF,
-       U: () => fF,
+       L: () => EV,
+       O: () => OV,
+       P: () => uV,
+       T: () => oV,
```

#### 3526. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27418-L27419` → after: `L26989-L26990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26989-L26990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26989-L26990) · [Before (L27418-L27419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27418-L27419)

```diff
-       ab: () => MF,
-       e: () => nF,
+       cb: () => aV,
+       d: () => QV,
```

#### 3527. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27423-L27426` → after: `L26993-L26998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R26993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L26993-L26998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L26993-L26998) · [Before (L27423-L27426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27423-L27426)

```diff
-       j: () => EF,
-       jb: () => UF,
-       lb: () => AF,
-       n: () => VF,
+       g: () => ZV,
+       hb: () => dV,
+       k: () => DV,
+       kb: () => JV,
+       m: () => vV,
+       o: () => FV,
```

#### 3528. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27432-L27435` → after: `L27001-L27005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27001-L27005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27001-L27005) · [Before (L27432-L27435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27432-L27435)

```diff
-       t: () => wF,
-       v: () => bF,
-       vb: () => vF,
-       x: () => hF,
+       s: () => kV,
+       tb: () => BV,
+       u: () => bV,
+       ub: () => NV,
+       w: () => RV,
```

#### 3529. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27438` → after: `L27008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27008) · [Before (L27438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27438)

```diff
-     var HF = pF(39526);
+     var tV = PV(40098);
```

#### 3530. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27441` → after: `L27011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27011) · [Before (L27441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27441)

```diff
-       return "vertex" === jF ? (0, HF.Hb)(FF, pF) : (0, HF.N)(FF, pF)
+       return "vertex" === XV ? (0, tV.Rb)(VV, PV) : (0, tV.U)(VV, PV)
```

#### 3531. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27445` → after: `L27015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27015) · [Before (L27445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27445)

```diff
-       if (!Number.isFinite(FF)) throw new Error(`Cannot emit ${FF} as a shader float literal`);
+       if (!Number.isFinite(VV)) throw new Error(`Cannot emit ${VV} as a shader float literal`);
```

#### 3532. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27447` → after: `L27017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27017) · [Before (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27447)

```diff
-       return /[.e]/.test(jF) ? jF : `${jF}.0`
+       return /[.e]/.test(XV) ? XV : `${XV}.0`
```

#### 3533. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27461` → after: `L27031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27031) · [Before (L27461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27461)

```diff
-       return `{\n        ${(0,HF.y)(FF,jF,"base",`${pF} / (3.0 - 2.0 * ${pF})`)}\n        ${(0,HF.y)(FF,jF,"dark","1.0 - base")}\n        ${pF} = 1.0 - dark * dark * dark;\n    }`
+       return `{\n        ${(0,tV.C)(VV,XV,"base",`${PV} / (3.0 - 2.0 * ${PV})`)}\n        ${(0,tV.C)(VV,XV,"dark","1.0 - base")}\n        ${PV} = 1.0 - dark * dark * dark;\n    }`
```

#### 3534. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27468` → after: `L27038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27038) · [Before (L27468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27468)

```diff
-       return `max(${jF}, ${(0,HF.i)(FF,"vec3",`(${pF}) * ${oF}`)})`
+       return `max(${XV}, ${(0,tV.n)(VV,"vec3",`(${PV}) * ${pV}`)})`
```

#### 3535. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27476-L27477` → after: `L27046-L27047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27046-L27047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27046-L27047) · [Before (L27476-L27477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27476-L27477)

```diff
-       const pF = (0, HF.Ab)(FF, "uAmbientLightColour");
-       return `${pF} + (${jF}) * (1.0 - ${pF})`
+       const PV = (0, tV.Fb)(VV, "uAmbientLightColour");
+       return `${PV} + (${XV}) * (1.0 - ${PV})`
```

#### 3536. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27485` → after: `L27055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27055) · [Before (L27485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27485)

```diff
-       return DF(FF, `heldLight = ${iF(FF,"heldLight")};\n                ${jF} = max(${jF}, heldLight);`)
+       return YV(VV, `heldLight = ${kV(VV,"heldLight")};\n                ${XV} = max(${XV}, heldLight);`)
```

#### 3537. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27489` → after: `L27059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27059) · [Before (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27489)

```diff
-       return DF(FF, `${pF} = heldLight;\n                heldLight = ${iF(FF,"heldLight")};\n                ${jF} = max(${jF}, heldLight);`)
+       return YV(VV, `${PV} = heldLight;\n                heldLight = ${kV(VV,"heldLight")};\n                ${XV} = max(${XV}, heldLight);`)
```

#### 3538. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27493-L27497` → after: `L27063-L27067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27063-L27067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27063-L27067) · [Before (L27493-L27497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27493-L27497)

```diff
-       const pF = (0, HF.Ab)(FF, "uHeldLightColour"),
-         oF = (0, HF.Ab)(FF, "uHeldLightPos"),
-         WF = (0, HF.N)(FF, "vPositionW"),
-         tF = (0, HF.A)(FF);
-       return `{\n        ${(0,HF.y)(FF,"float","maxComponent",`max(${pF}.r, max(${pF}.g, ${pF}.b))`)}\n        if (maxComponent > 0.0) {\n            ${(0,HF.y)(FF,"float","coneCos",`${oF}.w`)}\n            ${(0,HF.y)(FF,"float","rangeOverride",`${pF}.a`)}\n\n            ${(0,HF. … [truncated]
+       const PV = (0, tV.Fb)(VV, "uHeldLightColour"),
+         pV = (0, tV.Fb)(VV, "uHeldLightPos"),
+         IV = (0, tV.U)(VV, "vPositionW"),
+         SV = (0, tV.F)(VV);
+       return `{\n        ${(0,tV.C)(VV,"float","maxComponent",`max(${PV}.r, max(${PV}.g, ${PV}.b))`)}\n        if (maxComponent > 0.0) {\n            ${(0,tV.C)(VV,"float","coneCos",`${pV}.w`)}\n            ${(0,tV.C)(VV,"float","rangeOverride",`${PV}.a`)}\n\n            ${(0,tV. … [truncated]
```

#### 3539. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27501` → after: `L27071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27071) · [Before (L27501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27501)

```diff
-       return (0, HF.V)(FF) ? "!var finalDiffuse: vec3f=clamp\\(" : "!vec3 finalDiffuse=clamp\\("
+       return (0, tV.db)(VV) ? "!var finalDiffuse: vec3f=clamp\\(" : "!vec3 finalDiffuse=clamp\\("
```

#### 3540. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27505` → after: `L27075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27075) · [Before (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27505)

```diff
-       return (0, HF.V)(FF) ? "var finalDiffuse: vec3f=clamp(" : "vec3 finalDiffuse=clamp("
+       return (0, tV.db)(VV) ? "var finalDiffuse: vec3f=clamp(" : "vec3 finalDiffuse=clamp("
```

#### 3541. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27518` → after: `L27088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27088) · [Before (L27518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27518)

```diff
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    ${(0,HF.Db)(FF,"vTerrainLambert","float","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    ${(0,tV.Jb)(VV,"vTerrainLambert","float","mediump")}\n    #endif\n`
```

#### 3542. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27522-L27524` → after: `L27092-L27094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27092-L27094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27092-L27094) · [Before (L27522-L27524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27522-L27524)

```diff
-       const pF = (0, HF.Hb)(FF, "vNormalW"),
-         oF = (0, HF.Ab)(FF, "uDirLights");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,HF.Hb)(FF,"vTerrainLambert")} = ${jF>0?Array.from({length:jF},((FF,jF)=>`
+       const PV = (0, tV.Rb)(VV, "vNormalW"),
+         pV = (0, tV.Fb)(VV, "uDirLights");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,tV.Rb)(VV,"vTerrainLambert")} = ${XV>0?Array.from({length:XV},((VV,XV)=>`
```

#### 3543. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27543-L27546` → after: `L27113-L27116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27113-L27116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27113-L27116) · [Before (L27543-L27546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27543-L27546)

```diff
-       const jF = (0, HF.Hb)(FF, "vTerrainLambert"),
-         pF = `abs(${(0,HF.Ab)(FF,"uUnshadedLayers")} - ${(0,HF.i)(FF,"vec4","atlasIdxIn")})`,
-         oF = (0, HF.i)(FF, "vec4", "0.5");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    #ifdef BLOXD_TERRAIN_UNSHADED\n        ${jF} = 1.0;\n    #else\n    #ifdef BLOXD_PLUGIN_ATLAS_TEXTURE\n        if (${(0,HF.E)(FF,`any(lessThan(${pF}, ${oF}))`,`any(${pF} < ${oF})`)}) {\n            ${jF} = 1.0;\n        }\ … [truncated]
+       const XV = (0, tV.Rb)(VV, "vTerrainLambert"),
+         PV = `abs(${(0,tV.Fb)(VV,"uUnshadedLayers")} - ${(0,tV.n)(VV,"vec4","atlasIdxIn")})`,
+         pV = (0, tV.n)(VV, "vec4", "0.5");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    #ifdef BLOXD_TERRAIN_UNSHADED\n        ${XV} = 1.0;\n    #else\n    #ifdef BLOXD_PLUGIN_ATLAS_TEXTURE\n        if (${(0,tV.J)(VV,`any(lessThan(${PV}, ${pV}))`,`any(${PV} < ${pV})`)}) {\n            ${XV} = 1.0;\n        }\ … [truncated]
```

#### 3544. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27550` → after: `L27120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27120) · [Before (L27550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27550)

```diff
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,HF.i)(FF,"vec3",(0,HF.N)(FF,"vTerrainLambert"))};\n    #endif\n`
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,tV.n)(VV,"vec3",(0,tV.U)(VV,"vTerrainLambert"))};\n    #endif\n`
```

#### 3545. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27554-L27556` → after: `L27124-L27126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27124-L27126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27124-L27126) · [Before (L27554-L27556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27554-L27556)

```diff
-       const jF = (0, HF.e)(FF, "aPackedLightLevels", "float", "highp"),
-         pF = (0, HF.Db)(FF, "vLightLevels", "vec4", "mediump");
-       return (0, HF.V)(FF) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${jF}\n    #endif\n    ${pF}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${jF}\n    ${pF}\n    #end … [truncated]
+       const XV = (0, tV.f)(VV, "aPackedLightLevels", "float", "highp"),
+         PV = (0, tV.Jb)(VV, "vLightLevels", "vec4", "mediump");
+       return (0, tV.db)(VV) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${XV}\n    #endif\n    ${PV}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${XV}\n    ${PV}\n    #en … [truncated]
```

#### 3546. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27562-L27563` → after: `L27132-L27133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27132-L27133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27132-L27133) · [Before (L27562-L27563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27562-L27563)

```diff
-             const oF = 1 === pF ? jF : `floor(${jF} / ${vF(pF)})`;
-             return `${(0,HF.$)(FF,oF,"16.0")} / 15.0`
+             const pV = 1 === PV ? XV : `floor(${XV} / ${fV(PV)})`;
+             return `${(0,tV.hb)(VV,pV,"16.0")} / 15.0`
```

#### 3547. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27565` → after: `L27135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27135) · [Before (L27565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27565)

```diff
-           return `{\n        ${(0,HF.y)(FF,"vec4","lightLevels",(0,HF.i)(FF,"vec4",pF(1),pF(16),pF(256),`floor(${jF} / 4096.0) / 15.0`))}\n\n        ${(0,HF.y)(FF,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,HF.y)(FF,"vec3","block … [truncated]
+           return `{\n        ${(0,tV.C)(VV,"vec4","lightLevels",(0,tV.n)(VV,"vec4",PV(1),PV(16),PV(256),`floor(${XV} / 4096.0) / 15.0`))}\n\n        ${(0,tV.C)(VV,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,tV.C)(VV,"vec3","block … [truncated]
```

#### 3548. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27567-L27568` → after: `L27137-L27138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27137-L27138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27137-L27138) · [Before (L27567-L27568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27567-L27568)

```diff
-         pF = (0, HF.Fb)(FF, "aPackedLightLevels");
-       return (0, HF.V)(FF) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${jF(`f32(${pF} & 0xffffu)`)}\n    #else\n    ${jF(pF)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${jF(pF)}\n    #endif\n`
+         PV = (0, tV.Ob)(VV, "aPackedLightLevels");
+       return (0, tV.db)(VV) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${XV(`f32(${PV} & 0xffffu)`)}\n    #else\n    ${XV(PV)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${XV(PV)}\n    #endif\n`
```

#### 3549. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27572` → after: `L27142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27142) · [Before (L27572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27572)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,HF.Db)(FF,"vLightLevels","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,tV.Jb)(VV,"vLightLevels","vec4","mediump")}\n    #endif\n`
```

#### 3550. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27576` → after: `L27146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27146) · [Before (L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27576)

```diff
-       return (0, HF.cb)(FF, "color", jF)
+       return (0, tV.jb)(VV, "color", XV)
```

#### 3551. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27580` → after: `L27150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27150) · [Before (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27580)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,HF.y)(FF,"vec4","lightLevels",(0,HF.N)(FF,"vLightLevels"))}\n        ${zF(FF,"vec4","lightLevels")}\n        ${(0,HF.y)(FF,"vec3","blockLightContrib",iF(FF,"lightLevels.rgb"))}\n        ${(0,HF.y)(FF,"vec3","skyLightC … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,tV.C)(VV,"vec4","lightLevels",(0,tV.U)(VV,"vLightLevels"))}\n        ${jV(VV,"vec4","lightLevels")}\n        ${(0,tV.C)(VV,"vec3","blockLightContrib",kV(VV,"lightLevels.rgb"))}\n        ${(0,tV.C)(VV,"vec3","skyLightC … [truncated]
```

#### 3552. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27584` → after: `L27154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27154) · [Before (L27584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27584)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,HF.y)(FF,"vec3","lightResult",`${(0,HF.N)(FF,"vLightAndOpacity")}.xyz`)}\n        ${JF(FF,"lightResult")}\n        ${xF(FF,"lightResult")}\n    }\n    #endif\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,tV.C)(VV,"vec3","lightResult",`${(0,tV.U)(VV,"vLightAndOpacity")}.xyz`)}\n        ${eV(VV,"lightResult")}\n        ${iV(VV,"lightResult")}\n    }\n    #endif\n    #endif\n`
```

#### 3553. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27590` → after: `L27160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27160) · [Before (L27590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27590)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,HF.y)(FF,"vec4",VF,(0,HF.N)(FF,"vLightLevels"))}\n    ${zF(FF,"vec4",VF)}\n    ${(0,HF.y)(FF,"vec3",EF,(0,HF.i)(FF,"vec3","0.0"))}\n    {\n        ${(0,HF.y)(FF,"vec3","blockLightContrib",iF(FF,`${VF}.rgb`))}\n        ${(0,HF.y) … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,tV.C)(VV,"vec4",vV,(0,tV.U)(VV,"vLightLevels"))}\n    ${jV(VV,"vec4",vV)}\n    ${(0,tV.C)(VV,"vec3",DV,(0,tV.n)(VV,"vec3","0.0"))}\n    {\n        ${(0,tV.C)(VV,"vec3","blockLightContrib",kV(VV,`${vV}.rgb`))}\n        ${(0,tV.C) … [truncated]
```

#### 3554. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27595` → after: `L27165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27165) · [Before (L27595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27595)

```diff
-       return `${(0,HF.y)(FF,"float","maxComponent",`max(${jF}.r, max(${jF}.g, ${jF}.b))`)}\n        ${(0,HF.y)(FF,"vec4","lightLevels",(0,HF.i)(FF,"vec4",qF(FF,`${jF}.rgb`,"maxComponent"),`${jF}.w`))}\n        ${zF(FF,"vec4","lightLevels")}`
+       return `${(0,tV.C)(VV,"float","maxComponent",`max(${XV}.r, max(${XV}.g, ${XV}.b))`)}\n        ${(0,tV.C)(VV,"vec4","lightLevels",(0,tV.n)(VV,"vec4",cV(VV,`${XV}.rgb`,"maxComponent"),`${XV}.w`))}\n        ${jV(VV,"vec4","lightLevels")}`
```

#### 3555. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27599` → after: `L27169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27169) · [Before (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27599)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${BF(FF,jF)}\n        ${(0,HF.Hb)(FF,nF)} = lightLevels;\n    }\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${oV(VV,XV)}\n        ${(0,tV.Rb)(VV,QV)} = lightLevels;\n    }\n    #endif\n`
```

#### 3556. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27603` → after: `L27173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27173) · [Before (L27603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27603)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    ${(0,HF.y)(FF,"vec4",VF,(0,HF.N)(FF,nF))}\n    ${(0,HF.y)(FF,"vec3",EF,(0,HF.i)(FF,"vec3","0.0"))}\n    {\n        ${(0,HF.y)(FF,"vec3","lightResult",`${(0,HF.N)(FF,"vLightAndOpacity")}.xyz`)}\n        ${RF(F … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    ${(0,tV.C)(VV,"vec4",vV,(0,tV.U)(VV,QV))}\n    ${(0,tV.C)(VV,"vec3",DV,(0,tV.n)(VV,"vec3","0.0"))}\n    {\n        ${(0,tV.C)(VV,"vec3","lightResult",`${(0,tV.U)(VV,"vLightAndOpacity")}.xyz`)}\n        ${sV(V … [truncated]
```

#### 3557. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27607` → after: `L27177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27177) · [Before (L27607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27607)

```diff
-       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,HF.Db)(FF,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,tV.Jb)(VV,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
```

#### 3558. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27613` → after: `L27183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27183) · [Before (L27613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27613)

```diff
-       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${pF}.a\n    #else\n        ${eF(FF)}\n        #define BLOXD_OPACITY ${HF}.w\n    #endif\n`
+       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${PV}.a\n    #else\n        ${GV(VV)}\n        #define BLOXD_OPACITY ${tV}.w\n    #endif\n`
```

#### 3559. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27617` → after: `L27187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27187) · [Before (L27617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27617)

```diff
-       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,HF.Db)(FF,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
+       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,tV.Jb)(VV,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
```

#### 3560. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27621-L27622` → after: `L27191-L27192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27191-L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27191-L27192) · [Before (L27621-L27622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27621-L27622)

```diff
-       const jF = `\n            ${(0,HF.y)(FF,"vec2","pos",`floor(${(0,HF.$)(FF,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                 … [truncated]
-       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,HF.q)(FF,"float","bayerDither",[{name:"position",type:"vec2"}],jF)}\n    #endif\n`
+       const XV = `\n            ${(0,tV.C)(VV,"vec2","pos",`floor(${(0,tV.hb)(VV,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                … [truncated]
+       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,tV.y)(VV,"float","bayerDither",[{name:"position",type:"vec2"}],XV)}\n    #endif\n`
```

#### 3561. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27625` → after: `L27195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27195) · [Before (L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27625)

```diff
-   39649: (FF, jF, pF) => {
+   40228: (VV, XV, PV) => {
```

#### 3562. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27630-L27631` → after: `L27201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27201) · [Before (L27630-L27631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27630-L27631)

```diff
-       e: () => oF,
-       h: () => yF,
+       f: () => pV,
```

#### 3563. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27633-L27634` → after: `L27203-L27204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27203-L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27203-L27204) · [Before (L27633-L27634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27633-L27634)

```diff
-       m: () => sF,
-       o: () => ZF,
+       l: () => cV,
+       p: () => TV,
```

#### 3564. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27636` → after: `L27206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27206) · [Before (L27636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27636)

```diff
-       u: () => iF,
+       v: () => sV,
```

#### 3565. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27638` → after: `L27208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27208) · [Before (L27638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27638)

```diff
-       y: () => gF
+       z: () => ZV
```

#### 3566. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27640` → after: `L27210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27210) · [Before (L27640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27640)

```diff
-     var HF = pF(39653);
+     var tV = PV(40236);
```

#### 3567. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27659` → after: `L27229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27229) · [Before (L27659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27659)

```diff
-         const jF = FF.useUbo ? FF : FF.currentEffect;
+         const XV = VV.useUbo ? VV : VV.currentEffect;
```

#### 3568. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27690` → after: `L27260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27260) · [Before (L27690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27690)

```diff
-         jF < 0 ? console.warn(`Terrain unshades 4 atlas layers at most: layer ${FF}'s faces stay shaded`) : (this.values[jF] = FF, this.version++)
+         XV < 0 ? console.warn(`Terrain unshades 4 atlas layers at most: layer ${VV}'s faces stay shaded`) : (this.values[XV] = VV, this.version++)
```

#### 3569. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27712` → after: `L27282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27282) · [Before (L27712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27712)

```diff
-       for (let pF = 0; pF < FF.lightCount * HF.d; pF += HF.d) jF += FF.lights[pF + HF.k.kind] === HF.g.directional ? 1 : 0;
+       for (let PV = 0; PV < VV.lightCount * tV.e; PV += tV.e) XV += VV.lights[PV + tV.h.kind] === tV.f.directional ? 1 : 0;
```

#### 3570. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27720` → after: `L27290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27290) · [Before (L27720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27720)

```diff
-       } = FF, vF = HF.k;
+       } = VV, fV = tV.h;
```

#### 3571. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27722-L27723` → after: `L27292-L27293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27292-L27293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27292-L27293) · [Before (L27722-L27723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27722-L27723)

```diff
-       for (let tF = 0; tF < FF.lightCount * HF.d && WF < 4 * jF; tF += HF.d) {
-         if (oF[tF + vF.kind] !== HF.g.directional) continue;
+       for (let SV = 0; SV < VV.lightCount * tV.e && IV < 4 * XV; SV += tV.e) {
+         if (pV[SV + fV.kind] !== tV.f.directional) continue;
```

#### 3572. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27728` → after: `L27298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27298) · [Before (L27728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27728)

```diff
-           CF = zF > 0 ? -1 / zF : 0;
+           ZV = jV > 0 ? -1 / jV : 0;
```

#### 3573. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27743` → after: `L27313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27313) · [Before (L27743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27743)

```diff
-         this.mq = FF, this.dedup = new vF
+         this.Fc = VV, this.dedup = new fV
```

#### 3574. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27746` → after: `L27316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27316) · [Before (L27746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27746)

```diff
-         this.mq.vZ && this.dedup.shouldWrite(FF) && function(FF, jF) {
+         this.Fc.hT && this.dedup.shouldWrite(VV) && function(VV, XV) {
```

#### 3575. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27749` → after: `L27319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27319) · [Before (L27749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27749)

```diff
-         }(FF, this.mq)
+         }(VV, this.Fc)
```

#### 3576. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27756` → after: `L27326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27326) · [Before (L27756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27756)

```diff
-       return jF || (jF = new WF(new Float32Array(17)), JF.set(FF, jF)), jF.due() && (hF(FF, jF.values), jF.values[16] = FF.vZ ? 1 : 0, jF.settle()), jF.version
+       return XV || (XV = new IV(new Float32Array(17)), eV.set(VV, XV)), XV.due() && (UV(VV, XV.values), XV.values[16] = VV.hT ? 1 : 0, XV.settle()), XV.version
```

#### 3577. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27761` → after: `L27331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27331) · [Before (L27761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27761)

```diff
-       jF[0] = FF.dKF[0], jF[1] = FF.dKF[1], jF[2] = FF.dKF[2], jF[3] = FF.SzF, jF[4] = FF.nKF[0], jF[5] = FF.nKF[1], jF[6] = FF.nKF[2], jF[7] = FF.ezF, bF(FF, jF, 8, jF, 12)
+       XV[0] = VV.GgV[0], XV[1] = VV.GgV[1], XV[2] = VV.GgV[2], XV[3] = VV.XZV, XV[4] = VV.JgV[0], XV[5] = VV.JgV[1], XV[6] = VV.JgV[2], XV[7] = VV.mjV, CV(VV, XV, 8, XV, 12)
```

#### 3578. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27766-L27767` → after: `L27336-L27337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27336-L27337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27336-L27337) · [Before (L27766-L27767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27766-L27767)

```diff
-       const tF = null !== (vF = FF.skyLightColourOverride) && void 0 !== vF ? vF : FF.skyLightColour,
-         KF = null !== (WF = FF.ambientLightColourOverride) && void 0 !== WF ? WF : FF.ambientLightColour,
+       const SV = null !== (fV = VV.skyLightColourOverride) && void 0 !== fV ? fV : VV.skyLightColour,
+         gV = null !== (IV = VV.ambientLightColourOverride) && void 0 !== IV ? IV : VV.ambientLightColour,
```

#### 3579. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27775` → after: `L27345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27345) · [Before (L27775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27775)

```diff
-   39521: (FF, jF, pF) => {
+   40095: (VV, XV, PV) => {
```

#### 3580. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27778` → after: `L27348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27348) · [Before (L27778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27778)

```diff
-         [`BLOXD_PLUGIN_${FF}`]: !0
+         [`BLOXD_PLUGIN_${VV}`]: !0
```

#### 3581. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27782` → after: `L27352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27352) · [Before (L27782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27782)

```diff
-       b: () => HF
+       e: () => tV
```

#### 3582. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27785` → after: `L27355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27355) · [Before (L27785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27785)

```diff
-   39609: (FF, jF, pF) => {
+   40197: (VV, XV, PV) => {
```

#### 3583. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27787` → after: `L27357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27357) · [Before (L27787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27787)

```diff
-       c: () => KF
+       e: () => gV
```

#### 3584. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27789` → after: `L27359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27359) · [Before (L27789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27789)

```diff
-     var HF = pF(39526);
+     var tV = PV(40098);
```

#### 3585. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27812` → after: `L27382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27382) · [Before (L27812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27812)

```diff
-           if (void 0 === jF) throw new Error(`Cannot size uniform of type "${FF}" - add it to UNIFORM_COMPONENTS`);
+           if (void 0 === XV) throw new Error(`Cannot size uniform of type "${VV}" - add it to UNIFORM_COMPONENTS`);
```

#### 3586. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27815-L27816` → after: `L27385-L27386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27385-L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27385-L27386) · [Before (L27815-L27816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27815-L27816)

```diff
-         if (FF.arraySize && pF > 4 && 16 !== pF) throw new Error(`Uniform "${FF.name}" cannot be an array of "${FF.type}"`);
-         const tF = (0, HF.V)(jF) ? function(FF) {
+         if (VV.arraySize && PV > 4 && 16 !== PV) throw new Error(`Uniform "${VV.name}" cannot be an array of "${VV.type}"`);
+         const SV = (0, tV.db)(XV) ? function(VV) {
```

#### 3587. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27818` → after: `L27388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27388) · [Before (L27818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27818)

```diff
-           if (!vF.has(jF)) throw new Error(`Uniform type "${FF}" has no WGSL form - MaterialPluginManager would emit "${jF}f"`);
+           if (!fV.has(XV)) throw new Error(`Uniform type "${VV}" has no WGSL form - MaterialPluginManager would emit "${XV}f"`);
```

#### 3588. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27831` → after: `L27401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27401) · [Before (L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27831)

```diff
-       if ((0, HF.V)(pF)) return {
+       if ((0, tV.db)(PV)) return {
```

#### 3589. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27836-L27837` → after: `L27406-L27407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27406-L27407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27406-L27407) · [Before (L27836-L27837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27836-L27837)

```diff
-           const jF = FF.arraySize ? `[${FF.arraySize}]` : "";
-           return `uniform ${FF.type} ${FF.name}${jF};`
+           const XV = VV.arraySize ? `[${VV.arraySize}]` : "";
+           return `uniform ${VV.type} ${VV.name}${XV};`
```

#### 3590. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27842` → after: `L27412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27412) · [Before (L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27842)

```diff
-         if (jF) throw new Error(`Fragment uniform "${jF.name}" must not be highp`)
+         if (XV) throw new Error(`Fragment uniform "${XV.name}" must not be highp`)
```

#### 3591. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27857` → after: `L27427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27427) · [Before (L27857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27857)

```diff
-   39570: (FF, jF, pF) => {
+   40154: (VV, XV, PV) => {
```

#### 3592. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27859` → after: `L27429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27429) · [Before (L27859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27859)

```diff
-       C: () => sF,
+       A: () => UV,
```

#### 3593. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27862` → after: `L27432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27432) · [Before (L27862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27862)

```diff
-       G: () => hF,
+       J: () => lV,
```

#### 3594. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27864-L27865` → after: `L27434-L27435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27434-L27435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27434-L27435) · [Before (L27864-L27865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27864-L27865)

```diff
-       M: () => bF,
-       O: () => OF,
+       N: () => YV,
+       R: () => WV,
```

#### 3595. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27868-L27874` → after: `L27439-L27442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27439-L27442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27439-L27442) · [Before (L27868-L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27868-L27874)

```diff
-       Z: () => MF,
-       ab: () => TF,
-       cb: () => aF,
-       d: () => LF,
-       fb: () => QF,
-       h: () => gF,
-       j: () => RF,
+       b: () => aV,
+       c: () => bV,
+       g: () => sV,
+       i: () => nV,
```

#### 3596. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27877` → after: `L27445-L27446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27445-L27446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27445-L27446) · [Before (L27877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27877)

```diff
-       s: () => IF,
+       q: () => LV,
+       t: () => wV,
```

#### 3597. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27879` → after: `L27448-L27449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27448-L27449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27448-L27449) · [Before (L27879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27879)

```diff
-       y: () => ZF
+       y: () => kV,
+       z: () => eV
```

#### 3598. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27881-L27892` → after: `L27451-L27462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27451-L27462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27451-L27462) · [Before (L27881-L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27881-L27892)

```diff
-     var HF = pF(39503),
-       oF = pF(39408),
-       vF = pF(39530),
-       WF = pF(39576),
-       tF = pF(39551),
-       KF = pF(39566),
-       zF = pF(39559),
-       CF = pF(39553),
-       qF = pF(39579);
- 
-     function gF(FF) {
-       const jF = (0, tF.Z)(FF);
+     var tV = PV(40082),
+       pV = PV(39964),
+       fV = PV(40112),
+       IV = PV(40160),
+       SV = PV(40125),
+       gV = PV(40148),
+       jV = PV(40141),
+       ZV = PV(40134),
+       cV = PV(40167);
+ 
+     function bV(VV) {
+       const XV = (0, SV.eb)(VV);
```

#### 3599. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27894` → after: `L27464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27464) · [Before (L27894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27894)

```diff
-       const pF = new tF.n(FF.name);
+       const PV = new SV.m(VV.name);
```

#### 3600. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27900` → after: `L27470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27470) · [Before (L27900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27900)

```diff
-         for (const HF of tF.k) FF[HF] = jF[HF];
+         for (const tV of SV.j) VV[tV] = XV[tV];
```

#### 3601. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27903-L27904` → after: `L27473-L27474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27473-L27474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27473-L27474) · [Before (L27903-L27904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27903-L27904)

```diff
-         if (pF) throw new Error(`${jF.name} has textures adopt does not take`);
-         (0, tF.ab)(FF, "diffuseTexture", jF.diffuseTexture ? iF(jF.diffuseTexture) : null), (0, tF.ab)(FF, "opacityTexture", jF.opacityTexture ? iF(jF.opacityTexture) : null), (0, tF.ab)(FF, "emissiveTexture", jF.emissiveTexture ? iF(jF.emissiveTexture) : null),
+         if (PV) throw new Error(`${XV.name} has textures adopt does not take`);
+         (0, SV.jb)(VV, "diffuseTexture", XV.diffuseTexture ? kV(XV.diffuseTexture) : null), (0, SV.jb)(VV, "opacityTexture", XV.opacityTexture ? kV(XV.opacityTexture) : null), (0, SV.jb)(VV, "emissiveTexture", XV.emissiveTexture ? kV(XV.emissiveTexture) : null),
```

#### 3602. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27908-L27909` → after: `L27478-L27479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27478-L27479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27478-L27479) · [Before (L27908-L27909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27908-L27909)

```diff
-             const oF = HF.getClassName() === CF.b.className,
-               WF = oF ? CF.b : (0, vF.k)(HF.name),
+             const pV = tV.getClassName() === ZV.d.className,
+               IV = pV ? ZV.d : (0, fV.h)(tV.name),
```

#### 3603. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27911` → after: `L27481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27481) · [Before (L27911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27911)

```diff
-             if (!WF || oF && tF) throw new Error(`${jF.name}'s plugin ${HF.name} has no model feature`);
+             if (!IV || pV && SV) throw new Error(`${XV.name}'s plugin ${tV.name} has no model feature`);
```

#### 3604. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27926` → after: `L27496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27496) · [Before (L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27926)

```diff
-       const HF = (0, KF.W)(FF);
+       const tV = (0, gV._)(VV);
```

#### 3605. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27929` → after: `L27499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27499) · [Before (L27929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27929)

```diff
-         vF = null !== (jF = oF.url) && void 0 !== jF ? jF : "",
+         fV = null !== (XV = pV.url) && void 0 !== XV ? XV : "",
```

#### 3606. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27934` → after: `L27504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27504) · [Before (L27934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27934)

```diff
-           data: ArrayBuffer.isView(WF) ? WF : null
+           data: ArrayBuffer.isView(IV) ? IV : null
```

#### 3607. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27939` → after: `L27509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27509) · [Before (L27939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27939)

```diff
-         zF = new KF.j(FF.isCube ? "cube" : FF.is2DArray ? "2d-array" : "2d", tF, {
+         jV = new gV.l(VV.isCube ? "cube" : VV.is2DArray ? "2d-array" : "2d", SV, {
```

#### 3608. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27944` → after: `L27514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27514) · [Before (L27944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27944)

```diff
-           invertY: null !== (pF = FF.invertY) && void 0 !== pF ? pF : null
+           invertY: null !== (PV = VV.invertY) && void 0 !== PV ? PV : null
```

#### 3609. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27946` → after: `L27516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27516) · [Before (L27946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27946)

```diff
-       return zF.hasAlpha = FF.hasAlpha, zF.level = FF.level, zF.uvSet = FF.coordinatesIndex, zF.getAlphaFromRGB = FF.getAlphaFromRGB, zF.optimizeUVAllocation = FF.optimizeUVAllocation, zF.invertZ = FF.invertZ, zF.matrix.set(OF(FF)), (0, KF.H)(zF, FF), zF
+       return jV.hasAlpha = VV.hasAlpha, jV.level = VV.level, jV.uvSet = VV.coordinatesIndex, jV.getAlphaFromRGB = VV.getAlphaFromRGB, jV.optimizeUVAllocation = VV.optimizeUVAllocation, jV.invertZ = VV.invertZ, jV.matrix.set(lV(VV)), (0, gV.G)(jV, VV), jV
```

#### 3610. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27952` → after: `L27522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27522) · [Before (L27952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27952)

```diff
-       return null !== (jF = (0, KF.S)(FF)) && void 0 !== jF ? jF : ZF(FF)
+       return null !== (XV = (0, gV.W)(VV)) && void 0 !== XV ? XV : wV(VV)
```

#### 3611. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27982` → after: `L27552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27552) · [Before (L27982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27982)

```diff
-       FF.released || ((0, WF.f)(FF.source.canvas), null === (HF = FF.mirror) || void 0 === HF || HF.update(jF, pF), (0, KF.m)(FF, jF, pF))
+       VV.released || ((0, IV.e)(VV.source.canvas), null === (tV = VV.mirror) || void 0 === tV || tV.update(XV, PV), (0, gV.n)(VV, XV, PV))
```

#### 3612. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L27999-L28000` → after: `L27569-L27570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27569-L27570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27569-L27570) · [Before (L27999-L28000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L27999-L28000)

```diff
-       null === pF || void 0 === pF || pF.Gl().updateTextureSamplingMode(jF, pF, !1);
-       const HF = (0, KF.W)(FF);
+       null === PV || void 0 === PV || PV.QL().updateTextureSamplingMode(XV, PV, !1);
+       const tV = (0, gV._)(VV);
```

#### 3613. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28010` → after: `L27580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27580) · [Before (L28010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28010)

```diff
-       return jF._cachedTextureMatrix = void 0, jF._rowGenerationMatrix = void 0, jF._cachedUOffset = Number.NaN, jF.TE = () => null, jF.getTextureMatrix().m
+       return XV._cachedTextureMatrix = void 0, XV._rowGenerationMatrix = void 0, XV._cachedUOffset = Number.NaN, XV.xJ = () => null, XV.getTextureMatrix().m
```

#### 3614. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28013` → after: `L27583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27583) · [Before (L28013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28013)

```diff
-       XF = [oF.wl.Zero(), oF.wl.Zero(), oF.wl.Zero()];
+       OV = [pV.hL.Zero(), pV.hL.Zero(), pV.hL.Zero()];
```

#### 3615. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28031-L28032` → after: `L27601-L27602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27601-L27602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27601-L27602) · [Before (L28031-L28032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28031-L28032)

```diff
-         ]) oF.wl.TransformCoordinatesFromFloatsToRef(iF * vF - KF * vF, lF * WF - zF * WF, -.5, YF, sF), sF.x += KF * vF + pF, sF.y += zF * WF + HF, sF.z += .5;
-       qF.ZKF(CF), gF.ZKF(CF), FF.set([qF.x, qF.y, qF.z, 0, gF.x, gF.y, gF.z, 0, CF.x, CF.y, CF.z, 0, 0, 0, 0, 1])
+         ]) pV.hL.TransformCoordinatesFromFloatsToRef(kV * fV - gV * fV, LV * IV - jV * IV, -.5, EV, TV), TV.x += gV * fV + PV, TV.y += jV * IV + tV, TV.z += .5;
+       cV.UgV(ZV), bV.UgV(ZV), VV.set([cV.x, cV.y, cV.z, 0, bV.x, bV.y, bV.z, 0, ZV.x, ZV.y, ZV.z, 0, 0, 0, 0, 1])
```

#### 3616. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28036` → after: `L27606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27606) · [Before (L28036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28036)

```diff
-       const pF = (0, tF.Z)(FF),
+       const PV = (0, SV.eb)(VV),
```

#### 3617. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28040` → after: `L27610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27610) · [Before (L28040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28040)

```diff
-         const FF = (0, KF.G)(HF.matrix);
+         const VV = (0, gV.F)(tV.matrix);
```

#### 3618. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28042` → after: `L27612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27612) · [Before (L28042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28042)

```diff
-         if (HF.optimizeUVAllocation = !1, oF && (oF.optimizeUVAllocation = !1), FF)(0, tF.Y)(pF), null === oF || void 0 === oF || null === (vF = oF.TE()) || void 0 === vF || vF.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(oF)))
+         if (tV.optimizeUVAllocation = !1, pV && (pV.optimizeUVAllocation = !1), VV)(0, SV.db)(PV), null === pV || void 0 === pV || null === (fV = pV.xJ()) || void 0 === fV || fV.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(pV)))
```

#### 3619. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28050-L28051` → after: `L27620-L27621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27620-L27621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27620-L27621) · [Before (L28050-L28051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28050-L28051)

```diff
-       (0, tF.z)(FF, jF), jF.aE.addOnce((() => {
-         (0, tF.V)(FF)
+       (0, SV.z)(VV, XV), XV.HJ.addOnce((() => {
+         (0, SV.$)(VV)
```

#### 3620. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28068` → after: `L27638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27638) · [Before (L28068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28068)

```diff
-           FF[jF] = null !== (oF = null === pF || void 0 === pF ? void 0 : pF.mirror) && void 0 !== oF ? oF : null;
+           VV[XV] = null !== (pV = null === PV || void 0 === PV ? void 0 : PV.mirror) && void 0 !== pV ? pV : null;
```

#### 3621. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28077` → after: `L27647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27647) · [Before (L28077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28077)

```diff
-         HF = !pF || pF instanceof KF.j ? jF : {
+         tV = !PV || PV instanceof gV.l ? XV : {
```

#### 3622. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28079` → after: `L27649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27649) · [Before (L28079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28079)

```diff
-           diffuseTexture: (0, KF.u)(FF.TE(), pF)
+           diffuseTexture: (0, gV.s)(VV.xJ(), PV)
```

#### 3623. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28081-L28082` → after: `L27651-L27652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27651-L27652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27651-L27652) · [Before (L28081-L28082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28081-L28082)

```diff
-         oF = (0, tF.Z)(FF);
-       if (oF)(0, tF.gb)(oF, HF);
+         pV = (0, SV.eb)(VV);
+       if (pV)(0, SV.mb)(pV, tV);
```

#### 3624. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28095` → after: `L27665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27665) · [Before (L28095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28095)

```diff
-       FF.freeze(), (0, tF.$)(FF, !0)
+       VV.freeze(), (0, SV.hb)(VV, !0)
```

#### 3625. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28099` → after: `L27669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27669) · [Before (L28099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28099)

```diff
-       FF.unfreeze(), (0, tF.$)(FF, !1)
+       VV.unfreeze(), (0, SV.hb)(VV, !1)
```

#### 3626. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28104` → after: `L27674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27674) · [Before (L28104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28104)

```diff
-       const HF = null !== (pF = (0, qF.e)(FF)) && void 0 !== pF ? pF : new qF.b(FF),
+       const tV = null !== (PV = (0, cV.f)(VV)) && void 0 !== PV ? PV : new cV.b(VV),
```

#### 3627. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28114` → after: `L27684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27684) · [Before (L28114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28114)

```diff
-   39736: (FF, jF, pF) => {
+   40333: (VV, XV, PV) => {
```

#### 3628. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28116` → after: `L27686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27686) · [Before (L28116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28116)

```diff
-       return FF instanceof Float32Array ? FF : new Float32Array(FF)
+       return VV instanceof Float32Array ? VV : new Float32Array(VV)
```

#### 3629. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28120` → after: `L27690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27690) · [Before (L28120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28120)

```diff
-       return FF instanceof Uint16Array ? FF : new Uint16Array(FF)
+       return VV instanceof Uint16Array ? VV : new Uint16Array(VV)
```

#### 3630. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28125` → after: `L27695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27695) · [Before (L28125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28125)

```diff
-         ml: jF
+         CL: XV
```

#### 3631. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28129` → after: `L27699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27699) · [Before (L28129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28129)

```diff
-         ml: oF(jF)
+         CL: pV(XV)
```

#### 3632. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28134-L28135` → after: `L27704-L27705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27704-L27705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27704-L27705) · [Before (L28134-L28135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28134-L28135)

```diff
-       h: () => vF,
-       i: () => oF
+       g: () => fV,
+       j: () => pV
```

#### 3633. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28138` → after: `L27708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27708) · [Before (L28138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28138)

```diff
-   40345: (FF, jF, pF) => {
+   40926: (VV, XV, PV) => {
```

#### 3634. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28140-L28141` → after: `L27710-L27711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27710-L27711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27710-L27711) · [Before (L28140-L28141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28140-L28141)

```diff
-       d: () => iF,
-       f: () => lF
+       c: () => kV,
+       g: () => LV
```

#### 3635. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28143-L28148` → after: `L27713-L27718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27713-L27718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27713-L27718) · [Before (L28143-L28148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28143-L28148)

```diff
-     var HF = pF(39408),
-       oF = pF(39669),
-       vF = pF(39671),
-       WF = pF(39499),
-       tF = pF(39702);
-     const KF = new oF.i,
+     var tV = PV(39964),
+       pV = PV(40258),
+       fV = PV(40267),
+       IV = PV(40077),
+       SV = PV(40295);
+     const gV = new pV.l,
```

#### 3636. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28153` → after: `L27723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27723) · [Before (L28153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28153)

```diff
-       return FF.gZ && FF.isEnabled() && !FF.LHF
+       return VV.AT && VV.isEnabled() && !VV.vtV
```

#### 3637. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L28160-L28161` → after: `L27730-L27731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R27730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L27730-L27731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L27730-L27731) · [Before (L28160-L28161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L28160-L28161)

```diff
-       } = FF.model, KF = null === (oF = tF.parts[pF]) || void 0 === oF ? void 0 : oF.geometry, zF = KF && (0, vF.h)(KF), CF = tF.parts[pF].TZ;
-       if (null === KF || void 0 === KF || !KF.live || !zF || (null === (WF = jF.material) || void 0 === WF ? void 0 : WF.fillMode) > 2) throw new Error(`${jF.name} is a handle without live parts in a triangle fill mode, which a pick needs`);
+       } = VV.model, gV = null === (pV = SV.parts[PV]) || void 0 === pV ? void 0 : pV.geometry, jV = gV && (0, fV.n)(gV), ZV = SV.parts[PV].Lw;
+       if (null === gV || void 0 === gV || !gV.live || !jV || (null === (IV = XV.material) || void 0 === IV ? void 0 : IV.fillMode) > 2) throw new Error(`${XV.name} is a handle without live parts in a triangle fill mode, which a pick needs`);
```
