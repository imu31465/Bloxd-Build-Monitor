# Changed — Bundle Modifications Report (Part 009 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `9 / 93` (**346** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 5. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L139` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L145) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L139)

```diff
-       return ZZ.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+       return hh ? "string" === typeof hh ? hh : hh.source : null
```

#### 6. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L143-L144` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L148-L149) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L143-L144)

```diff
-     function yZ(ZZ, fZ) {
-       return 2 === ZZ.length ? fZ.replace(/^ (.*) $/, "$1") : fZ
+     function oh(hh) {
+       return Hh("(?=", hh, ")")
```

#### 7. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L148` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L153) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L148)

```diff
-       return "" === ZZ.trim()
+       return Hh("(?:", hh, ")*")
```

#### 8. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L152-L154` → after: `L157-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L157-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L157-L171) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L152-L154)

```diff
-       const fZ = [];
-       for (const QZ of ZZ.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) fZ.length > 0 && fZ[fZ.length - 1].endsWith("\\") ? fZ[fZ.length - 1] += `|${QZ}` : fZ.push(QZ);
-       return fZ.map((ZZ => ZZ.trim().replaceAll("\\|", "|")))
+       return Hh("(?:", hh, ")?")
+     }
+ 
+     function Hh() {
+       for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+       return bh.map((hh => nh(hh))).join("")
+     }
+ 
+     function th() {
+       for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+       const xh = function(hh) {
+         const bh = hh[hh.length - 1];
+         return "object" === typeof bh && bh.constructor === Object ? (hh.splice(hh.length - 1, 1), bh) : {}
+       }(bh);
+       return "(" + (xh.capture ? "" : "?:") + bh.map((hh => nh(hh))).join("|") + ")"
```

#### 9. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L160-L170` → after: `L175-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L175-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L175-L194) · [Before (L160-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L160-L170)

```diff
-       const fZ = [],
-         QZ = [{
-           indent: -1,
-           items: fZ
-         }];
-       let aZ = null;
-       for (const sZ of ZZ) {
-         const ZZ = sZ.match(gZ);
-         if (!ZZ) {
-           aZ && (aZ.text += ` ${sZ.trim()}`);
-           continue
+       return new RegExp(hh.toString() + "|").exec("").length - 1
+     }
+     const Xh = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
+ 
+     function Kh(hh, bh) {
+       let {
+         joinWith: Bh
+       } = bh, xh = 0;
+       return hh.map((hh => {
+         xh += 1;
+         const bh = xh;
+         let Bh = nh(hh),
+           Vh = "";
+         for (; Bh.length > 0;) {
+           const hh = Xh.exec(Bh);
+           if (!hh) {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L172-L179` → after: `L196-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L196-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L196-L302) · [Before (L172-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L172-L179)

```diff
-         const fZ = ZZ[1].replace(/\t/g, "  ").length;
-         for (; fZ <= QZ[QZ.length - 1].indent;) QZ.pop();
-         aZ = {
-           text: ZZ[3].trim(),
-           children: []
-         }, QZ[QZ.length - 1].items.push(aZ), QZ.push({
-           indent: fZ,
-           items: aZ.children
+         return Vh
+       })).map((hh => `(${hh})`)).join(Bh)
+     }
+     const mh = "[a-zA-Z]\\w*",
+       wh = "[a-zA-Z_]\\w*",
+       lh = "\\b\\d+(\\.\\d+)?",
+       Ch = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
+       ih = "\\b(0b[01]+)",
+       Yh = {
+         wW: "\\\\[\\s\\S]",
+         relevance: 0
+       },
+       Qh = {
+         scope: "string",
+         wW: "'",
+         end: "'",
+ ... (91 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L182` → after: `L356-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L356-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L356-L449) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L182)

