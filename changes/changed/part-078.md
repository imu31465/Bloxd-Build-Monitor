# Changed — Bundle Modifications Report (Part 078 / 150)

- **Updated at**: `2026-12-05T01:40 JST`
- **Part**: `78 / 150` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 077](part-077.md) · [Part 079 →](part-079.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/647.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/647.js` (208 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608)

#### 50. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L655-L660` → after: `L450-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L450-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L450-L464) · [Before (L655-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L655-L660)

```diff
-       if (ss.isUserEvent("input.complete")) {
-         let xs = ss.annotation(ws);
-         if (xs && ds.activateOnCompletion(xs)) return 12
-       }
-       let xs = ss.isUserEvent("input.type");
-       return xs && ds.activateOnTyping ? 5 : xs ? 1 : ss.isUserEvent("delete.backward") ? 2 : ss.selection ? 8 : ss.docChanged ? 16 : 0
+       let IF = FF.charCodeAt(cF);
+       if (!((KF = IF) >= 55296 && KF < 56320) || cF + 1 == FF.length) return IF;
+       var KF;
+       let sF = FF.charCodeAt(cF + 1);
+       return function(FF) {
+         return FF >= 56320 && FF < 57344
+       }(sF) ? sF - 56320 + (IF - 55296 << 10) + 65536 : IF
+     }
+ 
+     function LF(FF) {
+       return FF <= 65535 ? String.fromCharCode(FF) : (FF -= 65536, String.fromCharCode(55296 + (FF >> 10), 56320 + (1023 & FF)))
+     }
+ 
+     function CF(FF) {
+       return FF < 65536 ? 1 : 2
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L663-L668` → after: `L471-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L471-L472) · [Before (L663-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L663-L668)

```diff
-       constructor(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this.source = ss, this.state = ds, this.explicit = xs
-       }
-       hasResult() {
-         return !1
+       constructor(FF) {
+         this.sections = FF
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L670-L671` → after: `L474-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L474-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L474-L477) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L670-L671)

```diff
-       get isPending() {
-         return 1 == this.state
+       get length() {
+         let FF = 0;
+         for (let cF = 0; cF < this.sections.length; cF += 2) FF += this.sections[cF];
+         return FF
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L673-L681` → after: `L479-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L479-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L479-L484) · [Before (L673-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L673-L681)

```diff
-       update(ss, ds) {
-         let xs = As(ss, ds),
-           fs = this;
-         (8 & xs || 16 & xs && this.touches(ss)) && (fs = new zs(fs.source, 0)), 4 & xs && 0 == fs.state && (fs = new zs(this.source, 1)), fs = fs.updateFor(ss, xs);
-         for (let Bs of ss.effects)
-           if (Bs.is(is)) fs = new zs(fs.source, 1, Bs.value);
-           else if (Bs.is(Os)) fs = new zs(fs.source, 0);
-         else if (Bs.is(ls))
-           for (let ss of Bs.value) ss.source == fs.source && (fs = ss);
+       get newLength() {
+         let FF = 0;
+         for (let cF = 0; cF < this.sections.length; cF += 2) {
+           let IF = this.sections[cF + 1];
+           FF += IF < 0 ? this.sections[cF] : IF
+         }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L684-L685` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L487-L488) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L684-L685)

```diff
-       updateFor(ss, ds) {
-         return this.map(ss.changes)
+       get empty() {
+         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L687-L688` → after: `L490-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L490-L495) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L687-L688)

```diff
-       map(ss) {
-         return this
+       iterGaps(FF) {
+         for (let cF = 0, IF = 0, KF = 0; cF < this.sections.length;) {
+           let sF = this.sections[cF++],
+             AF = this.sections[cF++];
+           AF < 0 ? (FF(IF, KF, sF), KF += sF) : KF += AF, IF += sF
+         }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L690-L691` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L497-L498) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L690-L691)

```diff
-       touches(ss) {
-         return ss.changes.touchesRange(Ns(ss.state))
+       iterChangedRanges(FF) {
+         XF(this, FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L693-L14234` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L500) · [Before (L693-L14234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L693-L14234)

```diff
-     }
-     class as extends zs {
-       constructor(ss, ds, xs, fs, Bs, Gs) {
-         super(ss, 3, ds), this.limit = xs, this.result = fs, this.from = Bs, this.to = Gs
-       }
-       hasResult() {
-         return !0
-       }
-       updateFor(ss, ds) {
-         var xs;
-         if (!(3 & ds)) return this.map(ss.changes);
-         let fs = this.result;
-         fs.map && !ss.changes.empty && (fs = fs.map(fs, ss.changes));
-         let Bs = ss.changes.mapPos(this.from),
-           Gs = ss.changes.mapPos(this.to, 1),
-           Xs = Ns(ss.state);
- ... (13526 more removed lines; see GitHub link above)
+       get invertedDesc() {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14236-L14237` → after: `L502-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L502-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L502-L507) · [Before (L14236-L14237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14236-L14237)

```diff
-         for (let ds = 0; ds < this.buffer.length;) ss.push(this.childString(ds)), ds = this.buffer[ds + 3];
-         return ss.join(",")
+         for (let cF = 0; cF < this.sections.length;) {
+           let IF = this.sections[cF++],
+             KF = this.sections[cF++];
+           KF < 0 ? FF.push(IF, KF) : FF.push(KF, IF)
+         }
+         return new qF(FF)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14239-L14247` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L509-L510) · [Before (L14239-L14247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14239-L14247)

```diff
-       childString(ss) {
-         let ds = this.buffer[ss],
-           xs = this.buffer[ss + 3],
-           fs = this.set.types[ds],
-           Bs = fs.name;
-         if (/\W/.test(Bs) && !fs.isError && (Bs = JSON.stringify(Bs)), xs == (ss += 4)) return Bs;
-         let Gs = [];
-         for (; ss < xs;) Gs.push(this.childString(ss)), ss = this.buffer[ss + 3];
-         return Bs + "(" + Gs.join(",") + ")"
+       composeDesc(FF) {
+         return this.empty ? FF : FF.empty ? this : lF(this, FF)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14249-L14254` → after: `L512-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L512-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L512-L514) · [Before (L14249-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14249-L14254)

```diff
-       findChild(ss, ds, xs, fs, Bs) {
-         let {
-           buffer: Gs
-         } = this, Ys = -1;
-         for (let Xs = ss; Xs != ds && !(is(Bs, fs, Gs[Xs + 1], Gs[Xs + 2]) && (Ys = Xs, xs > 0)); Xs = Gs[Xs + 3]);
-         return Ys
+       mapDesc(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return FF.empty ? this : yF(this, FF, cF)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14256-L14258` → after: `L516-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L516-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L516-L519) · [Before (L14256-L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14256-L14258)

```diff
-       slice(ss, ds, xs) {
-         let fs = this.buffer,
-           Bs = new Uint16Array(ds - ss),
+       mapPos(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
+           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aF.Simple,
+           KF = 0,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14260-L14263` → after: `L521-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L521-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L521-L533) · [Before (L14260-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14260-L14263)

```diff
-         for (let Ys = ss, Xs = 0; Ys < ds;) {
-           Bs[Xs++] = fs[Ys++], Bs[Xs++] = fs[Ys++] - xs;
-           let ds = Bs[Xs++] = fs[Ys++] - xs;
-           Bs[Xs++] = fs[Ys++] - ss, Gs = Math.max(Gs, ds)
+         for (let AF = 0; AF < this.sections.length;) {
+           let uF = this.sections[AF++],
+             iF = this.sections[AF++],
+             bF = KF + uF;
+           if (iF < 0) {
+             if (bF > FF) return sF + (FF - KF);
+             sF += uF
+           } else {
+             if (IF != aF.Simple && bF >= FF && (IF == aF.TrackDel && KF < FF && bF > FF || IF == aF.TrackBefore && KF < FF || IF == aF.TrackAfter && bF > FF)) return null;
+             if (bF > FF || bF == FF && cF < 0 && !uF) return FF == KF || cF < 0 ? sF : sF + iF;
+             sF += iF
+           }
+           KF = bF
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14265-L14316` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L535-L536) · [Before (L14265-L14316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14265-L14316)

```diff
-         return new Fs(Bs, Gs, this.set)
-       }
-     }
- 
-     function is(ss, ds, xs, fs) {
-       switch (ss) {
-         case -2:
-           return xs < ds;
-         case -1:
-           return fs >= ds && xs < ds;
-         case 0:
-           return xs < ds && fs > ds;
-         case 1:
-           return xs <= ds && fs > ds;
-         case 2:
-           return fs > ds;
- ... (36 more removed lines; see GitHub link above)
+         if (FF > KF) throw new RangeError(`Position ${FF} is out of range for changeset of length ${KF}`);
+         return sF
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14318-L14319` → after: `L538-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L538-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L538-L545) · [Before (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14318-L14319)

```diff
-       matchContext(ss) {
-         return es(this.parent, ss)
+       touchesRange(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
+         for (let IF = 0, KF = 0; IF < this.sections.length && KF <= cF;) {
+           let sF = KF + this.sections[IF++];
+           if (this.sections[IF++] >= 0 && KF <= cF && sF >= FF) return !(KF < FF && sF > cF) || "cover";
+           KF = sF
+         }
+         return !1
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14321-L14327` → after: `L547-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L547-L552) · [Before (L14321-L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14321-L14327)

```diff
-       enterUnfinishedNodesBefore(ss) {
-         let ds = this.childBefore(ss),
-           xs = this;
-         for (; ds;) {
-           let ss = ds.lastChild;
-           if (!ss || ss.to != ds.to) break;
-           ss.type.isError && ss.from == ss.to ? (xs = ds, ds = ss.prevSibling) : ds = ss
+       toString() {
+         let FF = "";
+         for (let cF = 0; cF < this.sections.length;) {
+           let IF = this.sections[cF++],
+             KF = this.sections[cF++];
+           FF += (FF ? " " : "") + IF + (KF >= 0 ? ":" + KF : "")
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14331-L14332` → after: `L556-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L556-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L556-L561) · [Before (L14331-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14331-L14332)

```diff
-       get node() {
-         return this
+       toJSON() {
+         return this.sections
+       }
+       static fromJSON(FF) {
+         if (!Array.isArray(FF) || FF.length % 2 || FF.some((FF => "number" != typeof FF))) throw new RangeError("Invalid JSON representation of ChangeDesc");
+         return new qF(FF)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14334-L14335` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L563-L564) · [Before (L14334-L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14334-L14335)

```diff
-       get next() {
-         return this.parent
+       static create(FF) {
+         return new qF(FF)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14339-L14343` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L568-L569) · [Before (L14339-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14339-L14343)

```diff
-       constructor(ss, ds, xs, fs) {
-         super(), this._tree = ss, this.from = ds, this.index = xs, this._parent = fs
-       }
-       get type() {
-         return this._tree.type
+       constructor(FF, cF) {
+         super(FF), this.inserted = cF
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14345-L14346` → after: `L571-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L571-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L571-L573) · [Before (L14345-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14345-L14346)

```diff
-       get name() {
-         return this._tree.type.name
+       apply(FF) {
+         if (this.length != FF.length) throw new RangeError("Applying change set to a document with the wrong length");
+         return XF(this, ((cF, IF, KF, sF, AF) => FF = FF.replace(KF, KF + (IF - cF), AF)), !1), FF
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14348-L14349` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L575-L576) · [Before (L14348-L14349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14348-L14349)

```diff
-       get to() {
-         return this.from + this._tree.length
+       mapDesc(FF) {
+         return yF(this, FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14351-L14370` → after: `L578-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L578-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L578-L588) · [Before (L14351-L14370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14351-L14370)

```diff
-       nextChild(ss, ds, xs, fs) {
-         let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         for (let Gs = this;;) {
-           for (let {
-               children: Ys,
-               positions: rs
-             } = Gs._tree, Es = ds > 0 ? Ys.length : -1; ss != Es; ss += ds) {
-             let Es, qs = Ys[ss],
-               Ns = rs[ss] + Gs.from;
-             if (Bs & ws.EnterBracketed && qs instanceof Ls && (Es = Xs.get(qs)) && !Es.overlay && Es.bracketed && xs >= Ns && xs <= Ns + qs.length || is(fs, xs, Ns, Ns + qs.length))
-               if (qs instanceof Fs) {
-                 if (Bs & ws.ExcludeBuffers) continue;
-                 let Ys = qs.findChild(0, qs.buffer.length, ds, xs - Ns, fs);
-                 if (Ys > -1) return new Ss(new Rs(Gs, qs, ss, Ns), null, Ys)
-               } else if (Bs & ws.IncludeAnonymous || !qs.type.isAnonymous || Hs(qs)) {
-               let Ys;
- ... (4 more removed lines; see GitHub link above)
+       invert(FF) {
+         let cF = this.sections.slice(),
+           IF = [];
+         for (let KF = 0, sF = 0; KF < cF.length; KF += 2) {
+           let AF = cF[KF],
+             uF = cF[KF + 1];
+           if (uF >= 0) {
+             cF[KF] = uF, cF[KF + 1] = AF;
+             let iF = KF >> 1;
+             for (; IF.length < iF;) IF.push(zF.empty);
+             IF.push(AF ? FF.slice(sF, sF + AF) : zF.empty)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14372-L14373` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L590) · [Before (L14372-L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14372-L14373)

```diff
-           if (Bs & ws.IncludeAnonymous || !Gs.type.isAnonymous) return null;
-           if (ss = Gs.index >= 0 ? Gs.index + ds : ds < 0 ? -1 : Gs._parent._tree.children.length, Gs = Gs._parent, !Gs) return null
+           sF += AF
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14376-L14380` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L594-L595) · [Before (L14376-L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14376-L14380)

```diff
-       get firstChild() {
-         return this.nextChild(0, 1, 0, 4)
-       }
-       get lastChild() {
-         return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
+       compose(FF) {
+         return this.empty ? FF : FF.empty ? this : lF(this, FF, !0)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14382-L14383` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L597-L599) · [Before (L14382-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14382-L14383)

```diff
-       childAfter(ss) {
-         return this.nextChild(0, 1, ss, 2)
+       map(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return FF.empty ? this : yF(this, FF, cF, !0)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14385-L14386` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L601-L602) · [Before (L14385-L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14385-L14386)

```diff
-       childBefore(ss) {
-         return this.nextChild(this._tree.children.length - 1, -1, ss, -2)
+       iterChanges(FF) {
+         XF(this, FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14388-L14389` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L604-L605) · [Before (L14388-L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14388-L14389)

```diff
-       prop(ss) {
-         return this._tree.prop(ss)
+       get desc() {
+         return qF.create(this.sections)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14391-L14401` → after: `L607-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L607-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L607-L630) · [Before (L14391-L14401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14391-L14401)

```diff
-       enter(ss, ds) {
-         let xs, fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (!(fs & ws.IgnoreOverlays) && (xs = Xs.get(this._tree)) && xs.overlay) {
-           let Bs = ss - this.from,
-             Gs = fs & ws.EnterBracketed && xs.bracketed;
-           for (let {
-               from: ss,
-               to: fs
-             }
-             of xs.overlay)
-             if ((ds > 0 || Gs ? ss <= Bs : ss < Bs) && (ds < 0 || Gs ? fs >= Bs : fs > Bs)) return new us(xs.tree, xs.overlay[0].from + this.from, -1, this)
+       filter(FF) {
+         let cF = [],
+           IF = [],
+           KF = [],
+           sF = new HF(this);
+         FF: for (let AF = 0, uF = 0;;) {
+           let iF = AF == FF.length ? 1e9 : FF[AF++];
+           for (; uF < iF || uF == iF && 0 == sF.len;) {
+             if (sF.done) break FF;
+             let FF = Math.min(sF.len, iF - uF);
+             TF(KF, FF, -1);
+             let AF = -1 == sF.ins ? -1 : 0 == sF.off ? sF.ins : 0;
+             TF(cF, FF, AF), AF > 0 && dF(IF, cF, sF.text), sF.forward(FF), uF += FF
+           }
+           let bF = FF[AF++];
+           for (; uF < bF;) {
+ ... (8 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14405-L14407` → after: `L633-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L633-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L633-L639) · [Before (L14405-L14407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14405-L14407)

```diff
-       nextSignificantParent() {
-         let ss = this;
-         for (; ss.type.isAnonymous && ss._parent;) ss = ss._parent;
+       toJSON() {
+         let FF = [];
+         for (let cF = 0; cF < this.sections.length; cF += 2) {
+           let IF = this.sections[cF],
+             KF = this.sections[cF + 1];
+           KF < 0 ? FF.push(IF) : 0 == KF ? FF.push([IF]) : FF.push([IF].concat(this.inserted[cF >> 1].toJSON()))
+         }
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14410-L14441` → after: `L642-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L642-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L642-L646) · [Before (L14410-L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14410-L14441)

```diff
-       get parent() {
-         return this._parent ? this._parent.nextSignificantParent() : null
-       }
-       get nextSibling() {
-         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
-       }
-       get prevSibling() {
-         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
-       }
-       get tree() {
-         return this._tree
-       }
-       toTree() {
-         return this._tree
-       }
-       toString() {
- ... (16 more removed lines; see GitHub link above)
+       static of (FF, cF, IF) {
+         let KF = [],
+           sF = [],
+           AF = 0,
+           uF = null;
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14443-L14516` → after: `L648-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L648-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L648-L672) · [Before (L14443-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14443-L14516)

```diff
-     function es(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ds.length - 1;
-       for (let fs = ss; xs >= 0; fs = fs.parent) {
-         if (!fs) return !1;
-         if (!fs.type.isAnonymous) {
-           if (ds[xs] && ds[xs] != fs.name) return !1;
-           xs--
-         }
-       }
-       return !0
-     }
-     class Rs {
-       constructor(ss, ds, xs, fs) {
-         this.parent = ss, this.buffer = ds, this.index = xs, this.start = fs
-       }
-     }
- ... (58 more removed lines; see GitHub link above)
+         function iF() {
+           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !KF.length) return;
+           AF < cF && TF(KF, cF - AF, -1);
+           let FF = new PF(KF, sF);
+           uF = uF ? uF.compose(FF.map(uF)) : FF, KF = [], sF = [], AF = 0
+         }
+         return function FF(bF) {
+           if (Array.isArray(bF))
+             for (let cF of bF) FF(cF);
+           else if (bF instanceof PF) {
+             if (bF.length != cF) throw new RangeError(`Mismatched change set length (got ${bF.length}, expected ${cF})`);
+             iF(), uF = uF ? uF.compose(bF.map(uF)) : bF
+           } else {
+             let {
+               from: FF,
+               to: uF = FF,
+ ... (9 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14518-L14519` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L674-L675) · [Before (L14518-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14518-L14519)

```diff
-       get tree() {
-         return null
+       static empty(FF) {
+         return new PF(FF ? [FF, -1] : [], [])
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14521` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L677-L678) · [Before (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14521)

```diff
-       toTree() {
+       static fromJSON(FF) {
+         if (!Array.isArray(FF)) throw new RangeError("Invalid JSON representation of ChangeSet");
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14523-L14531` → after: `L680-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L680-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L680-L691) · [Before (L14523-L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14523-L14531)

```diff
-           ds = [],
-           {
-             buffer: xs
-           } = this.context,
-           fs = this.index + 4,
-           Bs = xs.buffer[this.index + 3];
-         if (Bs > fs) {
-           let Gs = xs.buffer[this.index + 1];
-           ss.push(xs.slice(fs, Bs, Gs)), ds.push(0)
+           IF = [];
+         for (let KF = 0; KF < FF.length; KF++) {
+           let sF = FF[KF];
+           if ("number" == typeof sF) cF.push(sF, -1);
+           else {
+             if (!Array.isArray(sF) || "number" != typeof sF[0] || sF.some(((FF, cF) => cF && "string" != typeof FF))) throw new RangeError("Invalid JSON representation of ChangeSet");
+             if (1 == sF.length) cF.push(sF[0], 0);
+             else {
+               for (; IF.length < KF;) IF.push(zF.empty);
+               IF[KF] = zF.of(sF.slice(1)), cF.push(sF[0], IF[KF].length)
+             }
+           }
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14533` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L693) · [Before (L14533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14533)

```diff
-         return new Ls(this.type, ss, ds, this.to - this.from)
+         return new PF(cF, IF)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14535-L14536` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L695-L696) · [Before (L14535-L14536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14535-L14536)

```diff
-       toString() {
-         return this.context.buffer.childString(this.index)
+       static createSet(FF, cF) {
+         return new PF(FF, cF)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14540-L14550` → after: `L700-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L700-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L700-L704) · [Before (L14540-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14540-L14550)

```diff
-     function bs(ss) {
-       if (!ss.length) return null;
-       let ds = 0,
-         xs = ss[0];
-       for (let Gs = 1; Gs < ss.length; Gs++) {
-         let fs = ss[Gs];
-         (fs.from > xs.from || fs.to < xs.to) && (xs = fs, ds = Gs)
-       }
-       let fs = xs instanceof us && xs.index < 0 ? null : xs.parent,
-         Bs = ss.slice();
-       return fs ? Bs[ds] = fs : Bs.splice(ds, 1), new Ws(Bs, xs)
+     function TF(FF, cF, IF) {
+       let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == cF && IF <= 0) return;
+       let sF = FF.length - 2;
+       sF >= 0 && IF <= 0 && IF == FF[sF + 1] ? FF[sF] += cF : sF >= 0 && 0 == cF && 0 == FF[sF] ? FF[sF + 1] += IF : KF ? (FF[sF] += cF, FF[sF + 1] += IF) : FF.push(cF, IF)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14552-L14557` → after: `L706-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L706-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L706-L713) · [Before (L14552-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14552-L14557)

```diff
-     class Ws {
-       constructor(ss, ds) {
-         this.heads = ss, this.node = ds
-       }
-       get next() {
-         return bs(this.heads)
+ 
+     function dF(FF, cF, IF) {
+       if (0 == IF.length) return;
+       let KF = cF.length - 2 >> 1;
+       if (KF < FF.length) FF[FF.length - 1] = FF[FF.length - 1].append(IF);
+       else {
+         for (; FF.length < KF;) FF.push(zF.empty);
+         FF.push(IF)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14560-L14566` → after: `L716-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L716-L722) · [Before (L14560-L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14560-L14566)

```diff
-     class cs {
-       get name() {
-         return this.type.name
-       }
-       constructor(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = ds & ~ws.EnterBracketed, ss instanceof us) this.yieldNode(ss);
+ 
+     function XF(FF, cF, IF) {
+       let KF = FF.inserted;
+       for (let sF = 0, AF = 0, uF = 0; uF < FF.sections.length;) {
+         let iF = FF.sections[uF++],
+           bF = FF.sections[uF++];
+         if (bF < 0) sF += iF, AF += iF;
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14568-L14740` → after: `L724-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L724-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L724-L728) · [Before (L14568-L14740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14568-L14740)

```diff
-           this._tree = ss.context.parent, this.buffer = ss.context;
-           for (let ds = ss._parent; ds; ds = ds._parent) this.stack.unshift(ds.index);
-           this.bufferNode = ss, this.yieldBuf(ss.index)
-         }
-       }
-       yieldNode(ss) {
-         return !!ss && (this._tree = ss, this.type = ss.type, this.from = ss.from, this.to = ss.to, !0)
-       }
-       yieldBuf(ss, ds) {
-         this.index = ss;
-         let {
-           start: xs,
-           buffer: fs
-         } = this.buffer;
-         return this.type = ds || fs.set.types[fs.buffer[ss]], this.from = xs + fs.buffer[ss + 1], this.to = xs + fs.buffer[ss + 2], !0
-       }
- ... (157 more removed lines; see GitHub link above)
+           let oF = sF,
+             rF = AF,
+             GF = zF.empty;
+           for (; oF += iF, rF += bF, bF && KF && (GF = GF.append(KF[uF - 2 >> 1])), !(IF || uF == FF.sections.length || FF.sections[uF + 1] < 0);) iF = FF.sections[uF++], bF = FF.sections[uF++];
+           cF(sF, oF, AF, rF, GF), sF = oF, AF = rF
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14742-L14747` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L730) · [Before (L14742-L14747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14742-L14747)

```diff
-         return !0
-       }
-     }
- 
-     function Hs(ss) {
-       return ss.children.some((ss => ss instanceof Fs || !ss.type.isAnonymous || Hs(ss)))
+       }
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14751-L14759` → after: `L733-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L733-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L733-L770) · [Before (L14751-L14759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14751-L14759)

```diff
-     function Us(ss, ds) {
-       if (!ss.isAnonymous || ds instanceof Fs || ds.type != ss) return 1;
-       let xs = vs.get(ds);
-       if (null == xs) {
-         xs = 1;
-         for (let fs of ds.children) {
-           if (fs.type != ss || !(fs instanceof Ls)) {
-             xs = 1;
-             break
+     function yF(FF, cF, IF) {
+       let KF = [],
+         sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
+         AF = new HF(FF),
+         uF = new HF(cF),
+         iF = 0;
+       for (let bF = -1;;) {
+         if (++iF > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
+         if (AF.done && uF.len || uF.done && AF.len) throw new Error("Mismatched change set lengths");
+         if (-1 == AF.ins && -1 == uF.ins) {
+           let FF = Math.min(AF.len, uF.len);
+           TF(KF, FF, -1), AF.forward(FF), uF.forward(FF)
+         } else if (uF.ins >= 0 && (AF.ins < 0 || bF == AF.i || 0 == AF.off && (uF.len < AF.len || uF.len == AF.len && !IF))) {
+           let FF = uF.len;
+           for (TF(KF, uF.ins, -1); FF;) {
+             if (++iF > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
+ ... (22 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14768-L14793` → after: `L776-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L776-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L776-L795) · [Before (L14768-L14793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14768-L14793)

```diff
-     function Ts(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
-       let Es = 0;
-       for (let ws = fs; ws < Bs; ws++) Es += Us(ss, ds[ws]);
-       let qs = Math.ceil(1.5 * Es / 8),
-         Ns = [],
-         Ks = [];
-       return function ds(xs, fs, Bs, Ys, Xs) {
-         for (let Es = Bs; Es < Ys;) {
-           let Bs = Es,
-             ws = fs[Es],
-             Ls = Us(ss, xs[Es]);
-           for (Es++; Es < Ys; Es++) {
-             let ds = Us(ss, xs[Es]);
-             if (Ls + ds >= qs) break;
-             Ls += ds
-           }
- ... (10 more removed lines; see GitHub link above)
+     function lF(FF, cF) {
+       let IF = [],
+         KF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
+         sF = new HF(FF),
+         AF = new HF(cF),
+         uF = 0;
+       for (let iF = !1;;) {
+         if (++uF > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
+         if (sF.done && AF.done) return KF ? PF.createSet(IF, KF) : qF.create(IF);
+         if (0 == sF.ins) TF(IF, sF.len, 0, iF), sF.next();
+         else if (0 != AF.len || AF.done) {
+           if (sF.done || AF.done) throw new Error("Mismatched change set lengths");
+           {
+             let FF = Math.min(sF.len2, AF.len),
+               cF = IF.length;
+             if (-1 == sF.ins) {
+ ... (4 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14795-L14797` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L797-L798) · [Before (L14795-L14797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14795-L14797)

```diff
-           Ks.push(ws + Xs - Gs)
-         }
-       }(ds, xs, fs, Bs, 0), (Xs || rs)(Ns, Ks, Ys)
+         } else TF(IF, 0, AF.ins, iF), KF && dF(KF, IF, AF.text), AF.next()
+       }
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14800-L14801` → after: `L801-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L801-L802) · [Before (L14800-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14800-L14801)

```diff
-       constructor() {
-         this.map = new WeakMap
+       constructor(FF) {
+         this.set = FF, this.i = 0, this.next()
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14803-L14805` → after: `L804-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L804-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L804-L808) · [Before (L14803-L14805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14803-L14805)

```diff
-       setBuffer(ss, ds, xs) {
-         let fs = this.map.get(ss);
-         fs || this.map.set(ss, fs = new Map), fs.set(ds, xs)
+       next() {
+         let {
+           sections: FF
+         } = this.set;
+         this.i < FF.length ? (this.len = FF[this.i++], this.ins = FF[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14807-L14809` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L810-L811) · [Before (L14807-L14809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14807-L14809)

```diff
-       getBuffer(ss, ds) {
-         let xs = this.map.get(ss);
-         return xs && xs.get(ds)
+       get done() {
+         return -2 == this.ins
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14811-L14812` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L813-L814) · [Before (L14811-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14811-L14812)

```diff
-       set(ss, ds) {
-         ss instanceof Ss ? this.setBuffer(ss.context.buffer, ss.index, ds) : ss instanceof us && this.map.set(ss.tree, ds)
+       get len2() {
+         return this.ins < 0 ? this.len : this.ins
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14814-L14815` → after: `L816-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L816-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L816-L826) · [Before (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14814-L14815)

```diff
-       get(ss) {
-         return ss instanceof Ss ? this.getBuffer(ss.context.buffer, ss.index) : ss instanceof us ? this.map.get(ss.tree) : void 0
+       get text() {
+         let {
+           inserted: FF
+         } = this.set, cF = this.i - 2 >> 1;
+         return cF >= FF.length ? zF.empty : FF[cF]
+       }
+       textBit(FF) {
+         let {
+           inserted: cF
+         } = this.set, IF = this.i - 2 >> 1;
+         return IF >= cF.length && !FF ? zF.empty : cF[IF].slice(this.off, null == FF ? void 0 : this.off + FF)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14817-L14818` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L828-L829) · [Before (L14817-L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14817-L14818)

```diff
-       cursorSet(ss, ds) {
-         ss.buffer ? this.setBuffer(ss.buffer.buffer, ss.index, ds) : this.map.set(ss.tree, ds)
+       forward(FF) {
+         FF == this.len ? this.next() : (this.len -= FF, this.off += FF)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14820-L14821` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L831-L832) · [Before (L14820-L14821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14820-L14821)

```diff
-       cursorGet(ss) {
-         return ss.buffer ? this.getBuffer(ss.buffer.buffer, ss.index) : this.map.get(ss.tree)
+       forward2(FF) {
+         -1 == this.ins ? this.forward(FF) : FF == this.ins ? this.next() : (this.ins -= FF, this.off += FF)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14825-L14828` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L836-L837) · [Before (L14825-L14828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14825-L14828)

```diff
-       constructor(ss, ds, xs, fs) {
-         let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         this.from = ss, this.to = ds, this.tree = xs, this.offset = fs, this.open = (Bs ? 1 : 0) | (Gs ? 2 : 0)
+       constructor(FF, cF, IF) {
+         this.from = FF, this.to = cF, this.flags = IF
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14830-L14831` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L839-L840) · [Before (L14830-L14831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14830-L14831)

```diff
-       get openStart() {
-         return (1 & this.open) > 0
+       get anchor() {
+         return 32 & this.flags ? this.to : this.from
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14833-L14834` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L842-L843) · [Before (L14833-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14833-L14834)

```diff
-       get openEnd() {
-         return (2 & this.open) > 0
+       get head() {
+         return 32 & this.flags ? this.from : this.to
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14836-L14841` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L845-L846) · [Before (L14836-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14836-L14841)

```diff
-       static addTree(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
-           xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           fs = [new Zs(0, ss.length, ss, 0, !1, xs)];
-         for (let Bs of ds) Bs.to > ss.length && fs.push(Bs);
-         return fs
+       get empty() {
+         return this.from == this.to
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14843-L14866` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L848-L849) · [Before (L14843-L14866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14843-L14866)

```diff
-       static applyChanges(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
-         if (!ds.length) return ss;
-         let fs = [],
-           Bs = 1,
-           Gs = ss.length ? ss[0] : null;
-         for (let Ys = 0, Xs = 0, rs = 0;; Ys++) {
-           let Es = Ys < ds.length ? ds[Ys] : null,
-             qs = Es ? Es.fromA : 1e9;
-           if (qs - Xs >= xs)
-             for (; Gs && Gs.from < qs;) {
-               let ds = Gs;
-               if (Xs >= ds.from || qs <= ds.to || rs) {
-                 let ss = Math.max(ds.from, Xs) - rs,
-                   xs = Math.min(ds.to, qs) - rs;
-                 ds = ss >= xs ? null : new Zs(ss, xs, ds.tree, ds.offset + rs, Ys > 0, !!Es)
- ... (8 more removed lines; see GitHub link above)
+       get assoc() {
+         return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14868-L14871` → after: `L851-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L851-L853) · [Before (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14868-L14871)

```diff
-     }
-     class Cs {
-       startParse(ss, ds, xs) {
-         return "string" == typeof ss && (ss = new As(ss)), xs = xs ? xs.length ? xs.map((ss => new Gs(ss.from, ss.to))) : [new Gs(0, 0)] : [new Gs(0, ss.length)], this.createParse(ss, ds || [], xs)
+       get bidiLevel() {
+         let FF = 7 & this.flags;
+         return 7 == FF ? null : FF
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14873-L14878` → after: `L855-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L855-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L855-L857) · [Before (L14873-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14873-L14878)

```diff
-       parse(ss, ds, xs) {
-         let fs = this.startParse(ss, ds, xs);
-         for (;;) {
-           let ss = fs.advance();
-           if (ss) return ss
-         }
+       get goalColumn() {
+         let FF = this.flags >> 6;
+         return 16777215 == FF ? void 0 : FF
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14880-L14883` → after: `L859-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L859-L861) · [Before (L14880-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14880-L14883)

```diff
-     }
-     class As {
-       constructor(ss) {
-         this.string = ss
+       map(FF) {
+         let cF, IF, KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return this.empty ? cF = IF = FF.mapPos(this.from, KF) : (cF = FF.mapPos(this.from, 1), IF = FF.mapPos(this.to, -1)), cF == this.from && IF == this.to ? this : new OF(cF, IF, this.flags)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14885-L14886` → after: `L863-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L863-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L863-L868) · [Before (L14885-L14886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14885-L14886)

```diff
-       get length() {
-         return this.string.length
+       extend(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
+           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (FF <= this.anchor && cF >= this.anchor) return UF.range(FF, cF, void 0, void 0, IF);
+         let KF = Math.abs(FF - this.anchor) > Math.abs(cF - this.anchor) ? FF : cF;
+         return UF.range(this.anchor, KF, void 0, void 0, IF)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14888-L14889` → after: `L870-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L870-L872) · [Before (L14888-L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14888-L14889)

```diff
-       chunk(ss) {
-         return this.string.slice(ss)
+       eq(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.anchor == FF.anchor && this.head == FF.head && this.goalColumn == FF.goalColumn && (!cF || !this.empty || this.assoc == FF.assoc)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14891-L14892` → after: `L874-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L874-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L874-L882) · [Before (L14891-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14891-L14892)

```diff
-       get lineChunks() {
-         return !1
+       toJSON() {
+         return {
+           anchor: this.anchor,
+           head: this.head
+         }
+       }
+       static fromJSON(FF) {
+         if (!FF || "number" != typeof FF.anchor || "number" != typeof FF.head) throw new RangeError("Invalid JSON representation for SelectionRange");
+         return UF.range(FF.anchor, FF.head)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14894-L14895` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L884-L885) · [Before (L14894-L14895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14894-L14895)

```diff
-       read(ss, ds) {
-         return this.string.slice(ss, ds)
+       static create(FF, cF, IF) {
+         return new OF(FF, cF, IF)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14912-L14913` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L889-L890) · [Before (L14912-L14913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14912-L14913)

```diff
-       constructor(ss, ds, xs, fs) {
-         this.name = ss, this.set = ds, this.base = xs, this.modified = fs, this.id = Bs++
+       constructor(FF, cF) {
+         this.xB = FF, this.mainIndex = cF
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14915-L14920` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L892-L894) · [Before (L14915-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14915-L14920)

```diff
-       toString() {
-         let {
-           name: ss
-         } = this;
-         for (let ds of this.modified) ds.name && (ss = `${ds.name}(${ss})`);
-         return ss
+       map(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return FF.empty ? this : UF.create(this.xB.map((IF => IF.map(FF, cF))), this.mainIndex)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14922-L14928` → after: `L896-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L896-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L896-L901) · [Before (L14922-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14922-L14928)

```diff
-       static define(ss, ds) {
-         let xs = "string" == typeof ss ? ss : "?";
-         if (ss instanceof Gs && (ds = ss), null === ds || void 0 === ds ? void 0 : ds.base) throw new Error("Can not derive from a modified tag");
-         let fs = new Gs(xs, [], null, []);
-         if (fs.set.push(fs), ds)
-           for (let Bs of ds.set) fs.set.push(Bs);
-         return fs
+       eq(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.xB.length != FF.xB.length || this.mainIndex != FF.mainIndex) return !1;
+         for (let IF = 0; IF < this.xB.length; IF++)
+           if (!this.xB[IF].eq(FF.xB[IF], cF)) return !1;
+         return !0
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14930-L14932` → after: `L903-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L903-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L903-L904) · [Before (L14930-L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14930-L14932)

```diff
-       static defineModifier(ss) {
-         let ds = new Xs(ss);
-         return ss => ss.modified.indexOf(ds) > -1 ? ss : Xs.get(ss.base || ss, ss.modified.concat(ds).sort(((ss, ds) => ss.id - ds.id)))
+       get main() {
+         return this.xB[this.mainIndex]
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14934-L14938` → after: `L906-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L906-L907) · [Before (L14934-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14934-L14938)

```diff
-     }
-     let Ys = 0;
-     class Xs {
-       constructor(ss) {
-         this.name = ss, this.instances = [], this.id = Ys++
+       asSingle() {
+         return 1 == this.xB.length ? this : new UF([this.main], 0)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14940-L14961` → after: `L909-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L909-L911) · [Before (L14940-L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14940-L14961)

```diff
-       static get(ss, ds) {
-         if (!ds.length) return ss;
-         let xs = ds[0].instances.find((xs => {
-           return xs.base == ss && (fs = ds, Bs = xs.modified, fs.length == Bs.length && fs.every(((ss, ds) => ss == Bs[ds])));
-           var fs, Bs
-         }));
-         if (xs) return xs;
-         let fs = [],
-           Bs = new Gs(ss.name, fs, ss, ds);
-         for (let Gs of ds) Gs.instances.push(Bs);
-         let Ys = function(ss) {
-           let ds = [
-             []
-           ];
-           for (let xs = 0; xs < ss.length; xs++)
-             for (let fs = 0, Bs = ds.length; fs < Bs; fs++) ds.push(ds[fs].concat(ss[xs]));
- ... (6 more removed lines; see GitHub link above)
+       addRange(FF) {
+         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return UF.create([FF].concat(this.xB), cF ? 0 : this.mainIndex + 1)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14963-L14996` → after: `L913-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L913-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L913-L916) · [Before (L14963-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14963-L14996)

```diff
-     }
- 
-     function rs(ss) {
-       let ds = Object.create(null);
-       for (let xs in ss) {
-         let fs = ss[xs];
-         Array.isArray(fs) || (fs = [fs]);
-         for (let ss of xs.split(" "))
-           if (ss) {
-             let xs = [],
-               Bs = 2,
-               Gs = ss;
-             for (let ds = 0;;) {
-               if ("..." == Gs && ds > 0 && ds + 3 == ss.length) {
-                 Bs = 1;
-                 break
- ... (18 more removed lines; see GitHub link above)
+       replaceRange(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
+           IF = this.xB.slice();
+         return IF[cF] = FF, UF.create(IF, this.mainIndex)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L14998-L15006` → after: `L918-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L918-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L918-L921) · [Before (L14998-L15006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L14998-L15006)

```diff
-       return Es.add(ds)
-     }
-     const Es = new fs.h({
-       combine(ss, ds) {
-         let xs, fs, Bs;
-         for (; ss || ds;) {
-           if (!ss || ds && ss.depth >= ds.depth ? (Bs = ds, ds = ds.next) : (Bs = ss, ss = ss.next), xs && xs.mode == Bs.mode && !Bs.context && !xs.context) continue;
-           let Gs = new qs(Bs.tags, Bs.mode, Bs.context);
-           xs ? xs.next = Gs : fs = Gs, xs = Gs
+       toJSON() {
+         return {
+           xB: this.xB.map((FF => FF.toJSON())),
+           main: this.mainIndex
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15010-L15013` → after: `L924-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L924-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L924-L930) · [Before (L15010-L15013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15010-L15013)

```diff
-     });
-     class qs {
-       constructor(ss, ds, xs, fs) {
-         this.tags = ss, this.mode = ds, this.context = xs, this.next = fs
+       static fromJSON(FF) {
+         if (!FF || !Array.isArray(FF.xB) || "number" != typeof FF.main || FF.main >= FF.xB.length) throw new RangeError("Invalid JSON representation for EditorSelection");
+         return new UF(FF.xB.map((FF => OF.fromJSON(FF))), FF.main)
+       }
+       static single(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
+         return new UF([UF.range(FF, cF)], 0)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15015-L15016` → after: `L932-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L932-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L932-L940) · [Before (L15015-L15016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15015-L15016)

```diff
-       get opaque() {
-         return 0 == this.mode
+       static create(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (0 == FF.length) throw new RangeError("A selection needs at least one range");
+         for (let IF = 0, KF = 0; KF < FF.length; KF++) {
+           let sF = FF[KF];
+           if (sF.empty ? sF.from <= IF : sF.from < IF) return UF.normalized(FF.slice(), cF);
+           IF = sF.to
+         }
+         return new UF(FF, cF)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15018-L15019` → after: `L942-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L942-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L942-L946) · [Before (L15018-L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15018-L15019)

```diff
-       get inherit() {
-         return 1 == this.mode
+       static cursor(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           IF = arguments.length > 2 ? arguments[2] : void 0,
+           KF = arguments.length > 3 ? arguments[3] : void 0;
+         return OF.create(FF, FF, (0 == cF ? 0 : cF < 0 ? 8 : 16) | (null == IF ? 7 : Math.min(6, IF)) | (null !== KF && void 0 !== KF ? KF : 16777215) << 6)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15021-L15022` → after: `L948-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L948-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L948-L950) · [Before (L15021-L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15021-L15022)

```diff
-       sort(ss) {
-         return !ss || ss.depth < this.depth ? (this.next = ss, this) : (ss.next = this.sort(ss.next), ss)
+       static range(FF, cF, IF, KF, sF) {
+         let AF = (null !== IF && void 0 !== IF ? IF : 16777215) << 6 | (null == KF ? 7 : Math.min(6, KF));
+         return sF || FF == cF || (sF = cF < FF ? 1 : -1), cF < FF ? OF.create(cF, FF, 48 | AF) : OF.create(FF, cF, (sF ? sF < 0 ? 8 : 16 : 0) | AF)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15024-L15025` → after: `L952-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L952-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L952-L965) · [Before (L15024-L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15024-L15025)

```diff
-       get depth() {
-         return this.context ? this.context.length : 0
+       static normalized(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           IF = FF[cF];
+         FF.sort(((FF, cF) => FF.from - cF.from)), cF = FF.indexOf(IF);
+         for (let KF = 1; KF < FF.length; KF++) {
+           let IF = FF[KF],
+             sF = FF[KF - 1];
+           if (IF.empty ? IF.from <= sF.to : IF.from < sF.to) {
+             let AF = sF.from,
+               uF = Math.max(IF.to, sF.to);
+             KF <= cF && cF--, FF.splice(--KF, 2, IF.anchor > IF.head ? UF.range(uF, AF) : UF.range(AF, uF))
+           }
+         }
+         return new UF(FF, cF)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15030-L15052` → after: `L970-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L970-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L970-L997) · [Before (L15030-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15030-L15052)

```diff
-       let xs = Object.create(null);
-       for (let Gs of ss)
-         if (Array.isArray(Gs.tag))
-           for (let ss of Gs.tag) xs[ss.id] = Gs.class;
-         else xs[Gs.tag.id] = Gs.class;
-       let {
-         scope: fs,
-         all: Bs = null
-       } = ds || {};
-       return {
-         style: ss => {
-           let ds = Bs;
-           for (let fs of ss)
-             for (let ss of fs.set) {
-               let fs = xs[ss.id];
-               if (fs) {
- ... (7 more removed lines; see GitHub link above)
+       for (let IF of FF.xB)
+         if (IF.to > cF) throw new RangeError("Selection points outside of document")
+     }
+     let mF = 0;
+     class nF {
+       constructor(FF, cF, IF, KF, sF) {
+         this.combine = FF, this.compareInput = cF, this.compare = IF, this.isStatic = KF, this.id = mF++, this.default = FF([]), this.extensions = "function" == typeof sF ? sF(this) : sF
+       }
+       get reader() {
+         return this
+       }
+       static define() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         return new nF(FF.combine || (FF => FF), FF.compareInput || ((FF, cF) => FF === cF), FF.compare || (FF.combine ? (FF, cF) => FF === cF : ZF), !!FF.static, FF.enables)
+       }
+       of(FF) {
+ ... (12 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15056-L15060` → after: `L1001-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1001-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1001-L1002) · [Before (L15056-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15056-L15060)

```diff
-     function Ks(ss, ds, xs) {
-       let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.length,
-         Gs = new ws(fs, Array.isArray(ds) ? ds : [ds], xs);
-       Gs.highlightRange(ss.cursor(), fs, Bs, "", Gs.highlighters), Gs.flush(Bs)
+     function ZF(FF, cF) {
+       return FF == cF || FF.length == cF.length && FF.every(((FF, IF) => FF === cF[IF]))
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15064-L15071` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1005-L1006) · [Before (L15064-L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15064-L15071)

```diff
-       constructor(ss, ds, xs) {
-         this.at = ss, this.highlighters = ds, this.span = xs, this.class = ""
-       }
-       startSpan(ss, ds) {
-         ds != this.class && (this.flush(ss), ss > this.at && (this.at = ss), this.class = ds)
-       }
-       flush(ss) {
-         ss > this.at && this.class && this.span(this.at, ss, this.class)
+       constructor(FF, cF, IF, KF) {
+         this.dependencies = FF, this.facet = cF, this.type = IF, this.value = KF, this.id = mF++
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15073-L15091` → after: `L1008-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1008-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1008-L1024) · [Before (L15073-L15091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15073-L15091)

```diff
-       highlightRange(ss, ds, xs, Bs, Gs) {
-         let {
-           type: Ys,
-           from: Xs,
-           to: rs
-         } = ss;
-         if (Xs >= xs || rs <= ds) return;
-         Ys.isTop && (Gs = this.highlighters.filter((ss => !ss.scope || ss.scope(Ys))));
-         let Ns = Bs,
-           Ks = function(ss) {
-             let ds = ss.type.prop(Es);
-             for (; ds && ds.context && !ss.matchContext(ds.context);) ds = ds.next;
-             return ds || null
-           }(ss) || qs.empty,
-           ws = function(ss, ds) {
-             let xs = null;
- ... (3 more removed lines; see GitHub link above)
+       dynamicSlot(FF) {
+         var cF;
+         let IF = this.value,
+           KF = this.facet.compareInput,
+           sF = this.id,
+           AF = FF[sF] >> 1,
+           uF = 2 == this.type,
+           iF = !1,
+           bF = !1,
+           oF = [];
+         for (let rF of this.dependencies) "doc" == rF ? iF = !0 : "selection" == rF ? bF = !0 : 0 == (1 & (null !== (cF = FF[rF.id]) && void 0 !== cF ? cF : 1)) && oF.push(FF[rF.id]);
+         return {
+           create: FF => (FF.values[AF] = IF(FF), 1),
+           update(FF, cF) {
+             if (iF && cF.docChanged || bF && (cF.docChanged || cF.selection) || wF(FF, oF)) {
+               let cF = IF(FF);
+ ... (1 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15093-L15109` → after: `L1026-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1026-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1026-L1034) · [Before (L15093-L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15093-L15109)

```diff
-             return xs
-           }(Gs, Ks.tags);
-         if (ws && (Ns && (Ns += " "), Ns += ws, 1 == Ks.mode && (Bs += (Bs ? " " : "") + ws)), this.startSpan(Math.max(ds, Xs), Ns), Ks.opaque) return;
-         let Ls = ss.tree && ss.tree.prop(fs.h.mounted);
-         if (Ls && Ls.overlay) {
-           let fs = ss.node.enter(Ls.overlay[0].from + Xs, 1),
-             Ys = this.highlighters.filter((ss => !ss.scope || ss.scope(Ls.tree.type))),
-             Es = ss.firstChild();
-           for (let qs = 0, Ks = Xs;; qs++) {
-             let ws = qs < Ls.overlay.length ? Ls.overlay[qs] : null,
-               Vs = ws ? ws.from + Xs : rs,
-               Fs = Math.max(ds, Ks),
-               is = Math.min(xs, Vs);
-             if (Fs < is && Es)
-               for (; ss.from < is && (this.highlightRange(ss, Fs, is, Bs, Gs), this.startSpan(Math.min(is, ss.to), Ns), !(ss.to >= Vs) && ss.nextSibling()););
-             if (!ws || Vs > xs) break;
- ... (1 more removed lines; see GitHub link above)
+             return 0
+           },
+           reconfigure: (FF, cF) => {
+             let iF, bF = cF.config.address[sF];
+             if (null != bF) {
+               let sF = rc(cF, bF);
+               if (this.dependencies.every((IF => IF instanceof nF ? cF.facet(IF) === FF.facet(IF) : !(IF instanceof WF) || cF.field(IF, !1) == FF.field(IF, !1))) || (uF ? NF(iF = IF(FF), sF, KF) : KF(iF = IF(FF), sF))) return FF.values[AF] = sF, 0
+             } else iF = IF(FF);
+             return FF.values[AF] = iF, 1
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15340-L15349` → after: `L1040-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1040-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1040-L1044) · [Before (L15340-L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15340-L15349)

```diff
-     function qs(ss, ds) {
-       return xs => {
-         let {
-           state: fs,
-           dispatch: Bs
-         } = xs;
-         if (fs.readOnly) return !1;
-         let Gs = ss(ds, fs);
-         return !!Gs && (Bs(fs.update(Gs)), !0)
-       }
+     function NF(FF, cF, IF) {
+       if (FF.length != cF.length) return !1;
+       for (let KF = 0; KF < FF.length; KF++)
+         if (!IF(FF[KF], cF[KF])) return !1;
+       return !0
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15369-L15370` → after: `L1048-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1048-L1050) · [Before (L15369-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15369-L15370)

```diff
-       let xs = ss.languageDataAt("commentTokens", ds, 1);
-       return xs.length ? xs[0] : {}
+       let IF = !1;
+       for (let KF of cF) 1 & oc(FF, KF) && (IF = !0);
+       return IF
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15374-L15422` → after: `L1053-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1053-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1053-L1059) · [Before (L15374-L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15374-L15422)

```diff
-     function Fs(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ds.selection.pL,
-         fs = xs.map((ss => Ls(ds, ss.from).block));
-       if (!fs.every((ss => ss))) return null;
-       let Bs = xs.map(((ss, xs) => function(ss, ds, xs, fs) {
-         let Bs, Gs, {
-             open: Ys,
-             close: Xs
-           } = ds,
-           rs = ss.sliceDoc(xs - Vs, xs),
-           Es = ss.sliceDoc(fs, fs + Vs),
-           qs = /\s*$/.exec(rs)[0].length,
-           Ns = /^\s*/.exec(Es)[0].length,
-           Ks = rs.length - qs;
-         if (rs.slice(Ks - Ys.length, Ks) == Ys && Es.slice(Ns, Ns + Xs.length) == Xs) return {
-           open: {
- ... (33 more removed lines; see GitHub link above)
+     function EF(FF, cF, IF) {
+       let KF = IF.map((cF => FF[cF.id])),
+         sF = IF.map((FF => FF.type)),
+         AF = KF.filter((FF => !(1 & FF))),
+         uF = FF[cF.id] >> 1;
+ 
+       function iF(FF) {
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15424-L15439` → after: `L1061-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1061-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1061-L1065) · [Before (L15424-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15424-L15439)

```diff
-         for (let ds, xs = 0; xs < Bs.length; xs++)
-           if (ds = Bs[xs]) {
-             let Bs = fs[xs],
-               {
-                 open: Gs,
-                 close: Ys
-               } = ds;
-             ss.push({
-               from: Gs.pos - Bs.open.length,
-               to: Gs.pos + Gs.margin
-             }, {
-               from: Ys.pos - Ys.margin,
-               to: Ys.pos + Bs.close.length
-             })
-           } return {
-           changes: ss
+         for (let cF = 0; cF < KF.length; cF++) {
+           let AF = rc(FF, KF[cF]);
+           if (2 == sF[cF])
+             for (let FF of AF) IF.push(FF);
+           else IF.push(AF)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15442-L15473` → after: `L1069-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1069-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1069-L1085) · [Before (L15442-L15473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15442-L15473)

```diff
-       return null
-     }
- 
-     function is(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ds.selection.pL,
-         fs = [],
-         Bs = -1;
-       ss: for (let {
-           from: Gs,
-           to: Ys
-         }
-         of xs) {
-         let ss, xs = fs.length,
-           Xs = 1e9;
-         for (let rs = Gs; rs <= Ys;) {
-           let xs = ds.doc.lineAt(rs);
- ... (16 more removed lines; see GitHub link above)
+       return {
+         create(FF) {
+           for (let cF of KF) oc(FF, cF);
+           return FF.values[uF] = iF(FF), 1
+         },
+         update(FF, IF) {
+           if (!wF(FF, AF)) return 0;
+           let KF = iF(FF);
+           return cF.compare(KF, FF.values[uF]) ? 0 : (FF.values[uF] = KF, 1)
+         },
+         reconfigure(FF, sF) {
+           let AF = wF(FF, KF),
+             bF = sF.config.facets[cF.id],
+             oF = sF.facet(cF);
+           if (bF && !AF && ZF(IF, bF)) return FF.values[uF] = oF, 0;
+           let rF = iF(FF);
+ ... (1 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15479-L15496` → after: `L1088-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1088-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1088-L1094) · [Before (L15479-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15479-L15496)

```diff
-       if (2 != ss && fs.some((ss => ss.comment < 0 && (!ss.empty || ss.single)))) {
-         let ss = [];
-         for (let {
-             line: ds,
-             token: Bs,
-             indent: Gs,
-             empty: Ys,
-             single: Xs
-           }
-           of fs) !Xs && Ys || ss.push({
-           from: ds.from + Gs,
-           insert: Bs + " "
-         });
-         let xs = ds.changes(ss);
-         return {
-           changes: xs,
- ... (2 more removed lines; see GitHub link above)
+     }
+     const gF = nF.define({
+       static: !0
+     });
+     class WF {
+       constructor(FF, cF, IF, KF, sF) {
+         this.id = FF, this.createF = cF, this.updateF = IF, this.compareF = KF, this.spec = sF, this.provides = void 0
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15498-L15503` → after: `L1096-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1096-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1096-L1116) · [Before (L15498-L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15498-L15503)

```diff
-       if (1 != ss && fs.some((ss => ss.comment >= 0))) {
-         let ss = [];
-         for (let {
-             line: ds,
-             comment: xs,
-             token: Bs
+       static define(FF) {
+         let cF = new WF(mF++, FF.create, FF.update, FF.compare || ((FF, cF) => FF === cF), FF);
+         return FF.provide && (cF.provides = FF.provide(cF)), cF
+       }
+       create(FF) {
+         let cF = FF.facet(gF).find((FF => FF.field == this));
+         return ((null === cF || void 0 === cF ? void 0 : cF.create) || this.createF)(FF)
+       }
+       slot(FF) {
+         let cF = FF[this.id] >> 1;
+         return {
+           create: FF => (FF.values[cF] = this.create(FF), 1),
+           update: (FF, IF) => {
+             let KF = FF.values[cF],
+               sF = this.updateF(KF, IF);
+             return this.compareF(KF, sF) ? 0 : (FF.values[cF] = sF, 1)
+ ... (5 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15517` → after: `L1120-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1120-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1120-L1128) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15517)

```diff
-       return null
+       init(FF) {
+         return [this, gF.of({
+           field: this,
+           create: FF
+         })]
+       }
+       get extension() {
+         return this
+       }
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15519-L15556` → after: `L1130-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1130-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1130-L1133) · [Before (L15519-L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15519-L15556)

```diff
-     const Os = Ys.d.define(),
-       ps = Ys.d.define(),
-       us = Ys.r.define(),
-       gs = Ys.r.define({
-         combine: ss => (0, Ys.Q)(ss, {
-           minDepth: 100,
-           newGroupDelay: 500,
-           joinToEvent: (ss, ds) => ds
-         }, {
-           minDepth: Math.max,
-           newGroupDelay: Math.min,
-           joinToEvent: (ss, ds) => (xs, fs) => ss(xs, fs) || ds(xs, fs)
-         })
-       }),
-       es = Ys.G.define({
-         create: () => ls.empty,
- ... (22 more removed lines; see GitHub link above)
+     const vF = 4,
+       Fc = 3,
+       cc = 2,
+       Ic = 1;
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15558-L15568` → after: `L1135-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1135-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1135-L1147) · [Before (L15558-L15568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15558-L15568)

```diff
-     function Rs(ss, ds) {
-       return function(xs) {
-         let {
-           state: fs,
-           dispatch: Bs
-         } = xs;
-         if (!ds && fs.readOnly) return !1;
-         let Gs = fs.field(es, !1);
-         if (!Gs) return !1;
-         let Ys = Gs.pop(ss, fs, ds);
-         return !!Ys && (Bs(Ys), !0)
+     function Kc(FF) {
+       return cF => new Ac(cF, FF)
+     }
+     const sc = {
+       highest: Kc(0),
+       high: Kc(Ic),
+       default: Kc(cc),
+       low: Kc(Fc),
+       lowest: Kc(vF)
+     };
+     class Ac {
+       constructor(FF, cF) {
+         this.inner = FF, this.prec = cF
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15576-L15577` → after: `L1151-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1151-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1151-L1152) · [Before (L15576-L15577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15576-L15577)

```diff
-       constructor(ss, ds, xs, fs, Bs) {
-         this.changes = ss, this.effects = ds, this.mapped = xs, this.startSelection = fs, this.selectionsAfter = Bs
+       of(FF) {
+         return new ic(this, FF)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15579-L15580` → after: `L1154-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1154-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1154-L1158) · [Before (L15579-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15579-L15580)

```diff
-       setSelAfter(ss) {
-         return new Hs(this.changes, this.effects, this.mapped, this.startSelection, ss)
+       reconfigure(FF) {
+         return uc.reconfigure.of({
+           compartment: this,
+           extension: FF
+         })
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15582-L15589` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1160-L1161) · [Before (L15582-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15582-L15589)

```diff
-       toJSON() {
-         var ss, ds, xs;
-         return {
-           changes: null === (ss = this.changes) || void 0 === ss ? void 0 : ss.toJSON(),
-           mapped: null === (ds = this.mapped) || void 0 === ds ? void 0 : ds.toJSON(),
-           startSelection: null === (xs = this.startSelection) || void 0 === xs ? void 0 : xs.toJSON(),
-           selectionsAfter: this.selectionsAfter.map((ss => ss.toJSON()))
-         }
+       get(FF) {
+         return FF.config.compartments.get(this)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15591-L15592` → after: `L1163-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1163-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1163-L1166) · [Before (L15591-L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15591-L15592)

```diff
-       static fromJSON(ss) {
-         return new Hs(ss.changes && Ys.ChangeSet.fromJSON(ss.changes), [], ss.mapped && Ys.g.fromJSON(ss.mapped), ss.startSelection && Ys.j.fromJSON(ss.startSelection), ss.selectionsAfter.map(Ys.j.fromJSON))
+     }
+     class ic {
+       constructor(FF, cF) {
+         this.compartment = FF, this.inner = cF
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15594-L15598` → after: `L1168-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1168-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1168-L1233) · [Before (L15594-L15598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15594-L15598)

```diff
-       static fromTransaction(ss, ds) {
-         let xs = Ts;
-         for (let fs of ss.startState.facet(us)) {
-           let ds = fs(ss);
-           ds.length && (xs = xs.concat(ds))
+     }
+     class bc {
+       constructor(FF, cF, IF, KF, sF, AF) {
+         for (this.base = FF, this.compartments = cF, this.dynamicSlots = IF, this.address = KF, this.staticValues = sF, this.facets = AF, this.statusTemplate = []; this.statusTemplate.length < IF.length;) this.statusTemplate.push(0)
+       }
+       staticFacet(FF) {
+         let cF = this.address[FF.id];
+         return null == cF ? FF.default : this.staticValues[cF >> 1]
+       }
+       static resolve(FF, cF, IF) {
+         let KF = [],
+           sF = Object.create(null),
+           AF = new Map;
+         for (let GF of function(FF, cF, IF) {
+             let KF = [
+                 [],
+ ... (50 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15600-L15603` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1235-L1236) · [Before (L15600-L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15600-L15603)

```diff
-         return !xs.length && ss.changes.empty ? null : new Hs(ss.changes.invert(ss.startState.doc), xs, void 0, ds || ss.startState.selection, Ts)
-       }
-       static selection(ss) {
-         return new Hs(void 0, Ts, void 0, void 0, ss)
+         let rF = bF.map((FF => FF(uF)));
+         return new bc(FF, AF, rF, uF, iF, sF)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15614` → after: `L1241-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1241-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1241-L1248) · [Before (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15614)

```diff
-       return ss.length ? ds.length ? ss.concat(ds) : ss : ds
+       if (1 & cF) return 2;
+       let IF = cF >> 1,
+         KF = FF.status[IF];
+       if (4 == KF) throw new Error("Cyclic dependency between fields and/or facets");
+       if (2 & KF) return KF;
+       FF.status[IF] = 4;
+       let sF = FF.computeSlot(FF, FF.config.dynamicSlots[IF]);
+       return FF.status[IF] = 2 | sF
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15620-L15625` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1252) · [Before (L15620-L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15620-L15625)

```diff
-       if (ss.length) {
-         let xs = ss[ss.length - 1],
-           fs = xs.selectionsAfter.slice(Math.max(0, xs.selectionsAfter.length - ys));
-         return fs.length && fs[fs.length - 1].eq(ds) ? ss : (fs.push(ds), vs(ss, ss.length - 1, 1e9, xs.setSelAfter(fs)))
-       }
-       return [Hs.selection([ds])]
+       return 1 & cF ? FF.config.staticValues[cF >> 1] : FF.values[cF >> 1]
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15627-L15631` → after: `L1254-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1254-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1254-L1275) · [Before (L15627-L15631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15627-L15631)

```diff
- 
-     function Cs(ss) {
-       let ds = ss[ss.length - 1],
-         xs = ss.slice();
-       return xs[ss.length - 1] = ds.setSelAfter(ds.selectionsAfter.slice(0, ds.selectionsAfter.length - 1)), xs
+     const Gc = nF.define(),
+       kc = nF.define({
+         combine: FF => FF.some((FF => FF)),
+         static: !0
+       }),
+       Qc = nF.define({
+         combine: FF => FF.length ? FF[0] : void 0,
+         static: !0
+       }),
+       Yc = nF.define(),
+       zc = nF.define(),
+       Bc = nF.define(),
+       Jc = nF.define({
+         combine: FF => !!FF.length && FF[0]
+       });
+     class Sc {
+ ... (6 more added lines; see GitHub link above)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15633-L15644` → after: `L1277-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1277-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1277-L1279) · [Before (L15633-L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15633-L15644)

```diff
- 
-     function As(ss, ds) {
-       if (!ss.length) return ss;
-       let xs = ss.length,
-         fs = Ts;
-       for (; xs;) {
-         let Bs = zs(ss[xs - 1], ds, fs);
-         if (Bs.changes && !Bs.changes.empty || Bs.effects.length) {
-           let ds = ss.slice(0, xs);
-           return ds[xs - 1] = Bs, ds
-         }
-         ds = Bs.mapped, xs--, fs = Bs.selectionsAfter
+     class Vc {
+       of(FF) {
+         return new Sc(this, FF)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15648-L15655` → after: `L1282-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1282-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1282-L1288) · [Before (L15648-L15655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15648-L15655)

```diff
- 
-     function zs(ss, ds, xs) {
-       let fs = Us(ss.selectionsAfter.length ? ss.selectionsAfter.map((ss => ss.map(ds))) : Ts, xs);
-       if (!ss.changes) return Hs.selection(fs);
-       let Bs = ss.changes.map(ds),
-         Gs = ds.mapDesc(ss.changes, !0),
-         Xs = ss.mapped ? ss.mapped.composeDesc(Gs) : Gs;
-       return new Hs(Bs, Ys.F.mapEffects(ss.effects, ds), Xs, ss.startSelection.map(Gs), fs)
+     class tc {
+       constructor(FF) {
+         this.map = FF
+       }
+       of(FF) {
+         return new Rc(this, FF)
+       }
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15660-L15662` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1292) · [Before (L15660-L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15660-L15662)

```diff
-         let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
-         this.done = ss, this.undone = ds, this.prevTime = xs, this.prevUserEvent = fs
+         this.type = FF, this.value = cF
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15664-L15680` → after: `L1294-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1294-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1294-L1296) · [Before (L15664-L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15664-L15680)

```diff
-       isolate() {
-         return this.prevTime ? new ls(this.done, this.undone) : this
-       }
-       addChanges(ss, ds, xs, fs, Bs) {
-         let Gs = this.done,
-           Xs = Gs[Gs.length - 1];
-         return Gs = Xs && Xs.changes && !Xs.changes.empty && ss.changes && (!xs || as.test(xs)) && (!Xs.selectionsAfter.length && ds - this.prevTime < fs.newGroupDelay && fs.joinToEvent(Bs, function(ss, ds) {
-           let xs = [],
-             fs = !1;
-           return ss.iterChangedRanges(((ss, ds) => xs.push(ss, ds))), ds.iterChangedRanges(((ss, ds, Bs, Gs) => {
-             for (let Ys = 0; Ys < xs.length;) {
-               let ss = xs[Ys++],
-                 ds = xs[Ys++];
-               Gs >= ss && Bs <= ds && (fs = !0)
-             }
-           })), fs
- ... (1 more removed lines; see GitHub link above)
+       map(FF) {
+         let cF = this.type.map(this.value, FF);
+         return void 0 === cF ? void 0 : cF == this.value ? this : new Rc(this.type, cF)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15682-L15685` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1298-L1299) · [Before (L15682-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15682-L15685)

```diff
-       addSelection(ss, ds, xs, fs) {
-         let Bs = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Ts;
-         return Bs.length > 0 && ds - this.prevTime < fs && xs == this.prevUserEvent && xs && /^select($|\.)/.test(xs) && (Gs = Bs[Bs.length - 1], Ys = ss, Gs.pL.length == Ys.pL.length && 0 === Gs.pL.filter(((ss, ds) => ss.empty != Ys.pL[ds].empty)).length) ? this : new ls(Zs(this … [truncated]
-         var Gs, Ys
+       is(FF) {
+         return this.type == FF
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15687-L15688` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1301-L1302) · [Before (L15687-L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15687-L15688)

```diff
-       addMapping(ss) {
-         return new ls(As(this.done, ss), As(this.undone, ss), this.prevTime, this.prevUserEvent)
+       static define() {
+         return new tc((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (FF => FF))
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15690-L15719` → after: `L1304-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1304-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1304-L1309) · [Before (L15690-L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15690-L15719)

```diff
-       pop(ss, ds, xs) {
-         let fs = 0 == ss ? this.done : this.undone;
-         if (0 == fs.length) return null;
-         let Bs = fs[fs.length - 1],
-           Gs = Bs.selectionsAfter[0] || (Bs.startSelection ? Bs.startSelection.map(Bs.changes.invertedDesc, 1) : ds.selection);
-         if (xs && Bs.selectionsAfter.length) return ds.update({
-           selection: Bs.selectionsAfter[Bs.selectionsAfter.length - 1],
-           annotations: Os.of({
-             side: ss,
-             rest: Cs(fs),
-             selection: Gs
-           }),
-           userEvent: 0 == ss ? "select.undo" : "select.redo",
-           scrollIntoView: !0
-         });
-         if (Bs.changes) {
- ... (14 more removed lines; see GitHub link above)
+       static mapEffects(FF, cF) {
+         if (!FF.length) return FF;
+         let IF = [];
+         for (let KF of FF) {
+           let FF = KF.map(cF);
+           FF && IF.push(FF)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15721` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1311) · [Before (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15721)

```diff
-         return null
+         return IF
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15724-L15800` → after: `L1314-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1314-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1314-L1343) · [Before (L15724-L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15724-L15800)

```diff
-     ls.empty = new ls(Ts, Ts);
-     const os = [{
-       key: "Mod-z",
-       run: Ss,
-       preventDefault: !0
-     }, {
-       key: "Mod-y",
-       mac: "Mod-Shift-z",
-       run: bs,
-       preventDefault: !0
-     }, {
-       linux: "Ctrl-Shift-z",
-       run: bs,
-       preventDefault: !0
-     }, {
-       key: "Mod-u",
- ... (61 more removed lines; see GitHub link above)
+     Rc.reconfigure = Rc.define(), Rc.appendConfig = Rc.define();
+     class pc {
+       constructor(FF, cF, IF, KF, sF, AF) {
+         this.startState = FF, this.changes = cF, this.selection = IF, this.effects = KF, this.annotations = sF, this.scrollIntoView = AF, this._doc = null, this._state = null, IF && hF(IF, cF.newLength), sF.some((FF => FF.type == pc.time)) || (this.annotations = sF.concat(pc.time … [truncated]
+       }
+       static create(FF, cF, IF, KF, sF, AF) {
+         return new pc(FF, cF, IF, KF, sF, AF)
+       }
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+       }
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
+       }
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
+ ... (14 more added lines; see GitHub link above)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15806-L15830` → after: `L1348-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1348-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1348-L1355) · [Before (L15806-L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15806-L15830)

```diff
-       return Qs(ss, (xs => {
-         if (!xs.empty) return ks(xs, ds);
-         let fs = ss.moveVertically(xs, ds);
-         return fs.head != xs.head ? fs : ss.moveToLineBoundary(xs, ds)
-       }))
-     }
-     const dj = ss => jj(ss, !1),
-       xj = ss => jj(ss, !0);
- 
-     function fj(ss) {
-       let ds, xs = ss.scrollDOM.clientHeight < ss.scrollDOM.scrollHeight - 2,
-         fs = 0,
-         Bs = 0;
-       if (xs) {
-         for (let ds of ss.state.facet(Xs.j.scrollMargins)) {
-           let xs = ds(ss);
- ... (9 more removed lines; see GitHub link above)
+       let IF = [];
+       for (let KF = 0, sF = 0;;) {
+         let AF, uF;
+         if (KF < FF.length && (sF == cF.length || cF[sF] >= FF[KF])) AF = FF[KF++], uF = FF[KF++];
+         else {
+           if (!(sF < cF.length)) return IF;
+           AF = cF[sF++], uF = cF[sF++]
+         }!IF.length || IF[IF.length - 1] < AF ? IF.push(AF, uF) : IF[IF.length - 1] < uF && (IF[IF.length - 1] = uF)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15834-L15849` → after: `L1359-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1359-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1359-L1367) · [Before (L15834-L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15834-L15849)

```diff
-     function Jj(ss, ds) {
-       let xs, fs = fj(ss),
-         {
-           state: Bs
-         } = ss,
-         Gs = ms(Bs.selection, (xs => xs.empty ? ss.moveVertically(xs, ds, fs.height) : ks(xs, ds)));
-       if (Gs.eq(Bs.selection)) return !1;
-       if (fs.selfScroll) {
-         let ds = ss.coordsAtPos(Bs.selection.main.head),
-           Ys = ss.scrollDOM.getBoundingClientRect(),
-           rs = Ys.top + fs.marginTop,
-           Es = Ys.bottom - fs.marginBottom;
-         ds && ds.top > rs && ds.bottom < Es && (xs = Xs.j.scrollIntoView(Gs.main.head, {
-           y: "start",
-           yMargin: ds.top - rs
-         }))
+     function Mc(FF, cF, IF) {
+       var KF;
+       let sF, AF, uF;
+       return IF ? (sF = cF.changes, AF = PF.empty(cF.changes.length), uF = FF.changes.compose(cF.changes)) : (sF = cF.changes.map(FF.changes), AF = FF.changes.mapDesc(cF.changes, !0), uF = FF.changes.compose(sF)), {
+         changes: uF,
+         selection: cF.selection ? cF.selection.map(AF) : null === (KF = FF.selection) || void 0 === KF ? void 0 : KF.map(sF),
+         effects: Rc.mapEffects(FF.effects, sF).concat(Rc.mapEffects(cF.effects, AF)),
+         annotations: FF.annotations.length ? FF.annotations.concat(cF.annotations) : cF.annotations,
+         scrollIntoView: FF.scrollIntoView || cF.scrollIntoView
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15859-L15863` → after: `L1372-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1372-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1372-L1379) · [Before (L15859-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15859-L15863)

```diff
-       let fs = ss.lineBlockAt(ds.head),
-         Bs = ss.moveToLineBoundary(ds, xs);
-       if (Bs.head == ds.head && Bs.head != (xs ? fs.to : fs.from) && (Bs = ss.moveToLineBoundary(ds, xs, !1)), !xs && Bs.head == fs.from && fs.length) {
-         let xs = /^\s*/.exec(ss.state.sliceDoc(fs.from, Math.min(fs.from + 100, fs.to)))[0].length;
-         xs && ds.head != fs.from + xs && (Bs = Ys.j.cursor(fs.from + xs))
+       let KF = cF.selection,
+         sF = Cc(cF.annotations);
+       return cF.userEvent && (sF = sF.concat(pc.userEvent.of(cF.userEvent))), {
+         changes: cF.changes instanceof PF ? cF.changes : PF.of(cF.changes || [], IF, FF.facet(Qc)),
+         selection: KF && (KF instanceof UF ? KF : UF.single(KF.anchor, KF.head)),
+         effects: Cc(cF.effects),
+         annotations: sF,
+         scrollIntoView: !!cF.scrollIntoView
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15869-L15872` → after: `L1384-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1384-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1384-L1402) · [Before (L15869-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15869-L15872)

```diff
-       let fs = !1,
-         Bs = ms(ss.selection, (ds => {
-           let Bs = (0, rs.cb)(ss, ds.head, -1) || (0, rs.cb)(ss, ds.head, 1) || ds.head > 0 && (0, rs.cb)(ss, ds.head - 1, 1) || ds.head < ss.doc.length && (0, rs.cb)(ss, ds.head + 1, -1);
-           if (!Bs || !Bs.end) return ds;
+       let KF = ec(FF, cF.length ? cF[0] : {}, FF.doc.length);
+       cF.length && !1 === cF[0].filter && (IF = !1);
+       for (let AF = 1; AF < cF.length; AF++) {
+         !1 === cF[AF].filter && (IF = !1);
+         let sF = !!cF[AF].sequential;
+         KF = Mc(KF, ec(FF, cF[AF], sF ? KF.changes.newLength : FF.doc.length), sF)
+       }
+       let sF = pc.create(FF, KF.changes, KF.selection, KF.effects, KF.annotations, KF.scrollIntoView);
+       return function(FF) {
+         let cF = FF.startState,
+           IF = cF.facet(Bc),
+           KF = FF;
+         for (let sF = IF.length - 1; sF >= 0; sF--) {
+           let AF = IF[sF](FF);
+           AF && Object.keys(AF).length && (KF = Mc(KF, ec(cF, AF, FF.changes.newLength), !0))
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15874-L15899` → after: `L1404-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1404-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1404-L1427) · [Before (L15874-L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15874-L15899)

```diff
-           let Gs = Bs.start.from == ds.head ? Bs.end.to : Bs.end.from;
-           return xs ? Ys.j.range(ds.anchor, Gs) : Ys.j.cursor(Gs)
-         }));
-       return !!fs && (ds(Is(ss, Bs)), !0)
-     }
- 
-     function rj(ss, ds) {
-       let xs = ms(ss.state.selection, (ss => {
-         let xs = ds(ss);
-         return Ys.j.range(ss.anchor, xs.head, xs.goalColumn, xs.bidiLevel || void 0, xs.assoc)
-       }));
-       return !xs.eq(ss.state.selection) && (ss.dispatch(Is(ss.state, xs)), !0)
-     }
- 
-     function Ej(ss, ds) {
-       return rj(ss, (xs => ss.moveByChar(xs, ds)))
- ... (10 more removed lines; see GitHub link above)
+         for (let sF of cF.facet(Yc)) {
+           let cF = sF(FF);
+           if (!1 === cF) {
+             IF = !1;
+             break
+           }
+           Array.isArray(cF) && (IF = !0 === IF ? cF : fc(IF, cF))
+         }
+         if (!0 !== IF) {
+           let KF, sF;
+           if (!1 === IF) sF = FF.changes.invertedDesc, KF = PF.empty(cF.doc.length);
+           else {
+             let cF = FF.changes.filter(IF);
+             KF = cF.changes, sF = cF.filtered.mapDesc(cF.changes).invertedDesc
+           }
+           FF = pc.create(cF, KF, FF.selection && FF.selection.map(sF), Rc.mapEffects(FF.effects, sF), FF.annotations, FF.scrollIntoView)
+ ... (8 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15901-L15902` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1429-L1430) · [Before (L15901-L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15901-L15902)

```diff
-     const Lj = ss => wj(ss, !1),
-       Vj = ss => wj(ss, !0);
+     pc.time = Sc.define(), pc.userEvent = Sc.define(), pc.addToHistory = Sc.define(), pc.remote = Sc.define();
+     const Lc = [];
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15904-L15905` → after: `L1432-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1432-L1433) · [Before (L15904-L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15904-L15905)

```diff
-     function Fj(ss, ds) {
-       return rj(ss, (xs => ss.moveVertically(xs, ds, fj(ss).height)))
+     function Cc(FF) {
+       return null == FF ? Lc : Array.isArray(FF) ? FF : [FF]
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15907-L15946` → after: `L1435-L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1435-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1435-L1442) · [Before (L15907-L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15907-L15946)

```diff
-     const ij = ss => Fj(ss, !1),
-       Oj = ss => Fj(ss, !0),
-       pj = ss => {
-         let {
-           state: ds,
-           dispatch: xs
-         } = ss;
-         return xs(Is(ds, {
-           anchor: 0
-         })), !0
-       },
-       uj = ss => {
-         let {
-           state: ds,
-           dispatch: xs
-         } = ss;
- ... (24 more removed lines; see GitHub link above)
+     var xc = function(FF) {
+       return FF[FF.Word = 0] = "Word", FF[FF.Space = 1] = "Space", FF[FF.Other = 2] = "Other", FF
+     }(xc || (xc = {}));
+     const ac = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
+     let qc;
+     try {
+       qc = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
+     } catch (II) {}
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15948-L15959` → after: `L1444-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1444-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1444-L1451) · [Before (L15948-L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15948-L15959)

```diff
-     function Rj(ss, ds) {
-       let {
-         state: xs
-       } = ss, fs = xs.selection, Bs = xs.selection.pL.slice();
-       for (let Gs of xs.selection.pL) {
-         let fs = xs.doc.lineAt(Gs.head);
-         if (ds ? fs.to < ss.state.doc.length : fs.from > 0)
-           for (let xs = Gs;;) {
-             let Gs = ss.moveVertically(xs, ds);
-             if (Gs.head < fs.from || Gs.head > fs.to) {
-               Bs.some((ss => ss.head == Gs.head)) || Bs.push(Gs);
-               break
+     function Pc(FF) {
+       return cF => {
+         if (!/\S/.test(cF)) return xc.Space;
+         if (function(FF) {
+             if (qc) return qc.test(FF);
+             for (let cF = 0; cF < FF.length; cF++) {
+               let IF = FF[cF];
+               if (/\w/.test(IF) || IF > "\x80" && (IF.toUpperCase() != IF.toLowerCase() || ac.test(IF))) return !0
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15961-L15963` → after: `L1453-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1453-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1453-L1457) · [Before (L15961-L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15961-L15963)

```diff
-             if (Gs.head == xs.head) break;
-             xs = Gs
-           }
+             return !1
+           }(cF)) return xc.Word;
+         for (let IF = 0; IF < FF.length; IF++)
+           if (cF.indexOf(FF[IF]) > -1) return xc.Word;
+         return xc.Other
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15967-L15977` → after: `L1460-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1460-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1460-L1480) · [Before (L15967-L15977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15967-L15977)

```diff
- 
-     function Sj(ss, ds) {
-       if (ss.state.readOnly) return !1;
-       let xs = "delete.selection",
-         {
-           state: fs
-         } = ss,
-         Bs = fs.changeByRange((fs => {
-           let {
-             from: Bs,
-             to: Gs
+     class Tc {
+       constructor(FF, cF, IF, KF, sF, AF) {
+         this.config = FF, this.doc = cF, this.selection = IF, this.values = KF, this.status = FF.statusTemplate.slice(), this.computeSlot = sF, AF && (AF._state = this);
+         for (let uF = 0; uF < this.config.dynamicSlots.length; uF++) oc(this, uF << 1);
+         this.computeSlot = null
+       }
+       field(FF) {
+         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           IF = this.config.address[FF.id];
+         if (null != IF) return oc(this, IF), rc(this, IF);
+         if (cF) throw new RangeError("Field is not present in this state")
+       }
+       update() {
+         for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
+         return Dc(this, cF, !0)
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L15979-L15990` → after: `L1482-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1482-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1482-L1544) · [Before (L15979-L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L15979-L15990)

```diff
-           if (Bs == Gs) {
-             let Ys = ds(fs);
-             Ys < Bs ? (xs = "delete.backward", Ys = bj(ss, Ys, !1)) : Ys > Bs && (xs = "delete.forward", Ys = bj(ss, Ys, !0)), Bs = Math.min(Bs, Ys), Gs = Math.max(Gs, Ys)
-           } else Bs = bj(ss, Bs, !1), Gs = bj(ss, Gs, !0);
-           return Bs == Gs ? {
-             range: fs
-           } : {
-             changes: {
-               from: Bs,
-               to: Gs
-             },
-             range: Ys.j.cursor(Bs, Bs < fs.head ? -1 : 1)
+         for (let uF of FF.effects) uF.is(uc.reconfigure) ? (IF && (sF = new Map, IF.compartments.forEach(((FF, cF) => sF.set(cF, FF))), IF = null), sF.set(uF.value.compartment, uF.value.extension)) : uF.is(Rc.reconfigure) ? (IF = null, KF = uF.value) : uF.is(Rc.appendConfig) && ( … [truncated]
+         if (IF) cF = FF.startState.values.slice();
+         else {
+           IF = bc.resolve(KF, sF, this), cF = new Tc(IF, this.doc, this.selection, IF.dynamicSlots.map((() => null)), ((FF, cF) => cF.reconfigure(FF, this)), null).values
+         }
+         let AF = FF.startState.facet(kc) ? FF.newSelection : FF.newSelection.asSingle();
+         new Tc(IF, FF.newDoc, AF, cF, ((cF, IF) => IF.update(cF, FF)), FF)
+       }
+       replaceSelection(FF) {
+         return "string" == typeof FF && (FF = this.toText(FF)), this.changeByRange((cF => ({
+           changes: {
+             from: cF.from,
+             to: cF.to,
+             insert: FF
+           },
+           range: UF.cursor(cF.from + FF.length)
+ ... (47 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16020-L16032` → after: `L1547-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1547-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1547-L1585) · [Before (L16020-L16032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16020-L16032)

```diff
-       })),
-       cj = ss => Wj(ss, !1, !0),
-       Hj = ss => Wj(ss, !0, !1),
-       vj = (ss, ds) => Sj(ss, (xs => {
-         let fs = xs.head,
-           {
-             state: Bs
-           } = ss,
-           Gs = Bs.doc.lineAt(fs),
-           Xs = Bs.charCategorizer(fs);
-         for (let ss = null;;) {
-           if (fs == (ds ? Gs.to : Gs.from)) {
-             fs == xs.head && Gs.number != (ds ? Bs.doc.lines : 1) && (fs += ds ? 1 : -1);
+       }
+       static fromJSON(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           IF = arguments.length > 2 ? arguments[2] : void 0;
+         if (!FF || "string" != typeof FF.doc) throw new RangeError("Invalid JSON representation for EditorState");
+         let KF = [];
+         if (IF)
+           for (let sF in IF)
+             if (Object.prototype.hasOwnProperty.call(FF, sF)) {
+               let cF = IF[sF],
+                 AF = FF[sF];
+               KF.push(cF.init((FF => cF.spec.fromJSON(AF, FF))))
+             } return Tc.create({
+           doc: FF.doc,
+           selection: UF.fromJSON(FF.selection),
+           extensions: cF.extensions ? KF.concat([cF.extensions]) : KF
+ ... (23 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16034-L16040` → after: `L1587-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1587-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1587-L1597) · [Before (L16034-L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16034-L16040)

```diff
-           }
-           let rs = (0, Ys.W)(Gs.text, fs - Gs.from, ds) + Gs.from,
-             Es = Gs.text.slice(Math.min(fs, rs) - Gs.from, Math.max(fs, rs) - Gs.from),
-             qs = Xs(Es);
-           if (null != ss && qs != ss) break;
-           " " == Es && fs == xs.head || (ss = qs), fs = rs
-         }
+           } return IF.length && (FF = FF.replace(/\$(\$|\d*)/g, ((FF, cF) => {
+           if ("$" == cF) return "$";
+           let KF = +(cF || 1);
+           return !KF || KF > IF.length ? FF : IF[KF - 1]
+         }))), FF
+       }
+       languageDataAt(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
+           KF = [];
+         for (let sF of this.facet(Gc))
+           for (let AF of sF(this, cF, IF)) Object.prototype.hasOwnProperty.call(AF, FF) && KF.push(AF[FF]);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16061-L16089` → after: `L1600-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1600-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1600-L1618) · [Before (L16061-L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16061-L16089)

```diff
-       return ds
-     }
- 
-     function yj(ss, ds, xs) {
-       if (ss.readOnly) return !1;
-       let fs = [],
-         Bs = [];
-       for (let Gs of Tj(ss)) {
-         if (xs ? Gs.to == ss.doc.length : 0 == Gs.from) continue;
-         let ds = ss.doc.lineAt(xs ? Gs.to + 1 : Gs.from - 1),
-           Xs = ds.length + 1;
-         if (xs) {
-           fs.push({
-             from: Gs.to,
-             to: ds.to
-           }, {
- ... (13 more removed lines; see GitHub link above)
+       charCategorizer(FF) {
+         let cF = this.languageDataAt("wordChars", FF);
+         return Pc(cF.length ? cF[0] : "")
+       }
+       wordAt(FF) {
+         let {
+           text: cF,
+           from: IF,
+           length: KF
+         } = this.doc.lineAt(FF), sF = this.charCategorizer(FF), AF = FF - IF, uF = FF - IF;
+         for (; AF > 0;) {
+           let FF = eF(cF, AF, !1);
+           if (sF(cF.slice(FF, AF)) != xc.Word) break;
+           AF = FF
+         }
+         for (; uF < KF;) {
+ ... (3 more added lines; see GitHub link above)
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16120-L16162` → after: `L1624-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1624-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1624-L1635) · [Before (L16120-L16162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16120-L16162)

```diff
-     function Aj(ss) {
-       return ds => {
-         let {
-           state: xs,
-           dispatch: fs
-         } = ds;
-         if (xs.readOnly) return !1;
-         let Bs = xs.changeByRange((ds => {
-           let {
-             from: fs,
-             to: Bs
-           } = ds, Gs = xs.doc.lineAt(fs), Xs = !ss && fs == Bs && function(ss, ds) {
-             if (/\(\)|\[\]|\{\}/.test(ss.sliceDoc(ds - 1, ds + 1))) return {
-               from: ds,
-               to: ds
-             };
- ... (27 more removed lines; see GitHub link above)
+     function dc(FF, cF) {
+       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         KF = {};
+       for (let sF of FF)
+         for (let FF of Object.keys(sF)) {
+           let cF = sF[FF],
+             AF = KF[FF];
+           if (void 0 === AF) KF[FF] = cF;
+           else if (AF === cF || void 0 === cF);
+           else {
+             if (!Object.hasOwnProperty.call(IF, FF)) throw new Error("Config merge conflict for field " + FF);
+             KF[FF] = IF[FF](AF, cF)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16164-L16168` → after: `L1637-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1637-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1637-L1669) · [Before (L16164-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16164-L16168)

```diff
-         }));
-         return fs(xs.update(Bs, {
-           scrollIntoView: !0,
-           userEvent: "input"
-         })), !0
+         }
+       for (let sF in cF) void 0 === KF[sF] && (KF[sF] = cF[sF]);
+       return KF
+     }
+     Tc.allowMultipleSelections = kc, Tc.tabSize = nF.define({
+       combine: FF => FF.length ? FF[0] : 4
+     }), Tc.lineSeparator = Qc, Tc.readOnly = Jc, Tc.phrases = nF.define({
+       compare(FF, cF) {
+         let IF = Object.keys(FF),
+           KF = Object.keys(cF);
+         return IF.length == KF.length && IF.every((IF => FF[IF] == cF[IF]))
+       }
+     }), Tc.languageData = Gc, Tc.changeFilter = Yc, Tc.transactionFilter = zc, Tc.transactionExtender = Bc, uc.reconfigure = Rc.define();
+     class Xc {
+       eq(FF) {
+         return this == FF
+ ... (17 more added lines; see GitHub link above)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16173-L16178` → after: `L1674-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1674-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1674-L1713) · [Before (L16173-L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16173-L16178)

```diff
-       let xs = -1;
-       return ss.changeByRange((fs => {
-         let Bs = [];
-         for (let Ys = fs.from; Ys <= fs.to;) {
-           let Gs = ss.doc.lineAt(Ys);
-           Gs.number > xs && (fs.empty || fs.to > Gs.from) && (ds(Gs, Bs, fs), xs = Gs.number), Ys = Gs.to + 1
+       return FF.from - cF.from || FF.value.startSide - cF.value.startSide
+     }
+     class Oc {
+       constructor(FF, cF, IF, KF) {
+         this.from = FF, this.to = cF, this.value = IF, this.uoF = KF
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(FF, cF, IF) {
+         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           sF = IF ? this.to : this.from;
+         for (let AF = KF, uF = sF.length;;) {
+           if (AF == uF) return AF;
+           let KF = AF + uF >> 1,
+             iF = sF[KF] - FF || (IF ? this.value[KF].endSide : this.value[KF].startSide) - cF;
+ ... (24 more added lines; see GitHub link above)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16182-L16183` → after: `L1716-L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1716-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1716-L1717) · [Before (L16182-L16183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16182-L16183)

```diff
-           changes: Bs,
-           range: Ys.j.range(Gs.mapPos(fs.anchor, 1), Gs.mapPos(fs.head, 1))
+           mapped: IF.length ? new Oc(KF, sF, IF, uF) : null,
+           pos: AF
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16185` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1719) · [Before (L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16185)

```diff
-       }))
+       }
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16187-L16201` → after: `L1721-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1721-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1721-L1741) · [Before (L16187-L16201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16187-L16201)

```diff
-     const aj = ss => {
-         let {
-           state: ds,
-           dispatch: xs
-         } = ss;
-         return !ds.readOnly && (xs(ds.update(zj(ds, ((ss, xs) => {
-           xs.push({
-             from: ss.from,
-             insert: ds.facet(rs.ab)
-           })
-         })), {
-           userEvent: "input.indent"
-         })), !0)
-       },
-       lj = ss => {
+     class Uc {
+       constructor(FF, cF, IF, KF) {
+         this.chunkPos = FF, this.chunk = cF, this.nextLayer = IF, this.uoF = KF
+       }
+       static create(FF, cF, IF, KF) {
+         return new Uc(FF, cF, IF, KF)
+       }
+       get length() {
+         let FF = this.chunk.length - 1;
+         return FF < 0 ? 0 : Math.max(this.chunkEnd(FF), this.nextLayer.length)
+       }
+       get size() {
+         if (this.dG) return 0;
+         let FF = this.nextLayer.size;
+         for (let cF of this.chunk) FF += cF.value.length;
+         return FF
+ ... (5 more added lines; see GitHub link above)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16203-L16592` → after: `L1743-L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1743-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1743-L1763) · [Before (L16203-L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16203-L16592)

```diff
-           state: ds,
-           dispatch: xs
-         } = ss;
-         return !ds.readOnly && (xs(ds.update(zj(ds, ((ss, xs) => {
-           let fs = /^\s*/.exec(ss.text)[0];
-           if (!fs) return;
-           let Bs = (0, Ys.U)(fs, ds.tabSize),
-             Gs = 0,
-             Xs = (0, rs._)(ds, Math.max(0, Bs - (0, rs.Q)(ds)));
-           for (; Gs < fs.length && Gs < Xs.length && fs.charCodeAt(Gs) == Xs.charCodeAt(Gs);) Gs++;
-           xs.push({
-             from: ss.from + Gs,
-             to: ss.from + fs.length,
-             insert: Xs.slice(Gs)
-           })
-         })), {
- ... (374 more removed lines; see GitHub link above)
+           add: cF = [],
+           sort: IF = !1,
+           filterFrom: KF = 0,
+           filterTo: sF = this.length
+         } = FF, AF = FF.filter;
+         if (0 == cF.length && !AF) return this;
+         if (IF && (cF = cF.slice().sort(Hc)), this.dG) return cF.length ? Uc.of(cF) : this;
+         let uF = new nc(this, null, -1).goto(0),
+           iF = 0,
+           bF = [],
+           oF = new hc;
+         for (; uF.value || iF < cF.length;)
+           if (iF < cF.length && (uF.from - cF[iF].from || uF.startSide - cF[iF].value.startSide) >= 0) {
+             let FF = cF[iF++];
+             oF.addInner(FF.from, FF.to, FF.value) || bF.push(FF)
+           } else 1 == uF.rangeIndex && uF.chunkIndex < this.chunk.length && (iF == cF.length || this.chunkEnd(uF.chunkIndex) < cF[iF].from) && (!AF || KF > this.chunkEnd(uF.chunkIndex) || sF < this.chunkPos[uF.chunkIndex]) && oF.addChunk(this.chunkPos[uF.chunkIndex], this.chunk[u … [truncated]
+ ... (5 more added lines; see GitHub link above)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16594-L16646` → after: `L1765-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1765-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1765-L1782) · [Before (L16594-L16646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16594-L16646)

```diff
-       }, {
-         key: "Ctrl-Alt-h",
-         run: Uj
-       }, {
-         key: "Ctrl-o",
-         run: ss => {
-           let {
-             state: ds,
-             dispatch: xs
-           } = ss;
-           if (ds.readOnly) return !1;
-           let fs = ds.changeByRange((ss => ({
-             changes: {
-               from: ss.from,
-               to: ss.to,
-               insert: Ys.H.of(["", ""])
- ... (37 more removed lines; see GitHub link above)
+       }
+       map(FF) {
+         if (FF.empty || this.dG) return this;
+         let cF = [],
+           IF = [],
+           KF = -1;
+         for (let AF = 0; AF < this.chunk.length; AF++) {
+           let sF = this.chunkPos[AF],
+             uF = this.chunk[AF],
+             iF = FF.touchesRange(sF, sF + uF.length);
+           if (!1 === iF) KF = Math.max(KF, uF.uoF), cF.push(uF), IF.push(FF.mapPos(sF));
+           else if (!0 === iF) {
+             let {
+               mapped: AF,
+               pos: iF
+             } = uF.map(sF, FF);
+ ... (2 more added lines; see GitHub link above)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16648-L16768` → after: `L1784-L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1784-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1784-L1792) · [Before (L16648-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16648-L16768)

```diff
-       }, {
-         key: "Ctrl-v",
-         run: Gj
-       }].map((ss => ({
-         mac: ss.key,
-         run: ss.run,
-         shift: ss.shift
-       }))))),
-       mj = {
-         key: "Tab",
-         run: aj,
-         shift: lj
-       };
-     var Ij = xs(56110),
-       Qj = xs(56058),
-       kj = xs(56118),
- ... (105 more removed lines; see GitHub link above)
+         let sF = this.nextLayer.map(FF);
+         return 0 == cF.length ? sF : new Uc(IF, cF, sF || Uc.empty, KF)
+       }
+       between(FF, cF, IF) {
+         if (!this.dG) {
+           for (let KF = 0; KF < this.chunk.length; KF++) {
+             let sF = this.chunkPos[KF],
+               AF = this.chunk[KF];
+             if (cF >= sF && FF <= sF + AF.length && !1 === AF.between(sF, FF - sF, cF - sF, IF)) return
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16830-L16835` → after: `L1797-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1797-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1797-L1799) · [Before (L16830-L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16830-L16835)

```diff
-     }, {
-       dark: !1
-     });
-     class Ld {
-       constructor(ss, ds) {
-         this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = ds, this.timeoutMS = ds, this.callbacks.push(ss)
+       iter() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return Zc.from([this]).goto(FF)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16837-L16847` → after: `L1801-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1801-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1801-L1831) · [Before (L16837-L16847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16837-L16847)

```diff
-       zE() {
-         if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
-           this.isTimeExhausted = !0;
-           var ss = this.callbacks.slice();
-           this.callbacks.length = 0, ss.forEach((ss => {
-             try {
-               ss()
-             } catch (ds) {
-               console.error("TimeoutLatch callback error:", ds)
-             }
-           }))
+       get dG() {
+         return this.nextLayer == this
+       }
+       static iter(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return Zc.from(FF).goto(cF)
+       }
+       static compare(FF, cF, IF, KF) {
+         let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+           AF = FF.filter((FF => FF.uoF > 0 || !FF.dG && FF.uoF >= sF)),
+           uF = cF.filter((FF => FF.uoF > 0 || !FF.dG && FF.uoF >= sF)),
+           iF = mc(AF, uF, IF),
+           bF = new Nc(AF, iF, sF),
+           oF = new Nc(uF, iF, sF);
+         IF.iterGaps(((FF, cF, IF) => wc(bF, FF, oF, cF, IF, KF))), IF.empty && 0 == IF.length && wc(bF, 0, oF, 0, 0, KF)
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16850-L16851` → after: `L1834-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1834-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1834-L1847) · [Before (L16850-L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16850-L16851)

```diff
-       cancel() {
-         this.isCancelled = !0, this.callbacks.length = 0
+       static spans(FF, cF, IF, KF) {
+         let sF = new Nc(FF, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(cF),
+           AF = cF,
+           uF = sF.openStart;
+         for (;;) {
+           let FF = Math.min(sF.to, IF);
+           if (sF.point) {
+             let IF = sF.activeForPoint(sF.to),
+               iF = sF.pointFrom < cF ? IF.length + 1 : sF.point.startSide < 0 ? IF.length : Math.min(IF.length, uF);
+             KF.point(AF, FF, sF.point, IF, iF, sF.pointRank), uF = Math.min(sF.openEnd(FF), IF.length)
+           } else FF > AF && (KF.span(AF, FF, sF.active, uF), uF = sF.openEnd(FF));
+           if (sF.to > IF) return uF + (sF.point && sF.to > IF ? 1 : 0);
+           AF = sF.to, sF.next()
+         }
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16853-L16854` → after: `L1849-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1849-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1849-L1861) · [Before (L16853-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16853-L16854)

```diff
-       reset() {
-         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
+       static of (FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           IF = new hc;
+         for (let KF of FF instanceof lc ? [FF] : cF ? function(FF) {
+             if (FF.length > 1)
+               for (let cF = FF[0], IF = 1; IF < FF.length; IF++) {
+                 let KF = FF[IF];
+                 if (Hc(cF, KF) > 0) return FF.slice().sort(Hc);
+                 cF = KF
+               }
+             return FF
+           }(FF) : FF) IF.add(KF.from, KF.to, KF.value);
+         return IF.finish()
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16856-L16857` → after: `L1863-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1863-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1863-L1868) · [Before (L16856-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16856-L16857)

```diff
-       get isDone() {
-         return this.isCancelled || this.isTimeExhausted
+       static join(FF) {
+         if (!FF.length) return Uc.empty;
+         let cF = FF[FF.length - 1];
+         for (let IF = FF.length - 2; IF >= 0; IF--)
+           for (let KF = FF[IF]; KF != Uc.empty; KF = KF.nextLayer) cF = new Uc(KF.chunkPos, KF.chunk, cF, Math.max(KF.uoF, cF.uoF));
+         return cF
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16862` → after: `L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1877) · [Before (L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16862)

```diff
-         this.interval = null, this.latches = new Set
+         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.uoF = -1, this.setMaxPoint = -1, this.nextLayer = null
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16864-L16865` → after: `L1879-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1879-L1880) · [Before (L16864-L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16864-L16865)

```diff
-       add(ss) {
-         this.latches.add(ss), this.start()
+       add(FF, cF, IF) {
+         this.addInner(FF, cF, IF) || (this.nextLayer || (this.nextLayer = new hc)).add(FF, cF, IF)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16867-L16868` → after: `L1882-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1882-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1882-L1885) · [Before (L16867-L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16867-L16868)

```diff
-       remove(ss) {
-         this.latches.delete(ss), 0 === this.latches.size && this.stop()
+       addInner(FF, cF, IF) {
+         let KF = FF - this.lastTo || IF.startSide - this.last.endSide;
+         if (KF <= 0 && (FF - this.lastFrom || IF.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
+         return !(KF < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = FF), this.from.push(FF - this.chunkStart), this.to.push(cF - this.chunkStart), this.last = IF, this.lastFrom = FF, this.lastTo = cF, this.value.push(IF), IF.poi … [truncated]
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16870-L16875` → after: `L1887-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1887-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1887-L1894) · [Before (L16870-L16875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16870-L16875)

```diff
-       start() {
-         null === this.interval && (this.interval = setInterval((() => {
-           this.latches.forEach((ss => {
-             ss.zE(), ss.isDone && this.remove(ss)
-           }))
-         }), 1))
+       addChunk(FF, cF) {
+         if ((FF - this.lastTo || cF.value[0].startSide - this.last.endSide) < 0) return !1;
+         this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, cF.uoF), this.chunks.push(cF), this.chunkPos.push(FF);
+         let IF = cF.value.length - 1;
+         return this.last = cF.value[IF], this.lastFrom = cF.from[IF] + FF, this.lastTo = cF.to[IF] + FF, !0
+       }
+       finish() {
+         return this.finishInner(Uc.empty)
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16877-L16878` → after: `L1896-L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1896-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1896-L1899) · [Before (L16877-L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16877-L16878)

```diff
-       stop() {
-         null !== this.interval && (clearInterval(this.interval), this.interval = null)
+       finishInner(FF) {
+         if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return FF;
+         let cF = Uc.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(FF) : FF, this.setMaxPoint);
+         return this.from = null, cF
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16885-L16971` → after: `L1903-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1903-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1903-L1911) · [Before (L16885-L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16885-L16971)

```diff
-     function ud(ss) {
-       var {
-         value: ds,
-         selection: xs,
-         onChange: fs,
-         onStatistics: Bs,
-         onCreateEditor: rs,
-         onUpdate: Es,
-         extensions: qs = pd,
-         autoFocus: Ns,
-         theme: Ks = "light",
-         height: ws = null,
-         minHeight: Ls = null,
-         maxHeight: Vs = null,
-         width: Fs = null,
-         minWidth: is = null,
- ... (71 more removed lines; see GitHub link above)
+     function mc(FF, cF, IF) {
+       let KF = new Map;
+       for (let AF of FF)
+         for (let FF = 0; FF < AF.chunk.length; FF++) AF.chunk[FF].uoF <= 0 && KF.set(AF.chunk[FF], AF.chunkPos[FF]);
+       let sF = new Set;
+       for (let AF of cF)
+         for (let FF = 0; FF < AF.chunk.length; FF++) {
+           let cF = KF.get(AF.chunk[FF]);
+           null == cF || (IF ? IF.mapPos(cF) : cF) != AF.chunkPos[FF] || (null === IF || void 0 === IF ? void 0 : IF.touchesRange(cF, cF + AF.chunk[FF].length)) || sF.add(AF.chunk[FF])
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16973-L16997` → after: `L1913-L1934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1913-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1913-L1934) · [Before (L16973-L16997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16973-L16997)

```diff
-         return !1 === xs && Es.push(Xs.j.editable.of(!1)), fs && Es.push(Ys.n.readOnly.of(!0)), [...Es]
-       }({
-         theme: Ks,
-         editable: us,
-         readOnly: gs,
-         placeholder: ps,
-         indentWithTab: es,
-         basicSetup: Rs
-       }), as = [As, Cs, ...zs];
-       return Es && "function" === typeof Es && as.push(Xs.j.updateListener.of(Es)), as = as.concat(qs), (0, Gs.useLayoutEffect)((() => {
-         if (Ws && !Us) {
-           var ss = {
-               doc: ds,
-               selection: xs,
-               extensions: as
-             },
- ... (9 more removed lines; see GitHub link above)
+       return sF
+     }
+     class nc {
+       constructor(FF, cF, IF) {
+         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = FF, this.skip = cF, this.ioF = IF, this.rank = KF
+       }
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       get endSide() {
+         return this.value ? this.value.endSide : 0
+       }
+       goto(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(FF, cF, !1), this
+ ... (6 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L16999-L17000` → after: `L1936-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1936-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1936-L1938) · [Before (L16999-L17000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L16999-L17000)

```diff
-         return () => {
-           Hs && (Ts(void 0), vs(void 0))
+         if (this.chunkIndex < this.layer.chunk.length) {
+           let KF = this.layer.chunk[this.chunkIndex].findIndex(FF - this.layer.chunkPos[this.chunkIndex], cF, !0);
+           (!IF || this.rangeIndex < KF) && this.setRangeIndex(KF)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17002-L17026` → after: `L1940-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1940-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1940-L1954) · [Before (L17002-L17026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17002-L17026)

```diff
-       }), [Ws, Us]), (0, Gs.useEffect)((() => {
-         ss.container && cs(ss.container)
-       }), [ss.container]), (0, Gs.useEffect)((() => () => {
-         Hs && (Hs.destroy(), vs(void 0)), ys.current && (ys.current.cancel(), ys.current = null)
-       }), [Hs]), (0, Gs.useEffect)((() => {
-         Ns && Hs && Hs.focus()
-       }), [Ns, Hs]), (0, Gs.useEffect)((() => {
-         Hs && Hs.dispatch({
-           effects: Ys.F.reconfigure.of(as)
-         })
-       }), [Ks, qs, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, fs, Es]), (0, Gs.useEffect)((() => {
-         if (void 0 !== ds) {
-           var ss = Hs ? Hs.state.doc.toString() : "";
-           if (Hs && ds !== ss) {
-             var xs = () => {
-               Hs && ds !== Hs.state.doc.toString() && Hs.dispatch({
- ... (9 more removed lines; see GitHub link above)
+         this.next()
+       }
+       forward(FF, cF) {
+         (this.to - FF || this.endSide - cF) < 0 && this.gotoInner(FF, cF, !0)
+       }
+       next() {
+         for (;;) {
+           if (this.chunkIndex == this.layer.chunk.length) {
+             this.from = this.to = 1e9, this.value = null;
+             break
+           } {
+             let FF = this.layer.chunkPos[this.chunkIndex],
+               cF = this.layer.chunk[this.chunkIndex],
+               IF = FF + cF.from[this.rangeIndex];
+             if (this.from = IF, this.to = FF + cF.to[this.rangeIndex], this.value = cF.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.ioF < 0 || this.value.point && this.to - this.from >= this.ioF) break
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17029-L17035` → after: `L1957-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1957-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1957-L1969) · [Before (L17029-L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17029-L17035)

```diff
-       }), [ds, Hs]), {
-         state: Us,
-         setState: Ts,
-         view: Hs,
-         setView: vs,
-         container: Ws,
-         setContainer: cs
+       }
+       setRangeIndex(FF) {
+         if (FF == this.layer.chunk[this.chunkIndex].value.length) {
+           if (this.chunkIndex++, this.skip)
+             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
+           this.rangeIndex = 0
+         } else this.rangeIndex = FF
+       }
+       nextChunk() {
+         this.chunkIndex++, this.rangeIndex = 0, this.next()
+       }
+       compare(FF) {
+         return this.from - FF.from || this.startSide - FF.startSide || this.rank - FF.rank || this.to - FF.to || this.endSide - FF.endSide
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17038-L17123` → after: `L1972-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1972-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L1972-L2003) · [Before (L17038-L17123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17038-L17123)

```diff
-     var gd = xs(1518),
-       ed = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly",  … [truncated]
-       Rd = (0, Gs.forwardRef)(((ss, ds) => {
-         var {
-           className: xs,
-           value: Ys = "",
-           selection: Xs,
-           extensions: rs = [],
-           onChange: Es,
-           onStatistics: qs,
-           onCreateEditor: Ns,
-           onUpdate: Ks,
-           autoFocus: ws,
-           theme: Ls = "light",
-           height: Vs,
-           minHeight: Fs,
- ... (70 more removed lines; see GitHub link above)
+     class Zc {
+       constructor(FF) {
+         this.heap = FF
+       }
+       static from(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
+           KF = [];
+         for (let sF = 0; sF < FF.length; sF++)
+           for (let AF = FF[sF]; !AF.dG; AF = AF.nextLayer) AF.uoF >= IF && KF.push(new nc(AF, cF, IF, sF));
+         return 1 == KF.length ? KF[0] : new Zc(KF)
+       }
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       goto(FF) {
+ ... (16 more added lines; see GitHub link above)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17130-L17135` → after: `L2008-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L2008-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L2008-L2013) · [Before (L17130-L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17130-L17135)

```diff
-       if ("string" == typeof ds) ss.appendChild(document.createTextNode(ds));
-       else if (null == ds);
-       else if (null != ds.nodeType) ss.appendChild(ds);
-       else {
-         if (!Array.isArray(ds)) throw new RangeError("Unsupported child node: " + ds);
-         for (var xs = 0; xs < ds.length; xs++) Bs(ss, ds[xs])
+       for (let IF = FF[cF];;) {
+         let KF = 1 + (cF << 1);
+         if (KF >= FF.length) break;
+         let sF = FF[KF];
+         if (KF + 1 < FF.length && sF.compare(FF[KF + 1]) >= 0 && (sF = FF[KF + 1], KF++), IF.compare(sF) < 0) break;
+         FF[KF] = IF, FF[cF] = sF, cF = KF
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17150-L17174` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L2017-L2018) · [Before (L17150-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17150-L17174)

```diff
-       constructor(ss, ds) {
-         this.rules = [];
-         let {
-           finish: xs
-         } = ds || {};
- 
-         function fs(ss) {
-           return /^@/.test(ss) ? [ss] : ss.split(/,\s*/)
-         }
- 
-         function Bs(ss, ds, Gs, Ys) {
-           let Xs = [],
-             rs = /^@(\w+)\b/.exec(ss[0]),
-             Es = rs && "keyframes" == rs[1];
-           if (rs && null == ds) return Gs.push(ss[0] + ";");
-           for (let xs in ds) {
- ... (9 more removed lines; see GitHub link above)
+       constructor(FF, cF, IF) {
+         this.ioF = IF, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Zc.from(FF, cF, IF)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17176-L17177` → after: `L2020-L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L2020-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L2020-L2022) · [Before (L17176-L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17176-L17177)

```diff
-       getRules() {
-         return this.rules.join("\n")
+       goto(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.cursor.goto(FF, cF), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = FF, this.endSide = cF, this.openStart = -1, this.next(), this
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17179-L17181` → after: `L2024-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L2024-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L2024-L2026) · [Before (L17179-L17181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17179-L17181)

```diff
-       static newName() {
-         let ss = Gs[fs] || 1;
-         return Gs[fs] = ss + 1, "\u037c" + ss.toString(36)
+       forward(FF, cF) {
+         for (; this.minActive > -1 && (this.activeTo[this.minActive] - FF || this.active[this.minActive].endSide - cF) < 0;) this.removeActive(this.minActive);
+         this.cursor.forward(FF, cF)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17183-L17186` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L2028-L2029) · [Before (L17183-L17186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17183-L17186)

```diff
-       static mount(ss, ds, xs) {
-         let fs = ss[Bs],
-           Gs = xs && xs.nonce;
-         fs ? Gs && fs.setNonce(Gs) : fs = new rs(ss, Gs), fs.mount(Array.isArray(ds) ? ds : [ds], ss)
+       removeActive(FF) {
+         gc(this.active, FF), gc(this.activeTo, FF), gc(this.activeRank, FF), this.minActive = vc(this.active, this.activeTo)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17188-L17199` → after: `L2031-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L2031-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L2031-L2039) · [Before (L17188-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17188-L17199)

```diff
-     }
-     let Xs = new Map;
-     class rs {
-       constructor(ss, ds) {
-         let xs = ss.ownerDocument || ss,
-           fs = xs.defaultView;
-         if (!ss.head && ss.adoptedStyleSheets && fs.CSSStyleSheet) {
-           let ds = Xs.get(xs);
-           if (ds) return ss[Bs] = ds;
-           this.sheet = new fs.CSSStyleSheet, Xs.set(xs, this)
-         } else this.styleTag = xs.createElement("style"), ds && this.styleTag.setAttribute("nonce", ds);
-         this.modules = [], ss[Bs] = this
+       addActive(FF) {
+         let cF = 0,
+           {
+             value: IF,
+             to: KF,
+             rank: sF
+           } = this.cursor;
+         for (; cF < this.activeRank.length && (sF - this.activeRank[cF] || KF - this.activeTo[cF]) > 0;) cF++;
+         Wc(this.active, cF, IF), Wc(this.activeTo, cF, KF), Wc(this.activeRank, cF, sF), FF && Wc(FF, cF, this.cursor.from), this.minActive = vc(this.active, this.activeTo)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17201-L17210` → after: `L2041-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L2041-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L2041-L2053) · [Before (L17201-L17210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17201-L17210)

```diff
-       mount(ss, ds) {
-         let xs = this.sheet,
-           fs = 0,
-           Bs = 0;
-         for (let Gs = 0; Gs < ss.length; Gs++) {
-           let ds = ss[Gs],
-             Ys = this.modules.indexOf(ds);
-           if (Ys < Bs && Ys > -1 && (this.modules.splice(Ys, 1), Bs--, Ys = -1), -1 == Ys) {
-             if (this.modules.splice(Bs++, 0, ds), xs)
-               for (let ss = 0; ss < ds.rules.length; ss++) xs.insertRule(ds.rules[ss], fs++)
+       next() {
+         let FF = this.to,
+           cF = this.point;
+         this.point = null;
+         let IF = this.openStart < 0 ? [] : null;
+         for (;;) {
+           let KF = this.minActive;
+           if (KF > -1 && (this.activeTo[KF] - this.cursor.from || this.active[KF].endSide - this.cursor.startSide) < 0) {
+             if (this.activeTo[KF] > FF) {
+               this.to = this.activeTo[KF], this.endSide = this.active[KF].endSide;
+               break
+             }
+             this.removeActive(KF), IF && gc(IF, KF)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17212-L17213` → after: `L2055-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L2055-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L2055-L2071) · [Before (L17212-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17212-L17213)

```diff
-             for (; Bs < Ys;) fs += this.modules[Bs++].rules.length;
-             fs += ds.rules.length, Bs++
+             if (!this.cursor.value) {
+               this.to = this.endSide = 1e9;
+               break
+             }
+             if (this.cursor.from > FF) {
+               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
+               break
+             } {
+               let FF = this.cursor.value;
+               if (FF.point) {
+                 if (!(cF && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
+                   this.point = FF, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = FF.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
+                   break
+                 }
+                 this.cursor.next()
+               } else this.addActive(IF), this.cursor.next()
+ ... (1 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17216-L17222` → after: `L2074-L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L2074-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L2074-L2076) · [Before (L17216-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17216-L17222)

```diff
-         if (xs) ds.adoptedStyleSheets.indexOf(this.sheet) < 0 && (ds.adoptedStyleSheets = [this.sheet, ...ds.adoptedStyleSheets]);
-         else {
-           let ss = "";
-           for (let ds = 0; ds < this.modules.length; ds++) ss += this.modules[ds].getRules() + "\n";
-           this.styleTag.textContent = ss;
-           let xs = ds.head || ds;
-           this.styleTag.parentNode != xs && xs.insertBefore(this.styleTag, xs.firstChild)
+         if (IF) {
+           this.openStart = 0;
+           for (let cF = IF.length - 1; cF >= 0 && IF[cF] < FF; cF--) this.openStart++
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L17225-L17226` → after: `L2079-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L2079-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/647.js#L2079-L2143) · [Before (L17225-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/647.js#L17225-L17226)

```diff
-       setNonce(ss) {
-         this.styleTag && this.styleTag.getAttribute("nonce") != ss && this.styleTag.setAttribute("nonce", ss)
+       activeForPoint(FF) {
+         if (!this.active.length) return this.active;
+         let cF = [];
+         for (let IF = this.active.length - 1; IF >= 0 && !(this.activeRank[IF] < this.pointRank); IF--)(this.activeTo[IF] > FF || this.activeTo[IF] == FF && this.active[IF].endSide >= this.point.endSide) && cF.push(this.active[IF]);
+         return cF.reverse()
+       }
+       openEnd(FF) {
+         let cF = 0;
+         for (let IF = this.activeTo.length - 1; IF >= 0 && this.activeTo[IF] > FF; IF--) cF++;
+         return cF
+       }
+     }
+ 
+     function wc(FF, cF, IF, KF, sF, AF) {
+       FF.goto(cF), IF.goto(KF);
+       let uF = KF + sF,
+ ... (49 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/648.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/648.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873)

#### 1. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L4-L102` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L4) · [Before (L4-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L4-L102)

```diff
-   56060: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Oj,
-       g: () => Ts,
-       ChangeSet: () => ys,
-       i: () => vj,
-       j: () => ms,
-       n: () => Zj,
-       r: () => ks,
-       s: () => Us,
-       w: () => Bj,
-       A: () => mj,
-       x: () => Ij,
-       B: () => Aj,
-       F: () => gj,
-       G: () => sj,
- ... (83 more removed lines; see GitHub link above)
+   56045: FF => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L104` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L6-L7) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L104)

```diff
-       return ss < 65536 ? 1 : 2
+       var cF = new Error("Cannot find module '" + FF + "'");
+       throw cF.code = "MODULE_NOT_FOUND", cF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L106-L430` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L9-L14) · [Before (L106-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L106-L430)

```diff
-     class Vs {
-       lineAt(ss) {
-         if (ss < 0 || ss > this.length) throw new RangeError(`Invalid position ${ss} in document of length ${this.length}`);
-         return this.lineInner(ss, !1, 1, 0)
-       }
-       line(ss) {
-         if (ss < 1 || ss > this.lines) throw new RangeError(`Invalid line number ${ss} in ${this.lines}-line document`);
-         return this.lineInner(ss, !0, 1, 0)
-       }
-       replace(ss, ds, xs) {
-         [ss, ds] = Ss(this, ss, ds);
-         let fs = [];
-         return this.decompose(0, ss, fs, 2), xs.length && xs.decompose(0, xs.length, fs, 3), this.decompose(ds, this.length, fs, 1), is.from(fs, this.length - (ds - ss) + xs.length)
-       }
-       append(ss) {
-         return this.replace(this.length, this.length, ss)
- ... (309 more removed lines; see GitHub link above)
+     cF.keys = () => [], cF.resolve = cF, cF.id = 56045, FF.exports = cF
+   },
+   56112: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => KF,
+       e: () => sF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L432-L983` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L16-L19) · [Before (L432-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L432-L983)

```diff
-     class Rs {
-       constructor(ss, ds, xs, fs) {
-         this.from = ss, this.to = ds, this.number = xs, this.text = fs
-       }
-       get length() {
-         return this.to - this.from
-       }
-     }
- 
-     function Ss(ss, ds, xs) {
-       return [ds = Math.max(0, Math.min(ss.length, ds)), Math.max(ds, Math.min(ss.length, xs))]
-     }
- 
-     function bs(ss, ds) {
-       return rs(ss, ds, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
-     }
- ... (536 more removed lines; see GitHub link above)
+     const KF = "Sends one question to the AI",
+       sF = {
+         title: KF,
+         "data-asks-ai": !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L985-L1090` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L21-L24) · [Before (L985-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L985-L1090)

```diff
-       of(ss) {
-         return new ns([], this, 0, ss)
-       }
-       compute(ss, ds) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new ns(ss, this, 1, ds)
-       }
-       computeN(ss, ds) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new ns(ss, this, 2, ds)
-       }
-       from(ss, ds) {
-         return ds || (ds = ss => ss), this.compute([ss], (xs => ds(xs.field(ss))))
-       }
-     }
- 
- ... (90 more removed lines; see GitHub link above)
+   },
+   56013: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => KF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1092-L1133` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L26-L35) · [Before (L1092-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1092-L1133)

```diff
-     class sj {
-       constructor(ss, ds, xs, fs, Bs) {
-         this.id = ss, this.createF = ds, this.updateF = xs, this.compareF = fs, this.spec = Bs, this.provides = void 0
-       }
-       static define(ss) {
-         let ds = new sj(Qs++, ss.create, ss.update, ss.compare || ((ss, ds) => ss === ds), ss);
-         return ss.provide && (ds.provides = ss.provide(ds)), ds
-       }
-       create(ss) {
-         let ds = ss.facet(Ds).find((ss => ss.field == this));
-         return ((null === ds || void 0 === ds ? void 0 : ds.create) || this.createF)(ss)
-       }
-       slot(ss) {
-         let ds = ss[this.id] >> 1;
-         return {
-           create: ss => (ss.values[ds] = this.create(ss), 1),
- ... (26 more removed lines; see GitHub link above)
+     const KF = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1135-L1189` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L37-L41) · [Before (L1135-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1135-L1189)

```diff
-     function Jj(ss) {
-       return ds => new Gj(ds, ss)
-     }
-     const Bj = {
-       highest: Jj(0),
-       high: Jj(fj),
-       default: Jj(xj),
-       low: Jj(dj),
-       lowest: Jj(jj)
-     };
-     class Gj {
-       constructor(ss, ds) {
-         this.inner = ss, this.prec = ds
-       }
-     }
-     class Yj {
- ... (39 more removed lines; see GitHub link above)
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1191-L1238` → after: `L43-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L43-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L43-L1862) · [Before (L1191-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1191-L1238)

```diff
-             function Gs(ss, Ys) {
-               let Xs = Bs.get(ss);
-               if (null != Xs) {
-                 if (Xs <= Ys) return;
-                 let ds = fs[Xs].indexOf(ss);
-                 ds > -1 && fs[Xs].splice(ds, 1), ss instanceof Xj && xs.delete(ss.compartment)
-               }
-               if (Bs.set(ss, Ys), Array.isArray(ss))
-                 for (let ds of ss) Gs(ds, Ys);
-               else if (ss instanceof Xj) {
-                 if (xs.has(ss.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
-                 let fs = ds.get(ss.compartment) || ss.inner;
-                 xs.set(ss.compartment, fs), Gs(fs, Ys)
-               } else if (ss instanceof Gj) Gs(ss.inner, ss.prec);
-               else if (ss instanceof sj) fs[Ys].push(ss), ss.provides && Gs(ss.provides, Ys);
-               else if (ss instanceof ns) fs[Ys].push(ss), ss.facet.extensions && Gs(ss.facet.extensions, xj);
- ... (32 more removed lines; see GitHub link above)
+ 	interface GameApi {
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
+ ... (1804 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1240-L1249` → after: `L1864-L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L1864-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L1864-L2229) · [Before (L1240-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1240-L1249)

```diff
-     function Ej(ss, ds) {
-       if (1 & ds) return 2;
-       let xs = ds >> 1,
-         fs = ss.status[xs];
-       if (4 == fs) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & fs) return fs;
-       ss.status[xs] = 4;
-       let Bs = ss.computeSlot(ss, ss.config.dynamicSlots[xs]);
-       return ss.status[xs] = 2 | Bs
-     }
+ calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
+ /**
+  * Add a custom killfeed message to the killfeed
+  * @param killer - The entity ID or a custom name and colour for the killer
+  * @param victim - The entity ID or a custom name and colour for the victim
+  * @param withItem - The item used
+  */
+ addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
+ /**
+  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
+  *
+  *
+  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
+  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
+  *
+  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
+ ... (350 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1251-L1345` → after: `L2231-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2231-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2231-L2273) · [Before (L1251-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1251-L1345)

```diff
-     function qj(ss, ds) {
-       return 1 & ds ? ss.config.staticValues[ds >> 1] : ss.values[ds >> 1]
-     }
-     const Nj = ks.define(),
-       Kj = ks.define({
-         combine: ss => ss.some((ss => ss)),
-         static: !0
-       }),
-       wj = ks.define({
-         combine: ss => ss.length ? ss[0] : void 0,
-         static: !0
-       }),
-       Lj = ks.define(),
-       Vj = ks.define(),
-       Fj = ks.define(),
-       ij = ks.define({
- ... (79 more removed lines; see GitHub link above)
+ 	}
+ 	/** Game API */
+ 	declare const api: GameApi;
+ type EntityId = string
+ type Pos = [number, number, number]
+ type LifeformId = EntityId
+ type PlayerId = LifeformId
+ type PlayerDbId = string
+ type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
+ interface PlayerAttemptDamageOtherPlayerOpts {
+ 	eId: PlayerId
+ 	hitEId: PlayerId
+ 	attemptedDmgAmt: number
+ 	withItem: string
+ 	bodyPartHit?: LifeformBodyPart
+ 	attackDir?: number[]
+ ... (27 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1347-L1357` → after: `L2275-L2278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2275-L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2275-L2278) · [Before (L1347-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1347-L1357)

```diff
-     function Rj(ss, ds) {
-       let xs = [];
-       for (let fs = 0, Bs = 0;;) {
-         let Gs, Ys;
-         if (fs < ss.length && (Bs == ds.length || ds[Bs] >= ss[fs])) Gs = ss[fs++], Ys = ss[fs++];
-         else {
-           if (!(Bs < ds.length)) return xs;
-           Gs = ds[Bs++], Ys = ds[Bs++]
-         }!xs.length || xs[xs.length - 1] < Gs ? xs.push(Gs, Ys) : xs[xs.length - 1] < Ys && (xs[xs.length - 1] = Ys)
-       }
-     }
+ 	// Armour
+ 	| "Protection"
+ 	| "Health"
+ 	| "Health Regen"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1359-L1369` → after: `L2280-L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2280-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2280-L2282) · [Before (L1359-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1359-L1369)

```diff
-     function Sj(ss, ds, xs) {
-       var fs;
-       let Bs, Gs, Ys;
-       return xs ? (Bs = ds.changes, Gs = ys.empty(ds.changes.length), Ys = ss.changes.compose(ds.changes)) : (Bs = ds.changes.map(ss.changes), Gs = ss.changes.mapDesc(ds.changes, !0), Ys = ss.changes.compose(Bs)), {
-         changes: Ys,
-         selection: ds.selection ? ds.selection.map(Gs) : null === (fs = ss.selection) || void 0 === fs ? void 0 : fs.map(Bs),
-         effects: gj.mapEffects(ss.effects, Bs).concat(gj.mapEffects(ds.effects, Gs)),
-         annotations: ss.annotations.length ? ss.annotations.concat(ds.annotations) : ds.annotations,
-         scrollIntoView: ss.scrollIntoView || ds.scrollIntoView
-       }
-     }
+ 	// Special Armour
+ 	| "Stomp Damage"
+ 	| "Knockback Resist"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1371-L1381` → after: `L2284-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2284-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2284-L2287) · [Before (L1371-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1371-L1381)

```diff
-     function bj(ss, ds, xs) {
-       let fs = ds.selection,
-         Bs = Hj(ds.annotations);
-       return ds.userEvent && (Bs = Bs.concat(ej.userEvent.of(ds.userEvent))), {
-         changes: ds.changes instanceof ys ? ds.changes : ys.of(ds.changes || [], xs, ss.facet(wj)),
-         selection: fs && (fs instanceof ms ? fs : ms.single(fs.anchor, fs.head)),
-         effects: Hj(ds.effects),
-         annotations: Bs,
-         scrollIntoView: !!ds.scrollIntoView
-       }
-     }
+ 	// Bows & Crossbows
+ 	| "Arrow Speed"
+ 	| "Arrow Damage"
+ 	| "Quick Charge"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1383-L1430` → after: `L2289-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2289-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2289-L2297) · [Before (L1383-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1383-L1430)

```diff
-     function Wj(ss, ds, xs) {
-       let fs = bj(ss, ds.length ? ds[0] : {}, ss.doc.length);
-       ds.length && !1 === ds[0].filter && (xs = !1);
-       for (let Gs = 1; Gs < ds.length; Gs++) {
-         !1 === ds[Gs].filter && (xs = !1);
-         let Bs = !!ds[Gs].sequential;
-         fs = Sj(fs, bj(ss, ds[Gs], Bs ? fs.changes.newLength : ss.doc.length), Bs)
-       }
-       let Bs = ej.create(ss, fs.changes, fs.selection, fs.effects, fs.annotations, fs.scrollIntoView);
-       return function(ss) {
-         let ds = ss.startState,
-           xs = ds.facet(Fj),
-           fs = ss;
-         for (let Bs = xs.length - 1; Bs >= 0; Bs--) {
-           let Gs = xs[Bs](ss);
-           Gs && Object.keys(Gs).length && (fs = Sj(fs, bj(ds, Gs, ss.changes.newLength), !0))
- ... (32 more removed lines; see GitHub link above)
+ 	// Tools
+ 	| "Break Speed"
+ 	| "Momentum"
+ 	| "Mining Yield"
+ 	| "Farming Yield"
+ 	| "Mining Aura"
+ 	| "Digging Aura"
+ 	| "Lumber Aura"
+ 	| "Farming Aura"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1432-L1622` → after: `L2299-L2301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2299-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2299-L2301) · [Before (L1432-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1432-L1622)

```diff
-     function Hj(ss) {
-       return null == ss ? cj : Array.isArray(ss) ? ss : [ss]
-     }
-     var vj = function(ss) {
-       return ss[ss.Word = 0] = "Word", ss[ss.Space = 1] = "Space", ss[ss.Other = 2] = "Other", ss
-     }(vj || (vj = {}));
-     const Uj = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
-     let Tj;
-     try {
-       Tj = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
-     } catch (fd) {}
- 
-     function yj(ss) {
-       return ds => {
-         if (!/\S/.test(ds)) return vj.Space;
-         if (function(ss) {
- ... (175 more removed lines; see GitHub link above)
+ 	// Sticks
+ 	| "Horizontal Knockback"
+ 	| "Vertical Knockback"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1624-L1658` → after: `L2303-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2303-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2303-L2596) · [Before (L1624-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1624-L1658)

```diff
-     function Cj(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         fs = {};
-       for (let Bs of ss)
-         for (let ss of Object.keys(Bs)) {
-           let ds = Bs[ss],
-             Gs = fs[ss];
-           if (void 0 === Gs) fs[ss] = ds;
-           else if (Gs === ds || void 0 === ds);
-           else {
-             if (!Object.hasOwnProperty.call(xs, ss)) throw new Error("Config merge conflict for field " + ss);
-             fs[ss] = xs[ss](Gs, ds)
-           }
-         }
-       for (let Bs in ds) void 0 === fs[Bs] && (fs[Bs] = ds[Bs]);
-       return fs
- ... (19 more removed lines; see GitHub link above)
+ 	// Hang Gliders
+ 	| "Firecracker Cooldown"
+ 	| "Firecracker Boost"
+ 	| "Gliding Speed"
+ type EnchantmentTier = (_TypeOf["enchantmentTiers"])[number]
+ type CustomTextStyling = (string | EntityName | TranslatedText | StyledIcon | StyledText | ProgressBar | StyledKeyBinding)[]
+ type TranslatedText = {
+ 	translationKey: string
+ 	params?: Record<string, string | number | boolean | EntityName>
+ }
+ type EntityName = {
+ 	entityName: string
+ 	ranks?: Readonly<Rank[]>
+ 	style?: {
+ 		color?: string
+ 		colour?: string
+ ... (278 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1660-L1671` → after: `L2598-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2598-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2598-L2981) · [Before (L1660-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1660-L1671)

```diff
-     function zj(ss, ds) {
-       return ss == ds || ss.constructor == ds.constructor && ss.eq(ds)
-     }
-     Aj.prototype.startSide = Aj.prototype.endSide = 0, Aj.prototype.point = !1, Aj.prototype.mapMode = Us.TrackDel;
-     class aj {
-       constructor(ss, ds, xs) {
-         this.from = ss, this.to = ds, this.value = xs
-       }
-       static create(ss, ds, xs) {
-         return new aj(ss, ds, xs)
-       }
-     }
+ 	// Not defined on client, must be defined on server
+ 	boughtCallback?: (
+ 		playerId: PlayerId,
+ 		cost: number,
+ 		currency: string,
+ 		categoryKey: ShopCategoryKey,
+ 		itemKey: ShopItemKey,
+ 		userInput: string,
+ 		amount: number | undefined,
+ 	) => void
+ 	sell?: boolean // Optional, defaults to false. If true, the sign of "cost" is flipped. So a "cost" of -25 would give the player 25 currency AND be displayed as "25" (instead of -25)
+ 	sortPriority?: number // Descending, bigger number means closer to the top
+ 	hidden?: boolean
+ 	smp?: SmpShopItemMeta // Set by the SMP marketplace plugin only, for its own shop screens
+ 	loadout?: LoadoutShopItemMeta // Set by Cube Warfare only, for its loadout screen
+ 	bedwars?: BedwarsShopItemMeta // Set by classic Bedwars only, for its shop skin
+ ... (368 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1673-L1901` → after: `L2983-L2984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2983-L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2983-L2984) · [Before (L1673-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1673-L1901)

```diff
-     function lj(ss, ds) {
-       return ss.from - ds.from || ss.value.startSide - ds.value.startSide
-     }
-     class oj {
-       constructor(ss, ds, xs, fs) {
-         this.from = ss, this.to = ds, this.value = xs, this.wrs = fs
-       }
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(ss, ds, xs) {
-         let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Bs = xs ? this.to : this.from;
-         for (let Gs = fs, Ys = Bs.length;;) {
-           if (Gs == Ys) return Gs;
-           let fs = Gs + Ys >> 1,
- ... (213 more removed lines; see GitHub link above)
+ 	msPerRound?: number // computed from fireRate
+ 	msPerRoundTouchScreen?: number // computed from fireRateWithHeldTouch
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L1903-L2005` → after: `L2986-L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2986-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2986-L2987) · [Before (L1903-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L1903-L2005)

```diff
-     function Qj(ss, ds, xs) {
-       let fs = new Map;
-       for (let Gs of ss)
-         for (let ss = 0; ss < Gs.chunk.length; ss++) Gs.chunk[ss].wrs <= 0 && fs.set(Gs.chunk[ss], Gs.chunkPos[ss]);
-       let Bs = new Set;
-       for (let Gs of ds)
-         for (let ss = 0; ss < Gs.chunk.length; ss++) {
-           let ds = fs.get(Gs.chunk[ss]);
-           null == ds || (xs ? xs.mapPos(ds) : ds) != Gs.chunkPos[ss] || (null === xs || void 0 === xs ? void 0 : xs.touchesRange(ds, ds + Gs.chunk[ss].length)) || Bs.add(Gs.chunk[ss])
-         }
-       return Bs
-     }
-     class kj {
-       constructor(ss, ds, xs) {
-         let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.layer = ss, this.skip = ds, this.Lrs = xs, this.rank = fs
- ... (87 more removed lines; see GitHub link above)
+ 	altYVelocityInaccuracy?: number
+ 	altInaccuracyFromJump?: number
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L2007-L2090` → after: `L2989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2989) · [Before (L2007-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L2007-L2090)

```diff
-     function nj(ss, ds) {
-       for (let xs = ss[ds];;) {
-         let fs = 1 + (ds << 1);
-         if (fs >= ss.length) break;
-         let Bs = ss[fs];
-         if (fs + 1 < ss.length && Bs.compare(ss[fs + 1]) >= 0 && (Bs = ss[fs + 1], fs++), xs.compare(Bs) < 0) break;
-         ss[fs] = xs, ss[ds] = Bs, ds = fs
-       }
-     }
-     class Mj {
-       constructor(ss, ds, xs) {
-         this.Lrs = xs, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Pj.from(ss, ds, xs)
-       }
-       goto(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.cursor.goto(ss, ds), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ss, this.endSide = ds, this.openStart = -1, this.next(), this
- ... (68 more removed lines; see GitHub link above)
+ 	hasVerticalInaccuracy?: boolean
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L2092-L2106` → after: `L2991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2991) · [Before (L2092-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L2092-L2106)

```diff
-     function tj(ss, ds, xs, fs, Bs, Gs) {
-       ss.goto(ds), xs.goto(fs);
-       let Ys = fs + Bs,
-         Xs = fs,
-         rs = fs - ds,
-         Es = !!Gs.boundChange;
-       for (let qs = !1;;) {
-         let ds = ss.to + rs - xs.to,
-           fs = ds || ss.endSide - xs.endSide,
-           Bs = fs < 0 ? ss.to + rs : xs.to,
-           Ns = Math.min(Bs, Ys);
-         if (ss.point || xs.point ? (ss.point && xs.point && zj(ss.point, xs.point) && hj(ss.activeForPoint(ss.to), xs.activeForPoint(xs.to)) || Gs.comparePoint(Xs, Ns, ss.point, xs.point), qs = !1) : (qs && Gs.boundChange(Xs), Ns > Xs && !hj(ss.active, xs.active) && Gs.compareRan … [truncated]
-         Xs = Bs, fs <= 0 && ss.next(), fs >= 0 && xs.next()
-       }
-     }
+ 	keepScopeOnShot?: boolean
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L2108-L2113` → after: `L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2993) · [Before (L2108-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L2108-L2113)

```diff
-     function hj(ss, ds) {
-       if (ss.length != ds.length) return !1;
-       for (let xs = 0; xs < ss.length; xs++)
-         if (ss[xs] != ds[xs] && !zj(ss[xs], ds[xs])) return !1;
-       return !0
-     }
+ 	aimZoomFactor?: number
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L2115-L2118` → after: `L2995-L3004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L2995-L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L2995-L3004) · [Before (L2115-L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L2115-L2118)

```diff
-     function Dj(ss, ds) {
-       for (let xs = ds, fs = ss.length - 1; xs < fs; xs++) ss[xs] = ss[xs + 1];
-       ss.pop()
-     }
+ 	// Kickback
+ 	kickbackDecreaseRate: number
+ 	minKickback?: number
+ 	maxKickback?: number
+ 	kickbackRate?: number
+ }
+ type NonOverridableStats =
+ 	// Precomputed values
+ 	| "msPerRound"
+ 	| "msPerRoundTouchScreen"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L2120-L2123` → after: `L3006-L3128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R3006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L3006-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L3006-L3128) · [Before (L2120-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L2120-L2123)

```diff
-     function sd(ss, ds, xs) {
-       for (let fs = ss.length - 1; fs >= ds; fs--) ss[fs + 1] = ss[fs];
-       ss[ds] = xs
-     }
+ 	// These two don't even work lol
+ 	// TODO: Fix them
+ 	| "tagSpeedMult"
+ 	| "subsequentTagSpeedReductionScalar"
+ type GunCategory = (_TypeOf["gunCategories"])[number]
+ type WeaponComboInfo = Readonly<{
+ 	comboWindowMs: number
+ 	comboMultipliers: readonly number[]
+ 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
+ }>
+ type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
+ type CustomItemStat = (_TypeOf["customItemStats"])[number]
+ type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
+ type RecipesForItem = RecursiveReadonly<
+ 	{
+ 		requires: { items: ItemName[]; amt: number }[]
+ ... (107 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L2125-L2130` → after: `L3130-L3132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R3130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L3130-L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L3130-L3132) · [Before (L2125-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L2125-L2130)

```diff
-     function jd(ss, ds) {
-       let xs = -1,
-         fs = 1e9;
-       for (let Bs = 0; Bs < ds.length; Bs++)(ds[Bs] - fs || ss[Bs].endSide - ss[xs].endSide) < 0 && (xs = Bs, fs = ds[Bs]);
-       return xs
-     }
+ 	// If a mob drops an item, then we choose a random amount within these bounds.
+ 	dropMinAmount?: number
+ 	dropMaxAmount?: number
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L2132-L2137` → after: `L3134-L4072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L3134-L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L3134-L4072) · [Before (L2132-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L2132-L2137)

```diff
-     function dd(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length,
-         fs = 0;
-       for (let Bs = 0; Bs < xs && Bs < ss.length;) 9 == ss.charCodeAt(Bs) ? (fs += ds - fs % ds, Bs++) : (fs++, Bs = bs(ss, Bs));
-       return fs
-     }
+ 	// If true, the item will "burst" out of the mob rather than just dropping.
+ 	applyBurstImpulseToDrop?: boolean
+ }>
+ type MobBurstAttackInfo = Readonly<{
+ 	burstAttackIntervals: readonly number[]
+ }>
+ type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
+ type MobWarpTargetSpecialAttackInfo = Readonly<{
+ 	cooldown: number
+ 	range: number
+ 	sound: string | null
+ 	delay: number
+ 	minDestinationRadius: number
+ 	maxDestinationRadius: number
+ 	swingArm: boolean
+ 	particleOpts: TempMobParticleOpts | null
+ ... (923 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L2139-L2145` → after: `L4074-L4326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R4074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L4074-L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L4074-L4326) · [Before (L2139-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L2139-L2145)

```diff
-     function xd(ss, ds, xs, fs) {
-       for (let Bs = 0, Gs = 0;;) {
-         if (Gs >= ds) return Bs;
-         if (Bs == ss.length) break;
-         Gs += 9 == ss.charCodeAt(Bs) ? xs - Gs % xs : 1, Bs = bs(ss, Bs)
-       }
-       return !0 === fs ? -1 : ss.length
+ type ClientOptions = {
+ 		canChange: boolean
+ 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
+ 		blockReach: number
+ 		ezBridging: boolean
+ 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
+ 		ezBridgingGrowMs: number
+ 		ezTowering: boolean
+ 		/** How long an ez towering block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
+ 		ezToweringGrowMs: number
+ 		speedMultiplier: number
+ 		crouchingSpeed: number
+ 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
+ 		walkingSpeed: number
+ 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
+ 		runningSpeed: number
+ ... (237 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L2147` → after: `L4328-L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R4328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L4328-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/648.js#L4328-L4337) · [Before (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/648.js#L2147)

```diff
-   }
+     cF.keys = () => [], cF.resolve = cF, cF.id = 56092, FF.exports = cF
+   },
+   56040: () => {},
+   56086: () => {},
+   56067: () => {},
+   56099: () => {},
+   56084: () => {},
+   56076: () => {},
+   56062: () => {},
+   56088: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/649.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/649.js` (102 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L4-L22` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L4) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L4-L22)

```diff
-   56152: ss => {
-     function ds(ss) {
-       var ds = new Error("Cannot find module '" + ss + "'");
-       throw ds.code = "MODULE_NOT_FOUND", ds
-     }
-     ds.keys = () => [], ds.resolve = ds, ds.id = 56152, ss.exports = ds
-   },
-   56219: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => fs,
-       h: () => Bs
-     });
-     const fs = "Sends one question to the AI",
-       Bs = {
-         title: fs,
-         "data-asks-ai": !0
- ... (3 more removed lines; see GitHub link above)
+   56027: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L26-L65` → after: `L8-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L8-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L8-L736) · [Before (L26-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L26-L65)

```diff
-     const fs = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (24 more removed lines; see GitHub link above)
+     const KF = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (713 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L67-L68` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L738) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L67-L68)

```diff
-  * Get the scale of a lifeform.
-  * @param lifeformId
+  * Describes a user-defined {@link Iterator} that is also iterable.
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L70` → after: `L740-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L740-L743) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L70)

```diff
- getLifeformScale(lifeformId: LifeformId): number
+ interface IterableIterator<T, TReturn = any, TNext = any> extends Iterator<T, TReturn, TNext> {
+     [Symbol.iterator](): IterableIterator<T, TReturn, TNext>;
+ }
+ 
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L72-L77` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L745) · [Before (L72-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L72-L77)

```diff
-  * Set the visual + physical scale of a lifeform. A scale of 1 is the default size.
-  * Bodies stop growing at 25 blocks wide and 90 tall (a player's at scale 50); past that only the model grows.
-  * getLifeformScale returns the scale rounded to 32-bit precision (0.7 reads back as 0.699999988079071).
-  *
-  * @param lifeformId
-  * @param scale Must be a positive number, from about 1.4e-45 to 3.4e38.
+  * Describes an {@link Iterator} produced by the runtime that inherits from the intrinsic \`Iterator.prototype\`.
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L79` → after: `L747-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L747-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L747-L1178) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L79)

```diff
- setLifeformScale(lifeformId: LifeformId, scale: number): void
+ interface IteratorObject<T, TReturn = unknown, TNext = unknown> extends Iterator<T, TReturn, TNext> {
+     [Symbol.iterator](): IteratorObject<T, TReturn, TNext>;
+ }
+ 
+ interface ArrayIterator<T> extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
+     [Symbol.iterator](): ArrayIterator<T>;
+ }
+ 
+ interface Array<T> {
+     /** Iterator */
+     [Symbol.iterator](): ArrayIterator<T>;
+ 
+     /**
+      * Returns an iterable of key, value pairs for every entry in the array
+      */
+     entries(): ArrayIterator<[number, T]>;
+ ... (416 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L81` → after: `L1180-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L1180-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L1180-L1181) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L81)

```diff
-  * Get all the player ids.
+  * Defines the \`TReturn\` type used for built-in iterators produced by \`Array\`, \`Map\`, \`Set\`, and others.
+  * This is \`undefined\` when \`strictBuiltInIteratorReturn\` is \`true\`; otherwise, this is \`any\`.
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L83-L1862` → after: `L1183-L3028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L1183-L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L1183-L3028) · [Before (L83-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L83-L1862)

```diff
- getPlayerIds(): PlayerId[]
- /**
-  * Whether a player is currently in the game
-  *
-  * @param playerId
-  */
- playerIsInGame(playerId: PlayerId): boolean
- /**
-  * Whether a player is signed in to a Bloxd account: false for guests, who are still in the game.
-  * To check that a player is still in the game, use playerIsInGame.
-  * @param playerId
-  * @returns
-  */
- playerIsLoggedIn(playerId: PlayerId): boolean
- /**
-  * Returns the party that the player was in when they joined the game. The returned object contains the playerDbIds, as well
- ... (1764 more removed lines; see GitHub link above)
+ type BuiltinIteratorReturn = intrinsic;
+ 
+ interface ProxyHandler<T extends object> {
+     /**
+      * A trap method for a function call.
+      * @param target The original callable object which is being proxied.
+      */
+     apply?(target: T, thisArg: any, argArray: any[]): any;
+ 
+     /**
+      * A trap for the \`new\` operator.
+      * @param target The original object which is being proxied.
+      * @param newTarget The constructor that was originally called.
+      */
+     construct?(target: T, argArray: any[], newTarget: Function): object;
+ 
+ ... (1830 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L1985` → after: `L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L3031) · [Before (L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L1985)

```diff
-  * Deletes all database values that are saved per lobby.
+  * Creates a new function.
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L1987` → after: `L3033-L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L3033-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L3033-L3952) · [Before (L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L1987)

```diff
- deleteAllLobbyDbValues(): void
+ interface Function {
+     /**
+      * Calls the function, substituting the specified object for the this value of the function, and the specified array for the arguments of the function.
+      * @param thisArg The object to be used as the this object.
+      * @param argArray A set of arguments to be passed to the function.
+      */
+     apply(this: Function, thisArg: any, argArray?: any): any;
+ 
+     /**
+      * Calls a method of an object, substituting another object for the current object.
+      * @param thisArg The object to be used as the current object.
+      * @param argArray A list of arguments to be passed to the method.
+      */
+     call(this: Function, thisArg: any, ...argArray: any[]): any;
+ 
+     /**
+ ... (904 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L1989-L1991` → after: `L3954-L3957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L3954-L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L3954-L3957) · [Before (L1989-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L1989-L1991)

```diff
-  * Gets a database value that is saved per player.
-  * @param playerId
-  * @param key
+  * Represents a raw buffer of binary data, which is used to store data for the
+  * different typed arrays. ArrayBuffers cannot be read from or written to directly,
+  * but can be passed to a typed array or DataView Object to interpret the raw
+  * buffer as needed.
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L1993` → after: `L3959-L3970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R3959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L3959-L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L3959-L3970) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L1993)

```diff
- getPlayerDbValue(playerId: PlayerId, key: string): string | number | null
+ interface ArrayBuffer {
+     /**
+      * Read-only. The length of the ArrayBuffer (in bytes).
+      */
+     readonly byteLength: number;
+ 
+     /**
+      * Returns a section of an ArrayBuffer.
+      */
+     slice(begin?: number, end?: number): ArrayBuffer;
+ }
+ 
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L1995-L1999` → after: `L3972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R3972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L3972) · [Before (L1995-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L1995-L1999)

```diff
-  * Sets a database value that is saved per player. For custom games this persists between sessions and
-  * between lobbies, and is shared across all of the game's variations (e.g. a hub and its sub-modes).
-  * @param playerId
-  * @param key
-  * @param value
+  * Allowed ArrayBuffer types for the buffer of an ArrayBufferView and related Typed Arrays.
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2001` → after: `L3974-L4000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R3974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L3974-L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L3974-L4000) · [Before (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2001)

```diff
- setPlayerDbValue(playerId: PlayerId, key: string, value: string | number): void
+ interface ArrayBufferTypes {
+     ArrayBuffer: ArrayBuffer;
+ }
+ 
+ interface ArrayBufferConstructor {
+     readonly prototype: ArrayBuffer;
+     new (byteLength: number): ArrayBuffer;
+     isView(arg: any): arg is ArrayBufferView;
+ }
+ 
+ interface ArrayBufferView<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2003-L2005` → after: `L4002-L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R4002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L4002-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L4002-L4003) · [Before (L2003-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2003-L2005)

```diff
-  * Deletes a database value that is saved per player.
-  * @param playerId
-  * @param key
+  * A typed array of 8-bit integer values. The contents are initialized to 0. If the requested
+  * number of bytes could not be allocated an exception is raised.
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2007` → after: `L4005-L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L4005-L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L4005-L4282) · [Before (L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2007)

```diff
- deletePlayerDbValue(playerId: PlayerId, key: string): void
+ interface Int8Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (262 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2009-L2010` → after: `L4284-L4285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R4284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L4284-L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L4284-L4285) · [Before (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2009-L2010)

```diff
-  * Deletes all database values that are saved per player, including persisted currencies.
-  * @param playerId
+  * A typed array of 8-bit unsigned integer values. The contents are initialized to 0. If the
+  * requested number of bytes could not be allocated an exception is raised.
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2012` → after: `L4287-L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R4287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L4287-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L4287-L4564) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2012)

```diff
- deleteAllPlayerDbValues(playerId: PlayerId): void
+ interface Uint8Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (262 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2014-L2025` → after: `L4566-L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L4566-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L4566-L4567) · [Before (L2014-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2014-L2025)

```diff
-  * Dynamically define a currency for a player and show it on the HUD.
-  * Amounts will persist between sessions if \`persistent\` is set to true.
-  * Persistent currencies count towards db length limits.
-  *
-  * Example usage:
-  * \`\`\`js
-  * api.setCurrency(myId, "myCurrency", { amount: 100, icon: "coins", iconColour: "blue", persistent: true })
-  * \`\`\`
-  *
-  * @param playerId
-  * @param currencyId
-  * @param info - { amount, icon } are required (icon is an icon name such as "coins"); iconColour, persistent, hidden and subtext are optional
+  * A typed array of 16-bit signed integer values. The contents are initialized to 0. If the
+  * requested number of bytes could not be allocated an exception is raised.
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2027` → after: `L4569-L4845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L4569-L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L4569-L4845) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2027)

```diff
- setCurrency(playerId: PlayerId, currencyId: string, info: UgcCurrencyInfo): void
+ interface Int16Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (261 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2029-L2031` → after: `L4847-L4848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R4847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L4847-L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L4847-L4848) · [Before (L2029-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2029-L2031)

```diff
-  * Delete a currency from a player. This will make the currency unknown to the player.
-  * @param playerId
-  * @param currencyId
+  * A typed array of 16-bit unsigned integer values. The contents are initialized to 0. If the
+  * requested number of bytes could not be allocated an exception is raised.
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2033` → after: `L4850-L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R4850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L4850-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L4850-L5127) · [Before (L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2033)

```diff
- deleteCurrency(playerId: PlayerId, currencyId: string): void
+ interface Uint16Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (262 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2035-L2039` → after: `L5129-L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L5129-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L5129-L5130) · [Before (L2035-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2035-L2039)

```diff
-  * Set the amount of a currency a player has. For persistent currencies, amount/subtext count towards db length limits.
-  * @param playerId
-  * @param currencyId
-  * @param amount
-  * @param subtext
+  * A typed array of 32-bit signed integer values. The contents are initialized to 0. If the
+  * requested number of bytes could not be allocated an exception is raised.
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2041` → after: `L5132-L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L5132-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L5132-L5409) · [Before (L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2041)

```diff
- setCurrencyAmount(playerId: PlayerId, currencyId: string, amount: number, subtext?: string | CustomTextStyling): void
+ interface Int32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (262 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2043-L2047` → after: `L5411-L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L5411-L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L5411-L5412) · [Before (L2043-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2043-L2047)

```diff
-  * Give a player an amount of currency. Can be negative to remove money.
-  * The currency must exist for the player first, or this throws: make it with setCurrency (with an icon), e.g. in onPlayerJoin.
-  * @param playerId
-  * @param currencyId
-  * @param amount
+  * A typed array of 32-bit unsigned integer values. The contents are initialized to 0. If the
+  * requested number of bytes could not be allocated an exception is raised.
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2049` → after: `L5414-L5690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L5414-L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L5414-L5690) · [Before (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2049)

```diff
- giveCurrencyAmount(playerId: PlayerId, currencyId: string, amount: number): void
+ interface Uint32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (261 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2051-L2056` → after: `L5692-L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L5692-L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L5692-L5693) · [Before (L2051-L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2051-L2056)

```diff
-  * Replace a world chunk with a chunk from a project schematic, including air and block data.
-  * Both positions are block coordinates selecting their containing 32-block chunk.
-  * Add schematics in the Code Editor. Missing paths or source chunks throw an error.
-  * @param schematicPath Project-relative path, including .bloxdschem.
-  * @param srcCoords Block coordinates in the schematic's chunk grid (including selection padding).
-  * @param destCoords Block coordinates in the world. Existing blocks are replaced without break drops.
+  * A typed array of 32-bit float values. The contents are initialized to 0. If the requested number
+  * of bytes could not be allocated an exception is raised.
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2058` → after: `L5695-L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L5695-L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L5695-L5972) · [Before (L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2058)

```diff
- setChunkAsSchematic(schematicPath: string, srcCoords: Pos, destCoords: Pos): void
+ interface Float32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (262 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2060-L2062` → after: `L5974-L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R5974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L5974-L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L5974-L5975) · [Before (L2060-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2060-L2062)

```diff
-  * Get a project schematic's stored dimensions as [x, y, z], including selection padding.
-  * Uses the active project snapshot. Missing schematic paths throw an error.
-  * @param schematicPath Project-relative path, including .bloxdschem.
+  * A typed array of 64-bit float values. The contents are initialized to 0. If the requested
+  * number of bytes could not be allocated an exception is raised.
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2064` → after: `L5977-L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L5977-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L5977-L6275) · [Before (L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2064)

```diff
- getSchematicDimensions(schematicPath: string): Pos
+ interface Float64Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (283 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2066-L2069` → after: `L6277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6277) · [Before (L2066-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2066-L2069)

```diff
-  * Set a default value to be returned by your callback code if it throws an error.
-  *
-  * @param cbName The name of the callback to set the default value for.
-  * @param value The default value to return.
+  * Extracts the type of the 'this' parameter of a function type, or 'unknown' if the function type has no 'this' parameter.
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2071` → after: `L6279-L6280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6279-L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6279-L6280) · [Before (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2071)

```diff
- setCallbackValueFallback(cbName: UserCallbacks, value: any): void
+ type ThisParameterType<T> = T extends (this: infer U, ...args: never) => any ? U : unknown;
+ 
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2073-L2076` → after: `L6282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6282) · [Before (L2073-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2073-L2076)

```diff
-  * Set the gamemode of a player. This is persistent across lobbies for custom games.
-  *
-  * @param playerId The ID of the player to set the gamemode of.
-  * @param gamemode The gamemode to set the player to.
+  * Removes the 'this' parameter from a function type.
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2078` → after: `L6284-L6285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6284-L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6284-L6285) · [Before (L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2078)

```diff
- setPlayerGamemode(playerId: PlayerId, gamemode: WorldGamemode): void
+ type OmitThisParameter<T> = unknown extends ThisParameterType<T> ? T : T extends (...args: infer A) => infer R ? (...args: A) => R : T;
+ 
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2080-L2083` → after: `L6287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6287) · [Before (L2080-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2080-L2083)

```diff
-  * Get the gamemode of a player.
-  *
-  * @param playerId The ID of the player to get the gamemode of.
-  * @returns The gamemode of the player.
+  * Make all properties in T optional
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2085` → after: `L6289-L6292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6289-L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6289-L6292) · [Before (L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2085)

```diff
- getPlayerGamemode(playerId: PlayerId): WorldGamemode
+ type Partial<T> = {
+     [P in keyof T]?: T[P];
+ };
+ 
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2087-L2107` → after: `L6294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6294) · [Before (L2087-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2087-L2107)

```diff
-  * Returns true if your code is about to be interrupted for exceeding its time budget.
-  * Use this to break up long-running code into smaller chunks.
-  *
-  *
-  * ### Example:
-  * \`\`\`js
-  * // Resume from where we stopped last time (or 0 on the first run)
-  * let savedLoopCounter = 0
-  *
-  * // ...
-  *
-  * for (let i = savedLoopCounter; i < 1000; i++) {
-  * 	if (api.isNearInterrupt()) {
-  * 		// Out of time - remember our progress and stop before getting killed
-  * 		savedLoopCounter = i
-  * 		break
- ... (5 more removed lines; see GitHub link above)
+  * Make all properties in T required
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2109` → after: `L6296-L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6296-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6296-L6299) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2109)

```diff
- isNearInterrupt(): boolean
+ type Required<T> = {
+     [P in keyof T]-?: T[P];
+ };
+ 
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2111-L2119` → after: `L6301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6301) · [Before (L2111-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2111-L2119)

```diff
-  * Schedule small text to be displayed in the middle of the screen (middleTextLower).
-  * This text will be removed after the duration.
-  * Stacking queued texts will schedule them to be displayed one after the other.
-  * NOTE: Overriding the middleTextLower client option may cause queued texts to be displayed incorrectly.
-  *
-  * @param playerId The ID of the player to display the text to.
-  * @param text The text to display.
-  * @param duration The duration of the text in milliseconds.
-  * @returns The ID of the queued command.
+  * Make all properties in T readonly
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2121` → after: `L6303-L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6303-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6303-L6306) · [Before (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2121)

```diff
- queueMiddleTextLower(playerId: PlayerId, text: string | CustomTextStyling, duration: number): QueuedCommandId
+ type Readonly<T> = {
+     readonly [P in keyof T]: T[P];
+ };
+ 
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2123-L2131` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6308) · [Before (L2123-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2123-L2131)

```diff
-  * Schedule large text to be displayed in the middle of the screen (middleTextUpper).
-  * This text will be removed after the duration.
-  * Stacking queued texts will schedule them to be displayed one after the other.
-  * NOTE: Overriding the middleTextUpper client option may cause queued texts to be displayed incorrectly.
-  *
-  * @param playerId The ID of the player to display the text to.
-  * @param text The text to display.
-  * @param duration The duration of the text in milliseconds.
-  * @returns The ID of the queued command.
+  * From T, pick a set of properties whose keys are in the union K
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2133` → after: `L6310-L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6310-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6310-L6313) · [Before (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2133)

```diff
- queueMiddleTextUpper(playerId: PlayerId, text: string | CustomTextStyling, duration: number): QueuedCommandId
+ type Pick<T, K extends keyof T> = {
+     [P in K]: T[P];
+ };
+ 
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2135-L2143` → after: `L6315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6315) · [Before (L2135-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2135-L2143)

```diff
-  * Schedule text to be displayed in the crosshair.
-  * This text will be removed after the duration.
-  * Stacking queued texts will schedule them to be displayed one after the other.
-  * NOTE: Overriding the crosshairText client option may cause queued texts to be displayed incorrectly.
-  *
-  * @param playerId The ID of the player to display the text to.
-  * @param text The text to display.
-  * @param duration The duration of the text in milliseconds.
-  * @returns The ID of the queued command.
+  * Construct a type with a set of properties K of type T
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2145` → after: `L6317-L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6317-L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6317-L6320) · [Before (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2145)

```diff
- queueCrosshairText(playerId: PlayerId, text: string | CustomTextStyling, duration: number): QueuedCommandId
+ type Record<K extends keyof any, T> = {
+     [P in K]: T;
+ };
+ 
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2147-L2150` → after: `L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6322) · [Before (L2147-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2147-L2150)

```diff
-  * Get the status of a queued command.
-  *
-  * @param id The ID of the queued command to get the status of.
-  * @returns NOT_IN_QUEUE, WAITING_TO_RUN, or CURRENTLY_RUNNING.
+  * Exclude from T those types that are assignable to U
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2152` → after: `L6324-L6325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6324-L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6324-L6325) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2152)

```diff
- getQueuedStatus(id: QueuedCommandId): QueuedStatusString
+ type Exclude<T, U> = T extends U ? never : T;
+ 
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2154-L2156` → after: `L6327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6327) · [Before (L2154-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2154-L2156)

```diff
-  * Remove a queued command from the queue.
-  *
-  * @param id The ID of the queued command to remove.
+  * Extract from T those types that are assignable to U
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2158` → after: `L6329-L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6329-L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6329-L6330) · [Before (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2158)

```diff
- removeFromQueue(id: QueuedCommandId): void
+ type Extract<T, U> = T extends U ? T : never;
+ 
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2160-L2182` → after: `L6332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6332) · [Before (L2160-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2160-L2182)

```diff
-  * Add a request for the player to answer in the top right corner. E.g. accepting or denying a tprequest.
-  *
-  * Use onUiRequestResponded to handle the response.
-  *
-  * Example Usage:
-  * \`\`\`js
-  * const myRequestId = api.addUiRequest(playerId, {
-  *   type: "standard",
-  *   title: "Do you want to join the game?",
-  * }, 5000)
-  *
-  * onUiRequestResponded = (playerId, uiRequestId, response) => {
-  *   if (uiRequestId === myRequestId) {
-  *     api.log(response)
-  *   }
-  * }
- ... (7 more removed lines; see GitHub link above)
+  * Construct a type with the properties of T except for those in type K.
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2184` → after: `L6334-L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6334-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6334-L6341) · [Before (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2184)

```diff
- addUiRequest(playerId: PlayerId, parameters: UiRequestClientParameters, timeoutAfterMs?: number): UiRequestId
+ type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
+ 
+ type ArrayBufferLike = ArrayBufferTypes[keyof ArrayBufferTypes];
+ 
+ declare var NaN: number;
+ 
+ declare var Infinity: number;
+ 
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2186-L2203` → after: `L6343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6343) · [Before (L2186-L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2186-L2203)

```diff
-  * Add a request for the player to answer in the form of a popup. This blocks the player from doing anything else until they respond.
-  *
-  * Use onUiRequestResponded to handle the response.
-  *
-  * Example Usage:
-  * \`\`\`js
-  * const myRequestId = api.addUiRequestPopup(playerId, "Do you want to join the game?")
-  *
-  * onUiRequestResponded = (playerId, uiRequestId, response) => {
-  *   if (uiRequestId === myRequestId) {
-  *     api.log(response)
-  *   }
-  * }
-  * \`\`\`
-  *
-  * @param playerId The ID of the player to add the request to.
- ... (2 more removed lines; see GitHub link above)
+  * Provides functionality common to all JavaScript objects.
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2205` → after: `L6345-L6348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6345-L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6345-L6348) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2205)

```diff
- addUiRequestPopup(playerId: PlayerId, requestText: string): UiRequestId | null
+ declare var Object: ObjectConstructor;
+ 
+ declare var Function: FunctionConstructor;
+ 
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2207-L2211` → after: `L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6350) · [Before (L2207-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2207-L2211)

```diff
-  * Matchmake a player into a sub-variation of the current custom game.
-  * Pass \`"default"\` for the default variation.
-  *
-  * @param playerId The player to matchmake
-  * @param varname Sub-variation name (\`[A-Za-z0-9_-]\`, 1-32 chars), or \`"default"\`
+  * Allows manipulation and formatting of text strings and determination and location of substrings within strings.
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2213` → after: `L6352-L6365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6352-L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6352-L6365) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2213)

```diff
- matchmakeToVariation(playerId: PlayerId, varname: string): void
+ declare var String: StringConstructor;
+ 
+ declare var Boolean: BooleanConstructor;
+ 
+ /** An object that represents a number of any kind. All JavaScript numbers are 64-bit floating-point numbers. */
+ declare var Number: NumberConstructor;
+ 
+ /** An intrinsic object that provides basic mathematics functionality and constants. */
+ declare var Math: Math;
+ 
+ declare var RegExp: RegExpConstructor;
+ 
+ declare var Error: ErrorConstructor;
+ 
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2215-L2216` → after: `L6367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6367) · [Before (L2215-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2215-L2216)

```diff
-  * Get the current sub-variation name.
-  * Returns \`"default"\` when there is no named sub-variation.
+  * An intrinsic object that provides functions to convert JavaScript values to and from the JavaScript Object Notation (JSON) format.
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2218` → after: `L6369-L6390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6369-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6369-L6390) · [Before (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2218)

```diff
- getVariation(): string
+ declare var JSON: JSON;
+ 
+ declare var Array: ArrayConstructor;
+ 
+ declare var ArrayBuffer: ArrayBufferConstructor;
+ 
+ declare var Int8Array: Int8ArrayConstructor;
+ 
+ declare var Uint8Array: Uint8ArrayConstructor;
+ 
+ declare var Int16Array: Int16ArrayConstructor;
+ 
+ declare var Uint16Array: Uint16ArrayConstructor;
+ 
+ declare var Int32Array: Int32ArrayConstructor;
+ 
+ ... (6 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2220-L2223` → after: `L6392-L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6392-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6392-L6393) · [Before (L2220-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2220-L2223)

```diff
-  * Whether the player joined with this custom game's texture pack applied. False if they skipped applying it
-  * (kicking them shows the prompt again when they rejoin).
-  * Only published custom games prompt for their pack, so anywhere else this says so and returns true.
-  * @param playerId
+  * Evaluates JavaScript code and executes it.
+  * @param x A String value that contains valid JavaScript code.
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2225-L2229` → after: `L6395-L6692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6395-L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6395-L6692) · [Before (L2225-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2225-L2229)

```diff
- isUsingCustomGameTexturePack(playerId: PlayerId): boolean
- /**
-  * Log a message to chat.
- */
- log(message: any): void
+ declare function eval(x: string): any;
+ 
+ interface ErrorConstructor {
+     /**
+      * Indicates whether the argument provided is a built-in Error instance or not.
+      */
+     isError(error: unknown): error is Error;
+ }
+ 
+ interface Math {
+     /**
+      * Returns the nearest half precision float representation of a number.
+      * @param x A numeric expression.
+      */
+     f16round(x: number): number;
+ }`
+ ... (282 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2231` → after: `L6694-L6704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6694-L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6694-L6704) · [Before (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2231)

```diff
- 	}
+ declare global {
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	const lobbyOwnerId: string | null
+ 	const console: Console
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2233-L2460` → after: `L6706-L6707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6706-L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6706-L6707) · [Before (L2233-L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2233-L2460)

```diff
- 	declare const api: GameApi;
- type EntityId = string
- type Pos = [number, number, number]
- type LifeformId = EntityId
- type PlayerId = LifeformId
- type PlayerDbId = string
- type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
- interface PlayerAttemptDamageOtherPlayerOpts {
- 	eId: PlayerId
- 	hitEId: PlayerId
- 	attemptedDmgAmt: number
- 	withItem: string
- 	bodyPartHit?: LifeformBodyPart
- 	attackDir?: number[]
- 	showCritParticles?: boolean
- 	reduceVerticalKbVelocity?: boolean
- ... (212 more removed lines; see GitHub link above)
+ 	const api: GameApi
+ 
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2462-L2465` → after: `L6709-L6710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6709-L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6709-L6710) · [Before (L2462-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2462-L2465)

```diff
- 	 * What the offset is from. "feet" (default): the target's feet. "eye": a player's or mob's eye (anything else's
- 	 * position), looking where the target looks, their heading and pitch, unless lookAt or lookDirection is set: watch
- 	 * another player through their eyes. A player's body is hidden while the camera is inside it. The player's own eye
- 	 * looks level.
+ 	 * Called every tick, 20 times per second
+ 	 * @param ms - The fixed timestep, can be used as "milliseconds since last tick"
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2467-L2489` → after: `L6712-L6713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6712-L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6712-L6713) · [Before (L2467-L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2467-L2489)

```diff
- 	anchor?: CameraFollowAnchor
- 	/** Where the camera sits relative to the anchor, in blocks. Default [0, 0, 0]. */
- 	offset?: Pos
- 	/** "world" (default) keeps the offset on world axes; "target" turns it with the target's heading, +z ahead of the target. */
- 	offsetSpace?: CameraOffsetSpace
- 	/** What to look at. Defaults to the target. */
- 	lookAt?: CameraTarget
- 	lookDirection?: Pos
- 	/** Trail behind the target by about this many ms. 0 sticks to it. */
- 	smoothMs?: number
- 	/** Move in towards the target rather than go through terrain between them, for side-on and chase cameras. Default false: a top-down camera would dive through treetops. */
- 	avoidTerrain?: boolean
- }
- type PathCameraSettings = CameraSettingsBase & {
- 	mode: "path"
- 	keyframes: CameraPathKeyframe[]
- ... (7 more removed lines; see GitHub link above)
+ 	var tick: (ms: number) => void
+ 
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2491-L2493` → after: `L6715-L6716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6715-L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6715-L6716) · [Before (L2491-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2491-L2493)

```diff
- 	 * The entities and positions to keep in view. Entities the player is too far from to see, or that have left, are
- 	 * left out. With none to frame, an empty list too, the camera holds where and how far it last framed, at this
- 	 * camera's own angle, or frames the player if it has framed nothing yet.
+ 	 * Called when the lobby is shutting down
+ 	 * @param serverIsShuttingDown - Whether the server is shutting down
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2495-L2505` → after: `L6718-L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6718-L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6718-L6719) · [Before (L2495-L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2495-L2505)

```diff
- 	targets: CameraTarget[]
- 	/** Compass direction the camera looks in, in degrees: 0 looks along +z, 90 along +x. Default 0. */
- 	viewHeading?: number
- 	/** Degrees the camera looks down, from 0 (level) to 90 (straight down). Default 45. */
- 	viewElevation?: number
- 	/** Blocks of space to keep around the targets. Default 2. */
- 	padding?: number
- 	/** Closest the camera comes to the middle of the targets, in blocks. Default 6, or furthestDistance if that is closer. */
- 	closestDistance?: number
- 	/** Furthest the camera goes from the middle of the targets, in blocks, even if some targets leave the view. Default 64, or closestDistance if that is further. */
- 	furthestDistance?: number
+ 	var onClose: (serverIsShuttingDown: boolean) => void
+ 
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2507-L2508` → after: `L6721-L6723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6721-L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6721-L6723) · [Before (L2507-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2507-L2508)

```diff
- 	 * Ease towards a new framing over about this many ms as the targets move, and round to a new angle from the frame
- 	 * camera this one replaces. 0 sticks to them. Default 400.
+ 	 * Called when a player joins the lobby. A player shown an ad as they join holds their place in the lobby during it, but only joins, and is only in getPlayerIds, once it ends, unless the game turns that off (api.setJoinsWaitForAds)
+ 	 * @param playerId - The id of the player that joined
+ 	 * @param fromGameReset - Whether this call is from a game reset (used by SessionBasedGame)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2510-L2520` → after: `L6725-L6726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6725-L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6725-L6726) · [Before (L2510-L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2510-L2520)

```diff
- 	smoothMs?: number
- }
- type CameraSettingsBase = {
- 	/** Blend from the current view into this camera over this many ms. 0 cuts straight to it. */
- 	blendInMs?: number
- 	/** How the blend eases. Default "easeInOut". */
- 	blendEasing?: CameraEasing
- 	/** Fade into this camera through a colour instead, cutting to it under the colour: blendInMs is ignored. */
- 	transition?: CameraTransition
- 	/** Cinematic bars across the top and bottom of the screen while this camera is on. Presses on the bars do nothing in the world, and dragging on them doesn't turn the camera. */
- 	letterbox?: boolean
+ 	var onPlayerJoin: (playerId: string, fromGameReset: boolean) => void
+ 
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2522-L2523` → after: `L6728-L6730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6728-L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6728-L6730) · [Before (L2522-L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2522-L2523)

```diff
- 	 * Hide the HUD while this camera is on. Nametags, dialogue, the chat being typed in, the respawn and sleeping screens,
- 	 * QTEs, UI requests, touch controls and the settings button on touch screens stay.
+ 	 * Called when a player leaves the lobby
+ 	 * @param playerId - The id of the player that left
+ 	 * @param serverIsShuttingDown - Whether the server is shutting down
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2525-L2527` → after: `L6732-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6732-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6732-L6733) · [Before (L2525-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2525-L2527)

```diff
- 	hideHud?: boolean
- 	/** Field of view in degrees. Omit to keep the player's own. */
- 	fov?: number
+ 	var onPlayerLeave: (playerId: string, serverIsShuttingDown: boolean) => void
+ 
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2529-L2532` → after: `L6735-L6736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6735-L6736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6735-L6736) · [Before (L2529-L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2529-L2532)

```diff
- 	 * Which way the player's body faces while this camera is on. Movement is always relative to the camera.
- 	 * "movement" (default): turns to face where they walk. "camera": faces where the camera looks.
- 	 * "cursor": shows the mouse cursor and faces what is under it, or what was last tapped on touch screens, aiming
- 	 * blocks, hits and shots there; the mouse no longer turns the camera. For top-down and isometric games.
+ 	 * Called when a player jumps
+ 	 * @param playerId - The id of the player that jumped
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2534-L2631` → after: `L6738-L6739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6738-L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6738-L6739) · [Before (L2534-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2534-L2631)

```diff
- 	playerFacing?: CameraPlayerFacing
- 	playerLook?: CameraPlayerLook
- }
- type CameraEasing = (_TypeOf["CAMERA_EASING_NAMES"])[number] | [number, number, number, number]
- type CameraTransition = {
- 	/** "#rrggbb". Default "#000000". A fade already showing keeps its colour until the screen clears. */
- 	colour?: string
- 	/** At least 200. */
- 	outMs: number
- 	/** Default 0. */
- 	holdMs?: number
- 	/** At least 200. */
- 	inMs: number
- }
- type CameraPlayerFacing = (_TypeOf["CAMERA_PLAYER_FACINGS"])[number]
- type CameraPlayerLook = {
- ... (82 more removed lines; see GitHub link above)
+ 	var onPlayerJump: (playerId: string) => void
+ 
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2633-L2634` → after: `L6741-L6746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6741-L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6741-L6746) · [Before (L2633-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2633-L2634)

```diff
- 	 * The search box. \`item\` is the player's searched item; \`extra\` and \`excluded\` adjust the creative items it finds;
- 	 * \`names\` holds the names this player sees for items a game renamed
+ 	 * Called when a player requests to respawn.
+ 	 * Optionally return the respawn location. Defaults to [0, 0, 0].
+ 	 * Return true to handle yourself (good for async,
+ 	 * but be careful that the player isn't at the place they died,
+ 	 * as they could pick up their old items or hit the player they were fighting).
+ 	 * @param playerId - The id of the player that requested to respawn
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2636-L2691` → after: `L6748-L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6748-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6748-L6749) · [Before (L2636-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2636-L2691)

```diff
- 	| { kind: "search"; item: string | null; extra?: readonly string[]; excluded?: readonly string[]; names?: Readonly<Record<string, string>> }
- 	/** A plain listing or order box for the searched item. \`owned\` is how many the player has */
- 	| { kind: "creator"; item: string | null; step: "quantity" | "price"; owned: number; quantity?: number; fee?: SmpListingFeeRule }
- 	/** A listing box for one enchanted copy, listed whole */
- 	| { kind: "enchantedCreator"; item: string; quantity: number }
- 	/** A market listing. \`seller\` is null for the player's own */
- 	| { kind: "listing"; item: string; quantity: number; pricePerItem: number; seller: string | null; expiresAt: number }
- 	/** An Instant Sell stack */
- 	| { kind: "sell"; item: string; quantity: number; pricePerItem: number }
- 	/** Gold from a sale, or items back from an expired listing */
- 	| { kind: "collect"; type: "sold" | "expired"; item: string; quantity: number; pricePerItem: number }
- 	/** One of the player's active listings */
- 	| { kind: "myListing"; item: string; quantity: number; pricePerItem: number; expiresAt: number }
- 	/** A buy order. \`creator\` is null for the player's own; \`owned\` is how many the player could deliver; \`processing\` while a delivery to it is on its way */
- 	| { kind: "order"; item: string; wanted: number; delivered: number; pricePerItem: number; creator: string | null; owned: number; processing?: boolean }
- 	/** One of the player's orders, or delivered items left over from one */
- ... (40 more removed lines; see GitHub link above)
+ 	var onRespawnRequest: (playerId: string) => true | void | number[]
+ 
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2693-L2694` → after: `L6751-L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6751-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6751-L6755) · [Before (L2693-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2693-L2694)

```diff
- 	 * Quick Buy's, for a player who may edit it: the \`pin\` of each item they pinned, in their order, Reset's list and how
- 	 * many they may pin
+ 	 * Called when a player sends a command, except staff in admin mode, whose commands world code never sees
+ 	 * Return true when the command was handled. Return nothing for any other: any value, false too, stops the game's own commands (e.g. /spawn) running.
+ 	 * A message world code sends while handling the command that ends with the player's name and then the command, its arguments or what follows its first argument, e.g. "[Whisper] Bob: hi" for "msg Alice hi", counts as their chat, as for onPlayerChat. So does one holding their nam … [truncated]
+ 	 * @param playerId - The id of the player that sent the command
+ 	 * @param command - The command that the player sent
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2696-L2913` → after: `L6757-L6758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6757-L6758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6757-L6758) · [Before (L2696-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2696-L2913)

```diff
- 	quickBuy?: { pins: string[]; defaults: string[]; maxPins: number }
- }
- type BedwarsShopTab = "quickBuy" | "blocks" | "combat" | "utility" | "upgrades" | "lucky" | "luckyUpgrades"
- type OtherEntitySetting = keyof OtherEntitySettings
- type EntityMeshScalingMap = {
- 	[key in EntityNamedNode]?: number[]
- }
- type EntityNamedNode = PlayerMeshNamedNode
- type PlayerMeshNamedNode = (_TypeOf["playerMeshNamedNodes"])[number]
- type LobbyLeaderboardValues = Record<string, string | number | CustomTextStyling>
- type ChatTags = CustomTextStyling[]
- type NameTagInfo = {
- 	backgroundColor?: string
- 	content?: (CustomTextStyling[number] | RankInfo)[]
- 	subtitle?: (CustomTextStyling[number] | RankInfo)[]
- 	subtitleBackgroundColor?: string
- ... (202 more removed lines; see GitHub link above)
+ 	var playerCommand: (playerId: string, command: string) => boolean
+ 
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2915-L2916` → after: `L6760-L6772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6760-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6760-L6772) · [Before (L2915-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2915-L2916)

```diff
- 	 * Whether each frame fades into the next (Minecraft's \`interpolate\`), rather than cutting to it: one in-between frame
- 	 * per pair, at half the interval, for intervals of 200 ms or more. Default true.
+ 	 * Called when a player sends a chat message
+ 	 * Return false or null to prevent the broadcast of the message.
+ 	 * Return a string or CustomTextStyling to add a prefix to message.
+ 	 * Return for most flexibility: an object where keys are playerIds -
+ 	 * the value for a playerId being false means that player won't receive the message. Every player needs a key: one left out doesn't receive it either, so give the players who should see it {} (or a prefixContent).
+ 	 * Otherwise playerId values should be an object with (optional) keys
+ 	 * prefixContent and chatContent to modify the prefix and the chat.
+ 	 * CustomTextStyling[] prefixContent is expected, e.g. [["prefix"]] or [[{ str: "prefix" }]]. A colour goes inside style: [[{ str: "[Red]", style: { color: "red" } }]]; any other key makes the whole return value invalid, and the message goes to everyone.
+ 	 * World code is not permitted to specify chatContent, it will be ignored.
+ 	 * A message world code sends while handling the chat that shows the player's name and their message, e.g. "Bob: hi" or "hi there - Bob", counts as their chat: players who ignore them don't get it, and others can report it as their chat or as the game's message. Text of two or m … [truncated]
+ 	 * @param playerId - The id of the player that sent the message
+ 	 * @param chatMessage - The message that the player sent
+ 	 * @param channelName - The name of the channel that the message was sent in
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2918-L2956` → after: `L6774-L6775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6774-L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6774-L6775) · [Before (L2918-L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2918-L2956)

```diff
- 	interpolateFrames?: boolean
- }
- type HarvestType = "granule" | "wood" | "rock" | "cuttable"
- type BlockMetadataModelType =
- 	| "CentreCross"
- 	| "SquareSided"
- 	| "CustomPlanes"
- 	| "CustomModel"
- 	| "Slab"
- 	| "Stairs"
- 	| "door"
- 	| "trapdoor"
- 	| "rotatableOffset"
- 	| "rotatable"
- 	| "fence"
- 	| "fenceGate"
- ... (23 more removed lines; see GitHub link above)
+ 	var onPlayerChat: (playerId: PlayerId, chatMessage: string, channelName?: string) => boolean | void | ChatTags | OnPlayerChatObjectResponse
+ 
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2958-L2959` → after: `L6777-L6780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6777-L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6777-L6780) · [Before (L2958-L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2958-L2959)

```diff
- 	 * ms from equipping to the first shot. A game overriding fireRate, fireRateWithHeldTouch or cadenceMs without its own
- 	 * equipDelay waits the fire interval less 0.9 of cadenceMs instead
+ 	 * Called before a player changes a block.
+ 	 * Return "preventChange" to stop it. Then onPlayerChangeBlock will not run.
+ 	 * Growing EZ placements validate at request time and again at completion; keep validation free of rewards or charges.
+ 	 * When placing, fromBlock is Air, or the slab a matching slab completes. When breaking, toBlock is Air.
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L2961-L3320` → after: `L6782-L6783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6782-L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6782-L6783) · [Before (L2961-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L2961-L3320)

```diff
- 	equipDelay?: number
- 	burstCount?: number
- 	burstDelay?: number
- 	damage: number
- 	shotPelletCount?: number
- 	reloadTime?: number
- 	clipSize: number
- 	reloadBulletsIndividually?: boolean
- 	bulletReloadTime?: number
- 	cockTime?: number
- 	tagSpeedMult: number
- 	subsequentTagSpeedReductionScalar: number
- 	inaccuracyStanding: number
- 	inaccuracyFromShot: number
- 	inaccuracyMovement: number
- 	yVelocityInaccuracy: number
- ... (344 more removed lines; see GitHub link above)
+ 	var onPlayerAttemptChangeBlock: (playerId: PlayerId, x: number, y: number, z: number, fromBlock: BlockName, toBlock: BlockName, droppedItem: BlockName | null, fromBlockInfo: MultiBlockInfo, toBlockInfo: MultiBlockInfo) => void | "preventChange"
+ 
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3322-L3324` → after: `L6785-L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6785-L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6785-L6794) · [Before (L3322-L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3322-L3324)

```diff
- 	 * Keep the mob in this state until you set another one: it never times out, ignores nearby players and doesn't
- 	 * fight back when hit. It still leaves the state when the state ends itself, such as when its target leaves the
- 	 * game or turns invisible, or when it is tamed. A charge can't be held: it lasts one leg as usual.
+ 	 * In World Code, called once after all attempt callbacks allow a player block change, before the block is set.
+ 	 * The current block and its data are still available. Return "preventChange" to cancel the request.
+ 	 * Return "preventDrop" to stop the engine item drop, or [x, y, z] to set its position.
+ 	 * Drop returns do not skip built-in validation or change notifications; any "preventDrop" takes precedence over a position.
+ 	 * A block written here with api.setBlock is preserved, with normal drops/inventory charges unless the request is cancelled.
+ 	 * Cancellation does not undo your own script effects. Built-in change effects run after this callback.
+ 	 * For growing EZ placements this runs at request time only; completion validates again without repeating this callback.
+ 	 * Writing the target yourself completes that EZ request immediately, without delayed growth or a growth refund.
+ 	 * Native games/plugins receive uninterrupted before-commit notifications and must veto in onPlayerAttemptChangeBlock.
+ 	 * When placing, fromBlock is Air, or the slab a matching slab completes. When breaking, toBlock is Air.
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3326-L3556` → after: `L6796-L6797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6796-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6796-L6797) · [Before (L3326-L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3326-L3556)

```diff
- 	hold?: boolean
- }
- type MeshEntityType = keyof MeshEntityOpts
- type MeshEntityOpts = {
- 	Box: CommonMeshEntityOpts & {
- 		width: number
- 		height: number
- 		depth: number
- 		diffuseColor?: number[]
- 		emissiveColor?: number[]
- 		backFaceCulling?: boolean // Default true
- 		texture?: string // Can be a blockname. Wraps every one block
- 		faceUV?: number[][]
- 		animateTexture?: boolean // If true, \`texture\` must be an animated block name (e.g. "Lava", "Red Portal") and the Box cycles through its frames.
- 	}
- 	BloxdBlock: CommonMeshEntityOpts & {
- ... (215 more removed lines; see GitHub link above)
+ 	var onPlayerChangeBlock: (playerId: PlayerId, x: number, y: number, z: number, fromBlock: BlockName, toBlock: BlockName, droppedItem: BlockName | null, fromBlockInfo: MultiBlockInfo, toBlockInfo: MultiBlockInfo, dropsPrevented: boolean) => void | "preventChange" | "preventDrop"  … [truncated]
+ 
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3558-L3560` → after: `L6799-L6804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6799-L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6799-L6804) · [Before (L3558-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3558-L3560)

```diff
- 	 * How hard the rider pushes off the ground when jumping, compared to a normal jump. \`0\` = cannot jump.
- 	 * Multiplies the \`jumpAmount\` client option rather than replacing it, and heavier types need a bigger
- 	 * value to reach the same height.
+ 	 * Called when a player drops an item
+ 	 * Return "preventDrop" to prevent the player from dropping the item at all.
+ 	 * Return "allowButNoDroppedItemCreated" to allow discarding items without dropping them.
+ 	 * If api.setItemSlot, here or in onItemDropCreated for this drop, leaves the dropping player's slot at fromIdx holding something other than it held when the drop began, the slot stays as you set it and the dropped item is not removed from it.
+ 	 * If that slot ends up holding what it held when the drop began, or you only set another slot or another player's slot, the dropped item is still removed from it.
+ 	 * With "allowButNoDroppedItemCreated", any api.setItemSlot on that slot leaves it as you set it.
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3562-L3568` → after: `L6806-L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6806-L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6806-L6807) · [Before (L3562-L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3562-L3568)

```diff
- 	jumpMultiplier: number
- 	/** An upward shove the moment the rider uses the vehicle, like a balloon lifting off. \`0\` = none. */
- 	upwardImpulseOnUse: number
- 	/** Whether it climbs one-block steps by itself, rather than the rider jumping them. */
- 	canAutoStep: boolean
- 	/** Overrides \`canAutoStep\` for particular blocks, by block name. Unlisted blocks use \`canAutoStep\`. */
- 	canAutoStepByBlock: Readonly<Record<BlockName, boolean>>
+ 	var onPlayerDropItem: (playerId: PlayerId, x: number, y: number, z: number, itemName: ItemName, itemAmount: number, fromIdx: number) => void | "preventDrop" | "allowButNoDroppedItemCreated"
+ 
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3570-L3571` → after: `L6809-L6813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6809-L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6809-L6813) · [Before (L3570-L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3570-L3571)

```diff
- 	 * Where the rider sits, as \`[x, y, z]\` blocks from the middle of the vehicle. A rideable mob defaults
- 	 * to its own ride height rather than to this type's value.
+ 	 * Called when a player picks up an item
+ 	 * @param playerId - The id of the player that picked up the item
+ 	 * @param itemName - The name of the item that was picked up
+ 	 * @param itemAmount - The amount of the item that was picked up
+ 	 * @param itemEntityId - The entityId of the item that was picked up
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3573-L3575` → after: `L6815-L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6815-L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6815-L6816) · [Before (L3573-L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3573-L3575)

```diff
- 	riderOffset: Pos
- 	/** How the rider's body is posed while riding. */
- 	pose: PlayerPose
+ 	var onPlayerPickedUpItem: (playerId: PlayerId, itemName: string, itemAmount: number, itemEntityId: EntityId) => void
+ 
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3577-L3579` → after: `L6818-L6822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6818-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6818-L6822) · [Before (L3577-L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3577-L3579)

```diff
- 	 * A badge shown to the rider for as long as they ride. \`null\` = none. \`icon\` is an ingame icon or an
- 	 * item name. \`name\` must be one that a physics type already uses, such as \`"Driving"\` or \`"Boating"\`,
- 	 * because only those are cleared again when the rider gets off.
+ 	 * Called when a player selects a different inventory slot.
+ 	 * This will be called eventually when you have already set the slot using
+ 	 * api.setSelectedInventorySlotI so be careful not to cause an infinite loop doing this.
+ 	 * @param playerId - The id of the player that selected the inventory slot
+ 	 * @param slotIndex - The index of the inventory slot that was selected
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3581-L3591` → after: `L6824-L6825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6824-L6825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6824-L6825) · [Before (L3581-L3591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3581-L3591)

```diff
- 	effect: { name: string; icon: string; duration?: number } | null
- 	/** How quickly it slows to a stop once the rider stops steering. Bigger = stops sooner. */
- 	standingFriction: number
- 	/** Its top speed, as a multiplier on normal walking speed. \`0\` = it cannot move. */
- 	speedMultiplier: number
- 	/** An extra speed multiplier used while on solid ground. */
- 	landSpeedMultiplier: number
- 	/** An extra speed multiplier used while in water or lava. */
- 	fluidSpeedMultiplier: number
- 	/** An extra speed multiplier used while in the air. */
- 	airSpeedMultiplier: number
+ 	var onPlayerSelectInventorySlot: (playerId: PlayerId, slotIndex: number) => void
+ 
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3593-L3595` → after: `L6827-L6832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6827-L6832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6827-L6832) · [Before (L3593-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3593-L3595)

```diff
- 	 * Extra speed multipliers for the block underfoot, by block name. Solid ground only, and stacks with
- 	 * \`speedMultiplier\` and the land/fluid/air multiplier. When several listed blocks are underfoot, the
- 	 * value furthest from \`1\` wins.
+ 	 * Called when a player stands on a block
+ 	 * @param playerId - The id of the player that stood on the block
+ 	 * @param x - The x coordinate of the block that was stood on
+ 	 * @param y - The y coordinate of the block that was stood on
+ 	 * @param z - The z coordinate of the block that was stood on
+ 	 * @param blockName - The name of the block that was stood on
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3597-L3605` → after: `L6834-L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6834-L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6834-L6835) · [Before (L3597-L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3597-L3605)

```diff
- 	speedMultiplierByBlock: Readonly<Record<BlockName, number>>
- 	/** Caps how hard it is pushed while far below the speed it is aiming for, so it takes longer to get going. \`0\` = no cap. */
- 	maxPushDistance: number
- 	/** How hard steering pushes it. Bigger = it speeds up and changes direction more sharply. */
- 	movementForceMultiplier: number
- 	/** Turns off the usual steering-driven movement, as for a sleeping player. */
- 	disableBaseMovement: boolean
- 	/** Whether footstep sounds are silenced. */
- 	disableFootstepSounds: boolean
+ 	var onBlockStand: (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => void
+ 
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3607-L3608` → after: `L6837-L6842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6837-L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6837-L6842) · [Before (L3607-L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3607-L3608)

```diff
- 	 * How bouncy walls are: \`0\` stops dead, \`1\` keeps all its speed. Stacks with the \`bounciness\` client
- 	 * option. Rebounds have a floor speed, so slow bumps come back faster than they arrived.
+ 	 * Called when a player enters a block. Only called once per block until the player leaves the block.
+ 	 * @param playerId - The id of the player that entered the block
+ 	 * @param x - The x coordinate of the block that was entered
+ 	 * @param y - The y coordinate of the block that was entered
+ 	 * @param z - The z coordinate of the block that was entered
+ 	 * @param blockName - The name of the block that was entered
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3610` → after: `L6844-L6845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6844-L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6844-L6845) · [Before (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3610)

```diff
- 	horizontalBounciness: number
+ 	var onBlockStandStart: (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => void
+ 
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3612-L3613` → after: `L6847-L6852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6847-L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6847-L6852) · [Before (L3612-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3612-L3613)

```diff
- 	 * How bouncy the floor is: \`0\` lands flat, \`1\` bounces back as fast as it fell. Stacks with the
- 	 * \`bounciness\` client option, and has the same rebound floor as \`horizontalBounciness\`.
+ 	 * Called when a player leaves a block. Stepping from one block onto another calls onBlockStandStart for the new block first and onBlockStandStop for the old one after it, so check blockName (or x, y, z) before undoing what onBlockStandStart did, or stepping onto the block you c … [truncated]
+ 	 * @param playerId - The id of the player that left the block
+ 	 * @param x - The x coordinate of the block that was left
+ 	 * @param y - The y coordinate of the block that was left
+ 	 * @param z - The z coordinate of the block that was left
+ 	 * @param blockName - The name of the block that was left
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3615-L3617` → after: `L6854-L6855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6854-L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6854-L6855) · [Before (L3615-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3615-L3617)

```diff
- 	verticalBounciness: number
- 	/** How fast it must hit a wall, in blocks per second, before \`horizontalBounciness\` applies. \`0\` = any contact. */
- 	minHorizontalSpeedToBounce: number
+ 	var onBlockStandStop: (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => void
+ 
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3619-L3620` → after: `L6857-L6862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6857-L6862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6857-L6862) · [Before (L3619-L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3619-L3620)

```diff
- 	 * How fast it must be falling, in blocks per second, before \`verticalBounciness\` applies. \`0\` bounces
- 	 * off any contact, leaving a bouncy vehicle jiggling in place.
+ 	 * Called when a player attempts to craft an item
+ 	 * Return "preventCraft" to prevent a craft from happening
+ 	 * @param playerId - The id of the player that is attempting to craft the item
+ 	 * @param itemName - The name of the item that is being crafted
+ 	 * @param craftingIdx - The index of the used recipe in the item's recipe list
+ 	 * @param craftTimes - The number of times the craft recipe is used at once (e.g. shift held while crafting)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3622-L3626` → after: `L6864-L6865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6864-L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6864-L6865) · [Before (L3622-L3626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3622-L3626)

```diff
- 	minVerticalSpeedToBounce: number
- 	/** Shakes the camera when it hits a wall hard enough; it need not bounce. \`null\` = no shake. See \`ImpactCameraShakeOpts\`. */
- 	horizontalImpactCameraShake: ImpactCameraShakeOpts | null
- 	/** Shakes the camera when it hits a floor or ceiling hard enough; it need not bounce. \`null\` = no shake. See \`ImpactCameraShakeOpts\`. */
- 	verticalImpactCameraShake: ImpactCameraShakeOpts | null
+ 	var onPlayerAttemptCraft: (playerId: PlayerId, itemName: string, craftingIdx: number, craftTimes: number) => void | "preventCraft"
+ 
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3628-L3629` → after: `L6867-L6872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6867-L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6867-L6872) · [Before (L3628-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3628-L3629)

```diff
- 	 * Makes it steer like a car: left and right turn it rather than sliding it sideways. \`null\` moves
- 	 * freely in any direction, like a walking player. See \`SteeringOpts\`.
+ 	 * Called when a player crafts an item
+ 	 * @param playerId - The id of the player that crafted the item
+ 	 * @param itemName - The name of the item that was crafted
+ 	 * @param craftingIdx - The index of the used recipe in the item's recipe list
+ 	 * @param recipe - The recipe that was used to craft the item
+ 	 * @param craftTimes - The number of times the craft recipe is used at once (e.g. shift held while crafting)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3631-L3635` → after: `L6874-L6875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6874-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6874-L6875) · [Before (L3631-L3635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3631-L3635)

```diff
- 	steering: SteeringOpts | null
- 	/** Locks the direction it faces, in radians, ignoring the camera. \`null\` = it faces wherever the camera or steering points. */
- 	fixedHeading: number | null
- 	/** Makes it skip across water like a stone once it is fast enough. \`null\` = it floats normally. See \`FluidSkipOpts\`. */
- 	fluidSkip: FluidSkipOpts | null
+ 	var onPlayerCraft: (playerId: PlayerId, itemName: string, craftingIdx: number, recipe: RecipesForItem[number], craftTimes: number) => void
+ 
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3637-L3638` → after: `L6877-L6878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6877-L6878) · [Before (L3637-L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3637-L3638)

```diff
- 	 * Lets it fly once mid-air and descending. Supported movement types: \`GLIDING\` and \`FLOATING\`.
- 	 * \`null\` = it cannot fly. See \`AirborneModeOpts\`.
+ 	 * Called when a player attempts to open a chest
+ 	 * Return "preventOpen" to prevent the player from opening the chest
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3640-L3642` → after: `L6880-L6881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6880-L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6880-L6881) · [Before (L3640-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3640-L3642)

```diff
- 	airborneMode: AirborneModeOpts | null
- 	/** How it moves while flying. \`null\` = it steers the same way it does on the ground. See \`AirborneMovementOpts\`. */
- 	airborneMovement: AirborneMovementOpts | null
+ 	var onPlayerAttemptOpenChest: (playerId: PlayerId, x: number, y: number, z: number, isMoonstoneChest: boolean, isIronChest: boolean) => void | "preventOpen"
+ 
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3644-L3645` → after: `L6883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6883) · [Before (L3644-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3644-L3645)

```diff
- 	 * Caps how fast it falls while flying. Only used when \`airborneMovement\` is \`"heading"\`.
- 	 * \`null\` = it falls at full speed. See \`FallSpeedLimitOpts\`.
+ 	 * Called when a player opens a chest
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3647-L3673` → after: `L6885-L6886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6885-L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6885-L6886) · [Before (L3647-L3673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3647-L3673)

```diff
- 	airborneFallSpeedLimit: FallSpeedLimitOpts | null
- }>
- type AllPhysicsSettings = {
- 	[0]: {}
- 	[1]: {}
- 	[2]: {}
- 	[3]: {}
- 	[4]: {}
- 	[5]: {}
- 	[6]: {}
- 	[7]: {}
- }
- type ImpactCameraShakeOpts = Readonly<{
- 	/** The crash speed, in blocks per second, needed to shake at all, so small bumps are ignored. */
- 	minSpeed: number
- 	/** How much shake each extra block per second adds. Shake runs from \`0\` (still) to \`1\` (violent). */
- ... (11 more removed lines; see GitHub link above)
+ 	var onPlayerOpenedChest: (playerId: PlayerId, x: number, y: number, z: number, isMoonstoneChest: boolean, isIronChest: boolean) => void
+ 
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3675-L3676` → after: `L6888-L6889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6888-L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6888-L6889) · [Before (L3675-L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3675-L3676)

```diff
- 	 * How much it grips the ground. \`0\` slides sideways like a hovercraft on ice; bigger values make it
- 	 * follow its nose round corners. Solid ground only, unless \`gripInFluid\` is on.
+ 	 * Called when a player moves an item out of their inventory
+ 	 * Return "preventChange" to prevent the movement
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L3678-L4337` → after: `L6891-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R6891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L6891-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/649.js#L6891-L7378) · [Before (L3678-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/649.js#L3678-L4337)

```diff
- 	gripStrength: number
- 	/** Whether it also grips while floating in water, so a boat can corner like a kart. */
- 	gripInFluid: boolean
- }>
- type FluidSkipOpts = Readonly<{
- 	/** How fast it must be going, in blocks per second, to start skipping. */
- 	minSpeed: number
- 	/** How much of its speed above \`minSpeed\` becomes upward launch speed. Bigger = higher skips. */
- 	launchSpeedFraction: number
- 	/** How snappily it leaves the water. Bigger = a sharp pop; smaller = a slow heave. */
- 	launchApproachRate: number
- }>
- type AirborneModeOpts = Readonly<{
- 	/** Which movement type to switch to: \`GLIDING\` for gliders, \`FLOATING\` for balloons. */
- 	activeMovementType: MovementType
- 	/** How long the flying lasts, in milliseconds, before it drops the rider. \`null\` = no limit. */
- ... (644 more removed lines; see GitHub link above)
+ 	var onPlayerMoveItemOutOfInventory: (playerId: PlayerId, itemName: string, itemAmount: number, fromIdx: number, movementType: string) => void | "preventChange"
+ 
+ 	/**
+ 	 * Called for all types of inventory item movement.
+ 	 * Certain methods of moving item can result in splitting a stack
+ 	 * into multiple slots. (e.g. shift-click).
+ 	 * toStartIdx and toEndIdx provide the min and max idxs moved into.
+ 	 * Return "preventChange" to prevent item movement.
+ 	 */
+ 	var onPlayerMoveInvenItem: (playerId: PlayerId, fromIdx: number, toStartIdx: number, toEndIdx: number, amt: number) => void | "preventChange"
+ 
+ 	/**
+ 	 * Called when a player moves an item into an index within a range of inventory slots
+ 	 * Return "preventChange" to prevent the movement
+ 	 */
+ 	var onPlayerMoveItemIntoIdxs: (playerId: PlayerId, start: number, end: number, moveIdx: number, itemAmount: number) => void | "preventChange"
+ ... (472 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/650.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/650.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/650.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/650.js#L4)

```diff
-   56131: (ss, ds, xs) => {
+   56033: (FF, cF, IF) => {
+     function KF() {
+       return KF = Object.assign ? Object.assign.bind() : function(FF) {
+         for (var cF = 1; cF < arguments.length; cF++) {
+           var IF = arguments[cF];
+           for (var KF in IF)({}).hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
+         }
+         return FF
+       }, KF.apply(null, arguments)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/650.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/650.js#L6)

```diff
-       c: () => fs
+       b: () => kF,
+       d: () => iF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L8-L7377` → after: `L18-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L18-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/650.js#L18-L230) · [Before (L8-L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/650.js#L8-L7377)

```diff
-     const fs = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (7354 more removed lines; see GitHub link above)
+     var sF = !1;
+     try {
+       sF = "undefined" !== typeof localStorage
+     } catch (YF) {}
+     var AF = "undefined" !== typeof process,
+       uF = sF && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || AF && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(FF) {
+         return ""
+       };
+ ... (197 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/651.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/651.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L4-L31` → after: `L4-L112530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L4-L112530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L4-L112530) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L4-L31)

```diff
-   56139: (ss, ds, xs) => {
-     function fs() {
-       return fs = Object.assign ? Object.assign.bind() : function(ss) {
-         for (var ds = 1; ds < arguments.length; ds++) {
-           var xs = arguments[ds];
-           for (var fs in xs)({}).hasOwnProperty.call(xs, fs) && (ss[fs] = xs[fs])
-         }
-         return ss
-       }, fs.apply(null, arguments)
-     }
-     xs.d(ds, {
-       e: () => Ks,
-       i: () => Xs
-     });
-     var Bs = !1;
-     try {
- ... (12 more removed lines; see GitHub link above)
+   56054: (FF, cF, IF) => {
+     var KF = "/index.js",
+       sF = {};
+     (FF => {
+       var cF = Object.defineProperty,
+         sF = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (FF, IF) => {
+           for (var KF in IF) cF(FF, KF, {
+             get: IF[KF],
+             enumerable: !0
+           })
+         }),
+         AF = {};
+       sF(AF, {
+         ANONYMOUS: () => N0,
+         AccessFlags: () => bA,
+         AssertionLevel: () => VI,
+ ... (112511 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L35-L48` → after: `L122260-L122654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR122260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L122260-L122654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L122260-L122654) · [Before (L35-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L35-L48)

```diff
-     function Xs(ss, ds, xs, Bs, Gs) {
-       void 0 === Bs && (Bs = {});
-       var Ys = fs({}, qs(xs), Bs),
-         Xs = function(ss, ds, xs, Bs, Gs) {
-           var Ys = [].concat(ds),
-             Xs = ws(ss, xs, Bs),
-             rs = Xs.compilerHost,
-             Es = Xs.updateFile,
-             qs = Xs.deleteFile,
-             Ns = new Map,
-             Ks = 0,
-             Ls = fs({}, rs, {
-               getProjectVersion: function() {
-                 return Ks.toString()
+       function RpF(FF) {
+         return void 0 !== FF.kind
+       }
+ 
+       function ppF(FF) {
+         FF.print(!1, !1, !1)
+       }
+ 
+       function fpF(FF) {
+         let cF, IF, KF;
+         const sF = {
+           get(FF, cF, sF, AF) {
+             if (IF && KF === uF(FF, sF, AF)) return IF.get(cF)
+           },
+           set(IF, KF, sF, uF, bF, oF, rF) {
+             if (AF(IF, sF, uF).set(KF, iF(bF, oF, rF, void 0, !1)), rF)
+ ... (379 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L50-L51` → after: `L122656-L122668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR122656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L122656-L122668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L122656-L122668) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L50-L51)

```diff
-               getCompilationSettings: function() {
-                 return xs
+               openExternalProject: FF => (this.projectService.openExternalProject(FF.arguments, !0), this.requiredResponse(!0)),
+               openExternalProjects: FF => (this.projectService.openExternalProjects(FF.arguments.projects), this.requiredResponse(!0)),
+               closeExternalProject: FF => (this.projectService.closeExternalProject(FF.arguments.projectFileName, !0), this.requiredResponse(!0)),
+               synchronizeProjectList: FF => {
+                 const cF = this.projectService.synchronizeProjectList(FF.arguments.knownProjects, FF.arguments.includeProjectReferenceRedirectInfo);
+                 if (!cF.some((FF => FF.projectErrors && 0 !== FF.projectErrors.length))) return this.requiredResponse(cF);
+                 const IF = aF(cF, (FF => FF.projectErrors && 0 !== FF.projectErrors.length ? {
+                   info: FF.info,
+                   changes: FF.changes,
+                   files: FF.files,
+                   projectErrors: this.convertToDiagnosticsWithLinePosition(FF.projectErrors, void 0)
+                 } : FF));
+                 return this.requiredResponse(IF)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L53-L54` → after: `L122670-L123056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR122670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L122670-L123056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/651.js#L122670-L123056) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/651.js#L53-L54)

```diff
-               getCustomTransformers: function() {
-                 return Gs
+               updateOpen: FF => (this.changeSeq++, this.projectService.applyChangesInOpenFiles(FF.arguments.openFiles && qF(FF.arguments.openFiles, (FF => ({
+                 fileName: FF.file,
+                 content: FF.fileContent,
+                 scriptKind: FF.scriptKindName,
+                 projectRootPath: FF.projectRootPath
+               }))), FF.arguments.changedFiles && qF(FF.arguments.changedFiles, (FF => ({
+                 fileName: FF.fileName,
+                 changes: UF(Yc(FF.textChanges), (cF => {
+                   const IF = JK.checkDefined(this.projectService.getScriptInfo(FF.fileName)),
+                     KF = IF.lineOffsetToPosition(cF.start.line, cF.start.offset),
+                     sF = IF.lineOffsetToPosition(cF.end.line, cF.end.offset);
+                   return KF >= 0 ? {
+                     span: {
+                       start: KF,
+                       length: sF - KF
+                     },
+ ... (371 more added lines; see GitHub link above)
```