```diff
-       return fZ
+     }
+ 
+     function yh(hh, bh) {
+       void 0 === hh.relevance && (hh.relevance = 1)
+     }
+     const Ph = (hh, bh) => {
+         if (!hh.beforeMatch) return;
+         if (hh.starts) throw new Error("beforeMatch cannot be used with starts");
+         const Bh = Object.assign({}, hh);
+         Object.keys(hh).forEach((bh => {
+           delete hh[bh]
+         })), hh.keywords = Bh.keywords, hh.wW = Hh(Bh.beforeMatch, oh(Bh.wW)), hh.starts = {
+           relevance: 0,
+           contains: [Object.assign(Bh, {
+             endsParent: !0
+           })]
+ ... (78 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L186-L193` → after: `L453-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L453-L458) · [Before (L186-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L186-L193)

```diff
-       const fZ = ZZ.replace(/\r\n/g, "\n").split("\n"),
-         QZ = [];
-       let aZ = 0;
-       for (; aZ < fZ.length;) {
-         const ZZ = fZ[aZ];
-         if (rZ(ZZ)) {
-           aZ++;
-           continue
+       function bh(bh, Bh) {
+         return new RegExp(nh(bh), "m" + (hh.case_insensitive ? "i" : "") + (hh.unicodeRegex ? "u" : "") + (Bh ? "g" : ""))
+       }
+       class Bh {
+         constructor() {
+           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
```

#### 13. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L195-L204` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L460-L461) · [Before (L195-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L195-L204)

```diff
-         const sZ = ZZ.match(/^\s*```\s*(\w*)\s*$/);
-         if (sZ) {
-           const ZZ = [];
-           for (aZ++; aZ < fZ.length && !/^\s*```\s*$/.test(fZ[aZ]);) ZZ.push(fZ[aZ]), aZ++;
-           aZ++, QZ.push({
-             kind: "code",
-             lang: sZ[1] || "text",
-             code: ZZ.join("\n").replace(/\s+$/, "")
-           });
-           continue
+         addRule(hh, bh) {
+           bh.position = this.position++, this.matchIndexes[this.matchAt] = bh, this.regexes.push([bh, hh]), this.matchAt += fh(hh) + 1
```

#### 14. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L206-L215` → after: `L463-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L463-L468) · [Before (L206-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L206-L215)

```diff
-         const pZ = ZZ.match(/^(#{1,6})\s+(.+?)\s*#*$/);
-         if (pZ) {
-           const ZZ = pZ[2].trim();
-           QZ.push({
-             kind: "heading",
-             level: pZ[1].length,
-             text: ZZ,
-             anchor: GZ(ZZ)
-           }), aZ++;
-           continue
+         compile() {
+           0 === this.regexes.length && (this.exec = () => null);
+           const hh = this.regexes.map((hh => hh[1]));
+           this.matcherRe = bh(Kh(hh, {
+             joinWith: "|"
+           }), !0), this.lastIndex = 0
```

#### 15. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L217-L221` → after: `L470-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L470-L476) · [Before (L217-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L217-L221)

```diff
-         if (/^\s*(-{3,}|\*{3,})\s*$/.test(ZZ)) {
-           QZ.push({
-             kind: "rule"
-           }), aZ++;
-           continue
+         exec(hh) {
+           this.matcherRe.lastIndex = this.lastIndex;
+           const bh = this.matcherRe.exec(hh);
+           if (!bh) return null;
+           const Bh = bh.findIndex(((hh, bh) => bh > 0 && void 0 !== hh)),
+             xh = this.matchIndexes[Bh];
+           return bh.splice(0, Bh), Object.assign(bh, xh)
```

#### 16. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L223-L232` → after: `L478-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L478-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L478-L481) · [Before (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L223-L232)

```diff
-         if (ZZ.trim().startsWith("|") && aZ + 1 < fZ.length && /^\s*\|[\s:|-]+\|\s*$/.test(fZ[aZ + 1])) {
-           const sZ = NZ(ZZ),
-             GZ = [];
-           for (aZ += 2; aZ < fZ.length && fZ[aZ].trim().startsWith("|");) GZ.push(NZ(fZ[aZ])), aZ++;
-           QZ.push({
-             kind: "table",
-             header: sZ,
-             rows: GZ
-           });
-           continue
+       }
+       class xh {
+         constructor() {
+           this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
```

#### 17. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L234-L241` → after: `L483-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L483-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L483-L489) · [Before (L234-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L234-L241)

```diff
-         if (ZZ.startsWith(">")) {
-           const ZZ = [];
-           for (; aZ < fZ.length && fZ[aZ].startsWith(">");) ZZ.push(fZ[aZ].replace(/^>\s?/, "")), aZ++;
-           QZ.push({
-             kind: "quote",
-             blocks: KZ(ZZ.join("\n"))
-           });
-           continue
+         getMatcher(hh) {
+           if (this.multiRegexes[hh]) return this.multiRegexes[hh];
+           const bh = new Bh;
+           return this.rules.slice(hh).forEach((hh => {
+             let [Bh, xh] = hh;
+             return bh.addRule(Bh, xh)
+           })), bh.compile(), this.multiRegexes[hh] = bh, bh
```

#### 18. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L243-L250` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L491-L492) · [Before (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L243-L250)

```diff
-         const yZ = ZZ.match(IZ);
-         if (yZ) {
-           QZ.push({
-             kind: "image",
-             alt: yZ[1],
-             src: yZ[2]
-           }), aZ++;
-           continue
+         resumingScanAtSamePosition() {
+           return 0 !== this.regexIndex
```

#### 19. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L252-L261` → after: `L494-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L494-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L494-L509) · [Before (L252-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L252-L261)

```diff
-         if (gZ.test(ZZ)) {
-           const sZ = [],
-             GZ = /^\s*\d+\./.test(ZZ);
-           for (; aZ < fZ.length && !rZ(fZ[aZ]) && (gZ.test(fZ[aZ]) || /^\s+\S/.test(fZ[aZ]));) sZ.push(fZ[aZ]), aZ++;
-           QZ.push({
-             kind: "list",
-             ordered: GZ,
-             items: CZ(sZ)
-           });
-           continue
+         considerAll() {
+           this.regexIndex = 0
+         }
+         addRule(hh, bh) {
+           this.rules.push([hh, bh]), "wW" === bh.type && this.count++
+         }
+         exec(hh) {
+           const bh = this.getMatcher(this.regexIndex);
+           bh.lastIndex = this.lastIndex;
+           let Bh = bh.exec(hh);
+           if (this.resumingScanAtSamePosition())
+             if (Bh && Bh.index === this.lastIndex);
+             else {
+               const bh = this.getMatcher(0);
+               bh.lastIndex = this.lastIndex + 1, Bh = bh.exec(hh)
+             } return Bh && (this.regexIndex += Bh.position + 1, this.regexIndex === this.count && this.considerAll()), Bh
```

#### 20. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L270` → after: `L512-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L512-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L512-L546) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L270)

```diff
-       return QZ
+       if (hh.compilerExtensions || (hh.compilerExtensions = []), hh.contains && hh.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
+       return hh.classNameAliases = Vh(hh.classNameAliases || {}),
+         function Bh(kh, Oh) {
+           const vh = kh;
+           if (kh.isCompiled) return vh;
+           [Dh, Gh, xb, Ph].forEach((hh => hh(kh, Oh))), hh.compilerExtensions.forEach((hh => hh(kh, Oh))), kh.__beforeBegin = null, [jh, eh, yh].forEach((hh => hh(kh, Oh))), kh.isCompiled = !0;
+           let Zh = null;
+           return "object" === typeof kh.keywords && kh.keywords.$pattern && (kh.keywords = Object.assign({}, kh.keywords), Zh = kh.keywords.$pattern, delete kh.keywords.$pattern), Zh = Zh || /\w+/, kh.keywords && (kh.keywords = Uh(kh.keywords, hh.case_insensitive)), vh.keywordPat … [truncated]
+             return function(hh) {
+               hh.variants && !hh.cachedVariants && (hh.cachedVariants = hh.variants.map((function(bh) {
+                 return Vh(hh, {
+                   variants: null
+                 }, bh)
+               })));
+               if (hh.cachedVariants) return hh.cachedVariants;
+               if (kb(hh)) return Vh(hh, {
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L274-L284` → after: `L550-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L550-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L550-L583) · [Before (L274-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L274-L284)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-       const QZ = KZ(ZZ);
-       let aZ = "";
-       const sZ = [],
-         GZ = [],
-         pZ = new Map;
-       for (const NZ of QZ) {
-         if ("heading" === NZ.kind) {
-           var yZ;
-           const ZZ = (null !== (yZ = pZ.get(NZ.anchor)) && void 0 !== yZ ? yZ : 0) + 1;
-           pZ.set(NZ.anchor, ZZ), ZZ > 1 && (NZ.anchor = `${NZ.anchor}-${ZZ}`)
+       return !!hh && (hh.endsWithParent || kb(hh.starts))
+     }
+     class Ob extends Error {
+       constructor(hh, bh) {
+         super(hh), this.name = "HTMLInjectionError", this.html = bh
+       }
+     }
+     const vb = xh,
+       Zb = Vh,
+       Rb = Symbol("nomatch"),
+       nb = function(hh) {
+         const xh = Object.create(null),
+           Vh = Object.create(null),
+           kh = [];
+         let Oh = !0;
+         const vh = "Could not find the language '{}', did you forget to load/include a language module?",
+ ... (18 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L286-L288` → after: `L585-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L585-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L585-L596) · [Before (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L286-L288)

```diff
-         if ("heading" === NZ.kind && 1 === NZ.level && !aZ) {
-           aZ = NZ.text;
-           continue
+ 
+         function Xh(hh, bh, Bh) {
+           let xh = "",
+             Vh = "";
+           "object" === typeof bh ? (xh = hh, Bh = bh.ignoreIllegals, Vh = bh.language) : (hb("10.7.0", "highlight(lang, code, ...args) has been deprecated."), hb("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Vh … [truncated]
+           const kh = {
+             code: xh,
+             language: Vh
+           };
+           Lh("before:highlight", kh);
+           const Oh = kh.result ? kh.result : Kh(kh.language, kh.code, Bh);
+           return Oh.code = kh.code, Lh("after:highlight", Oh), Oh
```

#### 23. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L290-L295` → after: `L598-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L598-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L598-L795) · [Before (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L290-L295)

```diff
-         if ("heading" === NZ.kind && NZ.level <= fZ) {
-           GZ.push({
-             heading: NZ,
-             blocks: []
-           });
-           continue
+ 
+         function Kh(hh, bh, Vh, kh) {
+           const Zh = Object.create(null);
+ 
+           function Rh() {
+             if (!Lh.keywords) return void dh.addText(Ih);
+             let hh = 0;
+             Lh.keywordPatternRe.lastIndex = 0;
+             let bh = Lh.keywordPatternRe.exec(Ih),
+               Bh = "";
+             for (; bh;) {
+               Bh += Ih.substring(hh, bh.index);
+               const Vh = Ch.case_insensitive ? bh[0].toLowerCase() : bh[0],
+                 kh = (xh = Vh, Lh.keywords[xh]);
+               if (kh) {
+                 const [hh, xh] = kh;
+ ... (182 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L297-L304` → after: `L797-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L797-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L797-L874) · [Before (L297-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L297-L304)

```diff
-         const ZZ = GZ.at(-1);
-         ZZ ? ZZ.blocks.push(NZ) : sZ.push(NZ)
-       }
-       const rZ = ZZ => {
-         for (;
-           "rule" === (null === (fZ = ZZ.at(-1)) || void 0 === fZ ? void 0 : fZ.kind);) {
-           var fZ;
-           ZZ.pop()
+ 
+         function mh(hh, bh) {
+           bh = bh || nh.languages || Object.keys(xh);
+           const Bh = function(hh) {
+               const bh = {
+                 value: vb(hh),
+                 illegal: !1,
+                 relevance: 0,
+                 _top: Zh,
+                 _emitter: new nh.__emitter(nh)
+               };
+               return bh._emitter.addText(hh), bh
+             }(hh),
+             Vh = bh.filter(ih).filter(Qh).map((bh => Kh(bh, hh, !1)));
+           Vh.unshift(Bh);
+           const kh = Vh.sort(((hh, bh) => {
+ ... (62 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L307-L308` → after: `L1189-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1189-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L1189-L1217) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L307-L308)

```diff
-       rZ(sZ);
-       for (const NZ of GZ) rZ(NZ.blocks);
+       var Nh;
+       const gh = {
+           wW: bh.concat(/\./, bh.lookahead(bh.concat(Bh, /(?![0-9A-Za-z$_(])/))),
+           end: Bh,
+           excludeBegin: !0,
+           keywords: "prototype",
+           className: "property",
+           relevance: 0
+         },
+         Fh = {
+           match: [/get|set/, /\s+/, Bh, /(?=\()/],
+           className: {
+             1: "keyword",
+             3: "title.function"
+           },
+           contains: [{
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L310-L312` → after: `L1219-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1219-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L1219-L1322) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L310-L312)

```diff
-         title: aZ,
-         intro: sZ,
-         sections: GZ
+         name: "JavaScript",
+         aliases: ["js", "jsx", "mjs", "cjs"],
+         keywords: Hh,
+         exports: {
+           PARAMS_CONTAINS: ph,
+           CLASS_REFERENCE: Jh
+         },
+         illegal: /#(?![$_A-z])/,
+         contains: [hh.SHEBANG({
+           label: "shebang",
+           binary: "node",
+           relevance: 5
+         }), {
+           label: "use_strict",
+           className: "meta",
+           relevance: 10,
+ ... (88 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L317-L327` → after: `L1340-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1340-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L1340-L1669) · [Before (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L317-L327)

```diff
-       return [{
-         heading: null,
-         blocks: ZZ.intro
-       }, ...ZZ.sections.map((ZZ => ({
-         heading: ZZ.heading,
-         blocks: ZZ.blocks
-       })))]
-     }
- 
-     function qZ(ZZ) {
-       return ZZ.flatMap((ZZ => "code" === ZZ.kind ? [ZZ] : "quote" === ZZ.kind ? qZ(ZZ.blocks) : []))
+       const bh = hh.regex,
+         Bh = xh,
+         oh = "<>",
+         Wh = "</>",
+         Th = {
+           wW: /<[A-Za-z0-9\\._:-]+/,
+           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
+           isTrulyOpeningTag: (hh, bh) => {
+             const Bh = hh[0].length + hh.index,
+               xh = hh.input[Bh];
+             if ("<" === xh || "," === xh) return void bh.ignoreMatch();
+             let Vh;
+             ">" === xh && (((hh, bh) => {
+               let {
+                 after: Bh
+               } = bh;
+ ... (314 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L331-L349` → after: `L1673-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L1673-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/115.js#L1673-L1723) · [Before (L331-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/115.js#L331-L349)

```diff
-       switch (ZZ.kind) {
-         case "heading":
-         case "paragraph":
-           return ZZ.text;
-         case "code":
-           return ZZ.code;
-         case "table":
-           return [ZZ.header, ...ZZ.rows].map((ZZ => ZZ.join(" "))).join(" ");
-         case "list": {
-           const fZ = ZZ => ZZ.map((ZZ => `${ZZ.text} ${fZ(ZZ.children)}`)).join(" ");
-           return fZ(ZZ.items)
-         }
-         case "quote":
-           return ZZ.blocks.map(zZ).join(" ");
-         case "image":
-           return ZZ.alt;
- ... (3 more removed lines; see GitHub link above)
+       const bh = hh.regex,
+         Bh = oh(hh),
+         Oh = xh,
+         vh = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
+         Zh = {
+           wW: [/namespace/, /\s+/, hh.IDENT_RE],
+           beginScope: {
+             1: "keyword",
+             3: "title.class"
+           }
+         },
+         Wh = {
+           beginKeywords: "interface",
+           end: /\{/,
+           excludeEnd: !0,
+           keywords: {
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L5` → after: `L4-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/116.js#L4-L350) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/116.js#L4-L5)

```diff
-   8321: ZZ => {
-     ZZ.exports = '# Block Names (1641 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   8318: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => th
+     });
+     const xh = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       Vh = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       kh = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       Oh = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       vh = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       Zh = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var Rh = Bh(8320),
+       nh = Bh(8327);
+     const oh = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       Wh = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+ 
+     function Th(hh) {
+ ... (331 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/117.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/117.js#L4-L5)

```diff
-   8323: ZZ => {
-     ZZ.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   8320: hh => {
+     hh.exports = '# Block Names (1641 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/118.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/118.js#L2)

```diff
- export const ids = [118, 149];
+ export const ids = [118];
```

#### 2. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L32568` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/118.js#L4-L9) · [Before (L4-L32568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/118.js#L4-L32568)

```diff
-     10149: (ZZ, fZ, QZ) => {
-       QZ.d(fZ, {
-         d: () => oZ
-       });
-       var aZ = QZ(74),
-         sZ = QZ(1909),
-         GZ = QZ(1957),
-         pZ = QZ(3040),
-         yZ = QZ(1422),
-         rZ = QZ(1923),
-         NZ = QZ(1794),
-         gZ = QZ(1829),
-         IZ = QZ(1360),
-         CZ = QZ.n(IZ),
-         KZ = QZ(10141),
-         vZ = QZ(1395);
- ... (32549 more removed lines; see GitHub link above)
+   8327: hh => {
+     hh.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const hh in modules) Object.freeze(modules[hh]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/119.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [119];
+ export const ids = [119, 150];
```

#### 2. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4-L4702` → after: `L4-L32636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4-L32636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/119.js#L4-L32636) · [Before (L4-L4702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/119.js#L4-L4702)

```diff
-   8347: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => aZ
-     });
-     const aZ = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
- ... (4683 more removed lines; see GitHub link above)
+     10168: (hh, bh, Bh) => {
+       Bh.d(bh, {
+         c: () => mh
+       });
+       var xh = Bh(52),
+         Vh = Bh(1924),
+         kh = Bh(1965),
+         Oh = Bh(3026),
+         vh = Bh(1388),
+         Zh = Bh(1937),
+         Rh = Bh(1815),
+         nh = Bh(1835),
+         oh = Bh(1326),
+         Wh = Bh.n(oh),
+         Th = Bh(10163),
+         Hh = Bh(1364);
+ ... (32617 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L120-L754` → after: `L5-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/120.js#L5-L6) · [Before (L120-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/120.js#L120-L754)

```diff
-     QZ.d(fZ, {
-       d: () => hZ,
-       c: () => zZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1900),
-       GZ = QZ(2593),
-       pZ = QZ(8356),
-       yZ = QZ(1395);
-     const rZ = (0, aZ.memo)((function(ZZ) {
-       let {
-         initialParameters: fZ
-       } = ZZ;
-       const QZ = (0, aZ.useRef)(null),
-         sZ = (0, aZ.useRef)(null),
-         rZ = (0, aZ.useRef)(0),
- ... (619 more removed lines; see GitHub link above)
+     Bh.r(bh), Bh.d(bh, {
+       default: () => xh
```

#### 2. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L756-L1284` → after: `L8-L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8-L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/120.js#L8-L4700) · [Before (L756-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/120.js#L756-L1284)

```diff
-     var aZ = QZ(1732),
-       sZ = QZ(23);
-     var GZ = QZ(167);
-     var pZ = QZ(472);
-     var yZ = QZ(4543),
-       rZ = QZ(8367),
-       NZ = QZ(8389),
-       gZ = QZ(8169);
-     class IZ {
-       constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         this.id = ZZ, this.type = fZ, this.parameters = QZ, this.tearDownNotification = aZ, this.onDonePromise = sZ, this.resolveRequest = GZ
-       }
-     }
-     const CZ = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
-     class KZ {
-       constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
- ... (513 more removed lines; see GitHub link above)
+     const xh = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4677 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L4)

```diff
-   8383: (ZZ, fZ, QZ) => {
+   8437: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6-L110` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L6-L7) · [Before (L6-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L6-L110)

```diff
-       $: () => jZ,
-       $c: () => aZ.Hb,
-       Ab: () => aZ.$,
-       Ad: () => aZ.pc,
-       B: () => uZ,
-       Bb: () => IZ,
-       Be: () => HZ,
-       Cc: () => aZ.vb,
-       Cd: () => aZ.uc,
-       D: () => Cf,
-       Dd: () => aZ.vc,
-       E: () => SZ,
-       Ee: () => iZ,
-       Fb: () => oZ,
-       Fc: () => dZ,
-       H: () => AZ,
- ... (89 more removed lines; see GitHub link above)
+       e: () => fh,
+       i: () => Xh
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L112-L116` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L9-L19) · [Before (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L112-L116)

```diff
-     var aZ = QZ(8385),
-       sZ = QZ(4543);
-     const GZ = Math.round(1e3 / aZ.Kc),
-       pZ = 4,
-       yZ = 2;
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(52),
+       Oh = Bh(1467),
+       vh = Bh(8443),
+       Zh = Bh(2601),
+       Rh = Bh(4869),
+       nh = Bh(8451),
+       oh = Bh(1364);
+     const Wh = new WeakMap;
+     let Th = 0;
```

#### 4. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L118-L119` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L21-L23) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L118-L119)

```diff
-     function rZ() {
-       return crypto.getRandomValues(new Uint32Array(yZ))
+     function Hh(hh) {
+       let bh = Wh.get(hh);
+       return void 0 === bh && (bh = Th++, Wh.set(hh, bh)), bh
```

#### 5. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L142` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L27-L40) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L142)

```diff
-       return (ZZ.nametagsHidden ? bZ.NametagsHidden : 0) | (ZZ.crouchToggle ? bZ.CrouchToggle : 0) | (ZZ.bhopDisabled ? bZ.BhopDisabled : 0) | (ZZ.disableBobbing ? bZ.DisableBobbing : 0) | (ZZ.ezTowering ? bZ.EzTowering | bZ.EzTowerJump : 0) | (ZZ.ezBridging ? bZ.EzBridging : 0)  … [truncated]
+       let {
+         piece: bh
+       } = hh;
+       return "space" === bh.kind ? (0, oh.jsx)(oh.Fragment, {
+         children: bh.text
+       }) : (0, oh.jsx)("span", {
+         className: "DialogueWord",
+         style: {
+           "--word-delay": `${bh.delayMs}ms`
+         },
+         children: (0, oh.jsx)(vh.d, {
+           text: "icon" === bh.kind ? `[[${bh.icon}]]` : bh.text
+         })
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L181-L186` → after: `L44-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L44-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L44-L116) · [Before (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L181-L186)

```diff
-       const fZ = {
-         off: 0,
-         lit: KZ.CellLight,
-         all: KZ.CellLight | KZ.CellLightUnlit
-       } [ZZ.cellLight];
-       return (ZZ.showFog ? KZ.ShowFog : 0) | (ZZ.lighting ? KZ.Lighting : 0) | (ZZ.chunkFade ? KZ.ChunkFade : 0) | fZ
+       let {
+         display: bh
+       } = hh;
+       const {
+         selectedLanguage: Bh
+       } = (0, Oh.D)(), xh = (0, kh.useMemo)((() => (0, nh.d)((0, nh.e)(bh).plan.pieces)), [bh, Bh.code]);
+       return (0, oh.jsxs)("div", {
+         className: Vh()("Dialogue", {
+           DialogueAnimateIn: !1 !== bh.animateIn
+         }),
+         children: [bh.speakerName && (0, oh.jsx)(Zh.c, {
+           text: bh.speakerName,
+           className: "DialogueSpeaker"
+         }), (0, oh.jsx)("p", {
+           className: "DialogueLine",
+           children: xh.map(((hh, bh) => 1 === hh.length && "space" === hh[0].kind ? hh[0].text : (0, oh.jsx)("span", {
+ ... (57 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L189-L216` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L560-L561) · [Before (L189-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L189-L216)

```diff
-         ResetFirst: 1,
-         AdStart: 2,
-         PreventMovement: 4,
-         AdEnd: 8,
-         PayloadMaxBytes: 1 << 20
-       },
-       bZ = {
-         NametagsHidden: 1,
-         CrouchToggle: 2,
-         BhopDisabled: 4,
-         DisableBobbing: 8,
-         EzTowering: 16,
-         EzBridging: 32,
-         ShowChunkBorders: 64,
-         TouchWalk: 128,
-         EdgeGuard: 256,
- ... (12 more removed lines; see GitHub link above)
+         getState: () => kh.d.getCurrentState(),
+         onFrame: Vh.yb
```

#### 8. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L218-L222` → after: `L563-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L563-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L563-L583) · [Before (L218-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L218-L222)

```diff
-       SZ = {
-         Add: 1,
-         Clear: 2
-       },
-       LZ = 1,
+       vh = (0, xh.createContext)(Oh);
+ 
+     function Zh() {
+       return (0, xh.useContext)(vh)
+     }
+   },
+   8451: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Nh,
+       e: () => ah
+     });
+     var xh = Bh(8454),
+       Vh = Bh(429);
+     const kh = 120,
+       Oh = 260,
+       vh = 1.15,
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L224-L231` → after: `L585-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L585-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L585-L593) · [Before (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L224-L231)

```diff
-       MZ = 16777215,
-       XZ = 4,
-       dZ = {
-         Resume: 1
-       },
-       EZ = {
-         Held: 1
-       };
+       Hh = "[\"')\\]\u300d\u300f\uff09]*",
+       th = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Hh}$`),
+       fh = new RegExp(`[?\uff1f]${Hh}$`),
+       Xh = new RegExp(`[!\uff01]${Hh}$`),
+       Kh = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+       mh = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
+       wh = new RegExp(`[${mh}]`),
+       lh = new RegExp(`[${mh}]|[^${mh}]+`, "g"),
+       Ch = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;
```

#### 10. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L233-L234` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L595-L598) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L233-L234)

```diff
-     function tZ(ZZ, fZ) {
-       return (ZZ | fZ << 8) >>> 0
+     function ih(hh) {
+       let bh = 2166136261;
+       for (let Bh = 0; Bh < hh.length; Bh++) bh ^= hh.charCodeAt(Bh), bh = Math.imul(bh, 16777619);
+       return (bh >>> 0) / 4294967295 * 2 - 1
```

#### 11. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L238` → after: `L602-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L602-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L602-L615) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L238)

```diff
-       return 255 & ZZ
+       var bh;
+       if (wh.test(hh)) return 1;
+       const Bh = hh.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         xh = Bh.replace(/[^0-9]/g, "");
+       if (xh.length > 0 && !/\p{L}/u.test(Bh)) return Math.min(xh.length, 4);
+       const Vh = null !== (bh = Bh.match(Ch)) && void 0 !== bh ? bh : [];
+       if (0 === Vh.length) {
+         var kh, Oh;
+         const hh = null !== (kh = null === (Oh = Bh.match(/\p{L}/gu)) || void 0 === Oh ? void 0 : Oh.length) && void 0 !== kh ? kh : 0;
+         return 0 === hh ? 0 : Math.min(Math.max(1, Math.round(hh / 2.5)), Th)
+       }
+       const vh = Bh.replace(/[^\p{L}]/gu, ""),
+         Zh = Vh.length > 1 && "e" === Vh.at(-1) && vh.endsWith("e") && !vh.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(hh.replace(/[^\p{L}]/gu, ""));
+       return Math.min(Vh.length - (Zh ? 1 : 0), Th)
```

#### 12. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L242` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L619) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L242)

```diff
-       return ZZ >>> 8
+       return hh.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 13. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L246` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L623-L624) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L246)

```diff
-       return ZZ + 3 & -4
+       const bh = hh.replace(/[^\p{L}]/gu, "");
+       return bh.length >= 2 && bh === bh.toUpperCase() && bh !== bh.toLowerCase()
```

#### 14. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L248-L279` → after: `L626-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L626-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L626-L724) · [Before (L248-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L248-L279)

```diff
-     const UZ = 16777216,
-       kZ = 20;
-     const VZ = 8,
-       DZ = 8,
-       YZ = 16777216,
-       OZ = {
-         JobResult: 1,
-         WorkerStarted: 2,
-         WorkerLost: 3,
-         WorldgenResult: 4,
-         WorldgenStarted: 5,
-         WorldgenLost: 6
-       },
-       FZ = {
-         Ok: 0,
-         Refused: 1,
- ... (16 more removed lines; see GitHub link above)
+ 
+     function ph(hh, bh) {
+       var Bh;
+       const Th = bh && (0, xh.j)(bh),
+         Hh = null !== (Bh = null === Th || void 0 === Th ? void 0 : Th.syllableMs) && void 0 !== Bh ? Bh : xh.e,
+         mh = function(hh) {
+           const bh = [];
+           for (const xh of (0, Vh.Hc)(hh))
+             if ("string" === typeof xh)
+               for (const hh of xh.split(/(\s+)/)) {
+                 if ("" === hh) continue;
+                 if (/^\s+$/.test(hh)) {
+                   bh.push({
+                     kind: "space",
+                     text: hh
+                   });
+ ... (83 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L282` → after: `L727-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L727-L729) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L282)

```diff
-       return ZZ === mZ.WorldgenSeed || ZZ === mZ.Generate
+       if ("string" === typeof hh) return hh;
+       const bh = Ih.f.get().getCurrentLanguageCode();
+       return (0, dh.u)(bh, hh.translationKey, (0, dh.t)(hh.params, Jh.e.shown))
```

#### 16. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L284-L346` → after: `L731-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L731-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L731-L845) · [Before (L284-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L284-L346)

```diff
-     const xZ = 4,
-       wZ = 99,
-       jZ = {
-         PAIRS_MAX: 16,
-         FIXED_WORDS: 2,
-         PAIR_WORDS: 2,
-         WORDS_MAX: 34
-       },
-       BZ = {
-         BYTES: 12,
-         WEBGPU: 1,
-         GL: 2,
-         WEBGPU_LOSSES_MAX: 2,
-         LOST: 0,
-         PIPELINE_FAILED: 1,
-         RESTORE_LOST: 2
- ... (47 more removed lines; see GitHub link above)
+ 
+     function ah(hh) {
+       const bh = void 0 === hh.voice ? null : (0, xh.l)(hh.voice),
+         Bh = bh && (0, xh.j)(bh);
+       return {
+         plan: ph(Sh(hh.line), Bh),
+         synth: Bh
+       }
+     }
+ 
+     function Nh(hh) {
+       const bh = [];
+       let Bh = [];
+       for (const [Vh, kh] of hh.entries()) {
+         var xh;
+         "space" === kh.kind && (" " !== kh.text || "icon" !== (null === (xh = hh[Vh + 1]) || void 0 === xh ? void 0 : xh.kind)) ? (Bh.length > 0 && bh.push(Bh), bh.push([kh]), Bh = []) : Bh.push(kh)
+ ... (99 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L348-L352` → after: `L847-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L847-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L847-L878) · [Before (L348-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L348-L352)

```diff
-       vf = {
-         BYTES: 16,
-         STRING_TYPE_BYTES: 24,
-         STRING_TYPE: 65535,
-         ERROR: 65534
+       timedClick: class {
+         constructor(hh, bh, Bh) {
+           var xh;
+           this.resolveRequest = bh, this.tearDownNotification = Bh, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = hh, this.timeWindowMs = null !== (xh = this.parameters.FV) && void … [truncated]
+         }
+         handleMouseInput(hh) {
+           if (!hh || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(hh) {
+           this.isCompleted = !0, this.resolveRequest(hh)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L354-L358` → after: `L880-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L880-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L880-L941) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L354-L358)

```diff
-       uf = {
-         None: 0,
-         Bytes: 1,
-         Msgpack: 2,
-         MsgpackBin: 3
+       gravityBar: class {
+         constructor(hh, bh, Bh) {
+           var xh;
+           this.resolveRequest = bh, this.tearDownNotification = Bh, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const Vh = hh;
+           this.parameters = {
+             ...Vh,
+             cV: kh.e.clamp(Vh.cV, .05, 1)
+           }, this.progress = null !== (xh = Vh.IV) && void 0 !== xh ? xh : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(hh) {
+           this.isMouseDown = hh
+         }
+         handleTick(hh) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(hh))
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L360-L368` → after: `L943-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L943-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L943-L989) · [Before (L360-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L360-L368)

```diff
-       qf = 12,
-       zf = {
-         Activated: 1,
-         Error: 2,
-         Left: 3,
-         Closed: 4,
-         Held: 5,
-         Resumed: 6,
-         ResumeRefused: 7
+       precisionBar: class {
+         constructor(hh, bh, Bh) {
+           var xh, Vh, Oh, vh, Zh;
+           this.resolveRequest = bh, this.tearDownNotification = Bh, this.startTime = void 0, this.speed = void 0, this.rV = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const Rh = hh;
+           this.parameters = {
+             ...Rh,
+             speed: null !== (xh = Rh.speed) && void 0 !== xh ? xh : .5,
+             rV: kh.e.clamp(Rh.rV, .05, 1),
+             label: null !== (Vh = Rh.label) && void 0 !== Vh ? Vh : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (Oh = Rh.icon) && void 0 !== Oh ? Oh : null,
+             scale: null !== (vh = Rh.scale) && void 0 !== vh ? vh : 1,
+             rotation: null !== (Zh = Rh.rotation) && void 0 !== Zh ? Zh : 0
+           }, this.speed = this.parameters.speed, this.rV = this.parameters.rV, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L370` → after: `L991-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L991-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L991-L1034) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L370)

```diff
-       hf = 67108864;
+       rhythmClick: class {
+         constructor(hh, bh, Bh) {
+           this.resolveRequest = bh, this.tearDownNotification = Bh, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = hh, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(hh) {
+           if (!hh || this.isCompleted) return;
+           const bh = this.getOuterCircleProgress();
+           if (bh <= this.parameters.uV && bh >= -this.parameters.uV) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.MV) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, Oh.K)(this.parameters.hk) && this.misses > this.parameters.hk ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (28 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L372-L375` → after: `L1036-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1036-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L1036-L1041) · [Before (L372-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L372-L375)

```diff
-     function of(ZZ) {
-       for (const [fZ, QZ] of Object.entries(aZ.H))
-         if (QZ === ZZ) return fZ;
-       return `Unknown${ZZ}`
+     function Kh() {
+       (0, nh.e)(vh.z.Qte, fh ? vh.z.Qte : 0), fh ? Vh.i.OW("qteStateUpdated", fh.getState()) : Vh.i.OW("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L377-L388` → after: `L1043-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1043-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L1043-L1100) · [Before (L377-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L377-L388)

```diff
- 
-     function nf(ZZ) {
-       return {
-         status: ZZ[aZ.fb.Status],
-         lastError: ZZ[aZ.fb.LastError],
-         lastErrorDetail: ZZ[aZ.fb.LastErrorDetail],
-         errorCount: ZZ[aZ.fb.ErrorCount],
-         frameIndex: ZZ[aZ.fb.FrameIndex],
-         tickIndex: ZZ[aZ.fb.TickIndex],
-         renderPending: ZZ[aZ.fb.RenderPending],
-         firstView: ZZ[aZ.fb.FirstView],
-         chunksCancelled: ZZ[aZ.fb.ChunksCancelled]
+     class mh {
+       constructor(hh, bh) {
+         this.resultPromise = hh, this.tearDownQTE = bh
+       }
+       static create(hh, bh, Bh) {
+         const xh = Promise.race([hh, bh]);
+         return new mh(xh, Bh)
+       }
+       async getResult() {
+         return await this.resultPromise
+       }
+     }
+     class wh {
+       static queueQTE(hh, bh, Bh) {
+         let xh, Vh;
+         const kh = new Promise((hh => {
+ ... (42 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L392` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L1104) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L392)

```diff
-   8376: (ZZ, fZ, QZ) => {
+   8454: (hh, bh, Bh) => {
```

#### 24. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L394-L396` → after: `L1106-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1106-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L1106-L1110) · [Before (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L394-L396)

```diff
-       b: () => pZ,
-       d: () => GZ,
-       f: () => sZ
+       e: () => Vh,
+       h: () => xh,
+       i: () => kh,
+       j: () => Zh,
+       l: () => Oh
```

#### 25. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L398` → after: `L1112-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1112-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L1112-L1251) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L398)

```diff
-     var aZ = QZ(8383);
+     const xh = ["sine", "triangle", "square", "sawtooth"],
+       Vh = 55,
+       kh = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+ ... (124 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L401` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L1254) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L401)

```diff
-       return "none" !== ZZ
+       return "string" !== typeof hh ? hh : Object.hasOwn(kh, hh) ? kh[hh] : null
```

#### 27. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L404-L413` → after: `L1257-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L1257-L1258) · [Before (L404-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L404-L413)

```diff
-     function GZ(ZZ, fZ) {
-       if (!ZZ) return "none";
-       switch (fZ) {
-         case aZ.Ab.Drawn:
-           return "drawn";
-         case aZ.Ab.Paced:
-           return "paced";
-         default:
-           return "skipped"
-       }
+     function vh(hh, bh, Bh) {
+       return Math.min(Bh, Math.max(bh, hh))
```

#### 28. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L417` → after: `L1262-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1262-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/121.js#L1262-L1283) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/121.js#L417)

```diff
-       return "drawn" === ZZ
+       const bh = vh(hh.durationMs, 10, 500),
+         Bh = vh(hh.attackMs, 0, bh),
+         {
+           intonation: Vh
+         } = hh;
+       return {
+         waveform: xh.includes(hh.waveform) ? hh.waveform : "sine",
+         pitchHz: vh(hh.pitchHz, 20, 4e3),
+         glideSemitones: vh(hh.glideSemitones, -24, 24),
+         durationMs: bh,
+         attackMs: Bh,
+         releaseMs: vh(hh.releaseMs, 0, bh - Bh),
+         lowpassHz: null === hh.lowpassHz ? null : vh(hh.lowpassHz, 20, 2e4),
+         volume: vh(hh.volume, 0, 2),
+         intonation: {
+           variationSemitones: vh(Vh.variationSemitones, 0, 6),
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L4)

```diff
-   8385: (ZZ, fZ, QZ) => {
+   8389: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L8` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L7-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L8)

```diff
-       Ab: () => SZ,
+       $c: () => Hb,
+       Ac: () => wh,
+       Ad: () => ph,
+       Bb: () => xh.Z,
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L12-L14` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L15-L24) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L12-L14)

```diff
-       Dc: () => kZ,
-       Eb: () => YZ,
-       F: () => dZ,
+       Cd: () => xh.Cc,
+       Ce: () => sh,
+       D: () => xh.y,
+       Ec: () => Vh.n,
+       Ed: () => xh.Ec,
+       Ee: () => wb,
+       Fd: () => bb,
+       Gb: () => Zb,
+       Gc: () => Kh,
+       Ge: () => Hh,
```

#### 4. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16-L17` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L26) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L16-L17)

```diff
-       Hb: () => FZ,
-       Hc: () => Gf,
+       Hd: () => xh.Ic,
```

#### 5. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L19-L23` → after: `L28-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L28-L36) · [Before (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L19-L23)

```diff
-       Kb: () => OZ,
-       Kc: () => sZ,
-       L: () => vZ,
-       Nb: () => RZ,
-       Nc: () => Nf,
+       Id: () => kh,
+       J: () => Ih,
+       Jc: () => Ob,
+       Kb: () => xh._,
+       M: () => Oh,
+       Md: () => Xh,
+       Nc: () => xh.Cb,
+       Nd: () => ob,
+       Ob: () => Gh,
```

#### 6. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25-L27` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L38-L43) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L25-L27)

```diff
-       Qb: () => sf,
-       R: () => pf,
-       Sb: () => Qf,
+       Pb: () => Bb,
+       Qc: () => xh.Eb,
+       Rb: () => Mh,
+       Rc: () => xh.Ib,
+       Rd: () => ch,
+       T: () => Xb,
```

#### 7. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L29` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L45-L47) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L29)

```diff
-       W: () => HZ,
+       Ub: () => xh.cb,
+       Vc: () => xh.Kb,
+       Vd: () => jh,
```

#### 8. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31-L33` → after: `L49-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L49-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L49-L58) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L31-L33)

```diff
-       Y: () => iZ,
-       Yb: () => mZ,
-       _: () => pZ,
+       Wd: () => zh,
+       X: () => xh.G,
+       Xb: () => kb,
+       Xc: () => xh.Lb,
+       Yd: () => yh,
+       Z: () => Rh,
+       Zc: () => xh.Ub,
+       _b: () => xh.eb,
+       _c: () => Kb,
+       ab: () => xh.J,
```

#### 9. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L35-L44` → after: `L60-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L60-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L60-L76) · [Before (L35-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L35-L44)

```diff
-       d: () => AZ,
-       dc: () => lZ,
-       e: () => bZ,
-       f: () => JZ,
-       fb: () => GZ,
-       g: () => cZ,
-       gc: () => LZ,
-       h: () => oZ,
-       hb: () => EZ,
-       ic: () => eZ,
+       bc: () => xh.lb,
+       be: () => eh,
+       c: () => xh.d,
+       cd: () => vb,
+       ec: () => Vh.f,
+       ed: () => xh.Wb,
+       ee: () => rh,
+       f: () => xh.g,
+       fb: () => xh.K,
+       fd: () => xh.Zb,
+       g: () => xh.k,
+       gd: () => xh.bc,
+       hc: () => Qh,
+       i: () => xh.l,
+       id: () => uh,
+       ie: () => Ph,
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L46-L55` → after: `L78-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L78-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L78-L91) · [Before (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L46-L55)

```diff
-       l: () => nZ,
-       lb: () => gf,
-       mb: () => CZ,
-       mc: () => VZ,
-       nb: () => KZ,
-       o: () => uZ,
-       ob: () => IZ,
-       pc: () => xZ,
-       q: () => XZ,
-       rb: () => gZ,
+       lb: () => xh.R,
+       ld: () => xh.mc,
+       m: () => Vb,
+       me: () => nb,
+       ob: () => xh.V,
+       oc: () => Jh,
+       oe: () => mb,
+       p: () => fh,
+       pd: () => xh.nc,
+       qc: () => dh,
+       r: () => xh.n,
+       rb: () => xh.W,
+       rc: () => xh.pb,
+       re: () => lh,
```

#### 11. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L57-L61` → after: `L93-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L93-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L93-L97) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L57-L61)

```diff
-       sc: () => af,
-       t: () => MZ,
-       uc: () => jZ,
-       vb: () => tZ,
-       vc: () => Zf,
+       sd: () => xh.pc,
+       se: () => Uh,
+       tc: () => Sh,
+       te: () => Fh,
+       u: () => xh.o,
```

#### 12. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L65` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L106-L110) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L65)

```diff
-       z: () => hZ
+       yd: () => xh.yc,
+       ye: () => Nh,
+       z: () => Lh,
+       zb: () => xh.Y,
+       zd: () => Wh
```

#### 13. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L67-L232` → after: `L112-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L112-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L112-L124) · [Before (L67-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L67-L232)

```diff
-     const aZ = 38,
-       sZ = 33.333333333333336,
-       GZ = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (150 more removed lines; see GitHub link above)
+     var xh = Bh(8393),
+       Vh = Bh(4835);
+     const kh = Math.round(1e3 / xh.Ic),
+       Oh = 4,
+       vh = 2;
+ 
+     function Zh() {
+       return crypto.getRandomValues(new Uint32Array(vh))
+     }
+     const Rh = {
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
```

#### 14. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L235-L236` → after: `L127-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L127-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L127-L222) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L235-L236)

```diff
-       bZ = 524288,
-       AZ = 1048576,
+       oh = {
+         Draws: 1,
+         NetAll: 2,
+         StopForSends: 4
+       },
+       Wh = 3,
+       Th = {
+         ShowFog: 1,
+         Lighting: 2,
+         ChunkFade: 4,
+         CellLight: 8,
+         CellLightUnlit: 16
+       };
+ 
+     function Hh(hh) {
+       return (hh.nametagsHidden ? ih.NametagsHidden : 0) | (hh.crouchToggle ? ih.CrouchToggle : 0) | (hh.bhopDisabled ? ih.BhopDisabled : 0) | (hh.disableBobbing ? ih.DisableBobbing : 0) | (hh.ezTowering ? ih.EzTowering | ih.EzTowerJump : 0) | (hh.ezBridging ? ih.EzBridging : 0)  … [truncated]
+ ... (80 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L238-L361` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L224) · [Before (L238-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L238-L361)

```diff
-       SZ = 1,
-       LZ = {
-         Edit: 0,
-         Sent: 1,
-         Done: 2,
-         Failed: 3,
-         Shown: 4,
-         Replaced: 5,
-         Emptied: 6,
-         Stale: 7,
-         Audit: 8
-       },
-       eZ = {
-         Empty: 1,
-         OldGeneration: 2,
-         Waiting: 4,
- ... (108 more removed lines; see GitHub link above)
+       Ih = 16777215,
```

#### 16. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L364-L441` → after: `L326-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L326-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L326-L352) · [Before (L364-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L364-L441)

```diff
-       kZ = 65535,
-       VZ = {
-         Open: 1,
-         TooLarge: 2,
-         NothingStaged: 3,
-         NotPlayback: 4,
-         NotOpen: 5,
-         BadValue: 6,
-         Crop: 7,
-         NotLive: 8,
-         ModuleLoad: 9,
-         ModuleTrap: 10,
-         Port: 11
-       },
-       DZ = {
-         Busy: 0,
- ... (62 more removed lines; see GitHub link above)
+       Ob = 12,
+       vb = {
+         SessionBased: 1,
+         ReplayOffer: 2
+       },
+       Zb = 4,
+       Rb = 8,
+       nb = 8,
+       ob = {
+         HEAD_BYTES: 28,
+         UPDATE: 1,
+         REMOVE: 2
+       },
+       Wb = {
+         Crit: 1,
+         HitSelf: 2
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L445-L684` → after: `L356-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L356-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L356-L390) · [Before (L445-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L445-L684)

```diff
-         Paused: 1,
-         Playing: 2,
-         Cropping: 3,
-         Loading: 4
-       },
-       Qf = 2,
-       af = {
-         UiText: 0,
-         Environment: 6,
-         Hud: 12,
-         Count: 19
-       },
-       sf = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShi … [truncated]
-       Gf = {
-         SkyTable: 600,
-         SkyImagesReady: 601,
- ... (224 more removed lines; see GitHub link above)
+         Bytes: 1,
+         Msgpack: 2,
+         MsgpackBin: 3
+       },
+       fb = 12,
+       Xb = {
+         Activated: 1,
+         Error: 2,
+         Left: 3,
+         Closed: 4,
+         Held: 5,
+         Resumed: 6,
+         ResumeRefused: 7
+       },
+       Kb = 67108864;
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L686` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L392) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L686)

```diff
-   39726: (ZZ, fZ, QZ) => {
+   8387: (hh, bh, Bh) => {
```

#### 19. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L688-L690` → after: `L394-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L394-L396) · [Before (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L688-L690)

```diff
-       b: () => rZ,
-       c: () => NZ,
-       f: () => GZ
+       d: () => Oh,
+       h: () => kh,
+       k: () => Vh
```

#### 20. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L692-L734` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L398-L401) · [Before (L692-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L692-L734)

```diff
-     var aZ = QZ(116),
-       sZ = QZ(796);
- 
-     function GZ(ZZ, fZ, QZ) {
-       if ("webgpu" === ZZ) return QZ ? ((0, aZ.seedGpuVendor)(QZ), {
-         vendor: QZ,
-         renderer: ""
-       }) : null;
-       try {
-         const QZ = gZ(ZZ, fZ);
-         "webgl" === ZZ && QZ && (0, sZ.H)(QZ);
-         const GZ = null === QZ || void 0 === QZ ? void 0 : QZ.getExtension("WEBGL_debug_renderer_info");
-         if (QZ && GZ) {
-           const ZZ = String(QZ.getParameter(GZ.UNMASKED_VENDOR_WEBGL)),
-             fZ = String(QZ.getParameter(GZ.UNMASKED_RENDERER_WEBGL));
-           return (0, aZ.seedGpuVendor)(ZZ), (0, sZ.N)(ZZ, fZ), {
- ... (27 more removed lines; see GitHub link above)
+     var xh = Bh(8389);
+ 
+     function Vh(hh) {
+       return "none" !== hh
```

#### 21. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L738-L761` → after: `L405-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L405-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L405-L412) · [Before (L738-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L738-L761)

```diff
-       return "transferControlToOffscreen" in fZ ? "webgl" === ZZ ? fZ.getContext("webgl2") : fZ.getContext("webgl") : fZ.getContext("webgl2")
-     }
-   },
-   39740: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => NZ,
-       g: () => CZ,
-       j: () => IZ
-     });
-     var aZ = QZ(965),
-       sZ = QZ(6322),
-       GZ = QZ(116),
-       pZ = QZ(787),
-       yZ = QZ(1053);
-     const rZ = new Set;
- 
- ... (8 more removed lines; see GitHub link above)
+       if (!hh) return "none";
+       switch (bh) {
+         case xh.rb.Drawn:
+           return "drawn";
+         case xh.rb.Paced:
+           return "paced";
+         default:
+           return "skipped"
```

#### 22. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L763-L794` → after: `L414-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/122.js#L414-L417) · [Before (L763-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/122.js#L763-L794)

```diff
-       const QZ = (0, aZ.v)();
-       return null !== QZ && ZZ.has(QZ) ? ZZ => (0, aZ.t)((0, pZ.c)(ZZ).vendor, QZ) : "compat" === (0, sZ.c)() ? function(ZZ) {
-         if (null !== ZZ && sZ.b.has(ZZ)) return;
-         return fZ => {
-           const {
-             vendor: QZ,
-             architecture: yZ
-           } = (0, pZ.c)(fZ);
-           return null !== ZZ ? function(ZZ, fZ) {
-             return (0, aZ.t)(ZZ, fZ) || (0, aZ.h)(ZZ, "") === fZ
-           }(QZ, ZZ) : !gZ.has((0, GZ.normaliseGpuVendor)(QZ)) && !sZ.b.has((0, aZ.h)(QZ, yZ))
-         }
-       }(QZ) : void 0
-     }
-     const gZ = new Set(["arm", "powervr"]);
- 
- ... (16 more removed lines; see GitHub link above)
+     }
+ 
+     function Oh(hh) {
+       return "drawn" === hh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L4)

```diff
-   8385: (ZZ, fZ, QZ) => {
+   8393: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L7-L10` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L7) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L7-L10)

```diff
-       $b: () => wZ,
-       Ab: () => SZ,
-       Bc: () => UZ,
-       C: () => zZ,
+       B: () => Kh,
```

#### 3. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L12` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L9-L10) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L12)

```diff
-       Dc: () => kZ,
+       Cc: () => qh,
+       D: () => Xh,
```

#### 4. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L15-L16` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L14) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L15-L16)

```diff
-       H: () => yf,
-       Hb: () => FZ,
+       G: () => vb,
```

#### 5. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L20-L25` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L21-L26) · [Before (L20-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L20-L25)

```diff
-       Kc: () => sZ,
-       L: () => vZ,
-       Nb: () => RZ,
-       Nc: () => Nf,
-       P: () => PZ,
-       Qb: () => sf,
+       Lb: () => Ph,
+       M: () => Ob,
+       Mc: () => Rb,
+       N: () => fh,
+       Ob: () => Vb,
+       Q: () => Fh,
```

#### 6. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L27-L28` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L28-L30) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L27-L28)

```diff
-       Sb: () => Qf,
-       U: () => qZ,
+       Rb: () => Bb,
+       Ub: () => uh,
+       V: () => Oh,
```

#### 7. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L32` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L34-L35) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L32)

```diff
-       Yb: () => mZ,
+       Z: () => kh,
+       Zb: () => Mh,
```

#### 8. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L34` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L37-L38) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L34)

```diff
-       bb: () => aZ,
+       bc: () => Uh,
+       cb: () => Wh,
```

#### 9. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L36-L38` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L40-L41) · [Before (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L36-L38)

```diff
-       dc: () => lZ,
-       e: () => bZ,
-       f: () => JZ,
+       eb: () => Th,
+       ec: () => ph,
```

#### 10. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L45` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L45-L46) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L45)

```diff
-       kc: () => DZ,
+       jb: () => nh,
+       k: () => lh,
```

#### 11. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L50` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L50-L51) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L50)

```diff
-       nb: () => KZ,
+       n: () => mh,
+       nc: () => ch,
```

#### 12. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L52` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L53) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L52)

```diff
-       ob: () => IZ,
+       pb: () => Nh,
```

#### 13. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L59` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L57-L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L59)

```diff
-       uc: () => jZ,
+       tb: () => Rh,
+       tc: () => xb,
+       v: () => Ih,
```

#### 14. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L61-L65` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L61-L65) · [Before (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L61-L65)

```diff
-       vc: () => Zf,
-       w: () => rf,
-       wb: () => NZ,
-       yc: () => ff,
-       z: () => hZ
+       wc: () => Eh,
+       xc: () => hb,
+       y: () => Zb,
+       yb: () => Qh,
+       yc: () => bb
```

#### 15. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L67)

```diff
-     const aZ = 38,
+     const xh = 42,
```

#### 16. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L107` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L107-L111) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L107)

```diff
-         RenderEmitUs: 37
+         RenderEmitUs: 37,
+         UploadBytes: 38,
+         UploadImageBytes: 39,
+         UploadLargestImage: 40,
+         GrowthCopyBytes: 41
```

#### 17. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L146` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L150-L151) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L146)

```diff
-         JoinPreload: 64
+         JoinPreload: 64,
+         ProgramsAlone: 4096
```

#### 18. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L148` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L153) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L148)

```diff
-       CZ = 20,
+       Wh = 22,
```

#### 19. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L169` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L174-L176) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L169)

```diff
-         OldestRequestMs: 19
+         OldestRequestMs: 19,
+         ChunksWanted: 20,
+         JobsQueued: 21
```

#### 20. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L686` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L693) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L686)

```diff
-   44468: (ZZ, fZ, QZ) => {
+   39660: (hh, bh, Bh) => {
```

#### 21. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L688-L691` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L695-L697) · [Before (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L688-L691)

```diff
-       e: () => uZ,
-       f: () => oZ,
-       j: () => hZ,
-       k: () => qZ
+       b: () => Rh,
+       c: () => nh,
+       d: () => Oh
```

#### 22. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L693-L716` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L699-L701) · [Before (L693-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L693-L716)

```diff
-     var aZ = QZ(23),
-       sZ = QZ(44472),
-       GZ = QZ(42445),
-       pZ = QZ(44476),
-       yZ = QZ(44466),
-       rZ = QZ(44481),
-       NZ = QZ(44501);
- 
-     function gZ(ZZ) {
-       var fZ, QZ;
-       const aZ = (0, GZ.h)();
-       return aZ ? null === (fZ = (0, sZ.e)(aZ.api, ZZ[0], ZZ[1], ZZ[2])) || void 0 === fZ || null === (QZ = fZ.persisted) || void 0 === QZ ? void 0 : QZ.shared : void 0
-     }
- 
-     function IZ(ZZ) {
-       return `${ZZ[0]},${ZZ[1]},${ZZ[2]}`
- ... (8 more removed lines; see GitHub link above)
+     var xh = Bh(87),
+       Vh = Bh(777),
+       kh = Bh(6528);
```

#### 23. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L718-L729` → after: `L703-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L703-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L703-L718) · [Before (L718-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L718-L729)

```diff
-     function qZ(ZZ) {
-       const fZ = null !== KZ && KZ.key === IZ(ZZ.pos) ? KZ.type : null;
-       if (null === fZ) return ZZ;
-       let QZ = null;
-       if ("Iron" === fZ) {
-         const {
-           cachedPasskey: fZ,
-           ...aZ
-         } = zZ(ZZ.pos);
-         QZ = {
-           ty: null !== fZ && void 0 !== fZ ? fZ : [0, 0, 0, 0],
-           ...aZ
+     function Oh(hh, bh, Bh) {
+       if ("webgpu" === hh) return Bh ? ((0, xh.seedGpuVendor)(Bh), {
+         vendor: Bh,
+         renderer: ""
+       }) : null;
+       try {
+         const Bh = oh(hh, bh);
+         "webgl" === hh && Bh && (0, Vh.H)(Bh);
+         const Oh = null === Bh || void 0 === Bh ? void 0 : Bh.getExtension("WEBGL_debug_renderer_info");
+         if (Bh && Oh) {
+           const hh = String(Bh.getParameter(Oh.UNMASKED_VENDOR_WEBGL)),
+             bh = String(Bh.getParameter(Oh.UNMASKED_RENDERER_WEBGL));
+           return (0, xh.seedGpuVendor)(hh), (0, Vh.L)(hh, bh), (0, kh.o)(bh), {
+             vendor: hh,
+             renderer: bh
+           }
```

#### 24. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L731-L736` → after: `L720-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L720-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L720-L722) · [Before (L731-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L731-L736)

```diff
-       }
-       return {
-         ...ZZ,
-         type: fZ,
-         ironChest: QZ
-       }
+         Bh && (0, Vh.L)(String(Bh.getParameter(Bh.VENDOR)), String(Bh.getParameter(Bh.RENDERER)))
+       } catch {}
+       return (0, kh.x)(), null
```

#### 25. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L740-L841` → after: `L728-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L728-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L728-L734) · [Before (L740-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L740-L841)

```diff
-       const fZ = gZ(ZZ),
-         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.ownerDbId,
-         aZ = function(ZZ) {
-           var fZ;
-           let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gZ(ZZ);
-           const aZ = IZ(ZZ),
-             sZ = CZ.get(aZ);
-           return sZ ? sZ.lastOpened < (null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.passkeyLastUpdated) && void 0 !== fZ ? fZ : 0) ? (CZ.delete(aZ), null) : [...sZ.ty] : null
-         }(ZZ, fZ);
-       return void 0 === QZ ? {
-         cachedPasskey: aZ
-       } : {
-         ownerDbId: QZ,
-         cachedPasskey: aZ
-       }
-     }(0, NZ.n)(pZ.b, (ZZ => {
- ... (86 more removed lines; see GitHub link above)
+       const bh = [];
+       try {
+         const Bh = oh("webgl", hh);
+         if (Bh) {
+           const hh = Bh.getExtension("WEBGL_debug_renderer_info"),
+             xh = [Bh.VENDOR, Bh.RENDERER, ...hh ? [hh.UNMASKED_VENDOR_WEBGL, hh.UNMASKED_RENDERER_WEBGL] : []];
+           bh.push(...xh.map((hh => String(Bh.getParameter(hh)))))
```

#### 26. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L843-L858` → after: `L736-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L736-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L736-L738) · [Before (L843-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L843-L858)

```diff
-       }
-   },
-   44513: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => IZ,
-       e: () => pZ,
-       g: () => gZ
-     });
-     var aZ = QZ(44456),
-       sZ = QZ(8367),
-       GZ = QZ(42445);
- 
-     function pZ() {
-       var ZZ;
-       const fZ = null === (ZZ = (0, GZ.h)()) || void 0 === ZZ ? void 0 : ZZ.api.localId;
-       return void 0 === fZ || fZ === aZ.Uc ? null : String(fZ)
+       } catch {}
+       const Bh = bh.join(" ");
+       Zh = vh && /PowerVR|Imagination/.test(Bh) && Bh.includes("ANGLE"), Zh && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
```

#### 27. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L906-L920` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L745-L746) · [Before (L906-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L906-L920)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       return {
-         current: () => {
-           const QZ = (0, GZ.h)();
-           return null === QZ ? fZ : ZZ(QZ)()
-         },
-         watch: fZ => gZ((aZ => {
-           const sZ = ZZ(aZ);
-           let GZ = sZ();
-           return fZ(GZ), QZ((() => {
-             const ZZ = sZ();
-             ZZ !== GZ && (GZ = ZZ, fZ(ZZ))
-           }))
-         }))
-       }
+     function oh(hh, bh) {
+       return "transferControlToOffscreen" in bh ? "webgl" === hh ? bh.getContext("webgl2") : bh.getContext("webgl") : bh.getContext("webgl2")
```

#### 28. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L923` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L749) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L923)

```diff
-   44504: (ZZ, fZ, QZ) => {
+   39674: (hh, bh, Bh) => {
```

#### 29. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L925` → after: `L751-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L751-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L751-L753) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L925)

```diff
-       c: () => NZ
+       d: () => Rh,
+       h: () => Wh,
+       j: () => oh
```

#### 30. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L927-L929` → after: `L755-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L755-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L755-L760) · [Before (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L927-L929)

```diff
-     var aZ = QZ(42445),
-       sZ = QZ(44513),
-       GZ = QZ(44516);
+     var xh = Bh(933),
+       Vh = Bh(6377),
+       kh = Bh(87),
+       Oh = Bh(768),
+       vh = Bh(1020);
+     const Zh = new Set;
```

#### 31. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L932-L942` → after: `L763-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L763-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L763-L769) · [Before (L932-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L932-L942)

```diff
-       var ZZ, fZ;
-       return null !== (ZZ = null === (fZ = (0, aZ.h)()) || void 0 === fZ ? void 0 : fZ.itemBridgeSources) && void 0 !== ZZ ? ZZ : GZ.c
-     }
- 
-     function yZ(ZZ) {
-       return {
-         current: () => pZ().states[ZZ].current(),
-         watch: fZ => (0, sZ.g)((QZ => {
-           const aZ = QZ.itemBridgeSources.states[ZZ];
-           return fZ(aZ.current()), aZ.watch(fZ)
-         }))
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zh;
+       if (vh.e) return;
+       const bh = (0, kh.pageOperatingSystem)();
+       if ("android" !== bh && "windows" !== bh) return;
+       if ("windows" === bh) {
+         if ((0, vh.b)("webgl_default")) return;
+         return hh => "qualcomm" === (0, kh.normaliseGpuVendor)((0, Oh.e)(hh).vendor)
```

#### 32. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L944-L1161` → after: `L771-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L771-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L771-L781) · [Before (L944-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L944-L1161)

```diff
-     }
- 
-     function rZ(ZZ) {
-       return {
-         watch: fZ => (0, sZ.g)((QZ => QZ.itemBridgeSources.events[ZZ].watch(fZ)))
-       }
-     }
-     const NZ = {
-       states: {
-         inventory: yZ("inventory"),
-         hotbar: yZ("hotbar"),
-         crafting: yZ("crafting"),
-         heldItemAim: yZ("heldItemAim")
-       },
-       events: {
-         hotbarSlotRequested: rZ("hotbarSlotRequested"),
- ... (202 more removed lines; see GitHub link above)
+       const Bh = (0, xh.t)();
+       return null !== Bh && hh.has(Bh) ? hh => (0, xh.s)((0, Oh.e)(hh).vendor, Bh) : "compat" === (0, Vh.f)() ? function(hh) {
+         if (null !== hh && Vh.b.has(hh)) return;
+         return bh => {
+           const {
+             vendor: Bh,
+             architecture: vh
+           } = (0, Oh.e)(bh);
+           return null !== hh ? function(hh, bh) {
+             return (0, xh.s)(hh, bh) || (0, xh.m)(hh, "") === bh
+           }(Bh, hh) : !nh.has((0, kh.normaliseGpuVendor)(Bh)) && !Vh.b.has((0, xh.m)(Bh, vh))
```

#### 33. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1163-L1262` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L783) · [Before (L1163-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L1163-L1262)

```diff
-       },
-       SZ = {
-         enchantingOffer: uZ.c.queries.enchantingOffer
-       }
-   },
-   44472: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => NZ,
-       i: () => rZ,
-       l: () => yZ
-     });
-     var aZ = QZ(1573),
-       sZ = QZ(44456);
-     const GZ = new TextDecoder,
-       pZ = new TextEncoder;
- 
- ... (84 more removed lines; see GitHub link above)
+       }(Bh) : void 0
```

#### 34. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1264-L1268` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L785) · [Before (L1264-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L1264-L1268)

```diff
-     let sZ = null,
-       GZ = null,
-       pZ = null;
-     const yZ = [];
-     let rZ = null;
+     const nh = new Set(["arm", "powervr"]);
```

#### 35. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1271-L1283` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L788) · [Before (L1271-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L1271-L1283)

```diff
-       try {
-         ZZ(fZ)
-       } catch (QZ) {
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", QZ)
-       }
-     }
- 
-     function gZ() {
-       return rZ
-     }
- 
-     function IZ(ZZ) {
-       null === rZ ? yZ.push(ZZ) : NZ(ZZ, rZ)
+       return "override" === hh ? () => !0 : bh()
```

#### 36. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1285-L1295` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L790) · [Before (L1285-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L1285-L1295)

```diff
- 
-     function CZ(ZZ) {
-       return sZ ??= Promise.all([QZ.e(101), QZ.e(138), QZ.e(225), QZ.e(105), QZ.e(263), QZ.e(165), QZ.e(304), QZ.e(289), QZ.e(136), QZ.e(344), QZ.e(345), QZ.e(308), QZ.e(110), QZ.e(112), QZ.e(288), QZ.e(169), QZ.e(267), QZ.e(59), QZ.e(126), QZ.e(346), QZ.e(332), QZ.e(319), QZ.e(3 … [truncated]
-         fZ.loadAudio(ZZ), rZ = fZ;
-         for (const ZZ of yZ.splice(0)) NZ(ZZ, fZ);
-         return fZ
-       })).catch((ZZ => {
-         throw sZ = null, ZZ
-       })), sZ
-     }
-     async function KZ(ZZ, fZ) {
+     async function Wh() {
```

#### 37. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1297-L1298` → after: `L792-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L792-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L792-L799) · [Before (L1297-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L1297-L1298)

```diff
-         const QZ = await CZ(ZZ);
-         await QZ.loadClientGame(fZ)
+         const hh = Rh(),
+           bh = navigator.gpu;
+         if (void 0 === hh || void 0 === bh) return !1;
+         const Bh = await (0, Oh.o)(bh, {
+           seed: !1,
+           compatibility: hh
+         });
+         return "string" !== typeof Bh && Bh.compatibility && !(0, Oh.i)(Bh.adapter)
```

#### 38. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1300-L1307` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/123.js#L801) · [Before (L1300-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/123.js#L1300-L1307)

```diff
-         throw new aZ(QZ)
-       }
-     }
- 
-     function vZ(ZZ, fZ) {
-       GZ = {
-         running: ZZ,
-         shell: fZ
+         return console.error("WebGPU compatibility-mode adapter request failed.", hh), !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4-L374` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L4) · [Before (L4-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L4-L374)

```diff
-   42628: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => gZ,
-       f: () => yZ,
-       h: () => NZ,
-       i: () => rZ,
-       j: () => oZ
-     });
-     var aZ = QZ(475),
-       sZ = QZ(2341),
-       GZ = QZ(8385);
-     class pZ {
-       constructor(ZZ, fZ) {
-         this.width = ZZ, this.capacity = fZ, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ZZ * fZ)
-       }
-       push(ZZ) {
- ... (355 more removed lines; see GitHub link above)
+   8393: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L377-L380` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L7) · [Before (L377-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L377-L380)

```diff
-       $b: () => wZ,
-       Ab: () => SZ,
-       Bc: () => UZ,
-       C: () => zZ,
+       B: () => Kh,
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L382` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L9-L10) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L382)

```diff
-       Dc: () => kZ,
+       Cc: () => qh,
+       D: () => Xh,
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L385-L386` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L14) · [Before (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L385-L386)

```diff
-       H: () => yf,
-       Hb: () => FZ,
+       G: () => vb,
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L390-L395` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L21-L26) · [Before (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L390-L395)

```diff
-       Kc: () => sZ,
-       L: () => vZ,
-       Nb: () => RZ,
-       Nc: () => Nf,
-       P: () => PZ,
-       Qb: () => sf,
+       Lb: () => Ph,
+       M: () => Ob,
+       Mc: () => Rb,
+       N: () => fh,
+       Ob: () => Vb,
+       Q: () => Fh,
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L397-L398` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L28-L30) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L397-L398)

```diff
-       Sb: () => Qf,
-       U: () => qZ,
+       Rb: () => Bb,
+       Ub: () => uh,
+       V: () => Oh,
```

#### 7. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L402` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L34-L35) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L402)

```diff
-       Yb: () => mZ,
+       Z: () => kh,
+       Zb: () => Mh,
```

#### 8. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L404` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L37-L38) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L404)

```diff
-       bb: () => aZ,
+       bc: () => Uh,
+       cb: () => Wh,
```

#### 9. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L406-L408` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L40-L41) · [Before (L406-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L406-L408)

```diff
-       dc: () => lZ,
-       e: () => bZ,
-       f: () => JZ,
+       eb: () => Th,
+       ec: () => ph,
```

#### 10. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L415` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L45-L46) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L415)

```diff
-       kc: () => DZ,
+       jb: () => nh,
+       k: () => lh,
```

#### 11. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L420` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L50-L51) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L420)

```diff
-       nb: () => KZ,
+       n: () => mh,
+       nc: () => ch,
```

#### 12. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L422` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L53) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L422)

```diff
-       ob: () => IZ,
+       pb: () => Nh,
```

#### 13. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L429` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L57-L59) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L429)

```diff
-       uc: () => jZ,
+       tb: () => Rh,
+       tc: () => xb,
+       v: () => Ih,
```

#### 14. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L431-L435` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L61-L65) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L431-L435)

```diff
-       vc: () => Zf,
-       w: () => rf,
-       wb: () => NZ,
-       yc: () => ff,
-       z: () => hZ
+       wc: () => Eh,
+       xc: () => hb,
+       y: () => Zb,
+       yb: () => Qh,
+       yc: () => bb
```

#### 15. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L437` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L67) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L437)

```diff
-     const aZ = 38,
+     const xh = 42,
```

#### 16. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L477` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L107-L111) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L477)

```diff
-         RenderEmitUs: 37
+         RenderEmitUs: 37,
+         UploadBytes: 38,
+         UploadImageBytes: 39,
+         UploadLargestImage: 40,
+         GrowthCopyBytes: 41
```

#### 17. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L516` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L150-L151) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L516)

```diff
-         JoinPreload: 64
+         JoinPreload: 64,
+         ProgramsAlone: 4096
```

#### 18. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L518` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L153) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L518)

```diff
-       CZ = 20,
+       Wh = 22,
```

#### 19. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L539` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/124.js#L174-L176) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/124.js#L539)

```diff
-         OldestRequestMs: 19
+         OldestRequestMs: 19,
+         ChunksWanted: 20,
+         JobsQueued: 21
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/125.js#L4)

```diff
-   44601: (ZZ, fZ, QZ) => {
+   42588: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L7` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/125.js#L7-L10) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/125.js#L7)

```diff
-       e: () => pZ
+       e: () => vh,
+       f: () => Rh,
+       g: () => Zh,
+       k: () => mh
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L9-L10` → after: `L12-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L12-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/125.js#L12-L355) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/125.js#L9-L10)

```diff
-     var aZ = QZ(23);
-     let sZ = !1;
+     var xh = Bh(423),
+       Vh = Bh(2382),
+       kh = Bh(8393);
+     class Oh {
+       constructor(hh, bh) {
+         this.width = hh, this.capacity = bh, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(hh * bh)
+       }
+       push(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const Bh = this.data,
+           xh = this.next * this.width;
+         for (let Vh = 0; Vh < this.width; Vh++) Bh[xh + Vh] = hh[bh + Vh];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (328 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L13-L17` → after: `L358-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L358-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/125.js#L358-L371) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/125.js#L13-L17)

```diff
-       return sZ
-     }
- 
-     function pZ(ZZ) {
-       sZ !== ZZ && (sZ = ZZ, aZ.l.jI("replayViewer|videoExportChanged"))
+       var hh;
+       null === (hh = fh) || void 0 === hh || hh.endTake()
+     }
+     async function mh(hh) {
+       var bh;
+       null === (bh = fh) || void 0 === bh || bh.takeRecords();
+       const {
+         clientHintsRead: xh,
+         debugDeviceLines: Vh
+       } = await Bh.e(38).then((() => Bh(14175)));
+       await xh, Rh.k.save({
+         ...hh,
+         device: Vh()
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L20` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/125.js#L374) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/125.js#L20)

```diff
-   44638: (ZZ, fZ, QZ) => {
+   8393: (hh, bh, Bh) => {
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L22` → after: `L376-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L376-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/125.js#L376-L435) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/125.js#L22)

```diff
-       b: () => sZ
+       $: () => nb,
+       B: () => Kh,
+       Cb: () => jh,
+       Cc: () => qh,
+       D: () => Xh,
+       Eb: () => Gh,
+       Ec: () => zh,
+       F: () => Sh,
+       G: () => vb,
+       Hc: () => kb,
+       Ib: () => yh,
+       Ic: () => Vh,
+       J: () => Hh,
+       K: () => sh,
+       Kb: () => eh,
+       Lb: () => Ph,
+ ... (44 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L24-L293` → after: `L437-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L437-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/125.js#L437-L1061) · [Before (L24-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/125.js#L24-L293)

```diff
-     let aZ = null;
- 
-     function sZ() {
-       return aZ ??= QZ.e(77).then((() => QZ(55992))).then((ZZ => {
-         let {
-           TEXTURE_NAMES: fZ
-         } = ZZ;
-         return fZ
-       }), (ZZ => {
-         throw aZ = null, ZZ
-       })), aZ
-     }
-   },
-   10698: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => yZ,
- ... (254 more removed lines; see GitHub link above)
+     const xh = 42,
+       Vh = 33.333333333333336,
+       kh = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (609 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L4)

```diff
-   39872: (ZZ, fZ, QZ) => {
+   44536: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L7-L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L7) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L7-L8)

```diff
-       f: () => rZ,
-       i: () => yZ
+       e: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L10-L24` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L9-L10) · [Before (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L10-L24)

```diff
-     var aZ = QZ(155);
-     const sZ = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let GZ = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       pZ = sZ;
-     new Map, new Map, new Map;
- 
-     function yZ(ZZ) {
-       var fZ;
-       return null !== (fZ = (0, aZ.e)(GZ, ZZ)) && void 0 !== fZ ? fZ : null
-     }
- 
-     function rZ(ZZ) {
-       var fZ;
-       return null !== (fZ = (0, aZ.e)(pZ, ZZ)) && void 0 !== fZ ? fZ : null
-     }
+     var xh = Bh(23);
+     let Vh = !1;
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L26-L33` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L12-L13) · [Before (L26-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L26-L33)

```diff
-     function NZ(ZZ, fZ) {
-       const QZ = ZZ[fZ];
-       return void 0 === QZ || null === ("pet" === fZ ? yZ(QZ) : rZ(QZ)) ? null : QZ
-     }
-   },
-   42913: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ, QZ, aZ) {
-       return !(QZ && !ZZ.aimable) && (!fZ || ZZ.gun && "head" !== aZ)
+     function kh() {
+       return Vh
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L37` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L17) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L37)

```diff
-       return Math.max(.1 * ZZ, 1)
+       Vh !== hh && (Vh = hh, xh.i.OW("replayViewer|videoExportChanged"))
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L49` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L20) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L49)

```diff
-   42922: (ZZ, fZ, QZ) => {
+   44582: (hh, bh, Bh) => {
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L51-L52` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L22) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L51-L52)

```diff
-       d: () => yZ,
-       h: () => pZ
+       c: () => Vh
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L90` → after: `L27-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L27-L34) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L90)

```diff
-       return GZ
+       return xh ??= Bh.e(78).then((() => Bh(56121))).then((hh => {
+         let {
+           TEXTURE_NAMES: bh
+         } = hh;
+         return bh
+       }), (hh => {
+         throw xh = null, hh
+       })), xh
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L93` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L37) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L93)

```diff
-   39784: (ZZ, fZ, QZ) => {
+   10731: (hh, bh, Bh) => {
```

#### 10. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L95-L99` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L39-L41) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L95-L99)

```diff
-       b: () => GZ,
-       c: () => pZ,
-       f: () => rZ,
-       g: () => NZ,
-       h: () => yZ
+       d: () => vh,
+       h: () => kh,
+       k: () => Vh
```

#### 11. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L101-L104` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L43) · [Before (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L101-L104)

```diff
-     var aZ = QZ(116),
-       sZ = QZ(2341);
-     const GZ = ".bloxdreplay",
-       pZ = "application/octet-stream";
+     let xh = "/";
```

#### 12. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L106-L107` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L45-L46) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L106-L107)

```diff
-     function yZ() {
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${GZ}`
+     function Vh(hh) {
+       xh = hh
```

#### 13. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L111` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L50) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L111)

```diff
-       return !(0, aZ.isMobileApp)()
+       return xh
```

#### 14. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L113-L118` → after: `L52-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L52-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L52-L74) · [Before (L113-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L113-L118)

```diff
- 
-     function NZ(ZZ) {
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yZ();
-       return (0, sZ.c)(new Blob([ZZ], {
-         type: pZ
-       }), fZ), fZ
+     let Oh = !1;
+     async function vh(hh, bh) {
+       if (!Oh) {
+         Oh = !0;
+         try {
+           const [{
+             reloadBloxd: xh
+           }, {
+             NotificationProvider: Vh
+           }] = await Promise.all([Promise.resolve().then((() => Bh(2374))), Promise.resolve().then((() => Bh(1804)))]);
+           if (!hh || !0 === await Vh.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               tone: "destructive",
+               cancelText: "Cancel",
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L121` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L77) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L121)

```diff
-   39747: (ZZ, fZ, QZ) => {
+   42704: (hh, bh, Bh) => {
```

#### 16. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L124-L143` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L80-L82) · [Before (L124-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L124-L143)

```diff
-       f: () => sZ
-     });
-     var aZ = QZ(20);
- 
-     function sZ(ZZ, fZ) {
-       return ZZ && !fZ
-     }
- 
-     function GZ() {
-       return sZ(aZ.e.get("isTouchScreen"), aZ.e.get("clientEscMenuOptions").touchActionButtons)
-     }
-   },
-   13345: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => yZ,
-       i: () => gZ,
- ... (4 more removed lines; see GitHub link above)
+       d: () => nh,
+       f: () => Th,
+       i: () => oh
```

#### 17. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L145-L146` → after: `L84-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L84-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L84-L94) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L145-L146)

```diff
-     var aZ = QZ(23),
-       sZ = QZ(2671);
+     var xh = Bh(133),
+       Vh = Bh(1088),
+       kh = Bh(1194),
+       Oh = Bh(34);
+     const vh = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       Zh = "playSessionGameNameWithVariation",
+       Rh = "wasMatchmakePlayer";
```

#### 18. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L149-L150` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L97-L98) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L149-L150)

```diff
-       var ZZ, fZ;
-       return null !== (ZZ = null === (fZ = sZ.c.get("_spectatorHud")) || void 0 === fZ ? void 0 : fZ.watchingId) && void 0 !== ZZ ? ZZ : null
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
+       (0, kh.i)(hh, vh)
```

#### 19. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L154` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L102) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L154)

```diff
-       return null !== GZ()
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).setItem(Rh, !0)
```

#### 20. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L158-L187` → after: `L106-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L106-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L106-L130) · [Before (L158-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L158-L187)

```diff
-       var ZZ;
-       return null !== (null !== (ZZ = sZ.c.get("_spectatorHud")) && void 0 !== ZZ ? ZZ : null)
-     }
- 
-     function rZ(ZZ) {
-       return function() {
-         pZ() || ZZ(...arguments)
-       }
-     }
- 
-     function NZ(ZZ) {
-       const fZ = rZ(ZZ),
-         QZ = [(0, aZ.p)("yourAttackHit", fZ), (0, aZ.p)("damagedByOtherPlayer", fZ), (0, aZ.p)("localGunHitmarker", ZZ)];
-       return () => {
-         for (const ZZ of QZ) ZZ()
-       }
- ... (14 more removed lines; see GitHub link above)
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
+       return (0, kh.d)(hh, vh)
+     }
+ 
+     function Th(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh.g;
+       const Bh = (0, kh.d)(bh, vh),
+         nh = function(hh) {
+           const bh = hh.getItem(Zh);
+           return "string" !== typeof bh ? null : bh
+         }(bh),
+         oh = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).getItem(Rh)
+         }(bh);
+       let Wh;
+       return Wh = null !== Bh && null !== nh && (0, kh.e)(bh, vh) && function(hh, bh, Bh) {
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L190-L197` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L133) · [Before (L190-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L190-L197)

```diff
-   13473: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       return 0 === ZZ.length ? 0 : ZZ[Math.min(ZZ.length - 1, Math.floor(fZ * ZZ.length))]
-     }
- 
-     function sZ(ZZ) {
-       return ZZ.toFixed(1)
-     }
+   44639: (hh, bh, Bh) => {
```

#### 22. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L212-L218` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L140) · [Before (L212-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L212-L218)

```diff
-       n: () => tZ,
-       o: () => HZ,
-       p: () => AZ,
-       q: () => hZ,
-       t: () => oZ,
-       v: () => vZ,
-       z: () => EZ
+       m: () => oh
```

#### 23. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L220-L260` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L142-L144) · [Before (L220-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L220-L260)

```diff
-     var aZ = QZ(23),
-       sZ = QZ(13466),
-       GZ = QZ(13473),
-       pZ = QZ(2275);
-     const yZ = 40;
-     let rZ = !1,
-       NZ = null,
-       gZ = null,
-       IZ = 0;
- 
-     function CZ() {
-       let ZZ = 0;
-       return fZ => {
-         ZZ >= yZ || (ZZ++, (0, pZ.i)("frame", `${fZ} at ${(0,GZ.c)(performance.now())} ms${ZZ===yZ?" (last of these lines)":""}`))
-       }
-     }
- ... (25 more removed lines; see GitHub link above)
+     var xh = Bh(6360);
+     let Vh = null,
+       kh = null;
```

#### 24. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L263-L269` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L147-L148) · [Before (L263-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L263-L269)

```diff
-       (0, pZ.l)("frame") && (0, pZ.i)("frame", `chat effect prewarm scope ${ZZ}, worn in the room: [${fZ.join(", ")}], at ${(0,GZ.c)(performance.now())} ms`)
-     }
- 
-     function qZ(ZZ, fZ, QZ) {
-       if ((0, pZ.l)("frame")) {
-         const aZ = "menu" === QZ ? "for the menu's tiles" : "for a player present";
-         (0, pZ.i)("frame", `chat effect prewarm drew ${ZZ} ${aZ} after ${Math.round(fZ)} ms, at ${(0,GZ.c)(performance.now())} ms`)
+       return Vh = hh, kh = null, Zh(bh), () => {
+         Vh === hh && (Vh = null, kh = null)
```

#### 25. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L286-L322` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L153-L154) · [Before (L286-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L286-L322)

```diff
-       (0, pZ.l)("frame") && (0, pZ.i)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,GZ.c)(performance.now())} ms`)
-     }
-     const JZ = 1e3,
-       cZ = 5e3,
-       bZ = {
-         watching: !1,
-         longestMs: 0,
-         frames: 0
-       };
- 
-     function AZ(ZZ) {
-       var fZ;
-       bZ.watching && (bZ.frames++, bZ.longestMs = Math.max(bZ.longestMs, ZZ), null !== (fZ = LZ) && void 0 !== fZ && fZ.tailOver && iZ())
-     }
-     let WZ = "unknown",
-       SZ = null,
- ... (21 more removed lines; see GitHub link above)
+       return null === kh ? null : {
+         ...kh
```

#### 26. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L409` → after: `L159-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L159-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L159-L162) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L409)

```diff
-       0 === ZZ.size && 0 === IZ.size || (IZ = new Map(ZZ), GZ.l.jI(yZ, IZ))
+       var bh;
+       null !== (bh = Vh) && void 0 !== bh && bh(hh) && (kh = {
+         ...hh
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L413-L443` → after: `L167-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L167-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L167-L174) · [Before (L413-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L413-L443)

```diff
-       return CZ
-     }
- 
-     function hZ(ZZ) {
-       ZZ.length === CZ.size && ZZ.every(((ZZ, fZ) => CZ.get(ZZ) === fZ)) || (CZ = new Map(ZZ.map(((ZZ, fZ) => [ZZ, fZ]))), GZ.l.jI(rZ, CZ))
-     }
- 
-     function oZ(ZZ, fZ, QZ, aZ) {
-       if (! function(ZZ, fZ, QZ) {
-           return ZZ.size > 0 || fZ.size > 0 || QZ.size > 0
-         }(fZ, QZ, aZ)) return ZZ;
-       const sZ = ZZ => {
-         const aZ = QZ.get(ZZ.name);
-         var sZ;
-         return aZ ? null !== (sZ = aZ.stepsAway) && void 0 !== sZ ? sZ : 1 : fZ.has(ZZ.name) ? -1 : 0
-       };
- ... (15 more removed lines; see GitHub link above)
+       return function(hh, bh) {
+         return null === hh ? bh : null === bh ? hh : Math.min(hh, bh)
+       }("undefined" === typeof location ? null : function(hh) {
+         const bh = new URLSearchParams(hh).get("renderDistanceMax");
+         if (null === bh || !/^\d{1,2}$/.test(bh)) return null;
+         const Bh = Number(bh);
+         return Bh >= 1 && Bh <= 64 ? Bh : null
+       }(location.search), (0, xh.h)() ? Rh : null)
```

#### 28. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L447-L561` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L178-L180) · [Before (L447-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L447-L561)

```diff
-       const QZ = {
-         variation: ZZ,
-         itemName: fZ
-       };
-       GZ.l.jI(NZ, QZ)
-     }
- 
-     function cZ() {
-       vZ([]), qZ(new Map), hZ([])
-     }
- 
-     function bZ() {
-       return (0, aZ.e)(pZ, KZ)
-     }
- 
-     function AZ() {
- ... (99 more removed lines; see GitHub link above)
+       return null === bh ? hh : {
+         horizontal: Math.min(hh.horizontal, bh),
+         vertical: hh.vertical
```

#### 29. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L621-L643` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L185-L188) · [Before (L621-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L621-L643)

```diff
-       return ZZ + rZ(ZZ, fZ)
-     }
- 
-     function IZ(ZZ) {
-       return Math.max(-aZ, Math.min(aZ, ZZ))
-     }
- 
-     function CZ(ZZ, fZ, QZ) {
-       const aZ = Math.cos(fZ);
-       return QZ[0] = aZ * Math.sin(ZZ), QZ[1] = -Math.sin(fZ), QZ[2] = aZ * Math.cos(ZZ), QZ
-     }
- 
-     function KZ(ZZ, fZ, QZ, aZ) {
-       const sZ = Math.sqrt(ZZ * ZZ + QZ * QZ);
-       return sZ < pZ && Math.abs(fZ) < pZ || (sZ >= pZ && (aZ.heading = Math.atan2(ZZ, QZ)), aZ.pitch = IZ(Math.atan2(-fZ, sZ) + 0)), aZ
-     }
- ... (7 more removed lines; see GitHub link above)
+       return null === bh ? hh : oh(null !== hh && void 0 !== hh ? hh : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, bh)
```

#### 30. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L646` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L191) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L646)

```diff
-   43230: (ZZ, fZ, QZ) => {
+   8399: (hh, bh, Bh) => {
```

#### 31. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L722-L885` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L195) · [Before (L722-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L722-L885)

```diff
-       j: () => GZ,
-       l: () => aZ,
-       o: () => gZ,
-       s: () => IZ,
-       u: () => rZ
-     });
-     const aZ = [0, 0, 1, 1],
-       sZ = [.42, 0, 1, 1],
-       GZ = [0, 0, .58, 1],
-       pZ = [.42, 0, .58, 1];
- 
-     function yZ(ZZ) {
-       return Math.min(1, Math.max(0, ZZ))
-     }
- 
-     function rZ(ZZ, fZ, QZ) {
- ... (148 more removed lines; see GitHub link above)
+       i: () => vh
```

#### 32. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L887-L888` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L197-L198) · [Before (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L887-L888)

```diff
-     var aZ = QZ(4543),
-       sZ = QZ(8393);
+     var xh = Bh(4835),
+       Vh = Bh(8408);
```

#### 33. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L895` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L205) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L895)

```diff
-       return "mid-fire" === fZ && 0 !== (QZ & aZ.e.AltLeftClick)
+       return "mid-fire" === bh && 0 !== (Bh & xh.b.AltLeftClick)
```

#### 34. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L906` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L216) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L906)

```diff
-       const fZ = sZ.d[255 & ZZ];
+       const bh = Vh.b[255 & hh];
```

#### 35. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L911` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L221) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L911)

```diff
-           down: 0 !== (QZ & aZ.e.Down),
+           down: 0 !== (Bh & xh.b.Down),
```

#### 36. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L918` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L228) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L918)

```diff
-   42878: (ZZ, fZ, QZ) => {
+   44665: (hh, bh, Bh) => {
```

#### 37. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L920-L924` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L230-L231) · [Before (L920-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L920-L924)

```diff
-       e: () => KZ,
-       i: () => CZ,
-       j: () => uZ,
-       n: () => nZ,
-       p: () => IZ
+       b: () => Vh,
+       e: () => kh
```

#### 38. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L926-L933` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L233) · [Before (L926-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L926-L933)

```diff
-     var aZ = QZ(20),
-       sZ = QZ(4543),
-       GZ = QZ(4548),
-       pZ = QZ(4556),
-       yZ = QZ(4719),
-       rZ = QZ(23);
-     let NZ = !1;
-     const gZ = [0, 0];
+     let xh = null;
```

#### 39. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L936-L942` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L236-L239) · [Before (L936-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L936-L942)

```diff
-       if (NZ = 0 !== ZZ || 0 !== fZ, (0, pZ.e)() && NZ) return !1;
-       const QZ = (0, GZ.s)(sZ.l.Joystick, 0, ZZ, fZ, 0);
-       return QZ && (gZ[0] = ZZ, gZ[1] = fZ), QZ
-     }
- 
-     function CZ() {
-       return NZ
+       xh = {
+         conn: hh,
+         reason: bh
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L955` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L243-L245) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L955)

```diff
-       return ZZ.classList.contains("TouchKeyHit") && qZ() ? null : ZZ.firstElementChild
+       var bh;
+       const Bh = (null === (bh = xh) || void 0 === bh ? void 0 : bh.conn) === hh ? xh.reason : null;
+       return xh = null, Bh
```

#### 41. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L958-L965` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L260-L261) · [Before (L958-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L958-L965)

```diff
-     function uZ(ZZ) {
-       return ZZ.classList.contains("TouchKeyHit") && !ZZ.classList.contains("CanvasZone") ? {
-         whole: !qZ(),
-         keyBox: null
-       } : {
-         whole: !1,
-         keyBox: zZ(vZ(ZZ))
-       }
+     function vh() {
+       return Vh
```

#### 42. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L969` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L265) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L969)

```diff
-       return document.documentElement.classList.contains(yZ.n)
+       return kh
```

#### 43. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L973-L981` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L269-L270) · [Before (L973-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L973-L981)

```diff
-       return !(ZZ instanceof HTMLElement) || ZZ.offsetWidth <= 0 || ZZ.offsetHeight <= 0 ? null : {
-         width: ZZ.offsetWidth,
-         height: ZZ.offsetHeight
-       }
-     }
- 
-     function hZ(ZZ, fZ) {
-       const QZ = ZZ => Math.min(65535, Math.round(4 * ZZ));
-       return (QZ(ZZ) | QZ(fZ) << 16) >>> 0
+       Vh = hh, kh++, (0, xh.e)();
+       for (const bh of Oh) bh()
```

#### 44. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L985-L989` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L274) · [Before (L985-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L985-L989)

```diff
-       return {
-         x: ZZ.left + ZZ.width / 2,
-         y: ZZ.top + ZZ.height / 2,
-         radius: Math.min(ZZ.width, ZZ.height) / 2
-       }
+       Oh.add(hh)
```

#### 45. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1057` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L277) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L1057)

```diff
-   39803: (ZZ, fZ, QZ) => {
+   44768: (hh, bh, Bh) => {
```

#### 46. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1059-L1062` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L279-L280) · [Before (L1059-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L1059-L1062)

```diff
-       e: () => IZ,
-       g: () => pZ,
-       h: () => NZ,
-       l: () => rZ
+       b: () => kh,
+       d: () => Vh
```

#### 47. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1064-L1197` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L282-L284) · [Before (L1064-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L1064-L1197)

```diff
-     var aZ = QZ(167);
-     const sZ = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       GZ = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
-         },
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
-         },
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
-         },
-         Health: {
- ... (118 more removed lines; see GitHub link above)
+     let xh = {
+       fire: () => {},
+       close: () => {}
```

#### 48. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1201-L1236` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L288) · [Before (L1201-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L1201-L1236)

```diff
-       return sZ.includes(ZZ)
-     }
- 
-     function NZ(ZZ) {
-       var fZ;
-       return !0 === (null === ZZ || void 0 === ZZ || null === (fZ = ZZ.customAttributes) || void 0 === fZ ? void 0 : fZ.cannotEnchant)
-     }
- 
-     function gZ(ZZ) {
-       const fZ = Math.sin(ZZ / 80),
-         QZ = ZZ => {
-           if (ZZ <= 0) return 0;
-           if (ZZ > 1) return 1;
-           let fZ = 0;
-           const QZ = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let aZ = 0; aZ < QZ.length; aZ++) {
- ... (20 more removed lines; see GitHub link above)
+       xh = hh
```

#### 49. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1239-L1247` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/126.js#L291-L292) · [Before (L1239-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/126.js#L1239-L1247)

```diff
-     function IZ(ZZ, fZ) {
-       const {
-         min: QZ,
-         max: sZ
-       } = yZ[ZZ][fZ], GZ = aZ.d.sampleUniformIntDistribution(QZ, sZ, "includeMax");
-       return {
-         ...gZ(GZ),
-         level: GZ
-       }
+     function kh() {
+       return xh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (121 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L4)

```diff
-   10207: (ZZ, fZ, QZ) => {
+   39837: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L6)

```diff
-       d: () => CZ
+       e: () => Rh,
+       g: () => Zh,
+       h: () => vh
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8-L16` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L10-L14) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L8-L16)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1509),
-       GZ = QZ(1923),
-       pZ = QZ(1791),
-       yZ = QZ(1909),
-       rZ = QZ(8533),
-       NZ = QZ(1422),
-       gZ = QZ(7784),
-       IZ = QZ(1395);
+     var xh = Bh(119);
+     const Vh = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let kh = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       Oh = Vh;
+     new Map, new Map, new Map;
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L19-L118` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L17-L18) · [Before (L19-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L19-L118)

```diff
-       let {
-         close: fZ,
-         mode: QZ
-       } = ZZ;
-       const {
-         t: CZ,
-         selectedLanguage: KZ
-       } = (0, sZ.J)(), {
-         userContext: vZ
-       } = (0, NZ.d)(), [uZ, qZ] = (0, aZ.useState)(null), [zZ, hZ] = (0, aZ.useState)(0), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(!1), [bZ, AZ] = (0, aZ.useState)(null), WZ = "ok" === (null === uZ || void 0 === uZ ? void 0 : uZ.outcome) ? uZ.agreement.versi … [truncated]
-         nZ(WZ)
-       }), [WZ]), MZ = () => {
-         hZ((ZZ => ZZ + 1))
-       }, XZ = "refused" === (null === bZ || void 0 === bZ ? void 0 : bZ.kind) ? "ok" === (null === uZ || void 0 === uZ ? void 0 : uZ.outcome) && (uZ.agreement.version === bZ.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : bZ && "creatorMonetise:a … [truncated]
-       (0, aZ.useEffect)((() => {
-         let ZZ = !0;
- ... (84 more removed lines; see GitHub link above)
+       var bh;
+       return null !== (bh = (0, xh.c)(kh, hh)) && void 0 !== bh ? bh : null
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L130-L135` → after: `L21-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L21-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L21-L33) · [Before (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L130-L135)

```diff
-     function pZ(ZZ, fZ, QZ) {
-       return "deletionPending" === QZ.reason ? ZZ("creatorMonetise:heldDeletionPending") : null === QZ.until ? ZZ("creatorMonetise:heldBanned") : ZZ("creatorMonetise:heldBannedUntil", {
-         date: (0, aZ.i)(fZ, "creatorMonetise:heldBannedUntil", QZ.until, {
-           dateStyle: "medium"
-         })
-       })
+     function Zh(hh) {
+       var bh;
+       return null !== (bh = (0, xh.c)(Oh, hh)) && void 0 !== bh ? bh : null
+     }
+ 
+     function Rh(hh, bh) {
+       const Bh = hh[bh];
+       return void 0 === Bh || null === ("pet" === bh ? vh(Bh) : Zh(Bh)) ? null : Bh
+     }
+   },
+   42851: (hh, bh, Bh) => {
+     function xh(hh, bh, Bh, xh) {
+       return !(Bh && !hh.aimable) && (!bh || hh.gun && "head" !== xh)
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L139-L154` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L37) · [Before (L139-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L139-L154)

```diff
-       let {
-         status: fZ
-       } = ZZ;
-       const {
-         t: QZ,
-         selectedLanguage: yZ
-       } = (0, aZ.J)();
-       return null === fZ.revokedAt && null !== fZ.hold ? (0, GZ.jsx)("div", {
-         className: "StudioPageMessage",
-         children: pZ(QZ, yZ.code, fZ.hold)
-       }) : (null === fZ.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", fZ.dbId), (0, GZ.jsx)("div", {
-         className: "StudioPageMessage",
-         children: (0, GZ.jsx)(sZ.b, {
-           translationKey: "creatorMonetise:revokedLine"
-         })
-       }))
+       return Math.max(.1 * hh, 1)
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L157` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L49) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L157)

```diff
-   10429: (ZZ, fZ, QZ) => {
+   42860: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L159` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L51-L52) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L159)

```diff
-       c: () => rZ
+       b: () => vh,
+       d: () => Oh
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L161-L196` → after: `L54-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L54-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L54-L91) · [Before (L161-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L161-L196)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(10249),
-       GZ = QZ(1829),
-       pZ = QZ(2835),
-       yZ = QZ(1395);
-     const rZ = (0, aZ.memo)((function(ZZ) {
-       var fZ;
-       let {
-         name: QZ,
-         assets: rZ
-       } = ZZ;
-       const NZ = (0, sZ.m)(QZ),
-         gZ = NZ ? null : null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.getItemIconUrl(QZ)) && void 0 !== fZ ? fZ : null,
-         IZ = (0, sZ.i)(QZ),
-         [CZ, KZ] = (0, aZ.useState)(null),
-         vZ = null !== gZ && gZ !== CZ ? gZ : null,
- ... (20 more removed lines; see GitHub link above)
+     let xh = null;
+     const Vh = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       kh = {
+         crosshairAccuracy: hh => {
+           const bh = Vh.crosshairAccuracy.at(-1);
+           bh ? bh.hook(hh) : xh = hh
+         },
+         turnDamageIndicators: hh => {
+           var bh;
+           null === (bh = Vh.turnDamageIndicators.at(-1)) || void 0 === bh || bh.hook(hh)
+         },
+         turnSoundCues: hh => {
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L198` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L93) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L198)

```diff
-   10415: (ZZ, fZ, QZ) => {
+   39730: (hh, bh, Bh) => {
```

#### 11. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L200-L201` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L95-L99) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L200-L201)

```diff
-       b: () => GZ,
-       e: () => pZ
+       d: () => kh,
+       e: () => Oh,
+       f: () => Zh,
+       g: () => Rh,
+       i: () => vh
```

#### 12. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L203-L204` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L101-L104) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L203-L204)

```diff
-     var aZ = QZ(4513),
-       sZ = QZ(1395);
+     var xh = Bh(87),
+       Vh = Bh(2382);
+     const kh = ".bloxdreplay",
+       Oh = "application/octet-stream";
```

#### 13. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L206-L210` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L106-L111) · [Before (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L206-L210)

```diff
-     function GZ(ZZ) {
-       let {
-         kind: fZ
-       } = ZZ;
-       return "product" === fZ ? (0, sZ.jsx)(aZ.g, {}) : (0, sZ.jsx)(aZ.e, {})
+     function vh() {
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${kh}`
+     }
+ 
+     function Zh() {
+       return !(0, xh.isMobileApp)()
```

#### 14. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L214-L223` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L115-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L115-L118) · [Before (L214-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L214-L223)

```diff
-       let {
-         kind: fZ,
-         price: QZ
-       } = ZZ;
-       return (0, sZ.jsxs)("span", {
-         className: "CreatorProductPrice",
-         children: [(0, sZ.jsx)(GZ, {
-           kind: fZ
-         }), QZ.toLocaleString()]
-       })
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vh();
+       return (0, Vh.e)(new Blob([hh], {
+         type: Oh
+       }), bh), bh
```

#### 15. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L226` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L121) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L226)

```diff
-   10411: (ZZ, fZ, QZ) => {
+   39681: (hh, bh, Bh) => {
```

#### 16. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L228` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L123-L124) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L228)

```diff
-       c: () => xZ
+       d: () => kh,
+       g: () => Vh
```

#### 17. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L230-L249` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L126) · [Before (L230-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L230-L249)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(10230),
-       yZ = QZ(1509),
-       rZ = QZ(1829),
-       NZ = QZ(1581),
-       gZ = QZ(1909),
-       IZ = QZ(1422),
-       CZ = QZ(167),
-       KZ = QZ(1937),
-       vZ = QZ(1923),
-       uZ = QZ(1791),
-       qZ = QZ(5969),
-       zZ = QZ(8533),
-       hZ = QZ(10009),
- ... (4 more removed lines; see GitHub link above)
+     var xh = Bh(19);
```

#### 18. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L252-L255` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L129) · [Before (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L252-L255)

```diff
-       const QZ = Math.floor((Date.now() - fZ) / CZ.e);
-       return QZ < 1 ? ZZ("creatorMonetise:memberJoinedToday") : ZZ(1 === QZ ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
-         count: QZ
-       })
+       return hh && !bh
```

#### 19. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L294-L340` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L132-L133) · [Before (L294-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L294-L340)

```diff
-     function WZ(ZZ) {
-       let {
-         close: fZ,
-         membershipName: QZ,
-         isOwn: aZ,
-         firstLoad: sZ,
-         load: pZ
-       } = ZZ;
-       const {
-         t: rZ
-       } = (0, yZ.J)(), [NZ, IZ] = (0, GZ.useState)(0), CZ = (0, hZ.h)((() => 0 === NZ ? sZ : pZ()), [NZ], !0, "Failed to load a membership's members"), KZ = "loaded" === CZ.status && CZ.data.length > 0 ? CZ.data : null;
-       return (0, cZ.jsxs)(uZ.f, {
-         close: fZ,
-         className: "CreatorMembersPopup",
-         title: "creatorMonetise:membersTitle",
-         textOpts: {
- ... (31 more removed lines; see GitHub link above)
+     function kh() {
+       return Vh(xh.d.get("isTouchScreen"), xh.d.get("clientEscMenuOptions").touchActionButtons)
```

#### 20. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L343` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L148) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L343)

```diff
-     function SZ(ZZ) {
+     function kh() {
```

#### 21. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L345-L424` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L150-L151) · [Before (L345-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L345-L424)

```diff
-       let {
-         product: aZ,
-         label: sZ,
-         isOwn: pZ
-       } = ZZ;
-       const {
-         userContext: yZ
-       } = (0, IZ.d)(), [rZ, NZ] = (0, GZ.useState)(null), {
-         schematicId: gZ,
-         sku: CZ
-       } = aZ, vZ = (0, GZ.useCallback)((() => (0, nZ.g)(yZ, gZ, CZ)), [yZ, gZ, CZ]), uZ = (0, GZ.useCallback)((() => {
-         NZ(null)
-       }), []);
-       return (0, cZ.jsxs)(cZ.Fragment, {
-         children: [(0, cZ.jsx)("button", {
-           type: "button",
- ... (64 more removed lines; see GitHub link above)
+       return null !== (hh = null === (bh = Vh.c.get("_spectatorHud")) || void 0 === bh ? void 0 : bh.watchingId) && void 0 !== hh ? hh : null
+     }
```

#### 22. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L426` → after: `L153-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L153-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L153-L157) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L426)

```diff
-     function EZ(ZZ) {
+     function Oh() {
+       return null !== kh()
+     }
+ 
+     function vh() {
```

#### 23. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L428-L507` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L159) · [Before (L428-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L428-L507)

```diff
-       let {
-         schematicId: QZ,
-         sku: aZ,
-         name: sZ,
-         isOwn: NZ,
-         close: CZ
-       } = ZZ;
-       const {
-         t: KZ
-       } = (0, yZ.J)(), {
-         userContext: qZ,
-         isUserContextUpdating: zZ
-       } = (0, IZ.d)(), [oZ, JZ] = (0, GZ.useState)(0), [bZ, AZ] = (0, hZ.k)((async () => await (0, nZ.k)(qZ, QZ, aZ, null)), [qZ, QZ, aZ, oZ], !zZ, "Failed to load a creator product's sales"), [WZ, SZ] = (0, GZ.useState)(!1), [LZ, eZ] = (0, GZ.useState)(!1), MZ = "loaded" === bZ. … [truncated]
-       return (0, cZ.jsx)(uZ.f, {
-         close: CZ,
-         className: "CreatorSkuSalesPopup",
- ... (64 more removed lines; see GitHub link above)
+       return null !== (null !== (hh = Vh.c.get("_spectatorHud")) && void 0 !== hh ? hh : null)
```

#### 24. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L511-L543` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L163-L165) · [Before (L511-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L511-L543)

```diff
-       let {
-         schematicId: fZ,
-         sku: QZ,
-         name: aZ,
-         count: sZ,
-         isOwn: pZ
-       } = ZZ;
-       const {
-         t: rZ
-       } = (0, yZ.J)(), [NZ, gZ] = (0, GZ.useState)(!1);
-       return (0, cZ.jsxs)(cZ.Fragment, {
-         children: [null !== sZ && (0, cZ.jsx)("button", {
-           type: "button",
-           className: "CreatorProductRowCount StudioMonetiseLink",
-           ...(0, KZ.getAnalyticsClickAttributes)({
-             id: "studio_monetise.product_sales"
- ... (17 more removed lines; see GitHub link above)
+       return function() {
+         Oh() || hh(...arguments)
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L550-L575` → after: `L169-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L169-L173) · [Before (L550-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L550-L575)

```diff
-       let {
-         product: fZ,
-         write: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, yZ.J)(), {
-         userContext: sZ
-       } = (0, IZ.d)(), {
-         busy: GZ,
-         asking: pZ,
-         act: NZ,
-         ask: CZ
-       } = QZ;
-       return (0, cZ.jsxs)(gZ.P, {
-         disabled: GZ || pZ,
- ... (10 more removed lines; see GitHub link above)
+       const bh = Zh(hh),
+         Bh = [(0, xh.m)("yourAttackHit", bh), (0, xh.m)("damagedByOtherPlayer", bh), (0, xh.m)("localGunHitmarker", hh)];
+       return () => {
+         for (const hh of Bh) hh()
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L578-L601` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L176-L179) · [Before (L578-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L578-L601)

```diff
-     function kZ(ZZ) {
-       let {
-         product: fZ,
-         draft: QZ,
-         write: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, yZ.J)(), {
-         userContext: GZ
-       } = (0, IZ.d)(), {
-         busy: pZ,
-         asking: NZ,
-         act: CZ
-       } = aZ;
-       return (0, cZ.jsxs)(gZ.U, {
- ... (8 more removed lines; see GitHub link above)
+     function nh(hh, bh) {
+       if (null === hh || void 0 === hh) return !1;
+       const Bh = kh();
+       return null === Bh ? bh(hh) : `${hh}` === `${Bh}`
```

#### 27. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L605-L635` → after: `L183-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L183-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L183-L193) · [Before (L605-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L605-L635)

```diff
-       let {
-         product: fZ,
-         write: QZ,
-         onEdit: aZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, yZ.J)(), NZ = (0, PZ.k)(), IZ = "rejected" === fZ.status ? fZ.draft : null;
-       return (0, cZ.jsxs)("div", {
-         className: sZ()("CreatorProductRowOwner", {
-           CreatorProductRowOwnerRejected: null !== IZ
-         }),
-         children: [(0, pZ.d)(fZ) && (0, cZ.jsx)(UZ, {
-           product: fZ,
-           write: QZ
-         }), null !== IZ && (0, cZ.jsx)(kZ, {
- ... (15 more removed lines; see GitHub link above)
+       let bh = kh();
+       return Vh.c.subscribe("_spectatorHud", (() => {
+         const Bh = kh();
+         Bh !== bh && (bh = Bh, hh(Bh))
+       }))
+     }
+   },
+   13590: (hh, bh, Bh) => {
+     function xh(hh, bh) {
+       return 0 === hh.length ? 0 : hh[Math.min(hh.length - 1, Math.floor(bh * hh.length))]
+     }
```

#### 28. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L638-L660` → after: `L196-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L196-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L196-L234) · [Before (L638-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L638-L660)

```diff
-       var fZ;
-       let {
-         listing: QZ,
-         sku: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, yZ.J)();
-       return (0, cZ.jsxs)("div", {
-         className: "CreatorProductRowText",
-         children: [(0, cZ.jsx)("div", {
-           className: "CreatorProductRowName",
-           children: null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : aZ
-         }), null !== QZ && "" !== QZ.description && (0, cZ.jsx)("div", {
-           className: "CreatorProductRowDescription",
-           children: QZ.description
- ... (7 more removed lines; see GitHub link above)
+       return hh.toFixed(1)
+     }
+     Bh.d(bh, {
+       b: () => Vh,
+       d: () => xh
+     })
+   },
+   13577: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       C: () => ah,
+       G: () => Ih,
+       J: () => Th,
+       b: () => fh,
+       c: () => th,
+       d: () => wh,
+       g: () => sh,
+ ... (23 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L663-L691` → after: `L237-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L237-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L237-L269) · [Before (L663-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L663-L691)

```diff
-     function OZ(ZZ) {
-       let {
-         field: fZ,
-         kind: QZ,
-         draft: aZ,
-         assets: sZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, yZ.J)();
-       switch (fZ) {
-         case "name":
-           return (0, cZ.jsx)(cZ.Fragment, {
-             children: aZ.name
-           });
-         case "description":
- ... (13 more removed lines; see GitHub link above)
+     function Th() {
+       if (oh = 0, Zh) return;
+       Zh = !0, document.hidden && (Rh = performance.now()), document.addEventListener("visibilitychange", (() => {
+         document.hidden ? (Rh = performance.now(), nh = null) : nh = performance.now()
+       }));
+       const hh = Wh();
+       xh.i.subscribe("cameraZoomSet", (bh => {
+         0 === oh && bh > 0 ? hh(`zoom left first person (to ${bh.toFixed(1)})`) : oh > 0 && 0 === bh && hh("zoom back to first person"), oh = bh
+       }));
+       const bh = Wh(),
+         Bh = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
+         };
+ ... (17 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L695-L719` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L273-L274) · [Before (L695-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L695-L719)

```diff
-     function FZ(ZZ) {
-       let {
-         kind: fZ,
-         live: QZ,
-         draft: aZ,
-         assets: sZ
-       } = ZZ;
-       const {
-         t: pZ
-       } = (0, yZ.J)();
-       return (0, cZ.jsx)("dl", {
-         className: "CreatorProductDevChange",
-         children: (0, DZ.f)(QZ, aZ).map((ZZ => (0, cZ.jsxs)(GZ.Fragment, {
-           children: [(0, cZ.jsx)("dt", {
-             children: pZ(`creatorMonetise:devNew_${ZZ}`)
-           }), (0, cZ.jsx)("dd", {
- ... (9 more removed lines; see GitHub link above)
+     function Xh(hh, bh, Bh) {
+       (0, Oh.m)("frame") && (0, Oh.h)("frame", `emote wheel drawn closed (opacity ${Bh}) ${hh} after ${Math.round(bh)} ms, at ${(0,kh.b)(performance.now())} ms`)
```

#### 31. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L722-L768` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L277-L278) · [Before (L722-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L722-L768)

```diff
-     function TZ(ZZ) {
-       let {
-         product: fZ,
-         assets: QZ,
-         write: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, yZ.J)(), {
-         userContext: GZ
-       } = (0, IZ.d)(), {
-         busy: NZ,
-         asking: CZ,
-         act: KZ,
-         ask: vZ
-       } = aZ;
- ... (31 more removed lines; see GitHub link above)
+     function Kh(hh, bh, Bh) {
+       (0, Oh.m)("frame") && (0, Oh.h)("frame", `join wait prewarm ${hh} ${bh} after ${Math.round(Bh)} ms, at ${(0,kh.b)(performance.now())} ms`)
```

#### 32. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L771-L772` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L281-L282) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L771-L772)

```diff
-     function RZ(ZZ, fZ, QZ, aZ) {
-       return !fZ || aZ || QZ && !ZZ.disabledByDeveloper ? QZ && (0, DZ.c)(ZZ, !1) ? "owner" : null : "developer"
+     function mh() {
+       (0, Oh.m)("frame") && (0, Oh.h)("frame", `join wait prewarm off (joinWarm=off), at ${(0,kh.b)(performance.now())} ms`)
```

#### 33. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L775-L799` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L285-L286) · [Before (L775-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L775-L799)

```diff
-     function mZ(ZZ) {
-       let {
-         product: fZ,
-         seller: QZ,
-         write: aZ
-       } = ZZ;
-       const {
-         userContext: sZ
-       } = (0, IZ.d)(), {
-         busy: GZ,
-         asking: pZ,
-         act: yZ,
-         ask: rZ
-       } = aZ;
-       return null === QZ ? null : (0, cZ.jsx)(LZ.e, {
-         product: fZ,
- ... (9 more removed lines; see GitHub link above)
+     function wh() {
+       (0, Oh.m)("frame") && (0, Oh.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,kh.b)(performance.now())} ms`)
```

#### 34. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L834-L931` → after: `L298-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L298-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L298-L303) · [Before (L834-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L834-L931)

```diff
-       let {
-         product: QZ,
-         count: aZ,
-         assets: yZ,
-         isDeveloper: rZ,
-         onEdit: gZ,
-         onProduct: IZ,
-         onDeleted: CZ,
-         inReviewQueue: KZ = !1
-       } = ZZ;
-       const vZ = (0, PZ.k)(),
-         uZ = function(ZZ, fZ) {
-           const [QZ, aZ] = (0, GZ.useState)(!1), [sZ, pZ] = (0, GZ.useState)(!1);
-           return {
-             busy: QZ,
-             asking: sZ,
- ... (82 more removed lines; see GitHub link above)
+       ih.watching && (ih.frames++, ih.longestMs = Math.max(ih.longestMs, hh), null !== (bh = ph) && void 0 !== bh && bh.tailOver && gh())
+     }
+     let Qh = "unknown",
+       Lh = null,
+       ph = null,
+       dh = 0;
```

#### 35. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L934-L950` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L306) · [Before (L934-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L934-L950)

```diff
-       let {
-         product: fZ,
-         disabled: QZ,
-         act: sZ
-       } = ZZ;
-       const {
-         t: rZ
-       } = (0, aZ.J)(), {
-         userContext: IZ
-       } = (0, pZ.d)(), CZ = (0, NZ.k)();
-       return (0, gZ.jsx)(GZ.d, {
-         disabled: QZ || CZ,
-         onClick: CZ ? void 0 : () => {
-           sZ((0, yZ.w)(IZ, fZ, !0))
-         },
-         children: rZ("creatorMonetise:sellAgain")
- ... (1 more removed lines; see GitHub link above)
+       Qh = hh
```

#### 36. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L954-L985` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L310) · [Before (L954-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L954-L985)

```diff
-       let {
-         product: fZ,
-         disabled: QZ,
-         asDeveloper: sZ,
-         askStop: NZ,
-         act: CZ
-       } = ZZ;
-       const {
-         t: KZ
-       } = (0, aZ.J)(), {
-         userContext: vZ
-       } = (0, pZ.d)();
-       return (0, rZ.s)(fZ, sZ) ? (0, gZ.jsxs)("div", {
-         className: "CreatorProductSaleActions",
-         children: ["approved" === fZ.status && (0, gZ.jsx)(GZ.P, {
-           disabled: QZ,
- ... (16 more removed lines; see GitHub link above)
+       return hh.join(",")
```

#### 37. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L989-L1021` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L315) · [Before (L989-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L989-L1021)

```diff
-       let {
-         product: fZ,
-         saving: QZ,
-         answer: aZ,
-         act: GZ,
-         onKeep: rZ
-       } = ZZ;
-       const {
-         userContext: NZ
-       } = (0, pZ.d)(), {
-         confirmText: IZ,
-         cancelText: CZ,
-         ...KZ
-       } = (0, yZ.q)(fZ, !1);
-       return (0, gZ.jsx)(sZ.f, {
-         close: rZ,
- ... (17 more removed lines; see GitHub link above)
+       Sh = hh
```

#### 38. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1038-L1052` → after: `L318-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L318-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L318-L323) · [Before (L1038-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1038-L1052)

```diff
-     function gZ(ZZ) {
-       let {
-         product: fZ,
-         inReviewQueue: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, GZ.J)();
-       return (0, NZ.jsx)("span", {
-         className: "CreatorProductBadges",
-         children: (0, pZ.j)(fZ, QZ).map((ZZ => (0, NZ.jsx)("span", {
-           className: sZ()("CreatorProductBadge", `CreatorProductBadge_${ZZ}`),
-           children: aZ(`creatorMonetise:badge_${ZZ}`)
-         }, ZZ)))
-       })
+     function Nh(hh, bh) {
+       Lh = {
+         atMs: performance.now(),
+         by: hh,
+         slots: Jh(bh)
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1055-L1058` → after: `L326-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L326-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L326-L330) · [Before (L1055-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1055-L1058)

```diff
-     function IZ(ZZ) {
-       let {
-         product: fZ
-       } = ZZ;
+     function gh() {
+       var hh;
+       const bh = ph;
+       if (null === bh) return;
+       ph = null, null !== bh.timer && clearTimeout(bh.timer);
```

#### 40. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1060-L1067` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L332-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L332-L340) · [Before (L1060-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1060-L1067)

```diff
-         t: QZ
-       } = (0, GZ.J)();
-       return null === fZ.rejectionReason ? null : (0, NZ.jsx)("div", {
-         className: "CreatorProductRejection",
-         children: "" === fZ.rejectionReason ? QZ("creatorMonetise:rejectedNoReason") : QZ("creatorMonetise:rejectedBecause", {
-           reason: fZ.rejectionReason
-         })
-       })
+         longestMs: Bh,
+         frames: xh
+       } = ih;
+       ih.watching = !1;
+       const Vh = performance.now(),
+         Zh = null !== (hh = bh.closedMs) && void 0 !== hh ? hh : Vh,
+         Rh = `to ${Math.round(Vh-Zh)} ms after its close ${Math.round(Zh-bh.openedMs)} ms in`,
+         nh = 0 === xh ? "no drawn frames counted" : `longest frame ${(0,kh.b)(Bh)} ms of ${xh}`;
+       dh++, (0, Oh.h)("frame", `${bh.text}; ${nh} ${Rh}${dh===vh?" (last of these lines)":""}`)
```

#### 41. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1070-L1101` → after: `L343-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L343-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L343-L358) · [Before (L1070-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1070-L1101)

```diff
-     function CZ(ZZ) {
-       let {
-         product: fZ,
-         action: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, GZ.J)(), sZ = function(ZZ) {
-         return "approved" === ZZ.status ? null !== ZZ.draft ? null : (0, pZ.p)(ZZ) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, pZ.z)(ZZ) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === ZZ.status ? "creatorMonetis … [truncated]
-       }(fZ), CZ = (0, pZ.z)(fZ);
-       return (0, NZ.jsxs)("div", {
-         className: "CreatorProductStatusLine",
-         children: [(0, NZ.jsx)(gZ, {
-           product: fZ,
-           inReviewQueue: !1
-         }), null !== sZ && (0, NZ.jsxs)("span", {
- ... (16 more removed lines; see GitHub link above)
+     function Fh(hh, bh, Bh) {
+       var xh;
+       if (null === (xh = Sh) || void 0 === xh || xh(null === Lh ? null : performance.now() - Lh.atMs), null !== ph && null === ph.closedMs) return;
+       if (gh(), !(0, Oh.m)("frame") || dh >= vh) return;
+       const Zh = performance.now(),
+         oh = (0, Vh.d)(),
+         Wh = [`emote wheel opened (${hh}) at ${(0,kh.b)(Zh)} ms`];
+       null === Lh ? Wh.push("never drawn before", null === oh ? "no render loss" : "a render loss before") : Wh.push(`last drawn ${Math.round(Zh-Lh.atMs)} ms before (${Lh.by})`, Lh.slots === Jh(bh) ? "slots same" : "slots changed", null !== oh && oh >= Lh.atMs ? "a render loss si … [truncated]
+         return null === Rh ? "page not hidden since the frame topic started" : null === nh ? `page hidden ${Math.round(hh-Rh)} ms before, not shown since` : `page last hidden ${Math.round(hh-Rh)} ms before (for ${Math.round(nh-Rh)} ms)`
+       }(Zh), `backend ${Qh}`), ph = {
+         openedMs: Zh,
+         closedMs: null,
+         tailOver: !1,
+         text: Wh.join(", "),
+         timer: null
+       }, ih.longestMs = 0, ih.frames = 0, ih.watching = !0
```

#### 42. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1116-L1131` → after: `L362-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L362-L366) · [Before (L1116-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1116-L1131)

```diff
-       let {
-         translationKey: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, aZ.J)(), rZ = (0, GZ.k)(), [NZ, gZ] = (0, sZ.c)(QZ, fZ, "email");
-       return (0, pZ.jsxs)(pZ.Fragment, {
-         children: [NZ, rZ && (0, pZ.jsx)("span", {
-           className: "StudioMonetiseLink StudioMonetiseLinkOff",
-           children: yZ
-         }), !rZ && (0, pZ.jsx)("a", {
-           className: "StudioMonetiseLink",
-           href: `mailto:${yZ}`,
-           children: yZ
-         }), gZ]
-       })
+       Nh("open", hh);
+       const bh = ph;
+       null !== bh && null === bh.closedMs && (bh.closedMs = performance.now(), bh.timer = setTimeout((() => {
+         bh.tailOver = !0, bh.timer = setTimeout(gh, Ch)
+       }), lh))
```

#### 43. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1134` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L369) · [Before (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1134)

```diff
-   10427: (ZZ, fZ, QZ) => {
+   42930: (hh, bh, Bh) => {
```

#### 44. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1139-L1140` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L374-L377) · [Before (L1139-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1139-L1140)

```diff
-       j: () => vZ,
-       m: () => rZ,
+       h: () => mh,
+       i: () => Ch,
+       l: () => lh,
+       o: () => fh,
```

#### 45. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1142-L1143` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L379-L381) · [Before (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1142-L1143)

```diff
-       r: () => NZ,
-       s: () => IZ,
+       t: () => Kh,
+       u: () => Yh,
+       v: () => ih,
```

#### 46. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1146-L1166` → after: `L384-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L384-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L384-L396) · [Before (L1146-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1146-L1166)

```diff
-     var aZ = QZ(1782),
-       sZ = QZ(10236),
-       GZ = QZ(10220);
-     async function pZ(ZZ, fZ, QZ) {
-       try {
-         const ZZ = await QZ();
-         return "saved" === ZZ.outcome ? {
-           product: ZZ.product,
-           problemKey: null
-         } : "deleted" === ZZ.outcome || "conflict" === ZZ.outcome && null === ZZ.product ? {
-           deleted: fZ
-         } : {
-           product: "conflict" === ZZ.outcome ? ZZ.product : null,
-           problemKey: (0, sZ.w)(ZZ, !1).key
-         }
-       } catch (aZ) {
- ... (5 more removed lines; see GitHub link above)
+     var xh = Bh(1857),
+       Vh = Bh(42937),
+       kh = Bh(23);
+     const Oh = "clientGameCraftableMarksChanged",
+       vh = "clientGameCraftableLocksChanged",
+       Zh = "clientGameCraftableOrderChanged",
+       Rh = "selectCraftable";
+     let nh = new Set,
+       oh = new Map,
+       Wh = new Map;
+ 
+     function Th() {
+       return nh
```

#### 47. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1168-L1236` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L398-L401) · [Before (L1168-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1168-L1236)

```diff
-     async function yZ(ZZ, fZ, QZ) {
-       return await pZ("turn on or off", fZ, (() => (0, GZ.o)(ZZ, {
-         schematicId: fZ.schematicId,
-         sku: fZ.sku,
-         enabled: QZ,
-         expectedVersion: fZ.version
-       })))
-     }
-     async function rZ(ZZ, fZ) {
-       return await pZ("delete", fZ, (() => (0, GZ.d)(ZZ, {
-         schematicId: fZ.schematicId,
-         sku: fZ.sku,
-         expectedVersion: fZ.version,
-         submittedAt: fZ.submittedAt,
-         reviewedAt: fZ.reviewedAt
-       })))
- ... (53 more removed lines; see GitHub link above)
+ 
+     function Hh(hh) {
+       const bh = new Set(hh);
+       (0, Vh.d)(bh, nh) || (nh = bh, kh.i.OW(Oh, nh))
```

#### 48. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1239-L1252` → after: `L404-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L404-L405) · [Before (L1239-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1239-L1252)

```diff
-     function KZ(ZZ, fZ) {
-       var QZ, aZ;
-       return {
-         title: "creatorMonetise:stopTitle",
-         subtitle: `creatorMonetise:${fZ?"stopLineDev":"stopLine"}_${ZZ.kind}`,
-         textOpts: {
-           title: {
-             name: null !== (QZ = null === (aZ = ZZ.live) || void 0 === aZ ? void 0 : aZ.name) && void 0 !== QZ ? QZ : ZZ.sku
-           }
-         },
-         confirmText: "creatorMonetise:stop",
-         cancelText: "creatorMonetise:keepSelling",
-         tone: "destructive"
-       }
+     function th() {
+       return oh
```

#### 49. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1254-L1255` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L407-L413) · [Before (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1254-L1255)

```diff
-     async function vZ(ZZ) {
-       return !0 === await aZ.NotificationProvider.showPromptPopup(KZ(ZZ, !0)).getResult()
+ 
+     function fh(hh) {
+       0 === hh.size && 0 === oh.size || (oh = new Map(hh), kh.i.OW(vh, oh))
+     }
+ 
+     function Xh() {
+       return Wh
```

#### 50. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1259-L1261` → after: `L417-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L417-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L417-L467) · [Before (L1259-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1259-L1261)

```diff
-       aZ.NotificationProvider.showAlertPopup({
-         title: ZZ
-       })
+       hh.length === Wh.size && hh.every(((hh, bh) => Wh.get(hh) === bh)) || (Wh = new Map(hh.map(((hh, bh) => [hh, bh]))), kh.i.OW(Zh, Wh))
+     }
+ 
+     function mh(hh, bh, Bh, xh) {
+       if (! function(hh, bh, Bh) {
+           return hh.size > 0 || bh.size > 0 || Bh.size > 0
+         }(bh, Bh, xh)) return hh;
+       const Vh = hh => {
+         const xh = Bh.get(hh.name);
+         var Vh;
+         return xh ? null !== (Vh = xh.stepsAway) && void 0 !== Vh ? Vh : 1 : bh.has(hh.name) ? -1 : 0
+       };
+       return [...hh].sort(((hh, bh) => Vh(hh) - Vh(bh) || ((hh, bh) => {
+         const Bh = xh.get(hh.name),
+           Vh = xh.get(bh.name);
+         return void 0 === Bh || void 0 === Vh ? (void 0 === Bh ? 1 : 0) - (void 0 === Vh ? 1 : 0) : Number(bh.haveIngredients) - Number(hh.haveIngredients) || Bh - Vh
+ ... (35 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1264` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L470) · [Before (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1264)

```diff
-   10236: (ZZ, fZ, QZ) => {
+   42866: (hh, bh, Bh) => {
```

#### 52. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1266-L1268` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L472) · [Before (L1266-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1266-L1268)

```diff
-       A: () => hZ,
-       C: () => zZ,
-       F: () => gZ,
+       c: () => xh,
```

#### 53. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1271` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L476) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1271)

```diff
-       l: () => qZ,
+       j: () => vh,
```

#### 54. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1274-L1275` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L480-L481) · [Before (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1274-L1275)

```diff
-       t: () => KZ,
-       w: () => nZ
+       u: () => Zh,
+       v: () => nh
```

#### 55. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1277-L1294` → after: `L483-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L483-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L483-L486) · [Before (L1277-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1277-L1294)

```diff
-     var aZ = QZ(10230),
-       sZ = QZ(10249),
-       GZ = QZ(10245),
-       pZ = QZ(10409);
-     const yZ = {
-         nameMax: aZ.p,
-         descriptionMax: aZ.h,
-         productMin: aZ.q.product.min.toLocaleString(),
-         productMax: aZ.q.product.max.toLocaleString(),
-         membershipMin: aZ.q.membership.min,
-         membershipMax: aZ.q.membership.max,
-         skusMax: aZ.l,
-         pendingMax: aZ.j
-       },
-       rZ = {
-         product: "Gold Coin",
- ... (2 more removed lines; see GitHub link above)
+     const xh = Math.PI / 2 - .001,
+       Vh = .0066 * Math.PI / 180,
+       kh = 2 * Math.PI,
+       Oh = 1e-9;
```

#### 56. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1297-L1298` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L489) · [Before (L1297-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1297-L1298)

```diff
-       var QZ;
-       return null !== (QZ = (0, GZ.o)(fZ)) && void 0 !== QZ ? QZ : rZ[ZZ]
+       bh.heading = hh.heading, bh.pitch = hh.pitch
```

#### 57. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1301-L1327` → after: `L492-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L492-L494) · [Before (L1301-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1301-L1327)

```diff
-     function gZ(ZZ) {
-       return {
-         sku: "",
-         name: "",
-         description: "",
-         icon: rZ[ZZ],
-         price: String(aZ.q[ZZ].min)
-       }
-     }
- 
-     function IZ(ZZ) {
-       var fZ;
-       return null !== (fZ = ZZ.draft) && void 0 !== fZ ? fZ : ZZ.live
-     }
- 
-     function CZ(ZZ) {
- ... (11 more removed lines; see GitHub link above)
+     function Zh(hh, bh) {
+       const Bh = bh - hh;
+       return Bh - kh * Math.floor((Bh + Math.PI) / kh)
```

#### 58. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1331` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L498-L500) · [Before (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1331)

```diff
-       return ZZ.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, aZ.r).replace(/_+$/, "")
+       if (!Number.isFinite(hh)) return hh;
+       const bh = hh - kh * Math.floor(hh / kh);
+       return bh < kh ? bh : 0
```

#### 59. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1334-L1336` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L503-L504) · [Before (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1334-L1336)

```diff
-     function vZ(ZZ) {
-       const fZ = ZZ.replace(/\s/g, "");
-       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(fZ) ? Number(fZ.replace(/[,.']/g, "")) : NaN
+     function nh(hh, bh) {
+       return hh + Zh(hh, bh)
```

#### 60. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1340-L1345` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L508) · [Before (L1340-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1340-L1345)

```diff
-       return {
-         name: ZZ.name.trim(),
-         description: ZZ.description.trim(),
-         icon: ZZ.icon,
-         price: vZ(ZZ.price)
-       }
+       return Math.max(-xh, Math.min(xh, hh))
```

#### 61. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1349-L1357` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L512-L513) · [Before (L1349-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1349-L1357)

```diff
-       const GZ = {};
-       null !== QZ && ((0, aZ.x)(fZ.sku) ? QZ.some((ZZ => ZZ.sku === fZ.sku)) && (GZ.sku = "creatorMonetise:skuTaken") : GZ.sku = "" === fZ.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
-       const pZ = fZ.name.trim();
-       "" === pZ ? GZ.name = "creatorMonetise:nameMissing" : pZ.length > aZ.p && (GZ.name = "creatorMonetise:nameTooLong"), fZ.description.trim().length > aZ.h && (GZ.description = "creatorMonetise:descriptionTooLong");
-       const {
-         min: yZ,
-         max: rZ
-       } = aZ.q[ZZ], NZ = vZ(fZ.price);
-       return NZ >= yZ && NZ <= rZ || (GZ.price = `creatorMonetise:priceRange_${ZZ}`), (0, sZ.q)(fZ.icon) || (GZ.icon = "creatorMonetise:iconMissing"), GZ
+       const xh = Math.cos(bh);
+       return Bh[0] = xh * Math.sin(hh), Bh[1] = -Math.sin(bh), Bh[2] = xh * Math.cos(hh), Bh
```

#### 62. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1360-L1362` → after: `L516-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L516-L518) · [Before (L1360-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1360-L1362)

```diff
-     function zZ(ZZ, fZ) {
-       const QZ = IZ(ZZ);
-       return null !== QZ && 0 === (0, pZ.f)(QZ, fZ).length
+     function Th(hh, bh, Bh, xh) {
+       const Vh = Math.sqrt(hh * hh + Bh * Bh);
+       return Vh < Oh && Math.abs(bh) < Oh || (Vh >= Oh && (xh.heading = Math.atan2(hh, Bh)), xh.pitch = oh(Math.atan2(-bh, Vh) + 0)), xh
```

#### 63. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1366-L1380` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L522) · [Before (L1366-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1366-L1380)

```diff
-       return null !== ZZ && zZ(ZZ, uZ(fZ))
-     }
- 
-     function oZ(ZZ) {
-       switch (ZZ.outcome) {
-         case "conflict":
-           return "creatorMonetise:saveConflict";
-         case "limit":
-           return `creatorMonetise:limit_${ZZ.limit}`;
-         case "notAllowed":
-           return "creatorMonetise:saveNotAllowed";
-         case "failed":
-           return "creatorMonetise:saveFailed"
-       }
-       return console.warn("Unknown creator product write outcome", ZZ), "creatorMonetise:saveFailed"
+       return Th(hh[0], hh[1], hh[2], bh)
```

#### 64. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1383-L1408` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L525-L526) · [Before (L1383-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1383-L1408)

```diff
-     function nZ(ZZ, fZ) {
-       if ("invalid" === ZZ.outcome) switch (ZZ.problem) {
-         case "name":
-         case "description":
-         case "price":
-         case "icon":
-         case "sku":
-           return {
-             field: ZZ.problem, key: `creatorMonetise:invalid_${ZZ.problem}`
-           };
-         case "membershipPrice":
-           return {
-             field: "price", key: "creatorMonetise:membershipPriceLocked"
-           };
-         case "kindChange":
-           return {
- ... (10 more removed lines; see GitHub link above)
+     function th(hh, bh, Bh) {
+       return Th(bh[0] - hh[0], bh[1] - hh[1], bh[2] - hh[2], Bh)
```

#### 65. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1411` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L529) · [Before (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1411)

```diff
-   10223: (ZZ, fZ, QZ) => {
+   43130: (hh, bh, Bh) => {
```

#### 66. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1413-L1414` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L531-L534) · [Before (L1413-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1413-L1414)

```diff
-       d: () => GZ,
-       g: () => sZ
+       b: () => Wh,
+       e: () => Rh,
+       f: () => oh,
+       j: () => nh
```

#### 67. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1416` → after: `L536-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L536-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L536-L541) · [Before (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1416)

```diff
-     var aZ = QZ(10230);
+     var xh = Bh(42866);
+     const Vh = -10 * Math.PI / 180,
+       kh = 80 * Math.PI / 180,
+       Oh = 10 * Math.PI / 180;
+     let vh = 0,
+       Zh = 0;
```

#### 68. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1418-L1419` → after: `L543-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L543-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L543-L545) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1418-L1419)

```diff
-     function sZ(ZZ, fZ) {
-       return ZZ.some((ZZ => ZZ.sku === fZ.sku)) ? ZZ.map((ZZ => ZZ.sku === fZ.sku ? fZ : ZZ)) : [...ZZ, fZ]
+     function Rh(hh, bh, Bh) {
+       const Vh = Bh * xh.e;
+       vh += hh * Vh, Zh += bh * Vh
```

#### 69. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1423` → after: `L549-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L549-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L549-L598) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1423)

```diff
-       return ZZ.reduce(((ZZ, fZ) => ZZ + fZ.products.filter(aZ.e).length), 0)
+       hh.dragHeading = vh, hh.dragPitch = Zh, vh = 0, Zh = 0
+     }
+ 
+     function oh() {
+       vh = 0, Zh = 0
+     }
+     class Wh {
+       constructor() {
+         this.yaw = 0, this.pitch = 0, this.framePitch = 0
+       }
+       update(hh) {
+         var bh, Bh;
+         const Vh = null !== (bh = hh.dragHeading) && void 0 !== bh ? bh : 0,
+           kh = null !== (Bh = hh.dragPitch) && void 0 !== Bh ? Bh : 0;
+         if (this.framePitch = 0, !Number.isFinite(Vh) || !Number.isFinite(kh) || 0 === Vh && 0 === kh) return;
+         this.yaw = (0, xh.u)(0, this.yaw + Vh);
+ ... (34 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1426` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L601) · [Before (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1426)

```diff
-   10245: (ZZ, fZ, QZ) => {
+   43127: (hh, bh, Bh) => {
```

#### 71. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1428-L1430` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L603-L604) · [Before (L1428-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1428-L1430)

```diff
-       d: () => gZ,
-       g: () => uZ,
-       j: () => yZ,
+       e: () => Oh,
+       i: () => Vh,
```

#### 72. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1432` → after: `L606-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L606-L609) · [Before (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1432)

```diff
-       o: () => zZ
+       p: () => xh,
+       r: () => nh,
+       v: () => oh,
+       w: () => Zh
```

#### 73. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1434-L1437` → after: `L611-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L611-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L611-L614) · [Before (L1434-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1434-L1437)

```diff
-     var aZ = QZ(10249),
-       sZ = QZ(10251),
-       GZ = QZ(10105);
-     const pZ = 120;
+     const xh = [0, 0, 1, 1],
+       Vh = [.42, 0, 1, 1],
+       kh = [0, 0, .58, 1],
+       Oh = [.42, 0, .58, 1];
```

#### 74. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1440` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L617) · [Before (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1440)

```diff
-       return ZZ.replace(/-/g, " ")
+       return Math.min(1, Math.max(0, hh))
```

#### 75. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1443-L1444` → after: `L620-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L620-L623) · [Before (L1443-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1443-L1444)

```diff
-     function rZ(ZZ) {
-       return yZ(ZZ.toLowerCase()).replace(/\s+/g, " ").trim()
+     function Zh(hh, bh, Bh) {
+       const xh = 1 - Bh,
+         Vh = Bh * Bh;
+       return 3 * (xh * xh) * Bh * hh + 3 * xh * Vh * bh + Vh * Bh
```

#### 76. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1447-L1457` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L626-L628) · [Before (L1447-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1447-L1457)

```diff
-     function NZ(ZZ, fZ) {
-       const QZ = [
-         [],
-         [],
-         []
-       ];
-       for (const aZ of ZZ) {
-         const ZZ = yZ(aZ.toLowerCase()),
-           sZ = ZZ.indexOf(fZ); - 1 !== sZ && QZ[ZZ === fZ ? 0 : 0 === sZ || " " === ZZ[sZ - 1] ? 1 : 2].push(aZ)
-       }
-       return QZ
+     function Rh(hh, bh, Bh) {
+       const xh = 1 - Bh;
+       return 3 * (xh * xh) * hh + 6 * xh * Bh * (bh - hh) + 3 * (Bh * Bh) * (1 - bh)
```

#### 77. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1461-L1465` → after: `L632-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L632-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L632-L645) · [Before (L1461-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1461-L1465)

```diff
-       if ("" === fZ) {
-         const fZ = "items" === ZZ ? (0, aZ.e)() : sZ.h;
-         return {
-           shown: "items" === ZZ ? fZ.slice(0, pZ) : fZ,
-           total: fZ.length
+       const Bh = vh(hh);
+       if (0 === Bh || 1 === Bh) return Bh;
+       const xh = vh(bh[0]),
+         Vh = bh[1],
+         kh = vh(bh[2]),
+         Oh = bh[3];
+       if (xh === Vh && kh === Oh) return Bh;
+       let nh = Bh,
+         oh = !1;
+       for (let Wh = 0; Wh < 8; Wh++) {
+         const hh = Zh(xh, kh, nh) - Bh;
+         if (Math.abs(hh) < 1e-6) {
+           oh = !0;
+           break
```

#### 78. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1468-L1478` → after: `L651-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L651-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L651-L659) · [Before (L1468-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1468-L1478)

```diff
-       const QZ = NZ((0, aZ.e)(), fZ),
-         GZ = NZ(sZ.h, fZ),
-         yZ = [];
-       let rZ = pZ;
-       for (let aZ = 0; aZ < QZ.length; aZ++) {
-         const ZZ = QZ[aZ].slice(0, rZ);
-         rZ -= ZZ.length, yZ.push(...GZ[aZ], ...ZZ)
-       }
-       return {
-         shown: yZ,
-         total: QZ.flat().length + GZ.flat().length
+       if (!oh) {
+         let hh = 0,
+           bh = 1;
+         nh = Bh;
+         for (let Vh = 0; Vh < 12; Vh++) {
+           const Vh = Zh(xh, kh, nh);
+           if (Math.abs(Vh - Bh) < 1e-6) break;
+           Bh > Vh ? hh = nh : bh = nh, nh = (hh + bh) / 2
+         }
```

#### 79. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1483` → after: `L665-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L665-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L665-L691) · [Before (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1483)

```diff
-       return rZ(ZZ).split(" ").map((ZZ => ZZ.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
+       switch (hh) {
+         case "linear":
+           return xh;
+         case "easeIn":
+           return Vh;
+         case "easeOut":
+           return kh;
+         case "easeInOut":
+           return Oh;
+         default:
+           return hh
+       }
+     }
+   },
+   42740: (hh, bh, Bh) => {
+     const xh = JSON.parse('{"classicGame":{"loseItemsIfLogOutTip":"You will lose your items if you log out when less than 80hp and hit by a player within the last 8 seconds.","protectLandWithProtectorsTip":"Protect your land and chests with protectors - craft them from diamonds", … [truncated]
+ ... (11 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1485` → after: `L693-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L693-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L693-L713) · [Before (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1485)

```diff
-     const CZ = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter",  … [truncated]
+ 
+     function kh() {
+       return xh
+     }
+   },
+   42937: (hh, bh, Bh) => {
+     function xh(hh, bh) {
+       return hh.size === bh.size && [...hh].every((hh => bh.has(hh)))
+     }
+     Bh.d(bh, {
+       d: () => xh
+     })
+   },
+   42871: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh,
+ ... (5 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1488-L1491` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L716-L717) · [Before (L1488-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1488-L1491)

```diff
-       const fZ = new Map;
-       for (const QZ of ZZ) {
-         const ZZ = IZ(QZ).join(" ");
-         fZ.has(ZZ) || fZ.set(ZZ, QZ)
+       return Vh = hh, () => {
+         Vh === hh && (Vh = null)
```

#### 82. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1498-L1513` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L722) · [Before (L1498-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1498-L1513)

```diff
-       return vZ ??= {
-         items: KZ((0, aZ.e)()),
-         symbols: KZ(sZ.h.filter((ZZ => CZ.has(ZZ))))
-       }, vZ
-     }
- 
-     function qZ(ZZ, fZ) {
-       for (let QZ = ZZ.length; QZ > 0; QZ--)
-         for (let aZ = ZZ.length - QZ; aZ >= 0; aZ--) {
-           const sZ = ZZ.slice(aZ, aZ + QZ),
-             pZ = sZ[QZ - 1];
-           for (const ZZ of new Set([(0, GZ.p)(pZ), pZ])) {
-             const QZ = fZ.get([...sZ.slice(0, -1), ZZ].join(" "));
-             if (void 0 !== QZ) return QZ
-           }
-         }
+       return null !== Vh
```

#### 83. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1516-L1522` → after: `L725-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L725-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L725-L730) · [Before (L1516-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1516-L1522)

```diff
-     function zZ(ZZ) {
-       var fZ, QZ;
-       const {
-         items: aZ,
-         symbols: sZ
-       } = uZ(), GZ = IZ(ZZ);
-       return null !== (fZ = null !== (QZ = qZ(GZ, aZ)) && void 0 !== QZ ? QZ : qZ(GZ, sZ)) && void 0 !== fZ ? fZ : null
+     function vh(hh, bh, Bh, kh) {
+       const Oh = function(hh, bh) {
+         return "randomCannon" === hh || "randomFirecracker" === hh ? "explosion" : hh.startsWith("gun") ? /_shot_|^headshot/.test(bh) ? "combat" : null : hh.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(bh) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
+       }(hh, bh);
+       if (null === Oh || !Vh) return;
+       Bh * Bh + kh * kh >= xh && Vh(Oh, Math.PI / 2 - Math.atan2(kh, Bh))
```

#### 84. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1525` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L733) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1525)

```diff
-   10409: (ZZ, fZ, QZ) => {
+   13664: (hh, bh, Bh) => {
```

#### 85. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1527-L1528` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L735) · [Before (L1527-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1527-L1528)

```diff
-       A: () => KZ,
-       c: () => NZ,
+       b: () => Vh,
```

#### 86. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1531-L1536` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L738) · [Before (L1531-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1531-L1536)

```diff
-       l: () => IZ,
-       p: () => GZ,
-       s: () => gZ,
-       v: () => yZ,
-       w: () => pZ,
-       z: () => rZ
+       k: () => Zh
```

#### 87. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1538` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L740-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L740-L742) · [Before (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1538)

```diff
-     var aZ = QZ(10230);
+     var xh = Bh(23);
+     const Vh = "touchSprintChanged";
+     let kh = !0;
```

#### 88. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1540-L1542` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L744-L745) · [Before (L1540-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1540-L1542)

```diff
-     function sZ(ZZ, fZ) {
-       const QZ = [];
-       return "disabled" === ZZ.status ? QZ.push(ZZ.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === ZZ.status || "pendingReview" === ZZ.status && !fZ) && QZ.push(ZZ.status), null === ZZ.draft || null === ZZ.live || fZ ? GZ(ZZ) && QZ.push("changeRejected … [truncated]
+     function Oh() {
+       return kh
```

#### 89. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1546` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L749) · [Before (L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1546)

```diff
-       return ("approved" === ZZ.status || "disabled" === ZZ.status) && null !== ZZ.rejectionReason
+       hh !== kh && (kh = hh, xh.i.OW(Vh, hh))
```

#### 90. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1549-L1550` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L752-L753) · [Before (L1549-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1549-L1550)

```diff
-     function pZ(ZZ) {
-       return null !== ZZ.rejectionReason
+     function Zh(hh, bh) {
+       return null !== hh && null !== bh && hh > bh
```

#### 91. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1554` → after: `L766-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L766-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L766-L770) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1554)

```diff
-       return "disabled" === ZZ.status && !ZZ.disabledByDeveloper
+       let {
+         action: bh,
+         flags: Bh
+       } = hh;
+       return "mid-fire" === bh && 0 !== (Bh & xh.b.AltLeftClick)
```

#### 92. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1558` → after: `L775-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L775-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L775-L777) · [Before (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1558)

```diff
-       return "disabled" === ZZ.status && ZZ.disabledByDeveloper
+       return Oh.add(hh), () => {
+         Oh.delete(hh)
+       }
```

#### 93. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1561-L1562` → after: `L780-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L780-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L780-L790) · [Before (L1561-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1561-L1562)

```diff
-     function NZ(ZZ, fZ) {
-       return fZ ? rZ(ZZ) : yZ(ZZ)
+     function Zh(hh) {
+       const bh = Vh.b[255 & hh];
+       if (void 0 === bh) return;
+       const Bh = hh >>> 8 & 255,
+         kh = {
+           action: bh,
+           down: 0 !== (Bh & xh.b.Down),
+           flags: Bh,
+           press: hh >>> 16
+         };
+       for (const xh of Oh) xh(kh)
```

#### 94. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1566` → after: `L811-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L811-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L811-L813) · [Before (L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1566)

```diff
-       return "approved" === ZZ.status || NZ(ZZ, fZ) || fZ && yZ(ZZ)
+       if (Rh = 0 !== hh || 0 !== bh, (0, Oh.d)() && Rh) return !1;
+       const Bh = (0, kh.w)(Vh.j.Joystick, 0, hh, bh, 0);
+       return Bh && (nh[0] = hh, nh[1] = bh), Bh
```

#### 95. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1569-L1570` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L816-L817) · [Before (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1569-L1570)

```diff
-     function IZ(ZZ) {
-       return (0, aZ.e)(ZZ) || gZ(ZZ, !0)
+     function Wh() {
+       return Rh
```

#### 96. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1573-L1576` → after: `L820-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L820-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L820-L826) · [Before (L1573-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1573-L1576)

```diff
-       rejected: 0,
-       pendingReview: 1,
-       approved: 2,
-       disabled: 3
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+       Interact: 6,
+       Boost: 7
```

#### 97. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1580-L1586` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L830) · [Before (L1580-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1580-L1586)

```diff
-       return [...ZZ].sort(((ZZ, fZ) => {
-         const QZ = pZ(ZZ) ? 0 : 1,
-           sZ = pZ(fZ) ? 0 : 1,
-           GZ = (0, aZ.e)(ZZ) ? 0 : 1,
-           yZ = (0, aZ.e)(fZ) ? 0 : 1;
-         return QZ - sZ || CZ[ZZ.status] - CZ[fZ.status] || GZ - yZ || (ZZ.sku < fZ.sku ? -1 : ZZ.sku > fZ.sku ? 1 : 0)
-       }))
+       return hh.classList.contains("TouchKeyHit") && fh() ? null : hh.firstElementChild
```

#### 98. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1595-L1646` → after: `L833-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L833-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L833-L836) · [Before (L1595-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1595-L1646)

```diff
-     function uZ(ZZ, fZ) {
-       return vZ.filter((QZ => ZZ[QZ] !== fZ[QZ]))
-     }
-   },
-   10220: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       A: () => vZ,
-       d: () => gZ,
-       e: () => hZ,
-       g: () => uZ,
-       h: () => CZ,
-       j: () => KZ,
-       k: () => qZ,
-       n: () => IZ,
-       o: () => NZ,
-       p: () => rZ,
- ... (36 more removed lines; see GitHub link above)
+     function th(hh) {
+       return hh.classList.contains("TouchKeyHit") && !hh.classList.contains("CanvasZone") ? {
+         whole: !fh(),
+         keyBox: null
```

#### 99. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1648-L1657` → after: `L838-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L838-L839) · [Before (L1648-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1648-L1657)

```diff
-         cursor: fZ,
-         schematicId: QZ
-       }, {
-         retries: 2
-       });
-       if ("ok" !== aZ.outcome) throw new Error(`Creator products on sale answered ${aZ.outcome}`);
-       return {
-         items: aZ.items,
-         gamesWithMore: aZ.gamesWithMore,
-         cursor: aZ.cursor
+         whole: !1,
+         keyBox: Xh(Hh(hh))
```

#### 100. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1661-L1724` → after: `L843-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L843-L844) · [Before (L1661-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1661-L1724)

```diff
-     function vZ(ZZ) {
-       const {
-         userContext: fZ,
-         isUserContextUpdating: QZ
-       } = (0, GZ.d)();
-       return (0, pZ.h)((async () => {
-         const QZ = await sZ.c.makeSocialApiRequest("/social/creator-sales/summary", fZ, {
-           schematicId: ZZ
-         }, {
-           retries: 2
-         });
-         if ("ok" !== QZ.outcome) throw new Error(`Creator sales summary answered ${QZ.outcome}`);
-         return QZ.summary
-       }), [fZ, ZZ], !QZ, "Failed to load creator sales")
-     }
-     async function uZ(ZZ, fZ, QZ) {
- ... (48 more removed lines; see GitHub link above)
+     function fh() {
+       return document.documentElement.classList.contains(vh.o)
```

#### 101. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1728-L1774` → after: `L848-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L848-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L848-L850) · [Before (L1728-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1728-L1774)

```diff
-       const {
-         userContext: fZ,
-         isUserContextUpdating: QZ
-       } = (0, GZ.d)(), [sZ, rZ] = (0, pZ.k)((async () => await hZ(fZ, ZZ)), [fZ, ZZ], !QZ, "Failed to load creator products", {
-         keepOnReload: fZ => fZ.schematicId === ZZ
-       });
-       return {
-         state: sZ,
-         onProduct: (0, aZ.useCallback)((ZZ => {
-           rZ((fZ => ({
-             ...fZ,
-             products: (0, yZ.g)(fZ.products, ZZ)
-           })))
-         }), [rZ]),
-         onDeleted: (0, aZ.useCallback)((ZZ => {
-           rZ((fZ => {
- ... (31 more removed lines; see GitHub link above)
+       return !(hh instanceof HTMLElement) || hh.offsetWidth <= 0 || hh.offsetHeight <= 0 ? null : {
+         width: hh.offsetWidth,
+         height: hh.offsetHeight
```

#### 102. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1785-L1797` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L855-L856) · [Before (L1785-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1785-L1797)

```diff
-       const QZ = new Date(fZ).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
-       return (0, aZ.i)(ZZ, "creatorPayout:salesTitle", fZ, {
-         day: "numeric",
-         month: "short",
-         year: QZ,
-         hour: "2-digit",
-         minute: "2-digit"
-       })
-     }
-   },
-   10421: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ, QZ, aZ) {
-       return QZ && aZ ? ZZ("creatorPayout:buyerYou") : null !== fZ && void 0 !== fZ ? fZ : ZZ("creatorPayout:buyerDeleted")
+       const Bh = hh => Math.min(65535, Math.round(4 * hh));
+       return (Bh(hh) | Bh(bh) << 16) >>> 0
```

#### 103. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1826-L1831` → after: `L860-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L860-L863) · [Before (L1826-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1826-L1831)

```diff
-       let fZ = GZ[ZZ];
-       const QZ = ZZ.split(" ");
-       if (QZ.splice(QZ.length - 2, 2), QZ.length > 0) {
-         const ZZ = QZ.join(" "),
-           aZ = sZ[ZZ];
-         aZ && (fZ = aZ)
+       return {
+         x: hh.left + hh.width / 2,
+         y: hh.top + hh.height / 2,
+         radius: Math.min(hh.width, hh.height) / 2
```

#### 104. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1835-L1862` → after: `L866-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L866-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L866-L868) · [Before (L1835-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1835-L1862)

```diff
-     QZ.d(fZ, {
-       e: () => GZ,
-       i: () => aZ
-     });
-     const sZ = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
- ... (12 more removed lines; see GitHub link above)
+     const wh = new class {
+       constructor(hh) {
+         this.write = hh, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
```

#### 105. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1864-L1985` → after: `L870-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L870-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L870-L902) · [Before (L1864-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1864-L1985)

```diff
-   },
-   10393: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => aZ
-     });
-     const aZ = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
- ... (106 more removed lines; see GitHub link above)
+       set(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         bh ? this.elements.set(hh, {
+           element: bh,
+           hidden: Bh
+         }) : this.elements.delete(hh), this.measureOne(hh)
+       }
+       measure() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           left: this.canvasLeft,
+           top: this.canvasTop
+         };
+         this.canvasLeft = hh.left, this.canvasTop = hh.top;
+         for (const bh of this.elements.keys()) this.measureOne(bh)
+       }
+       hitZone(hh, bh) {
+ ... (17 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1987-L1996` → after: `L904-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L904-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L904-L924) · [Before (L1987-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L1987-L1996)

```diff
-       },
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
+         return Bh
+       }
+       measureOne(hh) {
+         const bh = this.shown(hh);
+         if (!bh) return void this.write(Vh.j.TouchZone, hh, 0, 0, 0);
+         const {
+           rect: Bh,
+           element: xh
+         } = bh, kh = mh(Bh);
+         this.write(Vh.j.TouchZone, hh, kh.x - this.canvasLeft, kh.y - this.canvasTop, Kh(Bh.width, Bh.height));
+         const Oh = Xh(Hh(xh));
+         this.write(Vh.j.TouchZone, 256 | hh, 0, 0, Oh ? Kh(Oh.width, Oh.height) : 0)
+       }
+       shown(hh) {
+         const bh = this.elements.get(hh),
+           Bh = xh.d.get("worldPanelHud");
+ ... (5 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2027` → after: `L927-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L927-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L927-L930) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2027)

```diff
-     }
+     }(kh.w);
+     (0, Zh.m)(vh.i, (() => {
+       wh.measure()
+     }))
```

#### 108. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2029` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L932) · [Before (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2029)

```diff
-   10249: (ZZ, fZ, QZ) => {
+   39766: (hh, bh, Bh) => {
```

#### 109. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2031-L2033` → after: `L934-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L934-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L934-L936) · [Before (L2031-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2031-L2033)

```diff
-       e: () => qZ,
-       i: () => zZ,
-       l: () => vZ,
+       d: () => Wh,
+       g: () => Oh,
+       k: () => oh,
```

#### 110. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2035` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L938) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2035)

```diff
-       q: () => CZ
+       n: () => Zh
```

#### 111. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2037-L2043` → after: `L940-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L940-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L940-L1015) · [Before (L2037-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2037-L2043)

```diff
-     var aZ = QZ(10251),
-       sZ = QZ(10260),
-       GZ = QZ(10258),
-       pZ = QZ(155);
-     const yZ = new Set(["Air", "Unloaded", "temp"]),
-       rZ = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       NZ = new Set(aZ.h);
+     var xh = Bh(133);
+     const Vh = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
+       kh = {
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+ ... (60 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2047-L2055` → after: `L1019-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1019-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1019-L1021) · [Before (L2047-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2047-L2055)

```diff
-       return !yZ.has(ZZ) && !rZ.test(ZZ) && (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.name) === ZZ
-     }
- 
-     function IZ(ZZ) {
-       return NZ.has(ZZ)
-     }
- 
-     function CZ(ZZ) {
-       return gZ(ZZ) || IZ(ZZ)
+       return null !== (bh = kh[hh]) && void 0 !== bh ? bh : {
+         translationKey: ""
+       }
```

#### 113. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2057` → after: `L1023-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1023-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1023-L1074) · [Before (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2057)

```diff
-     const KZ = ["SuperGem", "MemberCore"];
+     const vh = {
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
+         min: 5,
+ ... (36 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2069-L2070` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1081-L1082) · [Before (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2069-L2070)

```diff
-       var fZ, QZ;
-       return ("GrayscaleArmour" === (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.type) || Object.hasOwn(GZ.e, ZZ)) && null !== (QZ = (0, GZ.i)(ZZ)) && void 0 !== QZ ? QZ : null
+       var bh;
+       return !0 === (null === hh || void 0 === hh || null === (bh = hh.customAttributes) || void 0 === bh ? void 0 : bh.cannotEnchant)
```

#### 115. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2091-L2098` → after: `L1086-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1086-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1086-L1095) · [Before (L2091-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2091-L2098)

```diff
-       return "string" === typeof ZZ && sZ.test(ZZ)
-     }
-     const pZ = 40,
-       yZ = 200,
-       rZ = {
-         product: {
-           min: 250,
-           max: 1e4
+       const bh = Math.sin(hh / 80),
+         Bh = hh => {
+           if (hh <= 0) return 0;
+           if (hh > 1) return 1;
+           let bh = 0;
+           const Bh = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let xh = 0; xh < Bh.length; xh++) {
+             bh += (xh % 2 === 0 ? 1 : -1) * Bh[xh] * Math.pow(hh, 2 + xh) / (2 + xh)
+           }
+           return 72 * bh
```

#### 116. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2100-L2110` → after: `L1097-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1097-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1097-L1113) · [Before (L2100-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2100-L2110)

```diff
-         membership: {
-           min: 1,
-           max: 10
-         }
-       },
-       NZ = {
-         product: 30,
-         membership: 5
-       },
-       gZ = 100,
-       IZ = 20;
+         xh = .3 - .78 * bh,
+         Vh = .5 - .78 * bh,
+         kh = .6 - .7 * bh,
+         Oh = .8 - .6 * bh;
+       let vh = Bh(xh),
+         Zh = Bh(Vh) - vh,
+         Rh = Bh(kh) - Zh - vh,
+         nh = Bh(Oh) - Rh - Zh - vh;
+       xh < .041 && (Zh /= 1 - vh, Rh /= 1 - vh, nh /= 1 - vh, vh = 0), Vh < .041 && (vh /= 1 - Zh, Rh /= 1 - Zh, nh /= 1 - Zh, Zh = 0), kh < .041 && (vh /= 1 - Rh, Zh /= 1 - Rh, nh /= 1 - Rh, Rh = 0), Oh < .041 && (vh /= 1 - nh, Zh /= 1 - nh, Rh /= 1 - nh, nh = 0);
+       return {
+         commonProb: vh,
+         uncommonProb: Zh,
+         rareProb: Rh,
+         epicProb: nh,
+         legendaryProb: 1 - (nh + Rh + Zh + vh)
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2113` → after: `L1116-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1116-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1116-L1138) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2113)

```diff
-       return void 0 !== ZZ.draft && null !== ZZ.draft && "rejected" !== ZZ.status
+       const {
+         commonProb: bh,
+         uncommonProb: Bh,
+         rareProb: xh,
+         epicProb: Vh,
+         legendaryProb: kh
+       } = nh(hh);
+       return [{
+         item: "Tier 1",
+         weight: bh
+       }, {
+         item: "Tier 2",
+         weight: Bh
+       }, {
+         item: "Tier 3",
+         weight: xh
+ ... (7 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2116-L2117` → after: `L1141-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1141-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1141-L1149) · [Before (L2116-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2116-L2117)

```diff
-     function KZ(ZZ) {
-       return void 0 === ZZ.live || null === ZZ.live
+     function Wh(hh, bh) {
+       const {
+         min: Bh,
+         max: Vh
+       } = vh[hh][bh], kh = xh.e.sampleUniformIntDistribution(Bh, Vh, "includeMax");
+       return {
+         ...nh(kh),
+         level: kh
+       }
```

#### 119. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2121` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1152) · [Before (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2121)

```diff
-   10251: (ZZ, fZ, QZ) => {
+   43086: (hh, bh, Bh) => {
```

#### 120. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2124-L2132` → after: `L1156-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1156-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1156-L1160) · [Before (L2124-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2124-L2132)

```diff
-       h: () => sZ
-     });
-     const aZ = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       sZ = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
-   },
-   10380: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ,
-       g: () => GZ
+       g: () => Zh,
+       k: () => kh,
+       o: () => Rh,
+       r: () => xh,
+       t: () => vh
```

#### 121. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2134-L2136` → after: `L1162-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1162-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1162-L1183) · [Before (L2134-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/127.js#L2134-L2136)

```diff
-     var aZ = QZ(10310);
-     const sZ = "Air",
-       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     let xh = function(hh) {
+         return hh[hh.DEFAULT = 0] = "DEFAULT", hh[hh.BOAT = 1] = "BOAT", hh[hh.GLIDER = 2] = "GLIDER", hh[hh.BALLOON = 3] = "BALLOON", hh[hh.SLEEPING = 4] = "SLEEPING", hh[hh.RIDING_MOB = 5] = "RIDING_MOB", hh[hh.CAR = 6] = "CAR", hh[hh.HOVERCRAFT = 7] = "HOVERCRAFT", hh
+       }({}),
+       Vh = function(hh) {
+         return hh[hh.WOOD = 0] = "WOOD", hh[hh.OBSIDIAN = 1] = "OBSIDIAN", hh[hh.SPEED = 2] = "SPEED", hh
+       }({}),
+       kh = function(hh) {
+         return hh[hh.WOOD = 0] = "WOOD", hh[hh.IRON = 1] = "IRON", hh[hh.GOLD = 2] = "GOLD", hh[hh.DIAMOND = 3] = "DIAMOND", hh
+       }({}),
+       Oh = function(hh) {
+         return hh[hh.YELLOW = 0] = "YELLOW", hh[hh.WHITE = 1] = "WHITE", hh[hh.RED = 2] = "RED", hh[hh.PURPLE = 3] = "PURPLE", hh[hh.PINK = 4] = "PINK", hh[hh.ORANGE = 5] = "ORANGE", hh[hh.MAGENTA = 6] = "MAGENTA", hh[hh.LIME = 7] = "LIME", hh[hh.LIGHT_GRAY = 8] = "LIGHT_GRAY", h … [truncated]
+       }({}),
+       vh = function(hh) {
+         return hh[hh.ROTATION_1 = 0] = "ROTATION_1", hh[hh.ROTATION_2 = 1] = "ROTATION_2", hh[hh.ROTATION_3 = 2] = "ROTATION_3", hh[hh.ROTATION_4 = 3] = "ROTATION_4", hh
+       }({}),
+       Zh = function(hh) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (142 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [128, 708];
+ export const ids = [128];
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L4)

```diff
-   55443: (ZZ, fZ, QZ) => {
+   10226: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L6-L12)

```diff
-       d: () => KZ,
-       e: () => CZ,
-       h: () => IZ,
-       i: () => NZ,
-       j: () => pZ,
-       l: () => gZ,
-       n: () => yZ
+       b: () => Wh
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L14-L34` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L8-L16) · [Before (L14-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L14-L34)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(55406),
-       GZ = QZ(55416);
-     const pZ = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new sZ.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (ZZ => {
-           this.setStatus(ZZ)
-         }), (() => {
-           this.setStatus(null)
-         })), this.getStatus = () => this.status, this.subscribe = ZZ => (this.listeners.add(ZZ), () => {
-           this.listeners.delete(ZZ)
-         })
-       }
-       setStatus(ZZ) {
-         this.status = ZZ;
-         for (const fZ of this.listeners) fZ()
- ... (5 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(1467),
+       kh = Bh(1937),
+       Oh = Bh(1806),
+       vh = Bh(1924),
+       Zh = Bh(8547),
+       Rh = Bh(1388),
+       nh = Bh(7804),
+       oh = Bh(1364);
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L36-L40` → after: `L18-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L18-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L18-L118) · [Before (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L36-L40)

```diff
-     function yZ() {
-       const [ZZ, fZ] = (0, aZ.useState)(pZ.getStatus);
-       return (0, aZ.useEffect)((() => (fZ(pZ.getStatus()), pZ.subscribe((() => {
-         fZ(pZ.getStatus())
-       })))), []), ZZ
+     function Wh(hh) {
+       let {
+         close: bh,
+         mode: Bh
+       } = hh;
+       const {
+         t: Wh,
+         selectedLanguage: Th
+       } = (0, Vh.D)(), {
+         userContext: Hh
+       } = (0, Rh.e)(), [th, fh] = (0, xh.useState)(null), [Xh, Kh] = (0, xh.useState)(0), [mh, wh] = (0, xh.useState)(null), [lh, Ch] = (0, xh.useState)(!1), [ih, Yh] = (0, xh.useState)(null), Qh = "ok" === (null === th || void 0 === th ? void 0 : th.outcome) ? th.agreement.versi … [truncated]
+         wh(Qh)
+       }), [Qh]), Ih = () => {
+         Kh((hh => hh + 1))
+       }, Jh = "refused" === (null === ih || void 0 === ih ? void 0 : ih.kind) ? "ok" === (null === th || void 0 === th ? void 0 : th.outcome) && (th.agreement.version === ih.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : ih && "creatorMonetise:a … [truncated]
+       (0, xh.useEffect)((() => {
+ ... (85 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L43-L45` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L130-L135) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L43-L45)

```diff
-     function rZ(ZZ, fZ) {
-       const QZ = (0, GZ.H)(ZZ.resetsAt, fZ);
-       return null === QZ ? "" : ` ${QZ}.`
+     function Oh(hh, bh, Bh) {
+       return "deletionPending" === Bh.reason ? hh("creatorMonetise:heldDeletionPending") : null === Bh.until ? hh("creatorMonetise:heldBanned") : hh("creatorMonetise:heldBannedUntil", {
+         date: (0, xh.g)(bh, "creatorMonetise:heldBannedUntil", Bh.until, {
+           dateStyle: "medium"
+         })
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L49-L61` → after: `L139-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L139-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L139-L154) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L49-L61)

```diff
-       var fZ;
-       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (ZZ.availability) {
-         case "guest":
-           return "Sign in and play for a week to use Bot.xd.";
-         case "tooNew":
-           return `Bot.xd unlocks in ${(0,GZ.f)((null!==(fZ=ZZ.availableFrom)&&void 0!==fZ?fZ:QZ)-QZ)}.`;
-         case "noUsageLeft":
-           return `You've used this week's Bot.xd usage.${rZ(ZZ,QZ)}`;
-         case "ok":
-         case "unavailable":
-           return null
-       }
+       let {
+         status: bh
+       } = hh;
+       const {
+         t: Bh,
+         selectedLanguage: vh
+       } = (0, xh.D)();
+       return null === bh.revokedAt && null !== bh.hold ? (0, kh.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Oh(Bh, vh.code, bh.hold)
+       }) : (null === bh.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", bh.dbId), (0, kh.jsx)("div", {
+         className: "StudioPageMessage",
+         children: (0, kh.jsx)(Vh.b, {
+           translationKey: "creatorMonetise:revokedLine"
+         })
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L65-L77` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L207-L210) · [Before (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L65-L77)

```diff
-       var fZ;
-       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (ZZ.availability) {
-         case "guest":
-           return !0;
-         case "tooNew":
-           return (null !== (fZ = ZZ.availableFrom) && void 0 !== fZ ? fZ : 0) > QZ;
-         case "noUsageLeft":
-           return ZZ.resetsAt > QZ;
-         case "ok":
-         case "unavailable":
-           return !1
-       }
+       let {
+         kind: bh
+       } = hh;
+       return "product" === bh ? (0, Vh.jsx)(xh.n, {}) : (0, Vh.jsx)(xh.f, {})
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L81` → after: `L214-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L214-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L214-L223) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L81)

```diff
-       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${rZ(ZZ,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
+       let {
+         kind: bh,
+         price: Bh
+       } = hh;
+       return (0, Vh.jsxs)("span", {
+         className: "CreatorProductPrice",
+         children: [(0, Vh.jsx)(kh, {
+           kind: bh
+         }), Bh.toLocaleString()]
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L84-L85` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L251-L255) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L84-L85)

```diff
-     function CZ(ZZ) {
-       return "guest" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.availability) ? "Log in to use Bot.xd." : null
+     function ih(hh, bh) {
+       const Bh = Math.floor((Date.now() - bh) / Wh.g);
+       return Bh < 1 ? hh("creatorMonetise:memberJoinedToday") : hh(1 === Bh ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
+         count: Bh
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L89-L91` → after: `L295-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L295-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L295-L340) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L89-L91)

```diff
-       var fZ, QZ;
-       const aZ = null === ZZ ? "" : null !== (fZ = NZ(ZZ)) && void 0 !== fZ ? fZ : "ok" === ZZ.availability ? (0, GZ.t)(ZZ) : "";
-       return null !== (QZ = CZ(ZZ)) && void 0 !== QZ ? QZ : `Bloxd's own AI. ${aZ}`.trim()
+       let {
+         close: bh,
+         membershipName: Bh,
+         isOwn: xh,
+         firstLoad: Vh,
+         load: Oh
+       } = hh;
+       const {
+         t: Zh
+       } = (0, vh.D)(), [Rh, oh] = (0, kh.useState)(0), Wh = (0, Kh.d)((() => 0 === Rh ? Vh : Oh()), [Rh], !0, "Failed to load a membership's members"), Th = "loaded" === Wh.status && Wh.data.length > 0 ? Wh.data : null;
+       return (0, Ch.jsxs)(th.h, {
+         close: bh,
+         className: "CreatorMembersPopup",
+         title: "creatorMonetise:membersTitle",
+         textOpts: {
+           title: {
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L150` → after: `L344-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L344-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L344-L378) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L150)

```diff
-       return ZZ > 36e5
+       var bh, Bh;
+       let {
+         product: xh,
+         label: Vh,
+         isOwn: Oh
+       } = hh;
+       const {
+         userContext: vh
+       } = (0, oh.e)(), [Zh, Rh] = (0, kh.useState)(null), {
+         schematicId: nh,
+         sku: Wh
+       } = xh, Hh = (0, kh.useCallback)((() => (0, wh.r)(vh, nh, Wh)), [vh, nh, Wh]), th = (0, kh.useCallback)((() => {
+         Rh(null)
+       }), []);
+       return (0, Ch.jsxs)(Ch.Fragment, {
+         children: [(0, Ch.jsx)("button", {
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L153-L156` → after: `L387-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L387-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L387-L413) · [Before (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L153-L156)

```diff
-     function pZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null === (QZ = ZZ.headers.get(fZ)) || void 0 === QZ ? void 0 : QZ.trim();
-       return void 0 !== aZ && /^\d+$/.test(aZ) ? Number(aZ) : null
+     function Nh(hh) {
+       let {
+         product: bh,
+         write: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, vh.D)(), {
+         userContext: Vh
+       } = (0, oh.e)(), {
+         busy: kh,
+         asking: Oh,
+         act: Rh,
+         ask: Wh
+       } = Bh;
+       return (0, Ch.jsxs)(nh.U, {
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L160-L162` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L417-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L417-L439) · [Before (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L160-L162)

```diff
-       var fZ;
-       const QZ = null !== (fZ = pZ(ZZ, "retry-after")) && void 0 !== fZ ? fZ : pZ(ZZ, "ratelimit-reset");
-       return null === QZ ? null : 1e3 * QZ
+       let {
+         product: bh,
+         draft: Bh,
+         write: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, vh.D)(), {
+         userContext: kh
+       } = (0, oh.e)(), {
+         busy: Oh,
+         asking: Rh,
+         act: Wh
+       } = xh;
+       return (0, Ch.jsxs)(nh._, {
+         disabled: Oh || Rh,
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L165-L166` → after: `L442-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L442-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L442-L471) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L165-L166)

```diff
-     function rZ(ZZ, fZ) {
-       return `${function(ZZ){var fZ;if("string"===typeof ZZ)return ZZ;if(429!==ZZ.status)return`http-${ZZ.status}`;if(GZ(null!==(fZ=yZ(ZZ))&&void 0!==fZ?fZ:0))return"yearly-limit";const QZ=pZ(ZZ,"retry-after");return null===QZ?"busy":`busy-ra${QZ}`}(fZ)}__${ZZ.replace(/[^A-Za-z0- … [truncated]
+     function Fh(hh) {
+       let {
+         product: bh,
+         write: Bh,
+         onEdit: xh
+       } = hh;
+       const {
+         t: kh
+       } = (0, vh.D)(), Rh = (0, ah.l)(), oh = "rejected" === bh.status ? bh.draft : null;
+       return (0, Ch.jsxs)("div", {
+         className: Vh()("CreatorProductRowOwner", {
+           CreatorProductRowOwnerRejected: null !== oh
+         }),
+         children: [(0, Oh.e)(bh) && (0, Ch.jsx)(Nh, {
+           product: bh,
+           write: Bh
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L168-L188` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L473) · [Before (L168-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L168-L188)

```diff
-     new class {
-       constructor(ZZ) {
-         this.loadReporter = ZZ, this.reportedCodes = new Set
-       }
-       report(ZZ, fZ) {
-         const QZ = rZ(ZZ, fZ);
-         "undefined" === typeof window || this.reportedCodes.has(QZ) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(QZ), this.loadReporter().then((fZ => {
-           let {
-             reportCappedWasmFailure: aZ
-           } = fZ;
-           aZ("ai_helper_failed", `World Code AI: ${ZZ} failed`, QZ)
-         })).catch((ZZ => {
-           console.error("World Code AI: couldn't report a failure", ZZ)
-         })))
-       }
-     }((() => QZ.e(302).then((() => QZ(42041)))));
- ... (5 more removed lines; see GitHub link above)
+     var sh = Bh(10453);
```

#### 17. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L192-L200` → after: `L477-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L477-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L477-L498) · [Before (L192-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L192-L200)

```diff
-       return {
-         format: null !== (fZ = ZZ.callFormat) && void 0 !== fZ ? fZ : "simple",
-         nativeTools: !0 === ZZ.nativeTools
-       }
-     }
-     class uZ extends Error {
-       constructor(ZZ, fZ) {
-         super(`World Code AI ${ZZ}`), this.reason = ZZ, this.why = fZ
-       }
+       let {
+         listing: Bh,
+         sku: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, vh.D)();
+       return (0, Ch.jsxs)("div", {
+         className: "CreatorProductRowText",
+         children: [(0, Ch.jsx)("div", {
+           className: "CreatorProductRowName",
+           children: null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : xh
+         }), null !== Bh && "" !== Bh.description && (0, Ch.jsx)("div", {
+           className: "CreatorProductRowDescription",
+           children: Bh.description
+         }), (0, Ch.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L205-L217` → after: `L512-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L512-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L512-L529) · [Before (L205-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L205-L217)

```diff
-         case "busy":
-           return "Bot.xd is busy right now.";
-         case "tooLarge":
-         case "failed":
-           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
-         case "timeout":
-           return "Bot.xd was thinking for too long and timed out.";
-         case "turnedAway":
-           return "Bot.xd was unable to answer.";
-         case "unavailable":
-           return "Bot.xd (free) can't answer for now.";
-         case "checkUnavailable":
-           return "The safety check isn't available right now."
+         case "name":
+           return (0, Ch.jsx)(Ch.Fragment, {
+             children: xh.name
+           });
+         case "description":
+           return (0, Ch.jsx)(Ch.Fragment, {
+             children: "" === xh.description ? kh("creatorMonetise:devNoDescription") : xh.description
+           });
+         case "icon":
+           return (0, Ch.jsx)(dh.e, {
+             name: xh.icon,
+             assets: Vh
+           });
+         case "price":
+           return (0, Ch.jsx)(mh.g, {
+             kind: Bh,
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L221-L227` → after: `L533-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L533-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L533-L557) · [Before (L221-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L221-L227)

```diff
-     function zZ(ZZ, fZ) {
-       var QZ, aZ, sZ, GZ, pZ;
-       const yZ = ZZ[null !== (QZ = fZ.index) && void 0 !== QZ ? QZ : 0] ??= {
-         name: "",
-         args: ""
-       };
-       yZ.name += null !== (aZ = null === (sZ = fZ.function) || void 0 === sZ ? void 0 : sZ.name) && void 0 !== aZ ? aZ : "", yZ.args += null !== (GZ = null === (pZ = fZ.function) || void 0 === pZ ? void 0 : pZ.arguments) && void 0 !== GZ ? GZ : ""
+     function ch(hh) {
+       let {
+         kind: bh,
+         live: Bh,
+         draft: xh,
+         assets: Vh
+       } = hh;
+       const {
+         t: Oh
+       } = (0, vh.D)();
+       return (0, Ch.jsx)("dl", {
+         className: "CreatorProductDevChange",
+         children: (0, sh.g)(Bh, xh).map((hh => (0, Ch.jsxs)(kh.Fragment, {
+           children: [(0, Ch.jsx)("dt", {
+             children: Oh(`creatorMonetise:devNew_${hh}`)
+           }), (0, Ch.jsx)("dd", {
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L231` → after: `L561-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L561-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L561-L606) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L231)

```diff
-       return "mcp" === ZZ ? "simple" : ZZ
+       let {
+         product: bh,
+         assets: Bh,
+         write: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, vh.D)(), {
+         userContext: kh
+       } = (0, oh.e)(), {
+         busy: Rh,
+         asking: Wh,
+         act: Th,
+         ask: Hh
+       } = xh;
+       return (0, Oh.m)(bh) ? (0, Ch.jsxs)("div", {
+ ... (30 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L235-L277` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L610) · [Before (L235-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L235-L277)

```diff
-       let sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       return nZ(ZZ, fZ, QZ, hZ(aZ), sZ).answer
-     }
- 
-     function nZ(ZZ, fZ, QZ, sZ, GZ) {
-       const pZ = QZ.flatMap((ZZ => {
-         const fZ = (0, CZ.g)(ZZ.name, ZZ.args);
-         return null === fZ ? [] : [(0, KZ.o)((0, aZ.d)(sZ), fZ.name, fZ.args)]
-       }));
-       let yZ = !1;
-       return 0 !== pZ.length || 0 !== (0, CZ.j)(ZZ, sZ).length || ZZ.includes("```") || (pZ.push(...GZ ? [] : (0, CZ.b)(fZ, sZ, NZ.y)), yZ = pZ.length > 0), {
-         answer: [ZZ, ...pZ].join("\n\n").trim(),
-         hasCallsFromReasoning: yZ
-       }
-     }
-     async function JZ(ZZ, fZ) {
- ... (27 more removed lines; see GitHub link above)
+       return !bh || xh || Bh && !hh.disabledByDeveloper ? Bh && (0, sh.e)(hh, !1) ? "owner" : null : "developer"
```

#### 22. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L281-L312` → after: `L614-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L614-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L614-L637) · [Before (L281-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L281-L312)

```diff
-       return ZZ.map((ZZ => ({
-         type: "function",
-         function: {
-           name: ZZ.name,
-           description: ZZ.description,
-           parameters: ZZ.inputSchema
-         }
-       })))
-     }
- 
-     function bZ(ZZ, fZ, QZ, aZ, sZ) {
-       var GZ;
-       let pZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         yZ = fZ;
-       var rZ;
-       ZZ.nativeTools && pZ && (yZ = null !== (rZ = function(ZZ) {
- ... (16 more removed lines; see GitHub link above)
+       let {
+         product: bh,
+         seller: Bh,
+         write: xh
+       } = hh;
+       const {
+         userContext: Vh
+       } = (0, oh.e)(), {
+         busy: kh,
+         asking: Oh,
+         act: vh,
+         ask: Zh
+       } = xh;
+       return null === Bh ? null : (0, Ch.jsx)(ph.d, {
+         product: bh,
+         disabled: kh || Oh,
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L316-L317` → after: `L641-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L641-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L641-L668) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L316-L317)

```diff
-       const fZ = ZZ.trim();
-       return fZ.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(fZ) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(fZ) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
+       let {
+         product: bh,
+         count: Bh,
+         isOwn: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, vh.D)();
+       if (null === bh.live) return null;
+       if ("product" === bh.kind) return (0, Ch.jsx)(Ih.f, {
+         schematicId: bh.schematicId,
+         sku: bh.sku,
+         name: bh.live.name,
+         count: Bh,
+         isOwn: xh
+       });
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L320` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L757) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L320)

```diff
-   55404: (ZZ, fZ, QZ) => {
+   10477: (hh, bh, Bh) => {
```

#### 25. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L324-L330` → after: `L762-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L762-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L762-L769) · [Before (L324-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L324-L330)

```diff
-     var aZ = QZ(55408),
-       sZ = QZ(55406);
-     const GZ = 15e3,
-       pZ = aZ.d;
-     let yZ = [],
-       rZ = 0,
-       NZ = null;
+     var xh = Bh(1467),
+       Vh = Bh(1806),
+       kh = Bh(1924),
+       Oh = Bh(1388),
+       vh = Bh(10479),
+       Zh = Bh(10453),
+       Rh = Bh(10183),
+       nh = Bh(1364);
```

#### 26. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L332-L333` → after: `L771-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L771-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L771-L788) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L332-L333)

```diff
-     function gZ() {
-       rZ += 1, IZ()
+     function oh(hh) {
+       let {
+         product: bh,
+         disabled: Bh,
+         act: Vh
+       } = hh;
+       const {
+         t: Zh
+       } = (0, xh.D)(), {
+         userContext: oh
+       } = (0, Oh.e)(), Wh = (0, Rh.l)();
+       return (0, nh.jsx)(kh.c, {
+         disabled: Bh || Wh,
+         onClick: Wh ? void 0 : () => {
+           Vh((0, vh.u)(oh, bh, !0))
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L336-L353` → after: `L791-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L791-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L791-L823) · [Before (L336-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L336-L353)

```diff
-     function IZ() {
-       NZ ??= setTimeout((() => {
-         CZ()
-       }), GZ)
-     }
-     async function CZ() {
-       null !== NZ && (clearTimeout(NZ), NZ = null);
-       const ZZ = yZ.slice(0, pZ);
-       yZ = yZ.slice(pZ), yZ.length > 0 && (NZ = setTimeout((() => {
-         CZ()
-       }), GZ));
-       const fZ = rZ;
-       if (rZ = 0, 0 !== ZZ.length || 0 !== fZ) try {
-         await (0, sZ.postToGameServer)("/ai-helper/usage", {
-           calls: ZZ,
-           pastes: fZ
- ... (2 more removed lines; see GitHub link above)
+     function Wh(hh) {
+       let {
+         product: bh,
+         disabled: Bh,
+         asDeveloper: Vh,
+         askStop: Rh,
+         act: Wh
+       } = hh;
+       const {
+         t: Th
+       } = (0, xh.D)(), {
+         userContext: Hh
+       } = (0, Oh.e)();
+       return (0, Zh.o)(bh, Vh) ? (0, nh.jsxs)("div", {
+         className: "CreatorProductSaleActions",
+         children: ["approved" === bh.status && (0, nh.jsx)(kh.U, {
+ ... (17 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L355-L374` → after: `L825-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L825-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L825-L858) · [Before (L355-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L355-L374)

```diff
-   },
-   55406: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       ServerBotStatusRequest: () => GZ,
-       postToGameServer: () => sZ
-     });
-     var aZ = QZ(23);
-     async function sZ(ZZ, fZ, aZ) {
-       const [{
-         clientSideServerUrls: sZ
-       }, {
-         postJsonWithMetricsCookiesAndJsonResponse: GZ
-       }, {
-         gameBridge: pZ
-       }] = await Promise.all([Promise.resolve().then((() => QZ(1514))), Promise.resolve().then((() => QZ(1428))), Promise.resolve().then((() => QZ(2637)))]), yZ = pZ.latest("connectedGame").websocketUrl;
-       if (!yZ) throw new Error("AI Helper: not connected to a game server");
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Th(hh) {
+       let {
+         product: bh,
+         saving: Bh,
+         answer: xh,
+         act: kh,
+         onKeep: Zh
+       } = hh;
+       const {
+         userContext: Rh
+       } = (0, Oh.e)(), {
+         confirmText: oh,
+         cancelText: Wh,
+         ...Th
+       } = (0, vh.m)(bh, !1);
+ ... (18 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L399` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L862) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L399)

```diff
-   55416: (ZZ, fZ, QZ) => {
+   10488: (hh, bh, Bh) => {
```

#### 30. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L401-L419` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L864-L865) · [Before (L401-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/128.js#L401-L419)

```diff
-       C: () => LZ,
-       F: () => PZ,
-       G: () => WZ,
-       H: () => EZ,
-       I: () => JZ,
-       J: () => XZ,
-       M: () => qZ,
-       O: () => zZ,
-       b: () => vZ,
-       f: () => tZ,
-       g: () => KZ,
-       h: () => HZ,
-       l: () => UZ,
-       m: () => SZ,
-       q: () => eZ,
-       s: () => MZ,
- ... (3 more removed lines; see GitHub link above)
+       e: () => dh,
+       f: () => ph
```
