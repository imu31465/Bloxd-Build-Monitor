# Changed — Bundle Modifications Report (Part 052 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `52 / 118` (**279** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 051](part-051.md) · [Part 053 →](part-053.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (867 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 746. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13294-L13299` → after: `L14430-L14449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14430-L14449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14430-L14449) · [Before (L13294-L13299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13294-L13299)

```diff
-       function TU(rr) {
-         if (219 === rr.kind || 220 === rr.kind) {
-           let Wr = rr,
-             or = rr.parent;
-           for (; 218 === or.kind;) Wr = or, or = or.parent;
-           if (214 === or.kind && or.expression === Wr) return or
+     function ax(xx, Ex, Hx, Kx) {
+       let rx = xx.cursor(),
+         vx = [];
+       if (!rx.firstChild()) return vx;
+       if (null != Hx)
+         for (let Bx = !1; !Bx;)
+           if (Bx = rx.type.is(Hx), !rx.nextSibling()) return vx;
+       for (;;) {
+         if (null != Kx && rx.type.is(Kx)) return vx;
+         if (rx.type.is(Ex) && vx.push(rx.node), !rx.nextSibling()) return null == Kx ? vx : []
+       }
+     }
+ 
+     function Rx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex.length - 1;
+       for (let Kx = xx; Hx >= 0; Kx = Kx.parent) {
+ ... (4 more added lines; see GitHub link above)
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13302-L13305` → after: `L14452-L14456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14452-L14456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14452-L14456) · [Before (L13302-L13305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13302-L13305)

```diff
- 
-       function YU(rr) {
-         const Wr = rr.kind;
-         return (212 === Wr || 213 === Wr) && 108 === rr.expression.kind
+       return !0
+     }
+     class tx {
+       constructor(xx, Ex, Hx, Kx) {
+         this.parent = xx, this.buffer = Ex, this.index = Hx, this.start = Kx
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13307-L13310` → after: `L14458-L14461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14458-L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14458-L14461) · [Before (L13307-L13310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13307-L13310)

```diff
- 
-       function sU(rr) {
-         const Wr = rr.kind;
-         return (212 === Wr || 213 === Wr) && 110 === rr.expression.kind
+     }
+     class Ax extends Gx {
+       get name() {
+         return this.type.name
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13312-L13315` → after: `L14463-L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14463-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14463-L14464) · [Before (L13312-L13315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13312-L13315)

```diff
- 
-       function yU(rr) {
-         var Wr;
-         return !!rr && ch(rr) && 110 === (null == (Wr = rr.initializer) ? void 0 : Wr.kind)
+       get from() {
+         return this.context.start + this.context.buffer.buffer[this.index + 1]
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13317-L13319` → after: `L14466-L14467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14466-L14467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14466-L14467) · [Before (L13317-L13319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13317-L13319)

```diff
- 
-       function iU(rr) {
-         return !!rr && (Oc(rr) || wc(rr)) && ik(rr.parent.parent) && 64 === rr.parent.parent.operatorToken.kind && 110 === rr.parent.parent.right.kind
+       get to() {
+         return this.context.start + this.context.buffer.buffer[this.index + 2]
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13321-L13331` → after: `L14469-L14470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14469-L14470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14469-L14470) · [Before (L13321-L13331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13321-L13331)

```diff
- 
-       function PU(rr) {
-         switch (rr.kind) {
-           case 184:
-             return rr.typeName;
-           case 234:
-             return Zl(rr.expression) ? rr.expression : void 0;
-           case 80:
-           case 167:
-             return rr
-         }
+       constructor(xx, Ex, Hx) {
+         super(), this.context = xx, this._parent = Ex, this.index = Hx, this.type = xx.buffer.set.types[xx.buffer.buffer[Hx]]
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13333-L13347` → after: `L14472-L14476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14472-L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14472-L14476) · [Before (L13333-L13347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13333-L13347)

```diff
- 
-       function jU(rr) {
-         switch (rr.kind) {
-           case 216:
-             return rr.tag;
-           case 287:
-           case 286:
-             return rr.tagName;
-           case 227:
-             return rr.right;
-           case 290:
-             return rr;
-           default:
-             return rr.expression
-         }
+       child(xx, Ex, Hx) {
+         let {
+           buffer: Kx
+         } = this.context, rx = Kx.findChild(this.index + 4, Kx.buffer[this.index + 3], xx, Ex - this.context.start, Hx);
+         return rx < 0 ? null : new Ax(this.context, this, rx)
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13349-L13366` → after: `L14478-L14479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14478-L14479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14478-L14479) · [Before (L13349-L13366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13349-L13366)

```diff
- 
-       function rz(rr, Wr, or, mr) {
-         if (rr && sg(Wr) && CO(Wr.name)) return !1;
-         switch (Wr.kind) {
-           case 264:
-             return !0;
-           case 232:
-             return !rr;
-           case 173:
-             return void 0 !== or && (rr ? th(or) : Jn(or) && !wL(Wr) && !OL(Wr));
-           case 178:
-           case 179:
-           case 175:
-             return void 0 !== Wr.body && void 0 !== or && (rr ? th(or) : Jn(or));
-           case 170:
-             return !!rr && (void 0 !== or && void 0 !== or.body && (177 === or.kind || 175 === or.kind || 179 === or.kind) && xL(or) !== Wr && void 0 !== mr && 264 === mr.kind)
- ... (2 more removed lines; see GitHub link above)
+       get firstChild() {
+         return this.child(1, 0, 4)
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13368-L13370` → after: `L14481-L14482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14481-L14482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14481-L14482) · [Before (L13368-L13370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13368-L13370)

```diff
- 
-       function Wz(rr, Wr, or, mr) {
-         return cL(Wr) && rz(rr, Wr, or, mr)
+       get lastChild() {
+         return this.child(-1, 0, 4)
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13372-L13374` → after: `L14484-L14485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14484-L14485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14484-L14485) · [Before (L13372-L13374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13372-L13374)

```diff
- 
-       function oz(rr, Wr, or, mr) {
-         return Wz(rr, Wr, or, mr) || mz(rr, Wr, or)
+       childAfter(xx) {
+         return this.child(1, xx, 2)
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13376-L13389` → after: `L14487-L14488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14487-L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14487-L14488) · [Before (L13376-L13389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13376-L13389)

```diff
- 
-       function mz(rr, Wr, or) {
-         switch (Wr.kind) {
-           case 264:
-             return Yr(Wr.members, (mr => oz(rr, mr, Wr, or)));
-           case 232:
-             return !rr && Yr(Wr.members, (mr => oz(rr, mr, Wr, or)));
-           case 175:
-           case 179:
-           case 177:
-             return Yr(Wr.parameters, (mr => Wz(rr, mr, Wr, or)));
-           default:
-             return !1
-         }
+       childBefore(xx) {
+         return this.child(-1, xx, -2)
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13391-L13395` → after: `L14490-L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14490-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14490-L14491) · [Before (L13391-L13395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13391-L13395)

```diff
- 
-       function xz(rr, Wr) {
-         if (Wz(rr, Wr)) return !0;
-         const or = WL(Wr);
-         return !!or && mz(rr, or, Wr)
+       prop(xx) {
+         return this.type.prop(xx)
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13397-L13413` → after: `L14493-L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14493-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14493-L14498) · [Before (L13397-L13413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13397-L13413)

```diff
- 
-       function Vz(rr, Wr, or) {
-         let mr;
-         if (qn(Wr)) {
-           const {
-             firstAccessor: rr,
-             secondAccessor: xr,
-             setAccessor: Vr
-           } = XL(or.members, Wr), Zr = cL(rr) ? rr : xr && cL(xr) ? xr : void 0;
-           if (!Zr || Wr !== Zr) return !1;
-           mr = null == Vr ? void 0 : Vr.parameters
-         } else yO(Wr) && (mr = Wr.parameters);
-         if (Wz(rr, Wr, or)) return !0;
-         if (mr)
-           for (const xr of mr)
-             if (!VL(xr) && Wz(rr, xr, Wr, or)) return !0;
- ... (1 more removed lines; see GitHub link above)
+       enter(xx, Ex) {
+         if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Px.ExcludeBuffers) return null;
+         let {
+           buffer: Hx
+         } = this.context, Kx = Hx.findChild(this.index + 4, Hx.buffer[this.index + 3], Ex > 0 ? 1 : -1, xx - this.context.start, Ex);
+         return Kx < 0 ? null : new Ax(this.context, this, Kx)
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13415-L13426` → after: `L14500-L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14500-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14500-L14501) · [Before (L13415-L13426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13415-L13426)

```diff
- 
-       function Zz(rr) {
-         if (rr.textSourceNode) {
-           switch (rr.textSourceNode.kind) {
-             case 11:
-               return Zz(rr.textSourceNode);
-             case 15:
-               return "" === rr.text
-           }
-           return !1
-         }
-         return "" === rr.text
+       get parent() {
+         return this._parent || this.context.parent.nextSignificantParent()
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13428-L13433` → after: `L14503-L14504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14503-L14504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14503-L14504) · [Before (L13428-L13433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13428-L13433)

```diff
- 
-       function dz(rr) {
-         const {
-           parent: Wr
-         } = rr;
-         return (287 === Wr.kind || 286 === Wr.kind || 288 === Wr.kind) && Wr.tagName === rr
+       externalSibling(xx) {
+         return this._parent ? null : this.context.parent.nextChild(this.context.index + xx, xx, 0, 4)
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13435-L13496` → after: `L14506-L14510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14506-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14506-L14510) · [Before (L13435-L13496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13435-L13496)

```diff
- 
-       function Rz(rr) {
-         switch (rr.kind) {
-           case 108:
-           case 106:
-           case 112:
-           case 97:
-           case 14:
-           case 210:
-           case 211:
-           case 212:
-           case 213:
-           case 214:
-           case 215:
-           case 216:
-           case 235:
- ... (46 more removed lines; see GitHub link above)
+       get nextSibling() {
+         let {
+           buffer: xx
+         } = this.context, Ex = xx.buffer[this.index + 3];
+         return Ex < (this._parent ? xx.buffer[this._parent.index + 3] : xx.buffer.length) ? new Ax(this.context, this._parent, Ex) : this.externalSibling(1)
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13498-L13546` → after: `L14512-L14516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14512-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14512-L14516) · [Before (L13498-L13546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13498-L13546)

```diff
- 
-       function gz(rr) {
-         const {
-           parent: Wr
-         } = rr;
-         switch (Wr.kind) {
-           case 261:
-           case 170:
-           case 173:
-           case 172:
-           case 307:
-           case 304:
-           case 209:
-             return Wr.initializer === rr;
-           case 245:
-           case 246:
- ... (33 more removed lines; see GitHub link above)
+       get prevSibling() {
+         let {
+           buffer: xx
+         } = this.context, Ex = this._parent ? this._parent.index + 4 : 0;
+         return this.index == Ex ? this.externalSibling(-1) : new Ax(this.context, this._parent, xx.findChild(Ex, this.index, -1, 0, 4))
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13548-L13551` → after: `L14518-L14519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14518-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14518-L14519) · [Before (L13548-L13551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13548-L13551)

```diff
- 
-       function Xz(rr) {
-         for (; 167 === rr.kind || 80 === rr.kind;) rr = rr.parent;
-         return 187 === rr.kind
+       get tree() {
+         return null
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13553-L13555` → after: `L14521-L14546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14521-L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14521-L14546) · [Before (L13553-L13555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13553-L13555)

```diff
- 
-       function nz(rr) {
-         return Wc(rr) && !!rr.parent.moduleSpecifier
+       toTree() {
+         let xx = [],
+           Ex = [],
+           {
+             buffer: Hx
+           } = this.context,
+           Kx = this.index + 4,
+           rx = Hx.buffer[this.index + 3];
+         if (rx > Kx) {
+           let vx = Hx.buffer[this.index + 1];
+           xx.push(Hx.slice(Kx, rx, vx)), Ex.push(0)
+         }
+         return new Zx(this.type, xx, Ex, this.to - this.from)
+       }
+       toString() {
+         return this.context.buffer.childString(this.index)
+ ... (10 more added lines; see GitHub link above)
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13557-L13559` → after: `L14548-L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14548-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14548-L14554) · [Before (L13557-L13559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13557-L13559)

```diff
- 
-       function Sz(rr) {
-         return 272 === rr.kind && 284 === rr.moduleReference.kind
+       let Kx = Hx instanceof ux && Hx.index < 0 ? null : Hx.parent,
+         rx = xx.slice();
+       return Kx ? rx[Ex] = Kx : rx.splice(Ex, 1), new Qx(rx, Hx)
+     }
+     class Qx {
+       constructor(xx, Ex) {
+         this.heads = xx, this.node = Ex
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13561-L13563` → after: `L14556-L14557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14556-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14556-L14557) · [Before (L13561-L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13561-L13563)

```diff
- 
-       function Ez(rr) {
-         return pm.assert(Sz(rr)), rr.moduleReference.expression
+       get next() {
+         return bx(this.heads)
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13565-L13567` → after: `L14559-L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14559-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14559-L14562) · [Before (L13565-L13567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13565-L13567)

```diff
- 
-       function Bz(rr) {
-         return az(rr) && fQ(rr.initializer).arguments[0]
+     }
+     class nx {
+       get name() {
+         return this.type.name
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13569-L13571` → after: `L14564-L14571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14564-L14571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14564-L14571) · [Before (L13569-L13571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13569-L13571)

```diff
- 
-       function Nz(rr) {
-         return 272 === rr.kind && 284 !== rr.moduleReference.kind
+       constructor(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Ex & ~Px.EnterBracketed, xx instanceof ux) this.yieldNode(xx);
+         else {
+           this._tree = xx.context.parent, this.buffer = xx.context;
+           for (let Ex = xx._parent; Ex; Ex = Ex._parent) this.stack.unshift(Ex.index);
+           this.bufferNode = xx, this.yieldBuf(xx.index)
+         }
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13573-L13575` → after: `L14573-L14574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14573-L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14573-L14574) · [Before (L13573-L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13573-L13575)

```diff
- 
-       function Uz(rr) {
-         return 308 === (null == rr ? void 0 : rr.kind)
+       yieldNode(xx) {
+         return !!xx && (this._tree = xx, this.type = xx.type, this.from = xx.from, this.to = xx.to, !0)
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13577-L13579` → after: `L14576-L14582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14576-L14582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14576-L14582) · [Before (L13577-L13579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13577-L13579)

```diff
- 
-       function zz(rr) {
-         return Dz(rr)
+       yieldBuf(xx, Ex) {
+         this.index = xx;
+         let {
+           start: Hx,
+           buffer: Kx
+         } = this.buffer;
+         return this.type = Ex || Kx.set.types[Kx.buffer[xx]], this.from = Hx + Kx.buffer[xx + 1], this.to = Hx + Kx.buffer[xx + 2], !0
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13581-L13583` → after: `L14584-L14585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14584-L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14584-L14585) · [Before (L13581-L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13581-L13583)

```diff
- 
-       function Dz(rr) {
-         return !!rr && !!(524288 & rr.flags)
+       yield(xx) {
+         return !!xx && (xx instanceof ux ? (this.buffer = null, this.yieldNode(xx)) : (this.buffer = xx.context, this.yieldBuf(xx.index, xx.type)))
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13585-L13587` → after: `L14587-L14588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14587-L14588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14587-L14588) · [Before (L13585-L13587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13585-L13587)

```diff
- 
-       function pz(rr) {
-         return !!rr && !!(134217728 & rr.flags)
+       toString() {
+         return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13589-L13591` → after: `L14590-L14595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14590-L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14590-L14595) · [Before (L13589-L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13589-L13591)

```diff
- 
-       function Kz(rr) {
-         return !vN(rr)
+       enterChild(xx, Ex, Hx) {
+         if (!this.buffer) return this.yield(this._tree.nextChild(xx < 0 ? this._tree._tree.children.length - 1 : 0, xx, Ex, Hx, this.mode));
+         let {
+           buffer: Kx
+         } = this.buffer, rx = Kx.findChild(this.index + 4, Kx.buffer[this.index + 3], xx, Ex - this.buffer.start, Hx);
+         return !(rx < 0) && (this.stack.push(this.index), this.yieldBuf(rx))
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13593-L13595` → after: `L14597-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14597-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14597-L14598) · [Before (L13593-L13595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13593-L13595)

```diff
- 
-       function Lz(rr) {
-         return !!rr && !!(16777216 & rr.flags)
+       firstChild() {
+         return this.enterChild(1, 0, 4)
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13597-L13599` → after: `L14600-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14600-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14600-L14601) · [Before (L13597-L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13597-L13599)

```diff
- 
-       function lz(rr) {
-         return Zk(rr) && aO(rr.typeName) && "Object" === rr.typeName.escapedText && rr.typeArguments && 2 === rr.typeArguments.length && (154 === rr.typeArguments[0].kind || 150 === rr.typeArguments[0].kind)
+       lastChild() {
+         return this.enterChild(-1, 0, 4)
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13601-L13611` → after: `L14603-L14604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14603-L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14603-L14604) · [Before (L13601-L13611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13601-L13611)

```diff
- 
-       function Qz(rr, Wr) {
-         if (214 !== rr.kind) return !1;
-         const {
-           expression: or,
-           arguments: mr
-         } = rr;
-         if (80 !== or.kind || "require" !== or.escapedText) return !1;
-         if (1 !== mr.length) return !1;
-         const xr = mr[0];
-         return !Wr || zE(xr)
+       childAfter(xx) {
+         return this.enterChild(1, xx, 2)
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13613-L13615` → after: `L14606-L14607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14606-L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14606-L14607) · [Before (L13613-L13615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13613-L13615)

```diff
- 
-       function Fz(rr) {
-         return Az(rr, !1)
+       childBefore(xx) {
+         return this.enterChild(-1, xx, -2)
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13617-L13619` → after: `L14609-L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14609-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14609-L14611) · [Before (L13617-L13619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13617-L13619)

```diff
- 
-       function az(rr) {
-         return Az(rr, !0)
+       enter(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
+         return this.buffer ? !(Hx & Px.ExcludeBuffers) && this.enterChild(1, xx, Ex) : this.yield(this._tree.enter(xx, Ex, Hx))
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13621-L13623` → after: `L14613-L14617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14613-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14613-L14617) · [Before (L13621-L13623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13621-L13623)

```diff
- 
-       function Cz(rr) {
-         return kk(rr) && az(rr.parent.parent)
+       parent() {
+         if (!this.buffer) return this.yieldNode(this.mode & Px.IncludeAnonymous ? this._tree._parent : this._tree.parent);
+         if (this.stack.length) return this.yieldBuf(this.stack.pop());
+         let xx = this.mode & Px.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
+         return this.buffer = null, this.yieldNode(xx)
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13625-L13627` → after: `L14619-L14631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14619-L14631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14619-L14631) · [Before (L13625-L13627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13625-L13627)

```diff
- 
-       function Az(rr, Wr) {
-         return ch(rr) && !!rr.initializer && Qz(Wr ? fQ(rr.initializer) : rr.initializer, !0)
+       sibling(xx) {
+         if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + xx, xx, 0, 4, this.mode));
+         let {
+           buffer: Ex
+         } = this.buffer, Hx = this.stack.length - 1;
+         if (xx < 0) {
+           let xx = Hx < 0 ? 0 : this.stack[Hx] + 4;
+           if (this.index != xx) return this.yieldBuf(Ex.findChild(xx, this.index, -1, 0, 4))
+         } else {
+           let xx = Ex.buffer[this.index + 3];
+           if (xx < (Hx < 0 ? Ex.buffer.length : Ex.buffer[this.stack[Hx] + 3])) return this.yieldBuf(xx)
+         }
+         return Hx < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + xx, xx, 0, 4, this.mode))
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13629-L13631` → after: `L14633-L14634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14633-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14633-L14634) · [Before (L13629-L13631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13629-L13631)

```diff
- 
-       function fz(rr) {
-         return Nh(rr) && rr.declarationList.declarations.length > 0 && pr(rr.declarationList.declarations, (rr => Fz(rr)))
+       nextSibling() {
+         return this.sibling(1)
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13633-L13635` → after: `L14636-L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14636-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14636-L14637) · [Before (L13633-L13635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13633-L13635)

```diff
- 
-       function wz(rr) {
-         return 39 === rr || 34 === rr
+       prevSibling() {
+         return this.sibling(-1)
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13637-L13639` → after: `L14639-L14667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14639-L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14639-L14667) · [Before (L13637-L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13637-L13639)

```diff
- 
-       function Oz(rr, Wr) {
-         return 34 === AB(Wr, rr).charCodeAt(0)
+       atLastNode(xx) {
+         let Ex, Hx, {
+           buffer: Kx
+         } = this;
+         if (Kx) {
+           if (xx > 0) {
+             if (this.index < Kx.buffer.buffer.length) return !1
+           } else
+             for (let xx = 0; xx < this.index; xx++)
+               if (Kx.buffer.buffer[xx + 3] < this.index) return !1;
+           ({
+             index: Ex,
+             parent: Hx
+           } = Kx)
+         } else({
+           index: Ex,
+ ... (13 more added lines; see GitHub link above)
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13641-L13643` → after: `L14669-L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14669-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14669-L14674) · [Before (L13641-L13643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13641-L13643)

```diff
- 
-       function kz(rr) {
-         return ik(rr) || aQ(rr) || aO(rr) || tk(rr)
+       move(xx, Ex) {
+         if (Ex && this.enterChild(xx, 0, 4)) return !0;
+         for (;;) {
+           if (this.sibling(xx)) return !0;
+           if (this.atLastNode(xx) || !this.parent()) return !1
+         }
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13645-L13647` → after: `L14676-L14678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14676-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14676-L14678) · [Before (L13645-L13647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13645-L13647)

```diff
- 
-       function hz(rr) {
-         return Dz(rr) && rr.initializer && ik(rr.initializer) && (57 === rr.initializer.operatorToken.kind || 61 === rr.initializer.operatorToken.kind) && rr.name && Zl(rr.name) && Iz(rr.name, rr.initializer.left) ? rr.initializer.right : rr.initializer
+       next() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this.move(1, xx)
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13649-L13652` → after: `L14680-L14682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14680-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14680-L14682) · [Before (L13649-L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13649-L13652)

```diff
- 
-       function cz(rr) {
-         const Wr = hz(rr);
-         return Wr && Gz(Wr, nl(rr.name))
+       prev() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this.move(-1, xx)
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13654-L13661` → after: `L14684-L14702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14684-L14702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14684-L14702) · [Before (L13654-L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13654-L13661)

```diff
- 
-       function bz(rr) {
-         if (rr && rr.parent && ik(rr.parent) && 64 === rr.parent.operatorToken.kind) {
-           const Wr = nl(rr.parent.left);
-           return Gz(rr.parent.right, Wr) || function(rr, Wr, or) {
-             const mr = ik(Wr) && (57 === Wr.operatorToken.kind || 61 === Wr.operatorToken.kind) && Gz(Wr.right, or);
-             if (mr && Iz(rr, Wr.left)) return mr
-           }(rr.parent.left, rr.parent.right, Wr)
+       moveTo(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         for (;
+           (this.from == this.to || (Ex < 1 ? this.from >= xx : this.from > xx) || (Ex > -1 ? this.to <= xx : this.to < xx)) && this.parent(););
+         for (; this.enterChild(1, xx, Ex););
+         return this
+       }
+       get node() {
+         if (!this.buffer) return this._tree;
+         let xx = this.bufferNode,
+           Ex = null,
+           Hx = 0;
+         if (xx && xx.context == this.buffer) xx: for (let Kx = this.index, rx = this.stack.length; rx >= 0;) {
+           for (let vx = xx; vx; vx = vx._parent)
+             if (vx.index == Kx) {
+               if (Kx == this.index) return vx;
+ ... (3 more added lines; see GitHub link above)
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13663-L13667` → after: `L14704-L14724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14704-L14724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14704-L14724) · [Before (L13663-L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13663-L13667)

```diff
-         if (rr && tk(rr) && uz(rr)) {
-           const Wr = function(rr, Wr) {
-             return Sr(rr.properties, (rr => wc(rr) && aO(rr.name) && "value" === rr.name.escapedText && rr.initializer && Gz(rr.initializer, Wr)))
-           }(rr.arguments[2], "prototype" === rr.arguments[1].text);
-           if (Wr) return Wr
+         for (let Kx = Hx; Kx < this.stack.length; Kx++) Ex = new Ax(this.buffer, Ex, this.stack[Kx]);
+         return this.bufferNode = new Ax(this.buffer, Ex, this.index)
+       }
+       get tree() {
+         return this.buffer ? null : this._tree._tree
+       }
+       iterate(xx, Ex) {
+         for (let Hx = 0;;) {
+           let Kx = !1;
+           if (this.type.isAnonymous || !1 !== xx(this)) {
+             if (this.firstChild()) {
+               Hx++;
+               continue
+             }
+             this.type.isAnonymous || (Kx = !0)
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13670-L13674` → after: `L14727-L14740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14727-L14740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14727-L14740) · [Before (L13670-L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13670-L13674)

```diff
- 
-       function Gz(rr, Wr) {
-         if (tk(rr)) {
-           const Wr = PD(rr.expression);
-           return 219 === Wr.kind || 220 === Wr.kind ? rr : void 0
+       matchContext(xx) {
+         if (!this.buffer) return Rx(this.node.parent, xx);
+         let {
+           buffer: Ex
+         } = this.buffer, {
+           types: Hx
+         } = Ex.set;
+         for (let Kx = xx.length - 1, rx = this.stack.length - 1; Kx >= 0; rx--) {
+           if (rx < 0) return Rx(this._tree, xx, Kx);
+           let vx = Hx[Ex.buffer[this.stack[rx]]];
+           if (!vx.isAnonymous) {
+             if (xx[Kx] && xx[Kx] != vx.name) return !1;
+             Kx--
+           }
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13676` → after: `L14742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14742) · [Before (L13676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13676)

```diff
-         return 219 === rr.kind || 232 === rr.kind || 220 === rr.kind || ck(rr) && (0 === rr.properties.length || Wr) ? rr : void 0
+         return !0
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13679-L13682` → after: `L14746-L14749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14746-L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14746-L14749) · [Before (L13679-L13682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13679-L13682)

```diff
-       function tz(rr) {
-         const Wr = ch(rr.parent) ? rr.parent.name : ik(rr.parent) && 64 === rr.parent.operatorToken.kind ? rr.parent.left : void 0;
-         return Wr && Gz(rr.right, nl(Wr)) && Zl(Wr) && Iz(Wr, rr.left)
-       }
+     function wx(xx) {
+       return xx.children.some((xx => xx instanceof Yx || !xx.type.isAnonymous || wx(xx)))
+     }
+     const Dx = new WeakMap;
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13684-L13688` → after: `L14751-L14763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14751-L14763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14751-L14763) · [Before (L13684-L13688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13684-L13688)

```diff
-       function ez(rr) {
-         if (ik(rr.parent)) {
-           const Wr = 57 !== rr.parent.operatorToken.kind && 61 !== rr.parent.operatorToken.kind || !ik(rr.parent.parent) ? rr.parent : rr.parent.parent;
-           if (64 === Wr.operatorToken.kind && aO(Wr.left)) return Wr.left
-         } else if (ch(rr.parent)) return rr.parent.name
+     function Fx(xx, Ex) {
+       if (!xx.isAnonymous || Ex instanceof Yx || Ex.type != xx) return 1;
+       let Hx = Dx.get(Ex);
+       if (null == Hx) {
+         Hx = 1;
+         for (let Kx of Ex.children) {
+           if (Kx.type != xx || !(Kx instanceof Zx)) {
+             Hx = 1;
+             break
+           }
+           Hx += Fx(xx, Kx)
+         }
+         Dx.set(Ex, Hx)
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13691-L13692` → after: `L14768-L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14768-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14768-L14801) · [Before (L13691-L13692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13691-L13692)

```diff
-       function Iz(rr, Wr) {
-         return cp(rr) && cp(Wr) ? bp(rr) === bp(Wr) : IX(rr) && Tz(Wr) && (110 === Wr.expression.kind || aO(Wr.expression) && ("window" === Wr.expression.escapedText || "self" === Wr.expression.escapedText || "global" === Wr.expression.escapedText)) ? Iz(rr, Pz(Wr)) : !(!Tz(rr) | … [truncated]
+     function Xx(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
+       let cx = 0;
+       for (let Px = Kx; Px < rx; Px++) cx += Fx(xx, Ex[Px]);
+       let Tx = Math.ceil(1.5 * cx / 8),
+         px = [],
+         hx = [];
+       return function Ex(Hx, Kx, rx, Bx, ox) {
+         for (let cx = rx; cx < Bx;) {
+           let rx = cx,
+             Px = Kx[cx],
+             Zx = Fx(xx, Hx[cx]);
+           for (cx++; cx < Bx; cx++) {
+             let Ex = Fx(xx, Hx[cx]);
+             if (Zx + Ex >= Tx) break;
+             Zx += Ex
+           }
+ ... (18 more added lines; see GitHub link above)
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13694-L13697` → after: `L14803-L14805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14803-L14805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14803-L14805) · [Before (L13694-L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13694-L13697)

```diff
- 
-       function vz(rr) {
-         for (; ml(rr, !0);) rr = rr.right;
-         return rr
+       setBuffer(xx, Ex, Hx) {
+         let Kx = this.map.get(xx);
+         Kx || this.map.set(xx, Kx = new Map), Kx.set(Ex, Hx)
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13699-L13701` → after: `L14807-L14809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14807-L14809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14807-L14809) · [Before (L13699-L13701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13699-L13701)

```diff
- 
-       function Mz(rr) {
-         return aO(rr) && "exports" === rr.escapedText
+       getBuffer(xx, Ex) {
+         let Hx = this.map.get(xx);
+         return Hx && Hx.get(Ex)
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13703-L13705` → after: `L14811-L14812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14811-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14811-L14812) · [Before (L13703-L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13703-L13705)

```diff
- 
-       function Jz(rr) {
-         return aO(rr) && "module" === rr.escapedText
+       set(xx, Ex) {
+         xx instanceof Ax ? this.setBuffer(xx.context.buffer, xx.index, Ex) : xx instanceof ux && this.map.set(xx.tree, Ex)
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13707-L13709` → after: `L14814-L14815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14814-L14815) · [Before (L13707-L13709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13707-L13709)

```diff
- 
-       function qz(rr) {
-         return (bk(rr) || Yz(rr)) && Jz(rr.expression) && "exports" === rD(rr)
+       get(xx) {
+         return xx instanceof Ax ? this.getBuffer(xx.context.buffer, xx.index) : xx instanceof ux ? this.map.get(xx.tree) : void 0
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13711-L13724` → after: `L14817-L14818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14817-L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14817-L14818) · [Before (L13711-L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13711-L13724)

```diff
- 
-       function Hz(rr) {
-         const Wr = function(rr) {
-           if (tk(rr)) {
-             if (!uz(rr)) return 0;
-             const Wr = rr.arguments[0];
-             return Mz(Wr) || qz(Wr) ? 8 : sz(Wr) && "prototype" === rD(Wr) ? 9 : 7
-           }
-           if (64 !== rr.operatorToken.kind || !aQ(rr.left) || (Wr = vz(rr), Tk(Wr) && ZO(Wr.expression) && "0" === Wr.expression.text)) return 0;
-           var Wr;
-           if (iz(rr.left.expression, !0) && "prototype" === rD(rr.left) && ck(oD(rr))) return 6;
-           return WD(rr.left)
-         }(rr);
-         return 5 === Wr || Dz(rr) ? Wr : 0
+       cursorSet(xx, Ex) {
+         xx.buffer ? this.setBuffer(xx.buffer.buffer, xx.index, Ex) : this.map.set(xx.tree, Ex)
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13726-L13728` → after: `L14820-L14821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14820-L14821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14820-L14821) · [Before (L13726-L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13726-L13728)

```diff
- 
-       function uz(rr) {
-         return 3 === nr(rr.arguments) && bk(rr.expression) && aO(rr.expression.expression) && "Object" === Mg(rr.expression.expression) && "defineProperty" === Mg(rr.expression.name) && fp(rr.arguments[1]) && iz(rr.arguments[0], !0)
+       cursorGet(xx) {
+         return xx.buffer ? this.getBuffer(xx.buffer.buffer, xx.index) : this.map.get(xx.tree)
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13730-L13732` → after: `L14823-L14828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14823-L14828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14823-L14828) · [Before (L13730-L13732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13730-L13732)

```diff
- 
-       function Tz(rr) {
-         return bk(rr) || Yz(rr)
+     }
+     class gx {
+       constructor(xx, Ex, Hx, Kx) {
+         let rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           vx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         this.from = xx, this.to = Ex, this.tree = Hx, this.offset = Kx, this.open = (rx ? 1 : 0) | (vx ? 2 : 0)
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13734-L13736` → after: `L14830-L14831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14830-L14831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14830-L14831) · [Before (L13734-L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13734-L13736)

```diff
- 
-       function Yz(rr) {
-         return Gk(rr) && fp(rr.argumentExpression)
+       get openStart() {
+         return (1 & this.open) > 0
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13738-L13740` → after: `L14833-L14834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14833-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14833-L14834) · [Before (L13738-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13738-L13740)

```diff
- 
-       function sz(rr, Wr) {
-         return bk(rr) && (!Wr && 110 === rr.expression.kind || aO(rr.name) && iz(rr.expression, !0)) || yz(rr, Wr)
+       get openEnd() {
+         return (2 & this.open) > 0
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13742-L13744` → after: `L14836-L14841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14836-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14836-L14841) · [Before (L13742-L13744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13742-L13744)

```diff
- 
-       function yz(rr, Wr) {
-         return Yz(rr) && (!Wr && 110 === rr.expression.kind || Zl(rr.expression) || sz(rr.expression, !0))
+       static addTree(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Kx = [new gx(0, xx.length, xx, 0, !1, Hx)];
+         for (let rx of Ex) rx.to > xx.length && Kx.push(rx);
+         return Kx
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13746-L13778` → after: `L14843-L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14843-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14843-L14864) · [Before (L13746-L13778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13746-L13778)

```diff
- 
-       function iz(rr, Wr) {
-         return Zl(rr) || sz(rr, Wr)
-       }
- 
-       function Pz(rr) {
-         return bk(rr) ? rr.name : rr.argumentExpression
-       }
- 
-       function jz(rr) {
-         if (bk(rr)) return rr.name;
-         const Wr = PD(rr.argumentExpression);
-         return ZO(Wr) || zE(Wr) ? Wr : rr
-       }
- 
-       function rD(rr) {
- ... (17 more removed lines; see GitHub link above)
+       static applyChanges(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
+         if (!Ex.length) return xx;
+         let Kx = [],
+           rx = 1,
+           vx = xx.length ? xx[0] : null;
+         for (let Bx = 0, ox = 0, fx = 0;; Bx++) {
+           let cx = Bx < Ex.length ? Ex[Bx] : null,
+             Tx = cx ? cx.fromA : 1e9;
+           if (Tx - ox >= Hx)
+             for (; vx && vx.from < Tx;) {
+               let Ex = vx;
+               if (ox >= Ex.from || Tx <= Ex.to || fx) {
+                 let xx = Math.max(Ex.from, ox) - fx,
+                   Hx = Math.min(Ex.to, Tx) - fx;
+                 Ex = xx >= Hx ? null : new gx(xx, Hx, Ex.tree, Ex.offset + fx, Bx > 0, !!cx)
+ ... (6 more added lines; see GitHub link above)
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13780` → after: `L14866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14866) · [Before (L13780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13780)

```diff
-         return 0
+         return Kx
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13782-L13785` → after: `L14868-L14871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14868-L14871) · [Before (L13782-L13785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13782-L13785)

```diff
- 
-       function oD(rr) {
-         for (; ik(rr.right);) rr = rr.right;
-         return rr.right
+     }
+     class Vx {
+       startParse(xx, Ex, Hx) {
+         return "string" == typeof xx && (xx = new Ix(xx)), Hx = Hx ? Hx.length ? Hx.map((xx => new vx(xx.from, xx.to))) : [new vx(0, 0)] : [new vx(0, xx.length)], this.createParse(xx, Ex || [], Hx)
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13787-L13789` → after: `L14873-L14878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14873-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14873-L14878) · [Before (L13787-L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13787-L13789)

```diff
- 
-       function mD(rr) {
-         return ik(rr) && 3 === Hz(rr)
+       parse(xx, Ex, Hx) {
+         let Kx = this.startParse(xx, Ex, Hx);
+         for (;;) {
+           let xx = Kx.advance();
+           if (xx) return xx
+         }
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13791-L13793` → after: `L14880-L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14880-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14880-L14883) · [Before (L13791-L13793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13791-L13793)

```diff
- 
-       function xD(rr) {
-         return Dz(rr) && rr.parent && 245 === rr.parent.kind && (!Gk(rr) || Yz(rr)) && !!AX(rr.parent)
+     }
+     class Ix {
+       constructor(xx) {
+         this.string = xx
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13795-L13802` → after: `L14885-L14886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14885-L14886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14885-L14886) · [Before (L13795-L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13795-L13802)

```diff
- 
-       function VD(rr, Wr) {
-         const {
-           valueDeclaration: or
-         } = rr;
-         (!or || (!(33554432 & Wr.flags) || Dz(Wr) || 33554432 & or.flags) && kz(or) && !kz(Wr) || or.kind !== Wr.kind && function(rr) {
-           return Mh(rr) || aO(rr)
-         }(or)) && (rr.valueDeclaration = Wr)
+       get length() {
+         return this.string.length
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13804-L13808` → after: `L14888-L14889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14888-L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14888-L14889) · [Before (L13804-L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13804-L13808)

```diff
- 
-       function ZD(rr) {
-         if (!rr || !rr.valueDeclaration) return !1;
-         const Wr = rr.valueDeclaration;
-         return 263 === Wr.kind || ch(Wr) && Wr.initializer && cn(Wr.initializer)
+       chunk(xx) {
+         return this.string.slice(xx)
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13810-L13825` → after: `L14891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14891) · [Before (L13810-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13810-L13825)

```diff
- 
-       function dD(rr) {
-         switch (null == rr ? void 0 : rr.kind) {
-           case 261:
-           case 209:
-           case 273:
-           case 279:
-           case 272:
-           case 274:
-           case 281:
-           case 275:
-           case 282:
-           case 277:
-           case 206:
-             return !0
-         }
+       get lineChunks() {
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13828-L13853` → after: `L14894-L14895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14894-L14895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14894-L14895) · [Before (L13828-L13853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13828-L13853)

```diff
- 
-       function RD(rr) {
-         var Wr, or;
-         switch (rr.kind) {
-           case 261:
-           case 209:
-             return null == (Wr = Gg(rr.initializer, (rr => Qz(rr, !0)))) ? void 0 : Wr.arguments[0];
-           case 273:
-           case 279:
-           case 352:
-             return Zo(rr.moduleSpecifier, zE);
-           case 272:
-             return Zo(null == (or = Zo(rr.moduleReference, Sc)) ? void 0 : or.expression, zE);
-           case 274:
-           case 281:
-             return Zo(rr.parent.moduleSpecifier, zE);
- ... (10 more removed lines; see GitHub link above)
+       read(xx, Ex) {
+         return this.string.slice(xx, Ex)
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13855-L13857` → after: `L14897-L14920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14897-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14897-L14920) · [Before (L13855-L13857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13855-L13857)

```diff
- 
-       function gD(rr) {
-         return XD(rr) || pm.failBadSyntaxKind(rr.parent)
+     }
+     new Bx({
+       perNode: !0
+     })
+   },
+   53455: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => hx,
+       e: () => fx,
+       g: () => px,
+       k: () => Dx
+     });
+     var Kx = Hx(53449);
+     let rx = 0;
+     class vx {
+       constructor(xx, Ex, Hx, Kx) {
+ ... (8 more added lines; see GitHub link above)
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13859-L13875` → after: `L14922-L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14922-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14922-L14928) · [Before (L13859-L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13859-L13875)

```diff
- 
-       function XD(rr) {
-         switch (rr.parent.kind) {
-           case 273:
-           case 279:
-           case 352:
-             return rr.parent;
-           case 284:
-             return rr.parent.parent;
-           case 214:
-             return yN(rr.parent) || Qz(rr.parent, !1) ? rr.parent : void 0;
-           case 202:
-             if (!RO(rr)) break;
-             return Zo(rr.parent.parent, Ck);
-           default:
-             return
- ... (1 more removed lines; see GitHub link above)
+       static define(xx, Ex) {
+         let Hx = "string" == typeof xx ? xx : "?";
+         if (xx instanceof vx && (Ex = xx), null === Ex || void 0 === Ex ? void 0 : Ex.base) throw new Error("Can not derive from a modified tag");
+         let Kx = new vx(Hx, [], null, []);
+         if (Kx.set.push(Kx), Ex)
+           for (let rx of Ex.set) Kx.set.push(rx);
+         return Kx
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13877-L13879` → after: `L14930-L14932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14930-L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14930-L14932) · [Before (L13877-L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13877-L13879)

```diff
- 
-       function nD(rr, Wr) {
-         return !!Wr.rewriteRelativeImportExtensions && GZ(rr) && !st(rr) && Ja(rr)
+       static defineModifier(xx) {
+         let Ex = new ox(xx);
+         return xx => xx.modified.indexOf(Ex) > -1 ? xx : ox.get(xx.base || xx, xx.modified.concat(Ex).sort(((xx, Ex) => xx.id - Ex.id)))
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13881-L13898` → after: `L14934-L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14934-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14934-L14938) · [Before (L13881-L13898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13881-L13898)

```diff
- 
-       function SD(rr) {
-         switch (rr.kind) {
-           case 273:
-           case 279:
-           case 352:
-             return rr.moduleSpecifier;
-           case 272:
-             return 284 === rr.moduleReference.kind ? rr.moduleReference.expression : void 0;
-           case 206:
-             return PN(rr) ? rr.argument.literal : void 0;
-           case 214:
-             return rr.arguments[0];
-           case 268:
-             return 11 === rr.name.kind ? rr.name : void 0;
-           default:
- ... (2 more removed lines; see GitHub link above)
+     }
+     let Bx = 0;
+     class ox {
+       constructor(xx) {
+         this.name = xx, this.instances = [], this.id = Bx++
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13900-L13911` → after: `L14940-L14961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14940-L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14940-L14961) · [Before (L13900-L13911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13900-L13911)

```diff
- 
-       function ED(rr) {
-         switch (rr.kind) {
-           case 273:
-             return rr.importClause && Zo(rr.importClause.namedBindings, rc);
-           case 272:
-             return rr;
-           case 279:
-             return rr.exportClause && Zo(rr.exportClause, Wc);
-           default:
-             return pm.assertNever(rr)
-         }
+       static get(xx, Ex) {
+         if (!Ex.length) return xx;
+         let Hx = Ex[0].instances.find((Hx => {
+           return Hx.base == xx && (Kx = Ex, rx = Hx.modified, Kx.length == rx.length && Kx.every(((xx, Ex) => xx == rx[Ex])));
+           var Kx, rx
+         }));
+         if (Hx) return Hx;
+         let Kx = [],
+           rx = new vx(xx.name, Kx, xx, Ex);
+         for (let vx of Ex) vx.instances.push(rx);
+         let Bx = function(xx) {
+           let Ex = [
+             []
+           ];
+           for (let Hx = 0; Hx < xx.length; Hx++)
+             for (let Kx = 0, rx = Ex.length; Kx < rx; Kx++) Ex.push(Ex[Kx].concat(xx[Hx]));
+ ... (6 more added lines; see GitHub link above)
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13914-L13915` → after: `L14965-L14996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14965-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14965-L14996) · [Before (L13914-L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13914-L13915)

```diff
-       function BD(rr) {
-         return (273 === rr.kind || 352 === rr.kind) && !!rr.importClause && !!rr.importClause.name
+     function fx(xx) {
+       let Ex = Object.create(null);
+       for (let Hx in xx) {
+         let Kx = xx[Hx];
+         Array.isArray(Kx) || (Kx = [Kx]);
+         for (let xx of Hx.split(" "))
+           if (xx) {
+             let Hx = [],
+               rx = 2,
+               vx = xx;
+             for (let Ex = 0;;) {
+               if ("..." == vx && Ex > 0 && Ex + 3 == xx.length) {
+                 rx = 1;
+                 break
+               }
+               let Kx = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(vx);
+ ... (16 more added lines; see GitHub link above)
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13917-L13925` → after: `L14998-L15006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14998-L15006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14998-L15006) · [Before (L13917-L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13917-L13925)

```diff
- 
-       function ND(rr, Wr) {
-         if (rr.name) {
-           const or = Wr(rr);
-           if (or) return or
-         }
-         if (rr.namedBindings) {
-           const or = rc(rr.namedBindings) ? Wr(rr.namedBindings) : Sr(rr.namedBindings.elements, Wr);
-           if (or) return or
+       return cx.add(Ex)
+     }
+     const cx = new Kx.i({
+       combine(xx, Ex) {
+         let Hx, Kx, rx;
+         for (; xx || Ex;) {
+           if (!xx || Ex && xx.depth >= Ex.depth ? (rx = Ex, Ex = Ex.next) : (rx = xx, xx = xx.next), Hx && Hx.mode == rx.mode && !rx.context && !Hx.context) continue;
+           let vx = new Tx(rx.tags, rx.mode, rx.context);
+           Hx ? Hx.next = vx : Kx = vx, Hx = vx
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13928-L13940` → after: `L15010-L15052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15010-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15010-L15052) · [Before (L13928-L13940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13928-L13940)

```diff
- 
-       function UD(rr) {
-         switch (rr.kind) {
-           case 170:
-           case 175:
-           case 174:
-           case 305:
-           case 304:
-           case 173:
-           case 172:
-             return void 0 !== rr.questionToken
-         }
-         return !1
+     });
+     class Tx {
+       constructor(xx, Ex, Hx, Kx) {
+         this.tags = xx, this.mode = Ex, this.context = Hx, this.next = Kx
+       }
+       get opaque() {
+         return 0 == this.mode
+       }
+       get inherit() {
+         return 1 == this.mode
+       }
+       sort(xx) {
+         return !xx || xx.depth < this.depth ? (this.next = xx, this) : (xx.next = this.sort(xx.next), xx)
+       }
+       get depth() {
+         return this.context ? this.context.length : 0
+ ... (27 more added lines; see GitHub link above)
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13943-L13946` → after: `L15056-L15065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15056-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15056-L15065) · [Before (L13943-L13946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13943-L13946)

```diff
-       function zD(rr) {
-         const Wr = Yc(rr) ? zW(rr.parameters) : void 0,
-           or = Zo(Wr && Wr.name, aO);
-         return !!or && "new" === or.escapedText
+     function hx(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.length,
+         vx = new Px(Kx, Array.isArray(Ex) ? Ex : [Ex], Hx);
+       vx.highlightRange(xx.cursor(), Kx, rx, "", vx.highlighters), vx.flush(rx)
+     }
+     Tx.empty = new Tx([], 2, null);
+     class Px {
+       constructor(xx, Ex, Hx) {
+         this.at = xx, this.highlighters = Ex, this.span = Hx, this.class = ""
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13948-L13950` → after: `L15067-L15068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15067-L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15067-L15068) · [Before (L13948-L13950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13948-L13950)

```diff
- 
-       function DD(rr) {
-         return 347 === rr.kind || 339 === rr.kind || 341 === rr.kind
+       startSpan(xx, Ex) {
+         Ex != this.class && (this.flush(xx), xx > this.at && (this.at = xx), this.class = Ex)
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13952-L13954` → after: `L15070-L15071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15070-L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15070-L15071) · [Before (L13952-L13954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13952-L13954)

```diff
- 
-       function pD(rr) {
-         return DD(rr) || Ih(rr)
+       flush(xx) {
+         xx > this.at && this.class && this.span(this.at, xx, this.class)
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13956-L13958` → after: `L15073-L15348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15073-L15348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15073-L15348) · [Before (L13956-L13958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13956-L13958)

```diff
- 
-       function KD(rr) {
-         return zh(rr) && ik(rr.expression) && 0 !== Hz(rr.expression) && ik(rr.expression.right) && (57 === rr.expression.right.operatorToken.kind || 61 === rr.expression.right.operatorToken.kind) ? rr.expression.right.right : void 0
+       highlightRange(xx, Ex, Hx, rx, vx) {
+         let {
+           type: Bx,
+           from: ox,
+           to: fx
+         } = xx;
+         if (ox >= Hx || fx <= Ex) return;
+         Bx.isTop && (vx = this.highlighters.filter((xx => !xx.scope || xx.scope(Bx))));
+         let px = rx,
+           hx = function(xx) {
+             let Ex = xx.type.prop(cx);
+             for (; Ex && Ex.context && !xx.matchContext(Ex.context);) Ex = Ex.next;
+             return Ex || null
+           }(xx) || Tx.empty,
+           Px = function(xx, Ex) {
+             let Hx = null;
+ ... (260 more added lines; see GitHub link above)
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13960-L13968` → after: `L15350-L15363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15350-L15363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15350-L15363) · [Before (L13960-L13968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13960-L13968)

```diff
- 
-       function LD(rr) {
-         switch (rr.kind) {
-           case 244:
-             const Wr = lD(rr);
-             return Wr && Wr.initializer;
-           case 173:
-           case 304:
-             return rr.initializer
+     }
+     const px = Tx(Sx, 0),
+       hx = Tx(Yx, 0),
+       Px = Tx(((xx, Ex) => Yx(xx, Ex, function(xx) {
+         let Ex = [];
+         for (let Hx of xx.selection.Ph) {
+           let Kx = xx.doc.lineAt(Hx.from),
+             rx = Hx.to <= Kx.to ? Kx : xx.doc.lineAt(Hx.to);
+           rx.from > Kx.from && rx.from == Hx.to && (rx = Hx.to == Kx.to + 1 ? Kx : xx.doc.lineAt(Hx.to - 1));
+           let vx = Ex.length - 1;
+           vx >= 0 && Ex[vx].to > Kx.from ? Ex[vx].to = rx.to : Ex.push({
+             from: Kx.from + /^\s*/.exec(Kx.text)[0].length,
+             to: rx.to
+           })
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13970-L13998` → after: `L15365-L15439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15365-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15365-L15439) · [Before (L13970-L13998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13970-L13998)

```diff
-       }
- 
-       function lD(rr) {
-         return Nh(rr) ? zW(rr.declarationList.declarations) : void 0
-       }
- 
-       function QD(rr) {
-         return Mh(rr) && rr.body && 268 === rr.body.kind ? rr.body : void 0
-       }
- 
-       function FD(rr) {
-         if (rr.kind >= 244 && rr.kind <= 260) return !0;
-         switch (rr.kind) {
-           case 80:
-           case 110:
-           case 108:
- ... (13 more removed lines; see GitHub link above)
+         return Ex
+       }(Ex))), 0);
+ 
+     function Zx(xx, Ex) {
+       let Hx = xx.languageDataAt("commentTokens", Ex, 1);
+       return Hx.length ? Hx[0] : {}
+     }
+     const jx = 50;
+ 
+     function Yx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex.selection.Ph,
+         Kx = Hx.map((xx => Zx(Ex, xx.from).block));
+       if (!Kx.every((xx => xx))) return null;
+       let rx = Hx.map(((xx, Hx) => function(xx, Ex, Hx, Kx) {
+         let rx, vx, {
+             open: Bx,
+ ... (59 more added lines; see GitHub link above)
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14002-L14072` → after: `L15445-L15473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15445-L15473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15445-L15473) · [Before (L14002-L14072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14002-L14072)

```diff
-       function aD(rr) {
-         switch (rr.kind) {
-           case 220:
-           case 227:
-           case 242:
-           case 253:
-           case 180:
-           case 297:
-           case 264:
-           case 232:
-           case 176:
-           case 177:
-           case 186:
-           case 181:
-           case 252:
-           case 260:
- ... (55 more removed lines; see GitHub link above)
+     function Sx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex.selection.Ph,
+         Kx = [],
+         rx = -1;
+       xx: for (let {
+           from: vx,
+           to: Bx
+         }
+         of Hx) {
+         let xx, Hx = Kx.length,
+           ox = 1e9;
+         for (let fx = vx; fx <= Bx;) {
+           let Hx = Ex.doc.lineAt(fx);
+           if (void 0 == xx && (xx = Zx(Ex, Hx.from).line, !xx)) continue xx;
+           if (Hx.from > rx && (vx == Bx || Bx > Hx.from)) {
+             rx = Hx.from;
+ ... (13 more added lines; see GitHub link above)
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14075-L14087` → after: `L15479-L15486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15479-L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15479-L15486) · [Before (L14075-L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14075-L14087)

```diff
- 
-       function CD(rr, Wr) {
-         let or;
-         DU(rr) && nE(rr) && gE(rr.initializer) && (or = XW(or, AD(rr, rr.initializer.jsDoc)));
-         let mr = rr;
-         for (; mr && mr.parent;) {
-           if (gE(mr) && (or = XW(or, AD(rr, mr.jsDoc))), 170 === mr.kind) {
-             or = XW(or, (Wr ? mX : oX)(mr));
-             break
-           }
-           if (169 === mr.kind) {
-             or = XW(or, (Wr ? ZX : VX)(mr));
-             break
+       if (2 != xx && Kx.some((xx => xx.comment < 0 && (!xx.empty || xx.single)))) {
+         let xx = [];
+         for (let {
+             line: Ex,
+             token: rx,
+             indent: vx,
+             empty: Bx,
+             single: ox
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14089` → after: `L15488-L15495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15488-L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15488-L15495) · [Before (L14089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14089)

```diff
-           mr = fD(mr)
+           of Kx) !ox && Bx || xx.push({
+           from: Ex.from + vx,
+           insert: rx + " "
+         });
+         let Hx = Ex.changes(xx);
+         return {
+           changes: Hx,
+           selection: Ex.selection.map(Hx, 1)
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14093-L14101` → after: `L15498-L15503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15498-L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15498-L15503) · [Before (L14093-L14101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14093-L14101)

```diff
- 
-       function AD(rr, Wr) {
-         const or = lW(Wr);
-         return br(Wr, (Wr => {
-           if (Wr === or) {
-             const or = Ar(Wr.tags, (Wr => function(rr, Wr) {
-               return !(Ub(Wr) || lb(Wr)) || !Wr.parent || !ic(Wr.parent) || !Mk(Wr.parent.parent) || Wr.parent.parent === rr
-             }(rr, Wr)));
-             return Wr.tags === or ? [Wr] : or
+       if (1 != xx && Kx.some((xx => xx.comment >= 0))) {
+         let xx = [];
+         for (let {
+             line: Ex,
+             comment: Hx,
+             token: rx
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14103-L14105` → after: `L15505-L15556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15505-L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15505-L15556) · [Before (L14103-L14105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14103-L14105)

```diff
-           return Ar(Wr.tags, gb)
-         }))
-       }
+           of Kx)
+           if (Hx >= 0) {
+             let Kx = Ex.from + Hx,
+               vx = Kx + rx.length;
+             " " == Ex.text[vx - Ex.from] && vx++, xx.push({
+               from: Kx,
+               to: vx
+             })
+           } return {
+           changes: xx
+         }
+       }
+       return null
+     }
+     const dx = Bx.d.define(),
+       Gx = Bx.d.define(),
+ ... (36 more added lines; see GitHub link above)
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14107-L14109` → after: `L15558-L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15558-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15558-L15589) · [Before (L14107-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14107-L14109)

```diff
-       function fD(rr) {
-         const Wr = rr.parent;
-         return 304 === Wr.kind || 278 === Wr.kind || 173 === Wr.kind || 245 === Wr.kind && 212 === rr.kind || 254 === Wr.kind || QD(Wr) || ml(rr) ? Wr : Wr.parent && (lD(Wr.parent) === rr || ml(Wr)) ? Wr.parent : Wr.parent && Wr.parent.parent && (lD(Wr.parent.parent) || LD(Wr.par … [truncated]
+     function tx(xx, Ex) {
+       return function(Hx) {
+         let {
+           state: Kx,
+           dispatch: rx
+         } = Hx;
+         if (!Ex && Kx.readOnly) return !1;
+         let vx = Kx.field(Rx, !1);
+         if (!vx) return !1;
+         let Bx = vx.pop(xx, Kx, Ex);
+         return !!Bx && (rx(Bx), !0)
+       }
+     }
+     const Ax = tx(0, !1),
+       bx = tx(1, !1),
+       Qx = tx(0, !0),
+ ... (16 more added lines; see GitHub link above)
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14111-L14119` → after: `L15591-L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15591-L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15591-L15592) · [Before (L14111-L14119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14111-L14119)

```diff
- 
-       function wD(rr) {
-         if (rr.symbol) return rr.symbol;
-         if (!aO(rr.name)) return;
-         const Wr = rr.name.escapedText,
-           or = hD(rr);
-         if (!or) return;
-         const mr = Kr(or.parameters, (rr => 80 === rr.name.kind && rr.name.escapedText === Wr));
-         return mr && mr.symbol
+       static fromJSON(xx) {
+         return new wx(xx.changes && Bx.ChangeSet.fromJSON(xx.changes), [], xx.mapped && Bx.h.fromJSON(xx.mapped), xx.startSelection && Bx.o.fromJSON(xx.startSelection), xx.selectionsAfter.map(Bx.o.fromJSON))
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14121-L14125` → after: `L15594-L15598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15594-L15598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15594-L15598) · [Before (L14121-L14125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14121-L14125)

```diff
- 
-       function OD(rr) {
-         if (ic(rr.parent) && rr.parent.tags) {
-           const Wr = Kr(rr.parent.tags, DD);
-           if (Wr) return Wr
+       static fromTransaction(xx, Ex) {
+         let Hx = Xx;
+         for (let Kx of xx.startState.facet(ux)) {
+           let Ex = Kx(xx);
+           Ex.length && (Hx = Hx.concat(Ex))
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14127` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15600) · [Before (L14127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14127)

```diff
-         return hD(rr)
+         return !Hx.length && xx.changes.empty ? null : new wx(xx.changes.invert(xx.startState.doc), Hx, void 0, Ex || xx.startState.selection, Xx)
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14129-L14131` → after: `L15602-L15603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15602-L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15602-L15603) · [Before (L14129-L14131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14129-L14131)

```diff
- 
-       function kD(rr) {
-         return cX(rr, gb)
+       static selection(xx) {
+         return new wx(void 0, Xx, void 0, void 0, xx)
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14134-L14137` → after: `L15607-L15611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15607-L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15607-L15611) · [Before (L14134-L14137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14134-L14137)

```diff
-       function hD(rr) {
-         const Wr = cD(rr);
-         if (Wr) return TO(Wr) && Wr.type && cn(Wr.type) ? Wr.type : cn(Wr) ? Wr : void 0
-       }
+     function Dx(xx, Ex, Hx, Kx) {
+       let rx = Ex + 1 > Hx + 20 ? Ex - Hx - 1 : 0,
+         vx = xx.slice(rx, Ex);
+       return vx.push(Kx), vx
+     }
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14139-L14144` → after: `L15613-L15617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15613-L15617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15613-L15617) · [Before (L14139-L14144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14139-L14144)

```diff
-       function cD(rr) {
-         const Wr = bD(rr);
-         if (Wr) return KD(Wr) || function(rr) {
-           return zh(rr) && ik(rr.expression) && 64 === rr.expression.operatorToken.kind ? vz(rr.expression) : void 0
-         }(Wr) || LD(Wr) || lD(Wr) || QD(Wr) || Wr
-       }
+     function Fx(xx, Ex) {
+       return xx.length ? Ex.length ? xx.concat(Ex) : xx : Ex
+     }
+     const Xx = [],
+       qx = 200;
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14146-L14150` → after: `L15619-L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15619-L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15619-L15623) · [Before (L14146-L14150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14146-L14150)

```diff
-       function bD(rr) {
-         const Wr = GD(rr);
-         if (!Wr) return;
-         const or = Wr.parent;
-         return or && or.jsDoc && Wr === LW(or.jsDoc) ? or : void 0
+     function gx(xx, Ex) {
+       if (xx.length) {
+         let Hx = xx[xx.length - 1],
+           Kx = Hx.selectionsAfter.slice(Math.max(0, Hx.selectionsAfter.length - qx));
+         return Kx.length && Kx[Kx.length - 1].eq(Ex) ? xx : (Kx.push(Ex), Dx(xx, xx.length - 1, 1e9, Hx.setSelAfter(Kx)))
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14153-L14155` → after: `L15628-L15632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15628-L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15628-L15632) · [Before (L14153-L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14153-L14155)

```diff
-       function GD(rr) {
-         return Gg(rr.parent, ic)
-       }
+     function Vx(xx) {
+       let Ex = xx[xx.length - 1],
+         Hx = xx.slice();
+       return Hx[xx.length - 1] = Ex.setSelAfter(Ex.selectionsAfter.slice(0, Ex.selectionsAfter.length - 1)), Hx
+     }
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14157-L14162` → after: `L15634-L15662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15634-L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15634-L15662) · [Before (L14157-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14157-L14162)

```diff
-       function tD(rr) {
-         const Wr = rr.name.escapedText,
-           {
-             typeParameters: or
-           } = rr.parent.parent.parent;
-         return or && Kr(or, (rr => rr.name.escapedText === Wr))
+     function Ix(xx, Ex) {
+       if (!xx.length) return xx;
+       let Hx = xx.length,
+         Kx = Xx;
+       for (; Hx;) {
+         let rx = lx(xx[Hx - 1], Ex, Kx);
+         if (rx.changes && !rx.changes.empty || rx.effects.length) {
+           let Ex = xx.slice(0, Hx);
+           return Ex[Hx - 1] = rx, Ex
+         }
+         Ex = rx.mapped, Hx--, Kx = rx.selectionsAfter
+       }
+       return Kx.length ? [wx.selection(Kx)] : Xx
+     }
+ 
+     function lx(xx, Ex, Hx) {
+ ... (13 more added lines; see GitHub link above)
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14164-L14166` → after: `L15664-L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15664-L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15664-L15665) · [Before (L14164-L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14164-L14166)

```diff
- 
-       function eD(rr) {
-         return !!rr.typeArguments
+       isolate() {
+         return this.prevTime ? new Ux(this.done, this.undone) : this
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14168-L14207` → after: `L15667-L15680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15667-L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15667-L15680) · [Before (L14168-L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14168-L14207)

```diff
-       var ID = (rr => (rr[rr.None = 0] = "None", rr[rr.Definite = 1] = "Definite", rr[rr.Compound = 2] = "Compound", rr))(ID || {});
- 
-       function vD(rr) {
-         let Wr = rr.parent;
-         for (;;) {
-           switch (Wr.kind) {
-             case 227:
-               const or = Wr;
-               return rl(or.operatorToken.kind) && or.left === rr ? or : void 0;
-             case 225:
-             case 226:
-               const mr = Wr,
-                 xr = mr.operator;
-               return 46 === xr || 47 === xr ? mr : void 0;
-             case 250:
-             case 251:
- ... (24 more removed lines; see GitHub link above)
+       addChanges(xx, Ex, Hx, Kx, rx) {
+         let vx = this.done,
+           ox = vx[vx.length - 1];
+         return vx = ox && ox.changes && !ox.changes.empty && xx.changes && (!Hx || yx.test(Hx)) && (!ox.selectionsAfter.length && Ex - this.prevTime < Kx.newGroupDelay && Kx.joinToEvent(rx, function(xx, Ex) {
+           let Hx = [],
+             Kx = !1;
+           return xx.iterChangedRanges(((xx, Ex) => Hx.push(xx, Ex))), Ex.iterChangedRanges(((xx, Ex, rx, vx) => {
+             for (let Bx = 0; Bx < Hx.length;) {
+               let xx = Hx[Bx++],
+                 Ex = Hx[Bx++];
+               vx >= xx && rx <= Ex && (Kx = !0)
+             }
+           })), Kx
+         }(ox.changes, xx.changes)) || "input.type.compose" == Hx) ? Dx(vx, vx.length - 1, Kx.minDepth, new wx(xx.changes.compose(ox.changes), Fx(Bx.L.mapEffects(xx.effects, ox.changes), ox.effects), ox.mapped, ox.startSelection, Xx)) : Dx(vx, vx.length, Kx.minDepth, xx), new Ux(v … [truncated]
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14209-L14222` → after: `L15682-L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15682-L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15682-L15822) · [Before (L14209-L14222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14209-L14222)

```diff
- 
-       function MD(rr) {
-         const Wr = vD(rr);
-         if (!Wr) return 0;
-         switch (Wr.kind) {
-           case 227:
-             const rr = Wr.operatorToken.kind;
-             return 64 === rr || yL(rr) ? 1 : 2;
-           case 225:
-           case 226:
-             return 2;
-           case 250:
-           case 251:
-             return 1
+       addSelection(xx, Ex, Hx, Kx) {
+         let rx = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Xx;
+         return rx.length > 0 && Ex - this.prevTime < Kx && Hx == this.prevUserEvent && Hx && /^select($|\.)/.test(Hx) && (vx = rx[rx.length - 1], Bx = xx, vx.Ph.length == Bx.Ph.length && 0 === vx.Ph.filter(((xx, Ex) => xx.empty != Bx.Ph[Ex].empty)).length) ? this : new Ux(gx(this … [truncated]
+         var vx, Bx
+       }
+       addMapping(xx) {
+         return new Ux(Ix(this.done, xx), Ix(this.undone, xx), this.prevTime, this.prevUserEvent)
+       }
+       pop(xx, Ex, Hx) {
+         let Kx = 0 == xx ? this.done : this.undone;
+         if (0 == Kx.length) return null;
+         let rx = Kx[Kx.length - 1],
+           vx = rx.selectionsAfter[0] || (rx.startSelection ? rx.startSelection.map(rx.changes.invertedDesc, 1) : Ex.selection);
+         if (Hx && rx.selectionsAfter.length) return Ex.update({
+           selection: rx.selectionsAfter[rx.selectionsAfter.length - 1],
+           annotations: dx.of({
+ ... (125 more added lines; see GitHub link above)
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14226-L14235` → after: `L15834-L15849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15834-L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15834-L15849) · [Before (L14226-L14235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14226-L14235)

```diff
-       function JD(rr) {
-         return !!vD(rr)
-       }
- 
-       function qD(rr) {
-         const Wr = vD(rr);
-         return !!Wr && ml(Wr, !0) && function(rr) {
-           const Wr = PD(rr.right);
-           return 227 === Wr.kind && wG(Wr.operatorToken.kind)
-         }(Wr)
+     function KE(xx, Ex) {
+       let Hx, Kx = HE(xx),
+         {
+           state: rx
+         } = xx,
+         vx = Mx(rx.selection, (Hx => Hx.empty ? xx.moveVertically(Hx, Ex, Kx.height) : mx(Hx, Ex)));
+       if (vx.eq(rx.selection)) return !1;
+       if (Kx.selfScroll) {
+         let Ex = xx.coordsAtPos(rx.selection.main.head),
+           Bx = xx.scrollDOM.getBoundingClientRect(),
+           fx = Bx.top + Kx.marginTop,
+           cx = Bx.bottom - Kx.marginBottom;
+         Ex && Ex.top > fx && Ex.bottom < cx && (Hx = ox.h.scrollIntoView(vx.main.head, {
+           y: "start",
+           yMargin: Ex.top - fx
+         }))
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14238-L14259` → after: `L15880-L15946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15880-L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15880-L15946) · [Before (L14238-L14259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14238-L14259)

```diff
-       function HD(rr) {
-         switch (rr.kind) {
-           case 242:
-           case 244:
-           case 255:
-           case 246:
-           case 256:
-           case 270:
-           case 297:
-           case 298:
-           case 257:
-           case 249:
-           case 250:
-           case 251:
-           case 247:
-           case 248:
- ... (6 more removed lines; see GitHub link above)
+     function fE(xx, Ex) {
+       let Hx = Mx(xx.state.selection, (xx => {
+         let Hx = Ex(xx);
+         return Bx.o.range(xx.anchor, Hx.head, Hx.goalColumn, Hx.bidiLevel || void 0, Hx.assoc)
+       }));
+       return !Hx.eq(xx.state.selection) && (xx.dispatch(Jx(xx.state, Hx)), !0)
+     }
+ 
+     function cE(xx, Ex) {
+       return fE(xx, (Hx => xx.moveByChar(Hx, Ex)))
+     }
+     const TE = xx => cE(xx, !Ox(xx)),
+       pE = xx => cE(xx, Ox(xx));
+ 
+     function hE(xx, Ex) {
+       return fE(xx, (Hx => xx.moveByGroup(Hx, Ex)))
+ ... (51 more added lines; see GitHub link above)
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14261-L14262` → after: `L15948-L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15948-L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15948-L15963) · [Before (L14261-L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14261-L14262)

```diff
-       function uD(rr) {
-         return Jk(rr) || qk(rr) || Tn(rr) || Gh(rr) || PO(rr)
+     function tE(xx, Ex) {
+       let {
+         state: Hx
+       } = xx, Kx = Hx.selection, rx = Hx.selection.Ph.slice();
+       for (let vx of Hx.selection.Ph) {
+         let Kx = Hx.doc.lineAt(vx.head);
+         if (Ex ? Kx.to < xx.state.doc.length : Kx.from > 0)
+           for (let Hx = vx;;) {
+             let vx = xx.moveVertically(Hx, Ex);
+             if (vx.head < Kx.from || vx.head > Kx.to) {
+               rx.some((xx => xx.head == vx.head)) || rx.push(vx);
+               break
+             }
+             if (vx.head == Hx.head) break;
+             Hx = vx
+           }
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14265-L14266` → after: `L15968-L16018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R15968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L15968-L16018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L15968-L16018) · [Before (L14265-L14266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14265-L14266)

```diff
-       function TD(rr, Wr) {
-         for (; rr && rr.kind === Wr;) rr = rr.parent;
+     function AE(xx, Ex) {
+       if (xx.state.readOnly) return !1;
+       let Hx = "delete.selection",
+         {
+           state: Kx
+         } = xx,
+         rx = Kx.changeByRange((Kx => {
+           let {
+             from: rx,
+             to: vx
+           } = Kx;
+           if (rx == vx) {
+             let Bx = Ex(Kx);
+             Bx < rx ? (Hx = "delete.backward", Bx = bE(xx, Bx, !1)) : Bx > rx && (Hx = "delete.forward", Bx = bE(xx, Bx, !0)), rx = Math.min(rx, Bx), vx = Math.max(vx, Bx)
+           } else rx = bE(xx, rx, !1), vx = bE(xx, vx, !0);
+           return rx == vx ? {
+ ... (35 more added lines; see GitHub link above)
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14268-L14285` → after: `L16020-L16040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16020-L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16020-L16040) · [Before (L14268-L14285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14268-L14285)

```diff
-       }
- 
-       function YD(rr) {
-         return TD(rr, 197)
-       }
- 
-       function sD(rr) {
-         return TD(rr, 218)
-       }
- 
-       function yD(rr) {
-         let Wr;
-         for (; rr && 197 === rr.kind;) Wr = rr, rr = rr.parent;
-         return [Wr, rr]
-       }
- 
- ... (2 more removed lines; see GitHub link above)
+       })),
+       nE = xx => QE(xx, !1, !0),
+       wE = xx => QE(xx, !0, !1),
+       DE = (xx, Ex) => AE(xx, (Hx => {
+         let Kx = Hx.head,
+           {
+             state: rx
+           } = xx,
+           vx = rx.doc.lineAt(Kx),
+           ox = rx.charCategorizer(Kx);
+         for (let xx = null;;) {
+           if (Kx == (Ex ? vx.to : vx.from)) {
+             Kx == Hx.head && vx.number != (Ex ? rx.doc.lines : 1) && (Kx += Ex ? 1 : -1);
+             break
+           }
+           let fx = (0, Bx.ib)(vx.text, Kx - vx.from, Ex) + vx.from,
+ ... (5 more added lines; see GitHub link above)
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14289-L14294` → after: `L16064-L16168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16064-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16064-L16168) · [Before (L14289-L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14289-L14294)

```diff
-       function PD(rr, Wr) {
-         return mG(rr, Wr ? -2147483647 : 1)
-       }
- 
-       function jD(rr) {
-         return (212 === rr.kind || 213 === rr.kind) && ((rr = sD(rr.parent)) && 221 === rr.kind)
+     function qE(xx, Ex, Hx) {
+       if (xx.readOnly) return !1;
+       let Kx = [],
+         rx = [];
+       for (let vx of XE(xx)) {
+         if (Hx ? vx.to == xx.doc.length : 0 == vx.from) continue;
+         let Ex = xx.doc.lineAt(Hx ? vx.to + 1 : vx.from - 1),
+           ox = Ex.length + 1;
+         if (Hx) {
+           Kx.push({
+             from: vx.to,
+             to: Ex.to
+           }, {
+             from: vx.from,
+             insert: Ex.text + xx.lineBreak
+           });
+ ... (89 more added lines; see GitHub link above)
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14297-L14300` → after: `L16172-L16178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16172-L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16172-L16178) · [Before (L14297-L14300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14297-L14300)

```diff
-       function rp(rr, Wr) {
-         for (; rr;) {
-           if (rr === Wr) return !0;
-           rr = rr.parent
+     function lE(xx, Ex) {
+       let Hx = -1;
+       return xx.changeByRange((Kx => {
+         let rx = [];
+         for (let Bx = Kx.from; Bx <= Kx.to;) {
+           let vx = xx.doc.lineAt(Bx);
+           vx.number > Hx && (Kx.empty || Kx.to > vx.from) && (Ex(vx, rx, Kx), Hx = vx.number), Bx = vx.to + 1
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14302-L14323` → after: `L16180-L16322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16180-L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16180-L16322) · [Before (L14302-L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14302-L14323)

```diff
-         return !1
-       }
- 
-       function Wp(rr) {
-         return !cc(rr) && !WS(rr) && HS(rr.parent) && rr.parent.name === rr
-       }
- 
-       function op(rr) {
-         const Wr = rr.parent;
-         switch (rr.kind) {
-           case 11:
-           case 15:
-           case 9:
-             if (JO(Wr)) return Wr.parent;
-           case 80:
-             if (HS(Wr)) return Wr.name === rr ? Wr : void 0;
- ... (6 more removed lines; see GitHub link above)
+         let vx = xx.changes(rx);
+         return {
+           changes: rx,
+           range: Bx.o.range(vx.mapPos(Kx.anchor, 1), vx.mapPos(Kx.head, 1))
+         }
+       }))
+     }
+     const yE = xx => {
+         let {
+           state: Ex,
+           dispatch: Hx
+         } = xx;
+         return !Ex.readOnly && (Hx(Ex.update(lE(Ex, ((xx, Hx) => {
+           Hx.push({
+             from: xx.from,
+             insert: Ex.facet(fx.bb)
+ ... (127 more added lines; see GitHub link above)
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14325-L14328` → after: `L16324-L16395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16324-L16395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16324-L16395) · [Before (L14325-L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14325-L14328)

```diff
-           case 81:
-             return HS(Wr) && Wr.name === rr ? Wr : void 0;
-           default:
-             return
+             return xx
+           }));
+           return !Kx.eq(Ex.selection) && (Hx(Jx(Ex, Kx)), !0)
+         },
+         preventDefault: !0
+       }, {
+         key: "Mod-[",
+         run: UE
+       }, {
+         key: "Mod-]",
+         run: yE
+       }, {
+         key: "Mod-Alt-\\",
+         run: xx => {
+           let {
+             state: Ex,
+ ... (56 more added lines; see GitHub link above)
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14330-L14359` → after: `L16397-L16404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16397-L16404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16397-L16404) · [Before (L14330-L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14330-L14359)

```diff
-       }
- 
-       function mp(rr) {
-         return fp(rr) && 168 === rr.parent.kind && HS(rr.parent.parent)
-       }
- 
-       function xp(rr) {
-         const Wr = rr.parent;
-         switch (Wr.kind) {
-           case 173:
-           case 172:
-           case 175:
-           case 174:
-           case 178:
-           case 179:
-           case 307:
- ... (14 more removed lines; see GitHub link above)
+       }, {
+         key: "Shift-Mod-\\",
+         run: xx => {
+           let {
+             state: Ex,
+             dispatch: Hx
+           } = xx;
+           return oE(Ex, Hx, !1)
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14361-L14378` → after: `L16406-L16847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16406-L16847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16406-L16847) · [Before (L14361-L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14361-L14378)

```diff
-         return !1
-       }
- 
-       function Vp(rr) {
-         switch (rr.parent.kind) {
-           case 274:
-           case 277:
-           case 275:
-           case 282:
-           case 278:
-           case 272:
-           case 281:
-             return rr.parent;
-           case 167:
-             do {
-               rr = rr.parent
- ... (2 more removed lines; see GitHub link above)
+       }, {
+         key: "Mod-/",
+         run: xx => {
+           let {
+             state: Ex
+           } = xx, Hx = Ex.doc.lineAt(Ex.selection.main.from), Kx = Zx(xx.state, Hx.from);
+           return Kx.line ? px(xx) : !!Kx.block && Px(xx)
+         }
+       }, {
+         key: "Alt-A",
+         run: hx
+       }, {
+         key: "Ctrl-m",
+         mac: "Shift-Alt-m",
+         run: xx => (xx.setTabFocusMode(), !0)
+       }].concat([{
+ ... (426 more added lines; see GitHub link above)
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14381-L14383` → after: `L16850-L16851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16850-L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16850-L16851) · [Before (L14381-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14381-L14383)

```diff
- 
-       function Zp(rr) {
-         return Zl(rr) || oh(rr)
+       cancel() {
+         this.isCancelled = !0, this.callbacks.length = 0
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14385-L14387` → after: `L16853-L16854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16853-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16853-L16854) · [Before (L14385-L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14385-L14387)

```diff
- 
-       function dp(rr) {
-         return Zp(Rp(rr))
+       reset() {
+         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14389-L14391` → after: `L16856-L16857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16856-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16856-L16857) · [Before (L14389-L14391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14389-L14391)

```diff
- 
-       function Rp(rr) {
-         return xc(rr) ? rr.expression : rr.right
+       get isDone() {
+         return this.isCancelled || this.isTimeExhausted
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14393-L14395` → after: `L16859-L16862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16859-L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16859-L16862) · [Before (L14393-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14393-L14395)

```diff
- 
-       function gp(rr) {
-         return 305 === rr.kind ? rr.name : 304 === rr.kind ? rr.initializer : rr.parent.right
+     }
+     class jH {
+       constructor() {
+         this.interval = null, this.latches = new Set
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14397-L14404` → after: `L16864-L16865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16864-L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16864-L16865) · [Before (L14397-L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14397-L14404)

```diff
- 
-       function Xp(rr) {
-         const Wr = np(rr);
-         if (Wr && Dz(rr)) {
-           const Wr = RX(rr);
-           if (Wr) return Wr.class
-         }
-         return Wr
+       add(xx) {
+         this.latches.add(xx), this.start()
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14406-L14409` → after: `L16867-L16868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R16867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L16867-L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L16867-L16868) · [Before (L14406-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14406-L14409)

```diff
- 
-       function np(rr) {
-         const Wr = Np(rr.heritageClauses, 96);
-         return Wr && Wr.types.length > 0 ? Wr.types[0] : void 0
+       remove(xx) {
+         this.latches.delete(xx), 0 === this.latches.size && this.stop()
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14412-L14416` → after: `L17156-L17157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R17156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L17156-L17157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L17156-L17157) · [Before (L14412-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14412-L14416)

```diff
-       function Sp(rr) {
-         if (Dz(rr)) return gX(rr).map((rr => rr.class));
-         {
-           const Wr = Np(rr.heritageClauses, 119);
-           return null == Wr ? void 0 : Wr.types
+         function Kx(xx) {
+           return /^@/.test(xx) ? [xx] : xx.split(/,\s*/)
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14420-L14853` → after: `L17160-L17199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R17160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L17160-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L17160-L17199) · [Before (L14420-L14853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14420-L14853)

```diff
-       function Ep(rr) {
-         return eh(rr) ? Bp(rr) || gr : Jn(rr) && yr(Sm(Xp(rr)), Sp(rr)) || gr
-       }
- 
-       function Bp(rr) {
-         const Wr = Np(rr.heritageClauses, 96);
-         return Wr ? Wr.types : void 0
-       }
- 
-       function Np(rr, Wr) {
-         if (rr)
-           for (const or of rr)
-             if (or.token === Wr) return or
-       }
- 
-       function Up(rr, Wr) {
- ... (418 more removed lines; see GitHub link above)
+         function rx(xx, Ex, vx, Bx) {
+           let ox = [],
+             fx = /^@(\w+)\b/.exec(xx[0]),
+             cx = fx && "keyframes" == fx[1];
+           if (fx && null == Ex) return vx.push(xx[0] + ";");
+           for (let Hx in Ex) {
+             let Bx = Ex[Hx];
+             if (/&/.test(Hx)) rx(Hx.split(/,\s*/).map((Ex => xx.map((xx => Ex.replace(/&/, xx))))).reduce(((xx, Ex) => xx.concat(Ex))), Bx, vx);
+             else if (Bx && "object" == typeof Bx) {
+               if (!fx) throw new RangeError("The value of a property (" + Hx + ") should be a primitive value.");
+               rx(Kx(Hx), Bx, ox, cx)
+             } else null != Bx && ox.push(Hx.replace(/_.*/, "").replace(/[A-Z]/g, (xx => "-" + xx.toLowerCase())) + ": " + Bx + ";")
+           }(ox.length || cx) && vx.push((!Hx || fx || Bx ? xx : xx.map(Hx)).join(", ") + " {" + ox.join(" ") + "}")
+         }
+         for (let vx in xx) rx(Kx(vx), xx[vx], this.rules)
+       }
+ ... (24 more added lines; see GitHub link above)
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14855-L14883` → after: `L17201-L17213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R17201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L17201-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L17201-L17213) · [Before (L14855-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14855-L14883)

```diff
- 
-       function VK() {
-         let rr = [];
-         const Wr = [],
-           or = new Map;
-         let mr = !1;
-         return {
-           add: function(xr) {
-             let Vr;
-             xr.file ? (Vr = or.get(xr.file.fileName), Vr || (Vr = [], or.set(xr.file.fileName, Vr), oW(Wr, xr.file.fileName, ho))) : (mr && (mr = !1, rr = rr.slice()), Vr = rr);
-             oW(Vr, xr, dF, XF)
-           },
-           lookup: function(Wr) {
-             let mr;
-             mr = Wr.file ? or.get(Wr.file.fileName) : rr;
-             if (!mr) return;
- ... (13 more removed lines; see GitHub link above)
+       mount(xx, Ex) {
+         let Hx = this.sheet,
+           Kx = 0,
+           rx = 0;
+         for (let vx = 0; vx < xx.length; vx++) {
+           let Ex = xx[vx],
+             Bx = this.modules.indexOf(Ex);
+           if (Bx < rx && Bx > -1 && (this.modules.splice(Bx, 1), rx--, Bx = -1), -1 == Bx) {
+             if (this.modules.splice(rx++, 0, Ex), Hx)
+               for (let xx = 0; xx < Ex.rules.length; xx++) Hx.insertRule(Ex.rules[xx], Kx++)
+           } else {
+             for (; rx < Bx;) Kx += this.modules[rx++].rules.length;
+             Kx += Ex.rules.length, rx++
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14886-L15035` → after: `L17216-L17222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R17216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L17216-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L17216-L17222) · [Before (L14886-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L14886-L15035)

```diff
-       }
-       var ZK = /\$\{/g;
- 
-       function dK(rr) {
-         return rr.replace(ZK, "\\${")
-       }
- 
-       function RK(rr) {
-         return !!(2048 & (rr.templateFlags || 0))
-       }
- 
-       function gK(rr) {
-         return rr && !!(nO(rr) ? RK(rr) : RK(rr.head) || Yr(rr.templateSpans, (rr => RK(rr.literal))))
-       }
-       var XK = /[\\"\u0000-\u001f\u2028\u2029\u0085]/g,
-         nK = /[\\'\u0000-\u001f\u2028\u2029\u0085]/g,
- ... (134 more removed lines; see GitHub link above)
+         if (Hx) Ex.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Ex.adoptedStyleSheets = [this.sheet, ...Ex.adoptedStyleSheets]);
+         else {
+           let xx = "";
+           for (let Ex = 0; Ex < this.modules.length; Ex++) xx += this.modules[Ex].getRules() + "\n";
+           this.styleTag.textContent = xx;
+           let Hx = Ex.head || Ex;
+           this.styleTag.parentNode != Hx && Hx.insertBefore(this.styleTag, Hx.firstChild)
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L15038-L15089` → after: `L17225-L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R17225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L17225-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L17225-L17226) · [Before (L15038-L15089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L15038-L15089)

```diff
- 
-       function OK(rr) {
-         let Wr = !1;
- 
-         function or() {
-           Wr && (rr.writeTrailingSemicolon(";"), Wr = !1)
-         }
-         return {
-           ...rr,
-           writeTrailingSemicolon() {
-             Wr = !0
-           },
-           writeLiteral(Wr) {
-             or(), rr.writeLiteral(Wr)
-           },
-           writeStringLiteral(Wr) {
- ... (36 more removed lines; see GitHub link above)
+       setNonce(xx) {
+         this.styleTag && this.styleTag.getAttribute("nonce") != xx && this.styleTag.setAttribute("nonce", xx)
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L15091-L125586` → after: `L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R17228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L17228) · [Before (L15091-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L15091-L125586)

```diff
- 
-       function kK(rr) {
-         return !!rr.useCaseSensitiveFileNames && rr.useCaseSensitiveFileNames()
-       }
- 
-       function hK(rr) {
-         return rm(kK(rr))
-       }
- 
-       function cK(rr, Wr, or) {
-         return Wr.moduleName || tK(rr, Wr.fileName, or && or.fileName)
-       }
- 
-       function bK(rr, Wr) {
-         return rr.getCanonicalFileName(md(Wr, rr.getCurrentDirectory()))
-       }
- ... (110480 more removed lines; see GitHub link above)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/328.js#L4)

```diff
-   53611: (rr, Wr, or) => {
+   53421: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L6` → after: `L6-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/328.js#L6-L28) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/328.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => gr
+       d: () => dE,
+       h: () => Xx,
+       ChangeSet: () => qx,
+       k: () => DE,
+       o: () => Mx,
+       p: () => gE,
+       s: () => mx,
+       v: () => Fx,
+       w: () => rE,
+       D: () => ME,
+       A: () => JE,
+       H: () => IE,
+       L: () => aE,
+       P: () => Cx,
+       R: () => jx,
+       V: () => RE,
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L8-L11` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/328.js#L30-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/328.js#L8-L11)

```diff
-     var mr = or(3945),
-       xr = or(40667),
-       Vr = or(53320),
-       Zr = or.n(Vr);
+     let Kx = [],
+       rx = [];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L14-L22` → after: `L34-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L34-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/328.js#L34-L55) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/328.js#L14-L22)

```diff
-       return Zr().isImportDeclaration(rr) && Zr().isStringLiteral(rr.moduleSpecifier) && function(rr) {
-         const Wr = rr.importClause;
-         if (!Wr) return !0;
-         if (Wr.isTypeOnly) return !1;
-         const or = Wr.namedBindings;
-         return !(or && !Zr().isNamespaceImport(or)) || !!Wr.name || or.elements.some((rr => !rr.isTypeOnly))
-       }(rr) || Zr().isExportDeclaration(rr) && rr.moduleSpecifier && Zr().isStringLiteral(rr.moduleSpecifier) && function(rr) {
-         return !rr.isTypeOnly && (!rr.exportClause || !Zr().isNamedExports(rr.exportClause) || 0 === rr.exportClause.elements.length || rr.exportClause.elements.some((rr => !rr.isTypeOnly)))
-       }(rr) ? rr.moduleSpecifier.text : Zr().isImportEqualsDeclaration(rr) && !rr.isTypeOnly && Zr().isExternalModuleReference(rr.moduleReference) && rr.moduleReference.expression && Zr().isStringLiteral(rr.moduleReference.expression) ? rr.moduleReference.expression.text : Zr().i … [truncated]
+       if (xx < 768) return !1;
+       for (let Ex = 0, Hx = Kx.length;;) {
+         let vx = Ex + Hx >> 1;
+         if (xx < Kx[vx]) Hx = vx;
+         else {
+           if (!(xx >= rx[vx])) return !0;
+           Ex = vx + 1
+         }
+         if (Ex == Hx) return !1
+       }
+     }
+ 
+     function Bx(xx) {
+       return xx >= 127462 && xx <= 127487
+     }(() => {
+       let xx = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L26-L31` → after: `L59-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L59-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/328.js#L59-L199) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/328.js#L26-L31)

```diff
-       if (!Wr.startsWith("./") && !Wr.startsWith("../")) return;
-       const xr = ((rr.includes("/") ? rr.slice(0, rr.lastIndexOf("/") + 1) : "") + Wr).split("/"),
-         Vr = [];
-       for (const mr of xr)
-         if ("" !== mr && "." !== mr)
-           if (".." !== mr) Vr.push(mr);
+       if (Ex == xx.length) return Ex;
+       Ex && hx(xx.charCodeAt(Ex)) && Px(xx.charCodeAt(Ex - 1)) && Ex--;
+       let Kx = px(xx, Ex);
+       for (Ex += Zx(Kx); Ex < xx.length;) {
+         let rx = px(xx, Ex);
+         if (Kx == ox || rx == ox || Hx && vx(rx)) Ex += Zx(rx), Kx = rx;
+         else {
+           if (!Bx(rx)) break;
+           {
+             let Hx = 0,
+               Kx = Ex - 2;
+             for (; Kx >= 0 && Bx(px(xx, Kx));) Hx++, Kx -= 2;
+             if (Hx % 2 == 0) break;
+             Ex += 2
+           }
+         }
+ ... (125 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L33-L37` → after: `L201-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L201-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/328.js#L201-L456) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/328.js#L33-L37)

```diff
-             if (0 === Vr.length) return;
-             Vr.pop()
-           } const Zr = Vr.join("/");
-       for (const dr of [Zr, `${Zr}.ts`, `${Zr}.js`])
-         if (dr in or && !(0, mr.m)(dr)) return dr
+             let xx = Ex.length >> 1;
+             Hx.push(new Yx(Ex.slice(0, xx)), new Yx(Ex.slice(xx)))
+           }
+         } else Hx.push(rx)
+       }
+       replace(xx, Ex, Hx) {
+         if (!(Hx instanceof Yx)) return super.replace(xx, Ex, Hx);
+         [xx, Ex] = Ax(this, xx, Ex);
+         let Kx = dx(this.text, dx(Hx.text, Gx(this.text, 0, xx)), Ex),
+           rx = this.length + Hx.length - (Ex - xx);
+         return Kx.length <= 32 ? new Yx(Kx, rx) : Sx.from(Yx.split(Kx, []), rx)
+       }
+       sliceString(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
+           Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
+         [xx, Ex] = Ax(this, xx, Ex);
+ ... (240 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L41-L57` → after: `L460-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L460-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/328.js#L460-L689) · [Before (L41-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/328.js#L41-L57)

```diff
-       const Wr = new Set,
-         or = (0, xr.c)(rr);
-       if (!or) return [];
-       const mr = [or],
-         Vr = new Set;
-       for (; mr.length > 0;) {
-         const or = mr.pop();
-         if (!or || Vr.has(or)) continue;
-         Vr.add(or);
-         const gr = Zr().createSourceFile(or, rr[or], Zr().ScriptTarget.Latest, !1),
-           Xr = gr => {
-             const nr = dr(gr),
-               Sr = nr ? (0, xr.u)(nr) : null;
-             if (Sr) Wr.add(Sr);
-             else if (nr) {
-               const Wr = Rr(or, nr, rr);
- ... (1 more removed lines; see GitHub link above)
+       return xx <= 65535 ? String.fromCharCode(xx) : (xx -= 65536, String.fromCharCode(55296 + (xx >> 10), 56320 + (1023 & xx)))
+     }
+ 
+     function wx(xx) {
+       return xx < 65536 ? 1 : 2
+     }
+     const Dx = /\r\n?|\n/;
+     var Fx = function(xx) {
+       return xx[xx.Simple = 0] = "Simple", xx[xx.TrackDel = 1] = "TrackDel", xx[xx.TrackBefore = 2] = "TrackBefore", xx[xx.TrackAfter = 3] = "TrackAfter", xx
+     }(Fx || (Fx = {}));
+     class Xx {
+       constructor(xx) {
+         this.sections = xx
+       }
+       get length() {
+         let xx = 0;
+ ... (214 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L59-L61` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/328.js#L691-L693) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/328.js#L59-L61)

```diff
-             Zr().forEachChild(gr, Xr)
-           };
-         Xr(gr)
+           }
+         }
+         return new qx(Ex, Hx)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L63` → after: `L695-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L695-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/328.js#L695-L704) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/328.js#L63)

```diff
-       return [...Wr].sort()
+       static createSet(xx, Ex) {
+         return new qx(xx, Ex)
+       }
+     }
+ 
+     function gx(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == Ex && Hx <= 0) return;
+       let rx = xx.length - 2;
+       rx >= 0 && Hx <= 0 && Hx == xx[rx + 1] ? xx[rx] += Ex : rx >= 0 && 0 == Ex && 0 == xx[rx] ? xx[rx + 1] += Hx : Kx ? (xx[rx] += Ex, xx[rx + 1] += Hx) : xx.push(Ex, Hx)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L65-L66` → after: `L706-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L706-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/328.js#L706-L1134) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/328.js#L65-L66)

```diff
-   },
-   53363: rr => {
+ 
+     function Vx(xx, Ex, Hx) {
+       if (0 == Hx.length) return;
+       let Kx = Ex.length - 2 >> 1;
+       if (Kx < xx.length) xx[xx.length - 1] = xx[xx.length - 1].append(Hx);
+       else {
+         for (; xx.length < Kx;) xx.push(jx.empty);
+         xx.push(Hx)
+       }
+     }
+ 
+     function Ix(xx, Ex, Hx) {
+       let Kx = xx.inserted;
+       for (let rx = 0, vx = 0, Bx = 0; Bx < xx.sections.length;) {
+         let ox = xx.sections[Bx++],
+           fx = xx.sections[Bx++];
+ ... (413 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L68-L79` → after: `L1136-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1136-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/328.js#L1136-L2147) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/328.js#L68-L79)

```diff
-       var Wr = new Error("Cannot find module '" + rr + "'");
-       throw Wr.code = "MODULE_NOT_FOUND", Wr
-     }
-     Wr.keys = () => [], Wr.resolve = Wr, Wr.id = 53363, rr.exports = Wr
-   },
-   53351: () => {},
-   53336: () => {},
-   53366: () => {},
-   53348: () => {},
-   53343: () => {},
-   53328: () => {},
-   53355: () => {}
+       return Ex => new vE(Ex, xx)
+     }
+     const rE = {
+       highest: KE(0),
+       high: KE(HE),
+       default: KE(EE),
+       low: KE(xE),
+       lowest: KE(sx)
+     };
+     class vE {
+       constructor(xx, Ex) {
+         this.inner = xx, this.prec = Ex
+       }
+     }
+     class BE {
+       of(xx) {
+ ... (996 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/329.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L19)

```diff
-   53389: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       default: () => lr
-     });
-     var mr = or(68),
-       xr = or(6925),
-       Vr = or(2016),
-       Zr = or(1247),
-       dr = or.n(Zr),
-       Rr = or(1733),
-       gr = or(1329),
-       Xr = or(6901),
-       nr = or(6916),
-       Sr = or(6920),
-       Er = or(1425);
- 
+   53509: xx => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L21` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/329.js#L6-L7) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/329.js#L21)

```diff
-       return rr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+       var Ex = new Error("Cannot find module '" + xx + "'");
+       throw Ex.code = "MODULE_NOT_FOUND", Ex
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L23` → after: `L9-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/329.js#L9-L35) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/329.js#L23)

```diff
-     Xr.c.registerLanguage("javascript", nr.b), Xr.c.registerLanguage("typescript", Sr.c);
+     Ex.keys = () => [], Ex.resolve = Ex, Ex.id = 53509, xx.exports = Ex
+   },
+   53575: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Kx,
+       f: () => rx
+     });
+     const Kx = "Sends one question to the AI",
+       rx = {
+         title: Kx,
+         "data-asks-ai": !0
+       }
+   },
+   53482: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Kx
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L25-L28` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/329.js#L37-L41) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/329.js#L25-L28)

```diff
-     function Nr(rr, Wr) {
-       const or = Br(rr).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${Wr}" title="${or}" aria-label="${or}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
-     }
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L30-L46` → after: `L43-L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L43-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/329.js#L43-L4337) · [Before (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/329.js#L30-L46)

```diff
-     function Ur(rr, Wr) {
-       const or = [],
-         mr = rr.toLowerCase(),
-         xr = Wr.toLowerCase();
-       let Vr = 0;
-       for (; Vr < rr.length;) {
-         const Zr = mr.indexOf(xr, Vr);
-         if (-1 === Zr) {
-           or.push(rr.slice(Vr));
-           break
-         }
-         Zr > Vr && or.push(rr.slice(Vr, Zr)), or.push((0, Er.jsx)("mark", {
-           className: "DocsHighlight",
-           children: rr.slice(Zr, Zr + Wr.length)
-         }, Zr)), Vr = Zr + Wr.length
-       }
- ... (1 more removed lines; see GitHub link above)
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
+ ... (4279 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L48-L424` → after: `L4339-L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4339-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/329.js#L4339-L4348) · [Before (L48-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/329.js#L48-L424)

```diff
-     var zr = or(1644),
-       Dr = or(1618),
-       pr = or(40720),
-       Kr = or(40722);
-     const Lr = {
-         clientOptions: {
-           tabStep: "docsClientOptionsTab",
-           tabText: "codeEditor:tutorialClientOptionsTab",
-           pageStep: "docsClientOptions",
-           pageText: "codeEditor:tutorialClientOptions"
-         },
-         apiReference: {
-           tabStep: "docsApiReferenceTab",
-           tabText: "codeEditor:tutorialApiReferenceTab",
-           pageStep: "docsApiReference",
-           pageText: "codeEditor:tutorialApiReference"
- ... (361 more removed lines; see GitHub link above)
+     Ex.keys = () => [], Ex.resolve = Ex, Ex.id = 53561, xx.exports = Ex
+   },
+   53504: () => {},
+   53548: () => {},
+   53534: () => {},
+   53569: () => {},
+   53545: () => {},
+   53541: () => {},
+   53525: () => {},
+   53556: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L6)

```diff
-   53598: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       openSeasonPassRewardsCreditedPopup: () => Zr
+   53494: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Kx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L8-L37` → after: `L8-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L8-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/330.js#L8-L7378) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/330.js#L8-L37)

```diff
-     var mr = or(1604),
-       xr = or(1613),
-       Vr = or(1425);
- 
-     function Zr(rr) {
-       mr.NotificationProvider.showCustomPopup({
-         body: Wr => (0, Vr.jsx)(xr.j, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: Wr
-           },
-           children: (0, Vr.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
- ... (14 more removed lines; see GitHub link above)
+     const Kx = String.raw`interface Map<K, V> {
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
+ ... (7355 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/331.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/331.js#L4)

```diff
-   53613: (rr, Wr, or) => {
+   53501: (xx, Ex, Hx) => {
+     function Kx() {
+       return Kx = Object.assign ? Object.assign.bind() : function(xx) {
+         for (var Ex = 1; Ex < arguments.length; Ex++) {
+           var Hx = arguments[Ex];
+           for (var Kx in Hx)({}).hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
+         }
+         return xx
+       }, Kx.apply(null, arguments)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/331.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/331.js#L6)

```diff
-       ensureLocalBloxdTypes: () => zr
+       b: () => hx,
+       e: () => ox
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L8-L17` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L18-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/331.js#L18-L117) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/331.js#L8-L17)

```diff
-     var mr = or(6953),
-       xr = or(53298),
-       Vr = or(53296),
-       Zr = or(40653),
-       dr = or(40667),
-       Rr = or(40681);
-     const gr = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var rx = !1;
+     try {
+       rx = "undefined" !== typeof localStorage
+     } catch (Zx) {}
+     var vx = "undefined" !== typeof process,
+       Bx = rx && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || vx && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(xx) {
+         return ""
+       };
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L20-L21` → after: `L120-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L120-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/331.js#L120-L148) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/331.js#L20-L21)

```diff
-       return rr.replace(/^\//, "")
-     }
+       throw new Error("Method '" + xx + "' is not implemented.")
+     }
+ 
+     function cx(xx, Ex) {
+       return function() {
+         for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
+         var vx = Ex.apply(void 0, Kx),
+           ox = "string" === typeof vx ? vx.slice(0, 80) + "..." : vx;
+         return Bx.apply(void 0, ["> " + xx].concat(Kx)), Bx("< " + ox), vx
+       }
+     }
+     var Tx = function(xx) {
+         return Kx({}, xx.getDefaultCompilerOptions(), {
+           jsx: xx.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L24-L107` → after: `L151-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L151-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/331.js#L151-L229) · [Before (L24-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/331.js#L24-L107)

```diff
-       return Xr((0, dr.x)(rr.name, "")).replace(/\/$/, "")
-     }
- 
-     function Sr(rr) {
-       return rr.typesVfsPath.slice(rr.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function Er(rr) {
-       return JSON.stringify({
-         name: rr.specifier,
-         types: Sr(rr)
-       }, null, "\t") + "\n"
-     }
-     async function Br(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const or = [];
- ... (68 more removed lines; see GitHub link above)
+       return {
+         args: [],
+         createDirectory: function() {
+           return fx("createDirectory")
+         },
+         directoryExists: cx("directoryExists", (function(Ex) {
+           return Array.from(xx.keys()).some((function(xx) {
+             return xx.startsWith(Ex)
+           }))
+         })),
+         exit: function() {
+           return fx("exit")
+         },
+         fileExists: cx("fileExists", (function(Ex) {
+           return xx.has(Ex) || xx.has(px(Ex))
+         })),
+ ... (63 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L61` → after: `L4-L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L2269) · [Before (L4-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L61)

```diff
-   53788: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => gr
-     });
-     var mr = or(41374),
-       xr = or(41396),
-       Vr = or(41368),
-       Zr = or(41379),
-       dr = or(41457);
-     class Rr {
-       constructor(rr, Wr, or, mr) {
-         this.name = rr, this.worldAxisForNormal = Wr, this.worldAxisForFileX = or, this.worldAxisForFileY = mr
-       }
-     }
-     class gr {
-       static _NearestPow2Floor(rr) {
- ... (42 more removed lines; see GitHub link above)
+   53517: (xx, Ex, Hx) => {
+     var Kx = "/index.js",
+       rx = {};
+     (xx => {
+       var Ex = Object.defineProperty,
+         rx = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (xx, Hx) => {
+           for (var Kx in Hx) Ex(xx, Kx, {
+             get: Hx[Kx],
+             enumerable: !0
+           })
+         }),
+         vx = {};
+       rx(vx, {
+         ANONYMOUS: () => i2,
+         AccessFlags: () => Bv,
+         AssertionLevel: () => GH,
+ ... (2250 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L63-L64` → after: `L2271-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2271-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2271-L2277) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L63-L64)

```diff
-       static _AreaElement(rr, Wr) {
-         return Math.atan2(rr * Wr, Math.sqrt(rr * rr + Wr * Wr + 1))
+ 
+       function hx(xx, Ex) {
+         if (void 0 !== xx)
+           for (let Hx = 0; Hx < xx.length; Hx++) {
+             const Kx = Ex(xx[Hx], Hx);
+             if (Kx) return Kx
+           }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L66-L84` → after: `L2279-L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2279-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2279-L2284) · [Before (L66-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L66-L84)

```diff
-       static _DownsampleFace(rr, Wr, or, mr) {
-         const xr = rr instanceof Float32Array ? rr : Float32Array.from(rr),
-           Vr = or * or * mr,
-           Zr = new Float32Array(Vr),
-           dr = Wr / or,
-           Rr = 1 / (dr * dr);
-         for (let Xr = 0; Xr < or; Xr++) {
-           const rr = Math.floor(Xr * dr),
-             Vr = Math.floor((Xr + 1) * dr);
-           for (let gr = 0; gr < or; gr++) {
-             const nr = Math.floor(gr * dr),
-               Sr = Math.floor((gr + 1) * dr),
-               Er = (Xr * or + gr) * mr;
-             for (let or = 0; or < mr; or++) {
-               let dr = 0;
-               for (let Zr = rr; Zr < Vr; Zr++)
- ... (3 more removed lines; see GitHub link above)
+ 
+       function Px(xx, Ex) {
+         if (void 0 !== xx)
+           for (let Hx = xx.length - 1; Hx >= 0; Hx--) {
+             const Kx = Ex(xx[Hx], Hx);
+             if (Kx) return Kx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L92-L103` → after: `L2287-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2287-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2287-L2292) · [Before (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L92-L103)

```diff
-       static ConvertCubeMapToSphericalPolynomial(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const or = Wr > 0 ? this._NearestPow2Floor(Wr) : 0;
-         if (or > 0 && rr.size > or) {
-           const Wr = 5 === rr.format ? 4 : 3,
-             mr = ["right", "left", "up", "down", "front", "back"],
-             xr = {};
-           for (const Vr of mr) xr[Vr] = this._DownsampleFace(rr[Vr], rr.size, or, Wr);
-           rr = {
-             ...rr,
-             ...xr,
-             size: or
+ 
+       function Zx(xx, Ex) {
+         if (void 0 !== xx)
+           for (let Hx = 0; Hx < xx.length; Hx++) {
+             const Kx = Ex(xx[Hx], Hx);
+             if (void 0 !== Kx) return Kx
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L106-L201` → after: `L2301-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2301-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2301-L2307) · [Before (L106-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L106-L201)

```diff
-         const mr = new Vr.c;
-         let Rr = 0;
-         const gr = 2 / rr.size,
-           Xr = gr,
-           nr = .5 * gr,
-           Sr = nr - 1;
-         for (let Vr = 0; Vr < 6; Vr++) {
-           const Wr = this._FileFaces[Vr],
-             or = rr[Wr.name];
-           let Er = Sr;
-           const Br = 5 === rr.format ? 4 : 3;
-           for (let Vr = 0; Vr < rr.size; Vr++) {
-             let Nr = Sr;
-             for (let Xr = 0; Xr < rr.size; Xr++) {
-               const Sr = Wr.worldAxisForFileX.scale(Nr).add(Wr.worldAxisForFileY.scale(Er)).add(Wr.worldAxisForNormal);
-               Sr.normalize();
- ... (80 more removed lines; see GitHub link above)
+       }
+ 
+       function Yx(xx, Ex, Hx) {
+         let Kx = Hx;
+         if (xx) {
+           let Hx = 0;
+           for (const rx of xx) Kx = Ex(Kx, rx, Hx), Hx++
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L204-L206` → after: `L2348-L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2348-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2348-L2377) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L204-L206)

```diff
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
-         const dr = new Float32Array(mr),
-           Rr = new Uint16Array(xr, or);
+ 
+       function Rx(xx, Ex, Hx) {
+         if (void 0 === xx) return -1;
+         for (let Kx = Hx ?? 0; Kx < xx.length; Kx++)
+           if (Ex(xx[Kx], Kx)) return Kx;
+         return -1
+       }
+ 
+       function tx(xx, Ex, Hx) {
+         if (void 0 === xx) return -1;
+         for (let Kx = Hx ?? xx.length - 1; Kx >= 0; Kx--)
+           if (Ex(xx[Kx], Kx)) return Kx;
+         return -1
+       }
+ 
+       function Ax(xx, Ex) {
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L208-L211` → after: `L2379-L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2379-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2379-L2381) · [Before (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L208-L211)

```diff
-         for (let Xr = 0; Xr < Wr; Xr++)
-           for (let Wr = 0; Wr < rr; Wr++) {
-             const or = 4 * (Wr + Xr * rr);
-             dr[gr] = (0, Zr.b)(Rr[or]), dr[gr + 1] = (0, Zr.b)(Rr[or + 1]), dr[gr + 2] = (0, Zr.b)(Rr[or + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = Vr : dr[gr + 3] = (0, Zr.b)(Rr[or + 3]), gr += 4
+         if (void 0 !== xx)
+           for (let Kx = 0; Kx < xx.length; Kx++) {
+             Ex(xx[Kx], Kx) && Hx++
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L215-L218` → after: `L2385-L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2385-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2385-L2388) · [Before (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L215-L218)

```diff
-       static _GetHalfFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
-         if (Br.StoreLODInAlphaChannel) {
-           const dr = new Uint16Array(mr),
-             Rr = new Uint16Array(xr, or);
+ 
+       function nx(xx, Ex) {
+         if (void 0 !== xx) {
+           const Hx = xx.length;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L220-L223` → after: `L2390-L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2390-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2390-L2395) · [Before (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L220-L223)

```diff
-           for (let or = 0; or < Wr; or++)
-             for (let Wr = 0; Wr < rr; Wr++) {
-               const mr = 4 * (Wr + or * rr);
-               dr[gr] = Rr[mr], dr[gr + 1] = Rr[mr + 1], dr[gr + 2] = Rr[mr + 2], dr[gr + 3] = (0, Zr.d)(Vr), gr += 4
+           for (; Kx < Hx && Ex(xx[Kx]);) Kx++;
+           if (Kx < Hx) {
+             const rx = xx.slice(0, Kx);
+             for (Kx++; Kx < Hx;) {
+               const Hx = xx[Kx];
+               Ex(Hx) && rx.push(Hx), Kx++
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L225` → after: `L2397-L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2397-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2397-L2398) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L225)

```diff
-           return dr
+             return rx
+           }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L227` → after: `L2400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2400) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L227)

```diff
-         return new Uint16Array(xr, or, mr)
+         return xx
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L229-L239` → after: `L2402-L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2402-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2402-L2417) · [Before (L229-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L229-L239)

```diff
-       static _GetFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
-         if (Br.StoreLODInAlphaChannel) {
-           const Zr = new Float32Array(mr),
-             dr = new Float32Array(xr, or);
-           let Rr = 0;
-           for (let or = 0; or < Wr; or++)
-             for (let Wr = 0; Wr < rr; Wr++) {
-               const mr = 4 * (Wr + or * rr);
-               Zr[Rr] = dr[mr], Zr[Rr + 1] = dr[mr + 1], Zr[Rr + 2] = dr[mr + 2], Zr[Rr + 3] = Vr, Rr += 4
-             }
-           return Zr
+ 
+       function wx(xx, Ex) {
+         let Hx = 0;
+         for (let Kx = 0; Kx < xx.length; Kx++) Ex(xx[Kx], Kx, xx) && (xx[Hx] = xx[Kx], Hx++);
+         xx.length = Hx
+       }
+ 
+       function Dx(xx) {
+         xx.length = 0
+       }
+ 
+       function Fx(xx, Ex) {
+         let Hx;
+         if (void 0 !== xx) {
+           Hx = [];
+           for (let Kx = 0; Kx < xx.length; Kx++) Hx.push(Ex(xx[Kx], Kx))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L241` → after: `L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2419) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L241)

```diff
-         return new Float32Array(xr, or, mr)
+         return Hx
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L243-L248` → after: `L2421-L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2421-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2421-L2436) · [Before (L243-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L243-L248)

```diff
-       static _GetFloatAsHalfFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
-         const dr = new Uint16Array(mr),
-           Rr = new Float32Array(xr, or);
-         let gr = 0;
-         for (let Xr = 0; Xr < Wr; Xr++)
-           for (let Wr = 0; Wr < rr; Wr++) dr[gr] = (0, Zr.d)(Rr[gr]), dr[gr + 1] = (0, Zr.d)(Rr[gr + 1]), dr[gr + 2] = (0, Zr.d)(Rr[gr + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = (0, Zr.d)(Vr) : dr[gr + 3] = (0, Zr.d)(Rr[gr + 3]), gr += 4;
+ 
+       function* Xx(xx, Ex) {
+         for (const Hx of xx) yield Ex(Hx)
+       }
+ 
+       function qx(xx, Ex) {
+         if (void 0 !== xx)
+           for (let Hx = 0; Hx < xx.length; Hx++) {
+             const Kx = xx[Hx],
+               rx = Ex(Kx, Hx);
+             if (Kx !== rx) {
+               const Kx = xx.slice(0, Hx);
+               for (Kx.push(rx), Hx++; Hx < xx.length; Hx++) Kx.push(Ex(xx[Hx], Hx));
+               return Kx
+             }
+           }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L251-L258` → after: `L2439-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2439-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2439-L2464) · [Before (L251-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L251-L258)

```diff
-       static _GetFloatAsUIntRGBAArrayBuffer(rr, Wr, or, xr, Vr, Zr) {
-         const dr = new Uint8Array(xr),
-           Rr = new Float32Array(Vr, or);
-         let gr = 0;
-         for (let Xr = 0; Xr < Wr; Xr++)
-           for (let Wr = 0; Wr < rr; Wr++) {
-             const or = 4 * (Wr + Xr * rr);
-             dr[gr] = 255 * (0, mr.d)(Rr[or]), dr[gr + 1] = 255 * (0, mr.d)(Rr[or + 1]), dr[gr + 2] = 255 * (0, mr.d)(Rr[or + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = Zr : dr[gr + 3] = 255 * (0, mr.d)(Rr[or + 3]), gr += 4
+ 
+       function gx(xx) {
+         const Ex = [];
+         for (let Hx = 0; Hx < xx.length; Hx++) {
+           const Kx = xx[Hx];
+           Kx && (HH(Kx) ? TE(Ex, Kx) : Ex.push(Kx))
+         }
+         return Ex
+       }
+ 
+       function Vx(xx, Ex) {
+         let Hx;
+         if (void 0 !== xx)
+           for (let Kx = 0; Kx < xx.length; Kx++) {
+             const rx = Ex(xx[Kx], Kx);
+             rx && (Hx = HH(rx) ? TE(Hx, rx) : oE(Hx, rx))
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L262-L269` → after: `L2468-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2468-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2468-L2482) · [Before (L262-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L262-L269)

```diff
-       static _GetHalfFloatAsUIntRGBAArrayBuffer(rr, Wr, or, xr, Vr, dr) {
-         const Rr = new Uint8Array(xr),
-           gr = new Uint16Array(Vr, or);
-         let Xr = 0;
-         for (let nr = 0; nr < Wr; nr++)
-           for (let Wr = 0; Wr < rr; Wr++) {
-             const or = 4 * (Wr + nr * rr);
-             Rr[Xr] = 255 * (0, mr.d)((0, Zr.b)(gr[or])), Rr[Xr + 1] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 1])), Rr[Xr + 2] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 2])), Br.StoreLODInAlphaChannel ? Rr[Xr + 3] = dr : Rr[Xr + 3] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 3])), Xr += 4
+ 
+       function* lx(xx, Ex) {
+         for (const Hx of xx) {
+           const xx = Ex(Hx);
+           xx && (yield* xx)
+         }
+       }
+ 
+       function yx(xx, Ex) {
+         let Hx;
+         if (void 0 !== xx)
+           for (let Kx = 0; Kx < xx.length; Kx++) {
+             const rx = xx[Kx],
+               vx = Ex(rx, Kx);
+             (Hx || rx !== vx || HH(vx)) && (Hx || (Hx = xx.slice(0, Kx)), HH(vx) ? TE(Hx, vx) : Hx.push(vx))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L273-L280` → after: `L2496-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2496-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2496-L2502) · [Before (L273-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L273-L280)

```diff
-       static _GetRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
-         const gr = new Uint8Array(mr),
-           Xr = new Uint8Array(xr, or);
-         let nr = 0;
-         for (let Sr = 0; Sr < Wr; Sr++)
-           for (let Wr = 0; Wr < rr; Wr++) {
-             const or = 4 * (Wr + Sr * rr);
-             gr[nr] = Xr[or + Vr], gr[nr + 1] = Xr[or + Zr], gr[nr + 2] = Xr[or + dr], gr[nr + 3] = Xr[or + Rr], nr += 4
+ 
+       function kx(xx, Ex) {
+         const Hx = [];
+         if (void 0 !== xx)
+           for (let Kx = 0; Kx < xx.length; Kx++) {
+             const rx = Ex(xx[Kx], Kx);
+             void 0 !== rx && Hx.push(rx)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L284-L285` → after: `L2506-L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2506-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2506-L2511) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L284-L285)

```diff
-       static _ExtractLongWordOrder(rr) {
-         return 0 === rr || 255 === rr || -16777216 === rr ? 0 : 1 + Br._ExtractLongWordOrder(rr >> 8)
+ 
+       function* Mx(xx, Ex) {
+         for (const Hx of xx) {
+           const xx = Ex(Hx);
+           void 0 !== xx && (yield xx)
+         }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L287-L294` → after: `L2513-L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2513-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2513-L2545) · [Before (L287-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L287-L294)

```diff
-       static _GetRGBArrayBuffer(rr, Wr, or, mr, xr, Vr, Zr, dr) {
-         const Rr = new Uint8Array(mr),
-           gr = new Uint8Array(xr, or);
-         let Xr = 0;
-         for (let nr = 0; nr < Wr; nr++)
-           for (let Wr = 0; Wr < rr; Wr++) {
-             const or = 3 * (Wr + nr * rr);
-             Rr[Xr] = gr[or + Vr], Rr[Xr + 1] = gr[or + Zr], Rr[Xr + 2] = gr[or + dr], Xr += 3
+ 
+       function Jx(xx, Ex, Hx) {
+         if (xx.has(Ex)) return xx.get(Ex);
+         const Kx = Hx();
+         return xx.set(Ex, Kx), Kx
+       }
+ 
+       function ex(xx, Ex) {
+         return !xx.has(Ex) && (xx.add(Ex), !0)
+       }
+ 
+       function* mx(xx) {
+         yield xx
+       }
+ 
+       function Lx(xx, Ex, Hx) {
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L298-L306` → after: `L2550-L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2550-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2550-L2579) · [Before (L298-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L298-L306)

```diff
-       static _GetLuminanceArrayBuffer(rr, Wr, or, mr, xr) {
-         const Vr = new Uint8Array(mr),
-           Zr = new Uint8Array(xr, or);
-         let dr = 0;
-         for (let Rr = 0; Rr < Wr; Rr++)
-           for (let Wr = 0; Wr < rr; Wr++) {
-             const or = Wr + Rr * rr;
-             Vr[dr] = Zr[or], dr++
-           }
+ 
+       function Ox(xx, Ex) {
+         if (void 0 === xx) return;
+         const Hx = new Map;
+         return xx.forEach(((xx, Kx) => {
+           const [rx, vx] = Ex(Kx, xx);
+           Hx.set(rx, vx)
+         })), Hx
+       }
+ 
+       function Wx(xx, Ex) {
+         if (void 0 !== xx) {
+           if (void 0 === Ex) return xx.length > 0;
+           for (let Hx = 0; Hx < xx.length; Hx++)
+             if (Ex(xx[Hx])) return !0
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L309-L354` → after: `L2582-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2582-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2582-L2640) · [Before (L309-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L309-L354)

```diff
-       static UploadDDSLevels(rr, Wr, or, mr, Zr, Rr) {
-         let gr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
-           Nr = arguments.length > 7 ? arguments[7] : void 0,
-           Ur = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           zr = null;
-         mr.sphericalPolynomial && (zr = []);
-         const Dr = !!rr.getCaps().s3tc;
-         Wr.generateMipMaps = Zr;
-         const pr = new Int32Array(or.buffer, or.byteOffset, 31);
-         let Kr, Lr, lr, Qr, Fr, ar, Cr, Ar = 0,
-           fr = 0,
-           wr = 1;
-         if (542327876 !== pr[0]) return void xr.c.Error("Invalid magic number in DDS header");
-         if (!mr.isFourCC && !mr.isRGB && !mr.isLuminance) return void xr.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
-         if (mr.isCompressed && !Dr) return void xr.c.Error("Compressed textures are not supported on this platform.");
-         let Or = pr[22];
- ... (30 more removed lines; see GitHub link above)
+ 
+       function Cx(xx) {
+         return xx.map(Nx)
+       }
+ 
+       function sx(xx, Ex, Hx) {
+         const Kx = Cx(xx);
+         ! function(xx, Ex, Hx) {
+           Ex.sort(((Ex, Kx) => Hx(xx[Ex], xx[Kx]) || AH(Ex, Kx)))
+         }(xx, Kx, Hx);
+         let rx = xx[Kx[0]];
+         const vx = [Kx[0]];
+         for (let Bx = 1; Bx < Kx.length; Bx++) {
+           const Hx = Kx[Bx],
+             ox = xx[Hx];
+           Ex(rx, ox) || (vx.push(Hx), rx = ox)
+ ... (43 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L356` → after: `L2642-L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2642-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2642-L2679) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L356)

```diff
-             if (rr) break
+             Kx.push(Hx = vx)
+           }
+           return Kx
+         }(PE(xx, Ex), Hx ?? Ex ?? FH)
+       }
+ 
+       function rE(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uH;
+         if (void 0 === xx || void 0 === Ex) return xx === Ex;
+         if (xx.length !== Ex.length) return !1;
+         for (let Kx = 0; Kx < xx.length; Kx++)
+           if (!Hx(xx[Kx], Ex[Kx], Kx)) return !1;
+         return !0
+       }
+ 
+       function vE(xx) {
+ ... (22 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L361-L426` → after: `L2682-L125584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2682-L125584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L2682-L125584) · [Before (L361-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L361-L426)

```diff
-         var hr;
-         const cr = Br._ExtractLongWordOrder(pr[23]),
-           br = Br._ExtractLongWordOrder(pr[24]),
-           Gr = Br._ExtractLongWordOrder(pr[25]),
-           tr = Br._ExtractLongWordOrder(pr[26]);
-         kr && (fr = rr._getRGBABufferInternalSizedFormat(mr.textureType)), ar = 1, pr[2] & dr && !1 !== Zr && (ar = Math.max(1, pr[7]));
-         const er = Nr || 0,
-           Ir = rr.getCaps();
-         for (let xr = er; xr < Rr; xr++) {
-           for (Lr = pr[4], lr = pr[3], Cr = 0; Cr < ar; ++Cr) {
-             if (-1 === gr || gr === Cr) {
-               const Vr = -1 === gr ? Cr : 0;
-               if (!mr.isCompressed && mr.isFourCC) {
-                 Wr.format = 5, Ar = Lr * lr * 4;
-                 let mr = null;
-                 if (rr._badOS || rr._badDesktopOS || !Ir.textureHalfFloat && !Ir.textureFloat) 128 === Or ? (mr = Br._GetFloatAsUIntRGBAArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, or.buffer, Vr), zr && 0 == Vr && zr.push(Br._GetFloatRGBAArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, … [truncated]
- ... (50 more removed lines; see GitHub link above)
+         return Kx
+       }
+ 
+       function oE(xx, Ex) {
+         return void 0 === Ex ? xx : void 0 === xx ? [Ex] : (xx.push(Ex), xx)
+       }
+ 
+       function fE(xx, Ex) {
+         return void 0 === xx ? Ex : void 0 === Ex ? xx : HH(xx) ? HH(Ex) ? zx(xx, Ex) : oE(xx, Ex) : HH(Ex) ? oE(Ex, xx) : [xx, Ex]
+       }
+ 
+       function cE(xx, Ex) {
+         return Ex < 0 ? xx.length + Ex : Ex
+       }
+ 
+       function TE(xx, Ex, Hx, Kx) {
+ ... (122887 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L428-L429` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/332.js#L125586) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/332.js#L428-L429)

```diff
-     }
-     Br.StoreLODInAlphaChannel = !1
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/333.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/333.js#L2)

```diff
- export const ids = [332, 333];
+ export const ids = [333];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L6)

```diff
-   53799: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       _DDSTextureLoader: () => Vr
+   53805: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       collectImportedWorldCodePluginNames: () => cx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L8-L12` → after: `L8-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/333.js#L8-L61) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/333.js#L8-L12)

```diff
-     var mr = or(41368),
-       xr = or(53783);
-     class Vr {
-       constructor() {
-         this.supportCascades = !0
+     var Kx = Hx(4021),
+       rx = Hx(40851),
+       vx = Hx(53517),
+       Bx = Hx.n(vx);
+ 
+     function ox(xx) {
+       return Bx().isImportDeclaration(xx) && Bx().isStringLiteral(xx.moduleSpecifier) && function(xx) {
+         const Ex = xx.importClause;
+         if (!Ex) return !0;
+         if (Ex.isTypeOnly) return !1;
+         const Hx = Ex.namedBindings;
+         return !(Hx && !Bx().isNamespaceImport(Hx)) || !!Ex.name || Hx.elements.some((xx => !xx.isTypeOnly))
+       }(xx) || Bx().isExportDeclaration(xx) && xx.moduleSpecifier && Bx().isStringLiteral(xx.moduleSpecifier) && function(xx) {
+         return !xx.isTypeOnly && (!xx.exportClause || !Bx().isNamedExports(xx.exportClause) || 0 === xx.exportClause.elements.length || xx.exportClause.elements.some((xx => !xx.isTypeOnly)))
+       }(xx) ? xx.moduleSpecifier.text : Bx().isImportEqualsDeclaration(xx) && !xx.isTypeOnly && Bx().isExternalModuleReference(xx.moduleReference) && xx.moduleReference.expression && Bx().isStringLiteral(xx.moduleReference.expression) ? xx.moduleReference.expression.text : Bx().i … [truncated]
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L14-L40` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/333.js#L63) · [Before (L14-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/333.js#L14-L40)

```diff
-       loadCubeData(rr, Wr, or, Vr) {
-         const Zr = Wr.pD();
-         let dr, Rr = !1,
-           gr = 1e3;
-         if (Array.isArray(rr))
-           for (let mr = 0; mr < rr.length; mr++) {
-             const or = rr[mr];
-             dr = xr.DDSTools.GetDDSInfo(or), Wr.width = dr.width, Wr.height = dr.height, Rr = (dr.isRGB || dr.isLuminance || dr.mipmapCount > 1) && Wr.generateMipMaps, Zr._unpackFlipY(dr.isCompressed), xr.DDSTools.UploadDDSLevels(Zr, Wr, or, dr, Rr, 6, -1, mr), dr.isFourCC || 1 ! … [truncated]
-           } else {
-             const Vr = rr;
-             dr = xr.DDSTools.GetDDSInfo(Vr), Wr.width = dr.width, Wr.height = dr.height, or && (dr.sphericalPolynomial = new mr.d), Rr = (dr.isRGB || dr.isLuminance || dr.mipmapCount > 1) && Wr.generateMipMaps, Zr._unpackFlipY(dr.isCompressed), xr.DDSTools.UploadDDSLevels(Zr, Wr, … [truncated]
-           }
-         Zr._setCubeMapTextureParams(Wr, Rr, gr), Wr.isReady = !0, Wr.onLoadedObservable.notifyObservers(Wr), Wr.onLoadedObservable.clear(), Vr && Vr({
-           isDDS: !0,
-           width: Wr.width,
-           info: dr,
- ... (11 more removed lines; see GitHub link above)
+       return [...Ex].sort()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L43-L55` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/333.js#L66-L69) · [Before (L43-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/333.js#L43-L55)

```diff
-   53788: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => gr
-     });
-     var mr = or(41374),
-       xr = or(41396),
-       Vr = or(41368),
-       Zr = or(41379),
-       dr = or(41457);
-     class Rr {
-       constructor(rr, Wr, or, mr) {
-         this.name = rr, this.worldAxisForNormal = Wr, this.worldAxisForFileX = or, this.worldAxisForFileY = mr
-       }
+   53561: xx => {
+     function Ex(xx) {
+       var Ex = new Error("Cannot find module '" + xx + "'");
+       throw Ex.code = "MODULE_NOT_FOUND", Ex
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L57-L184` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/333.js#L71) · [Before (L57-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/333.js#L57-L184)

```diff
-     class gr {
-       static _NearestPow2Floor(rr) {
-         return rr <= 1 ? 1 : 1 << Math.floor(Math.log2(rr))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(rr) {
-         if (!rr.isCube) return null;
-         rr.U_()?.pD().flushFramebuffer();
-         const Wr = rr.getSize().width,
-           or = rr._sphericalPolynomialTargetSize,
-           mr = or > 0 ? this._NearestPow2Floor(or) : 0,
-           xr = !rr.noMipmap && !0 === rr._texture?.generateMipMaps,
-           Vr = mr > 0 && mr < Wr && xr,
-           Zr = Vr ? Math.max(0, Math.round(Math.log2(Wr / mr))) : 0,
-           dr = Vr ? Math.max(1, Math.floor(Wr / Math.pow(2, Zr))) : Wr,
-           Rr = rr.readPixels(0, Zr, void 0, !1),
-           gr = rr.readPixels(1, Zr, void 0, !1);
- ... (112 more removed lines; see GitHub link above)
+     Ex.keys = () => [], Ex.resolve = Ex, Ex.id = 53561, xx.exports = Ex
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L186-L469` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/333.js#L73-L79) · [Before (L186-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/333.js#L186-L469)

```diff
-   53783: (rr, Wr, or) => {
-     or.d(Wr, {
-       DDSTools: () => Br
-     });
-     var mr = or(41396),
-       xr = or(41230),
-       Vr = or(53788),
-       Zr = or(41488);
-     const dr = 131072,
-       Rr = 131072;
- 
-     function gr(rr) {
-       return rr.charCodeAt(0) + (rr.charCodeAt(1) << 8) + (rr.charCodeAt(2) << 16) + (rr.charCodeAt(3) << 24)
-     }
-     const Xr = gr("DXT1"),
-       nr = gr("DXT3"),
- ... (268 more removed lines; see GitHub link above)
+   53548: () => {},
+   53534: () => {},
+   53569: () => {},
+   53545: () => {},
+   53541: () => {},
+   53525: () => {},
+   53556: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L4)

```diff
-   53814: (rr, Wr, or) => {
+   53578: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L6)

```diff
-       _ENVTextureLoader: () => jr
+       default: () => Rx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L8-L1431` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L8-L18) · [Before (L8-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L8-L1431)

```diff
-     var mr = or(41317),
-       xr = or(41374),
-       Vr = or(41396),
-       Zr = or(41368),
-       dr = or(41200),
-       Rr = or(41405),
-       gr = (or(41510), or(41414)),
-       Xr = or(41527),
-       nr = or(41203),
-       Sr = or(41222),
-       Er = or(41421),
-       Br = or(41440),
-       Nr = or(41402),
-       Ur = or(41277),
-       zr = or(53821);
-     let Dr = (() => {
- ... (1408 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(7103),
+       vx = Hx(2105),
+       Bx = Hx(1311),
+       ox = Hx.n(Bx),
+       fx = Hx(1772),
+       cx = Hx(1391),
+       Tx = Hx(7080),
+       px = Hx(7092),
+       hx = Hx(7098),
+       Px = Hx(1482);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1434-L1439` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L21) · [Before (L1434-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L1434-L1439)

```diff
-       if (rr.version > 2) throw new Error(`Unsupported babylon environment map version "${rr.version}". Latest supported version is "2".`);
-       return 2 === rr.version ? rr : rr = {
-         ...rr,
-         version: 2,
-         imageType: er
-       }
+       return xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1443-L1454` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L26-L27) · [Before (L1443-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L1443-L1454)

```diff
-       const or = (Wr = Mr(Wr)).specular;
-       let mr = Math.log2(Wr.width);
-       if (mr = Math.round(mr) + 1, or.mipmaps.length !== 6 * mr) throw new Error(`Unsupported specular mipmaps number "${or.mipmaps.length}"`);
-       const xr = new Array(mr);
-       for (let Vr = 0; Vr < mr; Vr++) {
-         xr[Vr] = new Array(6);
-         for (let mr = 0; mr < 6; mr++) {
-           const Zr = or.mipmaps[6 * Vr + mr];
-           xr[Vr][mr] = new Uint8Array(rr.buffer, rr.byteOffset + Wr.binaryDataPosition + Zr.position, Zr.length)
-         }
-       }
-       return xr
+       const Hx = Zx(xx).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${Ex}" title="${Hx}" aria-label="${Hx}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1476-L1532` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L32-L33) · [Before (L1476-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L1476-L1532)

```diff
-         Zr = Jr(Wr, or);
-       Vr.push(Tr(rr, Zr, or.imageType));
-       const dr = or.irradiance?.irradianceTexture;
-       if (dr) {
-         const mr = qr(Wr, or);
-         let Zr = null;
-         or.irradiance?.irradianceTexture?.dominantDirection && (Zr = xr.j.FromArray(or.irradiance.irradianceTexture.dominantDirection)), Vr.push(Yr(rr, mr, dr.size, or.imageType, Zr))
-       }
-       return Promise.all(Vr)
-     }
-     async function ur(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr) {
-       return await new Promise(((nr, Sr) => {
-         if (or) {
-           const or = Wr.createTexture(null, !0, !0, null, 1, null, (rr => {
-             Sr(rr)
-           }), rr);
- ... (41 more removed lines; see GitHub link above)
+         Kx = xx.toLowerCase(),
+         rx = Ex.toLowerCase();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1534-L1606` → after: `L35-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L35-L39) · [Before (L1534-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L1534-L1606)

```diff
-       if (nr) Xr.isWebGPU ? (zr = 1, await or.e(355).then((() => or(64681)))) : await or.e(345).then((() => or(64685))), Er = new Dr("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Xr, !1, void 0, rr.type, void 0, null, !1, void 0, zr), rr._isRGBD = !1, rr.invertY = !1, Br =  … [truncated]
-         generateDepthBuffer: !1,
-         generateMipMaps: !0,
-         generateStencilBuffer: !1,
-         samplingMode: 3,
-         type: rr.type,
-         format: 5
-       });
-       else if (rr._isRGBD = !0, rr.invertY = !0, Sr) {
-         const Wr = 3;
-         Nr = {};
-         const or = rr._lodGenerationScale,
-           mr = rr._lodGenerationOffset;
-         for (let xr = 0; xr < Wr; xr++) {
-           const Vr = (gr - 1) * or + mr,
-             Zr = mr + (Vr - mr) * (1 - xr / (Wr - 1)),
- ... (57 more removed lines; see GitHub link above)
+       for (; vx < xx.length;) {
+         const Bx = Kx.indexOf(rx, vx);
+         if (-1 === Bx) {
+           Hx.push(xx.slice(vx));
+           break
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1608-L1664` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L41-L44) · [Before (L1608-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L1608-L1664)

```diff
-         for (let Vr = Wr.length; Vr < gr; Vr++)
-           for (let Wr = 0; Wr < 6; Wr++) Xr._uploadArrayBufferViewToTexture(Br?.texture || rr, or, Wr, Vr)
-       }
-       if (Br) {
-         const Wr = rr._irradianceTexture;
-         rr._irradianceTexture = null, Xr._releaseTexture(rr), Br._swapAndDie(rr), rr._irradianceTexture = Wr
-       }
-       Er && Er.dispose(), Sr && (rr._lodTextureHigh && rr._lodTextureHigh._texture && (rr._lodTextureHigh._texture.isReady = !0), rr._lodTextureMid && rr._lodTextureMid._texture && (rr._lodTextureMid._texture.isReady = !0), rr._lodTextureLow && rr._lodTextureLow._texture && (rr._ … [truncated]
-     }
- 
-     function yr(rr, Wr) {
-       const or = (Wr = Mr(Wr)).irradiance;
-       if (!or) return;
-       const mr = new Zr.d;
-       xr.j.FromArrayToRef(or.x, 0, mr.x), xr.j.FromArrayToRef(or.y, 0, mr.y), xr.j.FromArrayToRef(or.z, 0, mr.z), xr.j.FromArrayToRef(or.xx, 0, mr.xx), xr.j.FromArrayToRef(or.yy, 0, mr.yy), xr.j.FromArrayToRef(or.zz, 0, mr.zz), xr.j.FromArrayToRef(or.yz, 0, mr.yz), xr.j.FromArray … [truncated]
-     }
- ... (41 more removed lines; see GitHub link above)
+         Bx > vx && Hx.push(xx.slice(vx, Bx)), Hx.push((0, Px.jsx)("mark", {
+           className: "DocsHighlight",
+           children: xx.slice(Bx, Bx + Ex.length)
+         }, Bx)), vx = Bx + Ex.length
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1667-L1677` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L48-L51) · [Before (L1667-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L1667-L1677)

```diff
-   },
-   53821: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => gr,
-       h: () => Xr
-     });
-     var mr = or(41544),
-       xr = or(41637),
-       Vr = or(41203),
-       Zr = or(41222),
-       dr = or(41724);
+     var Sx = Hx(1700),
+       dx = Hx(1670),
+       Gx = Hx(37310),
+       ux = Hx(37319);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1679-L1936` → after: `L53-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L53-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L53-L103) · [Before (L1679-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L1679-L1936)

```diff
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
-     };
-     class gr {
-       constructor(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rr;
-         this._fullscreenViewport = new xr.d(0, 0, 1, 1);
-         const or = Wr.positions ?? Rr.positions,
-           Vr = Wr.indices ?? Rr.indices;
-         this.engine = rr, this._vertexBuffers = {
-           [mr.p.PositionKind]: new mr.p(rr, or, mr.p.PositionKind, !1, !1, 2)
-         }, this._indexBuffer = rr.createIndexBuffer(Vr), this._indexBufferLength = Vr.length, this._onContextRestoredObserver = rr.xmr.add((() => {
-           this._indexBuffer = rr.createIndexBuffer(Vr);
-           for (const rr in this._vertexBuffers) {
-             this._vertexBuffers[rr]._rebuild()
-           }
- ... (242 more removed lines; see GitHub link above)
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+         },
+         callbacks: {
+           tabStep: "docsCallbacksTab",
+           tabText: "codeEditor:tutorialCallbacksTab",
+           pageStep: "docsCallbacks",
+ ... (35 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1938-L1970` → after: `L105-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L105-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L105-L112) · [Before (L1938-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L1938-L1970)

```diff
-           }
-         }
-         if (rr instanceof Float32Array) return Zr;
-         const gr = new(0, rr.constructor)(Vr);
-         for (let Xr = 0; Xr < Vr; Xr++) gr[Xr] = Zr[Xr] + .5 | 0;
-         return gr
-       }
-       static ConvertCubeMapToSphericalPolynomial(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const or = Wr > 0 ? this._NearestPow2Floor(Wr) : 0;
-         if (or > 0 && rr.size > or) {
-           const Wr = 5 === rr.format ? 4 : 3,
-             mr = ["right", "left", "up", "down", "front", "back"],
-             xr = {};
-           for (const Vr of mr) xr[Vr] = this._DownsampleFace(rr[Vr], rr.size, or, Wr);
-           rr = {
- ... (17 more removed lines; see GitHub link above)
+             return Hx.sort(((xx, Ex) => Ex.matchCount - xx.matchCount)), Hx
+           }(Xx)), [Xx]),
+           Nx = ix ? null !== (Ex = null !== (Hx = null === (Bx = zx.find((xx => xx.doc.id === nx))) || void 0 === Bx ? void 0 : Bx.doc) && void 0 !== Hx ? Hx : null === (px = zx[0]) || void 0 === px ? void 0 : px.doc) && void 0 !== Ex ? Ex : null : null !== (hx = rx.e.find((xx => … [truncated]
+           {
+             t: Cx
+           } = (0, cx.J)(),
+           sx = Cx("codeEditor:copySnippet"),
+           xE = (0, Kx.useMemo)((() => Nx ? function(xx, Ex, Hx, Kx) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1972-L1985` → after: `L114-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L114-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L114-L154) · [Before (L1972-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L1972-L1985)

```diff
-             for (let Xr = 0; Xr < rr.size; Xr++) {
-               const Sr = Wr.worldAxisForFileX.scale(Nr).add(Wr.worldAxisForFileY.scale(Er)).add(Wr.worldAxisForNormal);
-               Sr.normalize();
-               const Ur = this._AreaElement(Nr - nr, Er - nr) - this._AreaElement(Nr - nr, Er + nr) - this._AreaElement(Nr + nr, Er - nr) + this._AreaElement(Nr + nr, Er + nr);
-               let zr = or[Vr * rr.size * Br + Xr * Br + 0],
-                 Dr = or[Vr * rr.size * Br + Xr * Br + 1],
-                 pr = or[Vr * rr.size * Br + Xr * Br + 2];
-               isNaN(zr) && (zr = 0), isNaN(Dr) && (Dr = 0), isNaN(pr) && (pr = 0), 0 === rr.type && (zr /= 255, Dr /= 255, pr /= 255), rr.gammaSpace && (zr = Math.pow((0, xr.d)(zr), Zr.k), Dr = Math.pow((0, xr.d)(Dr), Zr.k), pr = Math.pow((0, xr.d)(pr), Zr.k));
-               const Kr = this.MAX_HDRI_VALUE;
-               if (this.PRESERVE_CLAMPED_COLORS) {
-                 const rr = Math.max(zr, Dr, pr);
-                 if (rr > Kr) {
-                   const Wr = Kr / rr;
-                   zr *= Wr, Dr *= Wr, pr *= Wr
+             rx = rx.replace(/\r\n/g, "\n");
+             const vx = [];
+             rx = rx.replace(/```(\w*)\n([\s\S]*?)```/g, ((xx, Ex, Kx) => {
+               const rx = vx.length;
+               let Bx = Zx(Kx);
+               try {
+                 Bx = Tx.d.highlight(Kx.trimEnd(), {
+                   language: Ex
+                 }).value
+               } catch (ox) {
+                 console.warn("Could not highlight documentation code block", ox)
+               }
+               return vx.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Ex}"><code>${Bx}</code></pre>${jx(Hx,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${rx}\0`
+             })), rx = rx.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Ex, Kx, rx) => {
+               const Bx = vx.length,
+                 ox = 2 === Kx.length ? rx.replace(/^ (.*) $/, "$1") : rx;
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1987-L1989` → after: `L156-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L156-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L156-L167) · [Before (L1987-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L1987-L1989)

```diff
-               } else zr = (0, xr.d)(zr, 0, Kr), Dr = (0, xr.d)(Dr, 0, Kr), pr = (0, xr.d)(pr, 0, Kr);
-               const Lr = new dr.d(zr, Dr, pr);
-               mr.addLight(Sr, Lr, Ur), Rr += Ur, Nr += gr
+                 of Kx) {
+                 for (; vx.length > 0 && ox < vx[vx.length - 1];) rx += `</${Bx}></li>`, vx.pop();
+                 (0 === vx.length || ox > vx[vx.length - 1]) && (vx.length > 0 && (rx = rx.replace(/<\/li>$/, "")), rx += `<${Bx} class="DocsList">`, vx.push(ox)), rx += `<li class="DocsListItem">${fx}</li>`
+               }
+               for (; vx.length > 0;) rx += `</${Bx}>`, vx.pop(), vx.length > 0 && (rx += "</li>");
+               return rx
+             }(xx, Ex))), rx = rx.replace(/\n{2,}/g, "\n<br/>\n");
+             for (let Bx = 0; Bx < vx.length; Bx++) rx = rx.replace(`\0PLACEHOLDER_${Bx}\0`, vx[Bx]);
+             if (Kx) {
+               const xx = Zx(Kx).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
+                 Ex = new RegExp(xx, "gi");
+               rx = rx.replace(/([^<>]+)(?=<|$)/g, (xx => xx.replace(Ex, (xx => `<mark class="DocsHighlight">${xx}</mark>`))))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1991-L2071` → after: `L169-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L169-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L169-L277) · [Before (L1991-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L1991-L2071)

```diff
-             Er += Xr
-           }
-         }
-         const Er = 6 * (4 * Math.PI) / 6 / Rr;
-         return mr.scaleInPlace(Er), mr.convertIncidentRadianceToIrradiance(), mr.convertIrradianceToLambertianRadiance(), Vr.d.FromHarmonics(mr)
-       }
-     }
-     gr._FileFaces = [new Rr("right", new mr.j(1, 0, 0), new mr.j(0, 0, -1), new mr.j(0, -1, 0)), new Rr("left", new mr.j(-1, 0, 0), new mr.j(0, 0, 1), new mr.j(0, -1, 0)), new Rr("up", new mr.j(0, 1, 0), new mr.j(1, 0, 0), new mr.j(0, 0, 1)), new Rr("down", new mr.j(0, -1, 0), ne … [truncated]
-   },
-   53825: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       Dispose: () => Dr,
-       DumpData: () => zr,
-       DumpDataAsync: () => Ur,
-       DumpFramebuffer: () => Nr,
-       DumpTools: () => pr,
- ... (65 more removed lines; see GitHub link above)
+             return rx
+           }(Nx.id, Nx.content, sx, ix ? Xx : void 0) : ""), [Nx, sx, ix, Xx]);
+         (0, Kx.useEffect)((() => {
+           const xx = Fx.current;
+           if (!xx) return;
+           const Ex = xx => {
+             var Ex, Hx, Kx, rx, vx;
+             const Bx = null === (Ex = (Hx = xx.target).closest) || void 0 === Ex ? void 0 : Ex.call(Hx, ".DocsCopyButton");
+             if (!Bx) return;
+             xx.preventDefault(), xx.stopPropagation();
+             const ox = null !== (Kx = null === (rx = Bx.parentElement) || void 0 === rx || null === (vx = rx.querySelector("code")) || void 0 === vx ? void 0 : vx.textContent) && void 0 !== Kx ? Kx : "";
+             navigator.clipboard.writeText(ox.trimEnd()).then((() => {
+               Bx.classList.add("Copied"), setTimeout((() => {
+                 Bx.classList.remove("Copied")
+               }), 1500)
+             })).catch((xx => {
+ ... (93 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L2073-L2126` → after: `L279-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L279-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/334.js#L279-L422) · [Before (L2073-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/334.js#L2073-L2126)

```diff
-         }
-       }, (() => {
-         const xr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Wr = [Xr.f], (0, mr.g)(rr, null, Wr, {
-           kind: "method",
-           name: "EncodeImageAsync",
-           static: !0,
-           private: !1,
-           access: {
-             has: rr => "EncodeImageAsync" in rr,
-             get: rr => rr.EncodeImageAsync
-           },
-           metadata: xr
-         }, null, or), xr && Object.defineProperty(rr, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
- ... (38 more removed lines; see GitHub link above)
+         }), [nx, cE]);
+         const TE = Object.values(ax).find((xx => (null === xx || void 0 === xx ? void 0 : xx.pageStep) === mx));
+         return (0, Px.jsx)(Gx.j, {
+           tutorial: "docsOverview",
+           step: null !== (Rx = null === TE || void 0 === TE ? void 0 : TE.pageStep) && void 0 !== Rx ? Rx : "docsPanel",
+           text: Cx(null !== (tx = null === TE || void 0 === TE ? void 0 : TE.pageText) && void 0 !== tx ? tx : "codeEditor:tutorialDocsPanel"),
+           enabled: Qx,
+           placement: "left",
+           onPrevious: TE ? void 0 : bx,
+           children: (0, Px.jsxs)("div", {
+             className: "DocsPanel",
+             ref: Dx,
+             children: [(0, Px.jsx)("div", {
+               className: "DocsPanelHeader",
+               "data-panel-drag": !0,
+               children: (0, Px.jsx)("span", {
+ ... (128 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/335.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/335.js#L4)

```diff
-   53795: (rr, Wr, or) => {
+   53796: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/335.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/335.js#L6)

```diff
-       _IESTextureLoader: () => dr
+       openSeasonPassRewardsCreditedPopup: () => Bx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/335.js#L8-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/335.js#L8)

```diff
-     var mr = or(41396);
+     var Kx = Hx(1662),
+       rx = Hx(1667),
+       vx = Hx(1482);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11-L100` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/335.js#L13-L36) · [Before (L11-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/335.js#L11-L100)

```diff
-       return rr.split(" ").filter((rr => "" !== rr)).map((rr => parseFloat(rr)))
-     }
- 
-     function Vr(rr, Wr, or) {
-       for (; or.length !== Wr;) {
-         const Wr = xr(rr.lines[rr.index++]);
-         or.push(...Wr)
-       }
-     }
- 
-     function Zr(rr, Wr, or) {
-       let xr = 0,
-         Vr = 0,
-         Zr = 0,
-         dr = 0,
-         Rr = 0,
- ... (74 more removed lines; see GitHub link above)
+       Kx.NotificationProvider.showCustomPopup({
+         body: Ex => (0, vx.jsx)(rx.l, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: Ex
+           },
+           children: (0, vx.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: xx.map((xx => {
+               let {
+                 name: Ex,
+                 amount: Hx
+               } = xx;
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L6)

```diff
-   53807: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       _BasisTextureLoader: () => Dr
+   53810: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       ensureLocalBloxdTypes: () => Sx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L8-L11` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/336.js#L8-L17) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/336.js#L8-L11)

```diff
-     var mr, xr = or(41513),
-       Vr = or(41230),
-       Zr = or(43383),
-       dr = or(41200);
+     var Kx = Hx(7126),
+       rx = Hx(53494),
+       vx = Hx(53485),
+       Bx = Hx(40844),
+       ox = Hx(40851),
+       fx = Hx(40869);
+     const cx = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L13-L23` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/336.js#L19-L21) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/336.js#L13-L23)

```diff
-     function Rr() {
-       const rr = 0,
-         Wr = 1,
-         or = 2,
-         mr = 3,
-         xr = 6,
-         Vr = 8,
-         Zr = 9,
-         dr = 10,
-         Rr = 14;
-       let gr = null;
+     function Tx(xx) {
+       return xx.replace(/^\//, "")
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L25-L48` → after: `L23-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L23-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/336.js#L23-L42) · [Before (L25-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/336.js#L25-L48)

```diff
-       function Xr(rr, Wr, or, mr, xr) {
-         const Vr = rr.getImageTranscodedSizeInBytes(Wr, or, mr);
-         let Zr = new Uint8Array(Vr);
-         if (!rr.transcodeImage(Zr, Wr, or, mr, 1, 0)) return null;
-         if (xr) {
-           Zr = function(rr, Wr, or, mr) {
-             const xr = new Uint16Array(4),
-               Vr = new Uint16Array(or * mr),
-               Zr = or / 4,
-               dr = mr / 4;
-             for (let Rr = 0; Rr < dr; Rr++)
-               for (let mr = 0; mr < Zr; mr++) {
-                 const dr = Wr + 8 * (Rr * Zr + mr);
-                 xr[0] = rr[dr] | rr[dr + 1] << 8, xr[1] = rr[dr + 2] | rr[dr + 3] << 8, xr[2] = (2 * (31 & xr[0]) + 1 * (31 & xr[1])) / 3 | (2 * (2016 & xr[0]) + 1 * (2016 & xr[1])) / 3 & 2016 | (2 * (63488 & xr[0]) + 1 * (63488 & xr[1])) / 3 & 63488, xr[3] = (2 * (31 & xr[1]) +  … [truncated]
-                 for (let Wr = 0; Wr < 4; Wr++) {
-                   const Zr = rr[dr + 4 + Wr];
- ... (8 more removed lines; see GitHub link above)
+     function px(xx) {
+       return Tx((0, ox.u)(xx.name, "")).replace(/\/$/, "")
+     }
+ 
+     function hx(xx) {
+       return xx.typesVfsPath.slice(xx.typesVfsPath.lastIndexOf("/") + 1)
+     }
+ 
+     function Px(xx) {
+       return JSON.stringify({
+         name: xx.specifier,
+         types: hx(xx)
+       }, null, "\t") + "\n"
+     }
+     async function Zx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L50-L131` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L44-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/336.js#L44-L59) · [Before (L50-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/336.js#L50-L131)

```diff
-       onmessage = nr => {
-         if ("init" === nr.data.action) {
-           if (nr.data.url) try {
-             importScripts(nr.data.url)
-           } catch (Sr) {
-             postMessage({
-               action: "error",
-               error: Sr
-             })
-           }
-           gr || (gr = BASIS({
-             wasmBinary: nr.data.wasmBinary
-           })), null !== gr && gr.then((rr => {
-             BASIS = rr, rr.initializeBasis(), postMessage({
-               action: "init"
-             })
- ... (66 more removed lines; see GitHub link above)
+       return Hx
+     }
+     async function jx(xx, Ex, Hx) {
+       const Kx = px(Ex),
+         rx = await (0, fx.k)(xx, Kx);
+       if (!rx) return;
+       const vx = new Set([hx(Ex), "package.json"]);
+       if (Hx)
+         for (const fx of Object.keys(Ex.files)) vx.add(fx);
+       const Bx = await Zx(rx),
+         ox = new Set;
+       for (const px of Bx) {
+         if (vx.has(px)) continue;
+         await (0, fx.A)(xx, `${Kx}/${px}`);
+         const Ex = px.split("/");
+         for (let xx = 1; xx < Ex.length; xx++) ox.add(Ex.slice(0, xx).join("/"))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L133-L147` → after: `L61-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L61-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/336.js#L61-L105) · [Before (L133-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/336.js#L133-L147)

```diff
-     }! function(rr) {
-       rr[rr.cTFETC1 = 0] = "cTFETC1", rr[rr.cTFETC2 = 1] = "cTFETC2", rr[rr.cTFBC1 = 2] = "cTFBC1", rr[rr.cTFBC3 = 3] = "cTFBC3", rr[rr.cTFBC4 = 4] = "cTFBC4", rr[rr.cTFBC5 = 5] = "cTFBC5", rr[rr.cTFBC7 = 6] = "cTFBC7", rr[rr.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", rr[rr.cTFPVR … [truncated]
-     }(mr || (mr = {}));
-     const gr = {
-       JSModuleURL: `${xr.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${xr.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let Xr = null,
-       nr = null,
-       Sr = 0;
-     const Er = async () => (Xr || (Xr = new Promise(((rr, Wr) => {
-       nr ? rr(nr) : xr.g.LoadFileAsync(xr.g.GetBabylonScriptURL(gr.WasmModuleURL)).then((or => {
-         if ("function" !== typeof URL) return Wr("Basis transcoder requires an environment with a URL constructor");
-         const mr = URL.createObjectURL(new Blob([`(${Rr})()`], {
-           type: "application/javascript"
+       const cx = [...ox].sort(((xx, Ex) => Ex.split("/").length - xx.split("/").length));
+       for (const px of cx) try {
+         await (0, fx.A)(xx, `${Kx}/${px}`)
+       } catch (Tx) {
+         if (Tx instanceof DOMException && "InvalidModificationError" === Tx.name) continue;
+         throw Tx
+       }
+     }
+ 
+     function Yx(xx) {
+       const Ex = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const Kx of Object.values(Bx.f)) Ex[Kx.specifier] = [`.${Kx.typesVfsPath}`];
+       const Hx = [];
+       for (const Kx of xx)
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L149-L284` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/336.js#L107) · [Before (L149-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/336.js#L149-L284)

```diff
-         nr = new Worker(mr), async function(rr, Wr, or) {
-           return await new Promise(((mr, Vr) => {
-             const Zr = Wr => {
-               "init" === Wr.data.action ? (rr.removeEventListener("message", Zr), mr(rr)) : "error" === Wr.data.action && Vr(Wr.data.error || "error initializing worker")
-             };
-             rr.addEventListener("message", Zr), rr.postMessage({
-               action: "init",
-               url: or ? xr.g.GetBabylonScriptURL(or) : void 0,
-               wasmBinary: Wr
-             }, [Wr])
-           }))
-         }(nr, or, gr.JSModuleURL).then(rr, Wr)
-       })).catch(Wr)
-     }))), await Xr), Br = async (rr, Wr) => {
-       const or = rr instanceof ArrayBuffer ? new Uint8Array(rr) : rr;
-       return await new Promise(((rr, mr) => {
- ... (120 more removed lines; see GitHub link above)
+       await Promise.all([(0, fx.H)(xx, "node_modules/@bloxd/index.d.ts", Kx.default), (0, fx.H)(xx, "node_modules/@bloxd/globals.d.ts", vx.d), (0, fx.H)(xx, "node_modules/@bloxd/lib.d.ts", rx.c), (0, fx.H)(xx, "node_modules/@bloxd/package.json", cx), (0, fx.H)(xx, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L6)

```diff
-   53834: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       _HDRTextureLoader: () => Xr
+   53962: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => cx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/337.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/337.js#L8)

```diff
-     var mr = or(41374);
+     var Kx = Hx(41527),
+       rx = Hx(41544),
+       vx = Hx(41522),
+       Bx = Hx(41529),
+       ox = Hx(41593);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L10-L32` → after: `L14-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L14-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/337.js#L14-L68) · [Before (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/337.js#L10-L32)

```diff
-       static ConvertPanoramaToCubemap(rr, Wr, or, mr) {
-         let xr, Vr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Zr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!rr) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (rr.length != Wr * or * 3) {
-           if (rr.length != Wr * or * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           xr = 4
-         } else xr = 3;
-         return {
-           front: this.CreateCubemapTexture(mr, this.FACE_FRONT, rr, Wr, or, Vr, Zr, xr),
-           back: this.CreateCubemapTexture(mr, this.FACE_BACK, rr, Wr, or, Vr, Zr, xr),
-           left: this.CreateCubemapTexture(mr, this.FACE_LEFT, rr, Wr, or, Vr, Zr, xr),
-           right: this.CreateCubemapTexture(mr, this.FACE_RIGHT, rr, Wr, or, Vr, Zr, xr),
-           up: this.CreateCubemapTexture(mr, this.FACE_UP, rr, Wr, or, Vr, Zr, xr),
-           down: this.CreateCubemapTexture(mr, this.FACE_DOWN, rr, Wr, or, Vr, Zr, xr),
-           size: mr,
- ... (7 more removed lines; see GitHub link above)
+       constructor(xx, Ex, Hx, Kx) {
+         this.name = xx, this.worldAxisForNormal = Ex, this.worldAxisForFileX = Hx, this.worldAxisForFileY = Kx
+       }
+     }
+     class cx {
+       static _NearestPow2Floor(xx) {
+         return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(xx) {
+         if (!xx.isCube) return null;
+         xx.r_()?.bS().flushFramebuffer();
+         const Ex = xx.getSize().width,
+           Hx = xx._sphericalPolynomialTargetSize,
+           Kx = Hx > 0 ? this._NearestPow2Floor(Hx) : 0,
+           rx = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
+           vx = Kx > 0 && Kx < Ex && rx,
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L34-L73` → after: `L70-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L70-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/337.js#L70-L142) · [Before (L34-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/337.js#L34-L73)

```diff
-           Xr = Vr ? Math.max(1, Math.round(mr / 4 / rr)) : 1,
-           nr = 1 / Xr,
-           Sr = nr * nr,
-           Er = Wr[1].subtract(Wr[0]).scale(nr / rr),
-           Br = Wr[3].subtract(Wr[2]).scale(nr / rr),
-           Nr = 1 / rr;
-         let Ur = 0;
-         for (let zr = 0; zr < rr; zr++)
-           for (let Vr = 0; Vr < Xr; Vr++) {
-             let Vr = Wr[0],
-               Rr = Wr[2];
-             for (let Wr = 0; Wr < rr; Wr++)
-               for (let nr = 0; nr < Xr; nr++) {
-                 const Xr = Rr.subtract(Vr).scale(Ur).add(Vr);
-                 Xr.normalize();
-                 const nr = this.CalcProjectionSpherical(Xr, or, mr, xr, dr, Zr);
- ... (24 more removed lines; see GitHub link above)
+           ox = Ex / Hx,
+           fx = 1 / (ox * ox);
+         for (let Tx = 0; Tx < Hx; Tx++) {
+           const xx = Math.floor(Tx * ox),
+             vx = Math.floor((Tx + 1) * ox);
+           for (let cx = 0; cx < Hx; cx++) {
+             const px = Math.floor(cx * ox),
+               hx = Math.floor((cx + 1) * ox),
+               Px = (Tx * Hx + cx) * Kx;
+             for (let Hx = 0; Hx < Kx; Hx++) {
+               let ox = 0;
+               for (let Bx = xx; Bx < vx; Bx++)
+                 for (let xx = px; xx < hx; xx++) ox += rx[(Bx * Ex + xx) * Kx + Hx];
+               Bx[Px + Hx] = ox * fx
+             }
+           }
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L76-L87` → after: `L145-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L145-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/337.js#L145-L156) · [Before (L76-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/337.js#L76-L87)

```diff
- 
-     function Vr(rr, Wr, or, mr, xr, Vr) {
-       xr > 0 ? (xr = function(rr, Wr) {
-         return Wr > 1023 ? rr * Math.pow(2, 1023) * Math.pow(2, Wr - 1023) : Wr < -1074 ? rr * Math.pow(2, -1074) * Math.pow(2, Wr + 1074) : rr * Math.pow(2, Wr)
-       }(1, xr - 136), rr[Vr + 0] = Wr * xr, rr[Vr + 1] = or * xr, rr[Vr + 2] = mr * xr) : (rr[Vr + 0] = 0, rr[Vr + 1] = 0, rr[Vr + 2] = 0)
-     }
- 
-     function Zr(rr, Wr) {
-       let or, mr = "";
-       for (let xr = Wr; xr < rr.length - Wr && (or = String.fromCharCode(rr[xr]), "\n" != or); xr++) mr += or;
-       return mr
-     }
+     cx._FileFaces = [new fx("right", new Kx.m(1, 0, 0), new Kx.m(0, 0, -1), new Kx.m(0, -1, 0)), new fx("left", new Kx.m(-1, 0, 0), new Kx.m(0, 0, 1), new Kx.m(0, -1, 0)), new fx("up", new Kx.m(0, 1, 0), new Kx.m(1, 0, 0), new Kx.m(0, 0, 1)), new fx("down", new Kx.m(0, -1, 0), ne … [truncated]
+   },
+   53956: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       DDSTools: () => Zx
+     });
+     var Kx = Hx(41544),
+       rx = Hx(41392),
+       vx = Hx(53962),
+       Bx = Hx(41617);
+     const ox = 131072,
+       fx = 131072;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L90-L109` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/337.js#L159) · [Before (L90-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/337.js#L90-L109)

```diff
-       let Wr = Zr(rr, 0);
-       if ("#" != Wr[0] || "?" != Wr[1]) throw "Bad HDR Format.";
-       let or = !1,
-         mr = !1,
-         xr = 0;
-       do {
-         xr += Wr.length + 1, Wr = Zr(rr, xr), "FORMAT=32-bit_rle_rgbe" == Wr ? mr = !0 : 0 == Wr.length && (or = !0)
-       } while (!or);
-       if (!mr) throw "HDR Bad header format, unsupported FORMAT";
-       xr += Wr.length + 1, Wr = Zr(rr, xr);
-       const Vr = /^-Y (.*) \+X (.*)$/g.exec(Wr);
-       if (!Vr || Vr.length < 3) throw "HDR Bad header format, no size";
-       const dr = parseInt(Vr[2]),
-         Rr = parseInt(Vr[1]);
-       if (dr < 8 || dr > 32767) throw "HDR Bad header format, unsupported size";
-       return xr += Wr.length + 1, {
- ... (4 more removed lines; see GitHub link above)
+       return xx.charCodeAt(0) + (xx.charCodeAt(1) << 8) + (xx.charCodeAt(2) << 16) + (xx.charCodeAt(3) << 24)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L111-L137` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/337.js#L161-L427) · [Before (L111-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/337.js#L111-L137)

```diff
- 
-     function Rr(rr, Wr) {
-       return function(rr, Wr) {
-         let or = Wr.height;
-         const mr = Wr.width;
-         let xr, Zr, dr, Rr, Xr, nr, Sr, Er, Br = Wr.dataPosition;
-         const Nr = new ArrayBuffer(4 * mr),
-           Ur = new Uint8Array(Nr),
-           zr = new ArrayBuffer(Wr.width * Wr.height * 4 * 3),
-           Dr = new Float32Array(zr);
-         for (; or > 0;) {
-           if (xr = rr[Br++], Zr = rr[Br++], dr = rr[Br++], Rr = rr[Br++], 2 != xr || 2 != Zr || 128 & dr || Wr.width < 8 || Wr.width > 32767) return gr(rr, Wr);
-           if ((dr << 8 | Rr) != mr) throw "HDR Bad header format, wrong scan line width";
-           for (nr = 0, Er = 0; Er < 4; Er++)
-             for (Sr = (Er + 1) * mr; nr < Sr;)
-               if (xr = rr[Br++], Zr = rr[Br++], xr > 128) {
- ... (11 more removed lines; see GitHub link above)
+     const Tx = cx("DXT1"),
+       px = cx("DXT3"),
+       hx = cx("DXT5"),
+       Px = cx("DX10");
+     class Zx {
+       static GetDDSInfo(xx) {
+         const Ex = new Int32Array(xx.buffer, xx.byteOffset, 31),
+           Hx = new Int32Array(xx.buffer, xx.byteOffset, 35);
+         let Kx = 1;
+         Ex[2] & ox && (Kx = Math.max(1, Ex[7]));
+         const rx = Ex[21],
+           vx = rx === Px ? Hx[32] : 0;
+         let Bx = 0;
+         switch (rx) {
+           case 113:
+             Bx = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L139-L172` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/337.js#L429) · [Before (L139-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/337.js#L139-L172)

```diff
- 
-     function gr(rr, Wr) {
-       let or = Wr.height;
-       const mr = Wr.width;
-       let xr, Zr, dr, Rr, gr, Xr = Wr.dataPosition;
-       const nr = new ArrayBuffer(Wr.width * Wr.height * 4 * 3),
-         Sr = new Float32Array(nr);
-       for (; or > 0;) {
-         for (gr = 0; gr < Wr.width; gr++) xr = rr[Xr++], Zr = rr[Xr++], dr = rr[Xr++], Rr = rr[Xr++], Vr(Sr, xr, Zr, dr, Rr, (Wr.height - or) * mr * 3 + 3 * gr);
-         or--
-       }
-       return Sr
-     }
-     xr.FACE_LEFT = [new mr.j(-1, -1, -1), new mr.j(1, -1, -1), new mr.j(-1, 1, -1), new mr.j(1, 1, -1)], xr.FACE_RIGHT = [new mr.j(1, -1, 1), new mr.j(-1, -1, 1), new mr.j(1, 1, 1), new mr.j(-1, 1, 1)], xr.FACE_FRONT = [new mr.j(1, -1, -1), new mr.j(1, -1, 1), new mr.j(1, 1, -1), … [truncated]
-     class Xr {
-       constructor() {
- ... (18 more removed lines; see GitHub link above)
+     Zx.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L2)

```diff
- export const ids = [338];
+ export const ids = [337, 338];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L4)

```diff
-   53840: (rr, Wr, or) => {
+   53975: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L6)

```diff
-       _KTXTextureLoader: () => Nr
+       _DDSTextureLoader: () => vx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L8-L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L8)

```diff
-     var mr = or(41230);
+     var Kx = Hx(41522),
+       rx = Hx(53956);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10-L24` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L11-L12) · [Before (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L10-L24)

```diff
-       constructor(rr, Wr) {
-         if (this.data = rr, this.isInvalid = !1, !xr.IsValid(rr)) return this.isInvalid = !0, void mr.c.Error("texture missing KTX identifier");
-         const or = Uint32Array.BYTES_PER_ELEMENT,
-           Vr = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * or),
-           Zr = 67305985 === Vr.getUint32(0, !0);
-         return this.glType = Vr.getUint32(1 * or, Zr), this.glTypeSize = Vr.getUint32(2 * or, Zr), this.glFormat = Vr.getUint32(3 * or, Zr), this.glInternalFormat = Vr.getUint32(4 * or, Zr), this.glBaseInternalFormat = Vr.getUint32(5 * or, Zr), this.pixelWidth = Vr.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(rr, Wr) {
-         switch (this.loadType) {
-           case xr.COMPRESSED_2D:
-             this._upload2DCompressedLevels(rr, Wr);
-           case xr.TEX_2D:
-           case xr.COMPRESSED_3D:
-           case xr.TEX_3D:
-         }
+       constructor() {
+         this.supportCascades = !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L26-L36` → after: `L14-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L14-L24) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L26-L36)

```diff
-       _upload2DCompressedLevels(rr, Wr) {
-         let or = xr.HEADER_LEN + this.bytesOfKeyValueData,
-           mr = this.pixelWidth,
-           Vr = this.pixelHeight;
-         const Zr = Wr ? this.numberOfMipmapLevels : 1;
-         for (let xr = 0; xr < Zr; xr++) {
-           const Wr = new Int32Array(this.data.buffer, this.data.byteOffset + or, 1)[0];
-           or += 4;
-           for (let Zr = 0; Zr < this.numberOfFaces; Zr++) {
-             const dr = new Uint8Array(this.data.buffer, this.data.byteOffset + or, Wr);
-             rr.pD()._uploadCompressedDataToTextureDirectly(rr, rr.format, mr, Vr, dr, Zr, xr), or += Wr, or += 3 - (Wr + 3) % 4
+       loadCubeData(xx, Ex, Hx, vx) {
+         const Bx = Ex.bS();
+         let ox, fx = !1,
+           cx = 1e3;
+         if (Array.isArray(xx))
+           for (let Kx = 0; Kx < xx.length; Kx++) {
+             const Hx = xx[Kx];
+             ox = rx.DDSTools.GetDDSInfo(Hx), Ex.width = ox.width, Ex.height = ox.height, fx = (ox.isRGB || ox.isLuminance || ox.mipmapCount > 1) && Ex.generateMipMaps, Bx._unpackFlipY(ox.isCompressed), rx.DDSTools.UploadDDSLevels(Bx, Ex, Hx, ox, fx, 6, -1, Kx), ox.isFourCC || 1 ! … [truncated]
+           } else {
+             const vx = xx;
+             ox = rx.DDSTools.GetDDSInfo(vx), Ex.width = ox.width, Ex.height = ox.height, Hx && (ox.sphericalPolynomial = new Kx.e), fx = (ox.isRGB || ox.isLuminance || ox.mipmapCount > 1) && Ex.generateMipMaps, Bx._unpackFlipY(ox.isCompressed), rx.DDSTools.UploadDDSLevels(Bx, Ex, … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L38-L46` → after: `L26-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L26-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L26-L39) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L38-L46)

```diff
-           mr = Math.max(1, .5 * mr), Vr = Math.max(1, .5 * Vr)
-         }
-       }
-       static IsValid(rr) {
-         if (rr.byteLength >= 12) {
-           const Wr = new Uint8Array(rr.buffer, rr.byteOffset, 12);
-           if (171 === Wr[0] && 75 === Wr[1] && 84 === Wr[2] && 88 === Wr[3] && 32 === Wr[4] && 49 === Wr[5] && 49 === Wr[6] && 187 === Wr[7] && 13 === Wr[8] && 10 === Wr[9] && 26 === Wr[10] && 10 === Wr[11]) return !0
-         }
-         return !1
+         Bx._setCubeMapTextureParams(Ex, fx, cx), Ex.isReady = !0, Ex.onLoadedObservable.notifyObservers(Ex), Ex.onLoadedObservable.clear(), vx && vx({
+           isDDS: !0,
+           width: Ex.width,
+           info: ox,
+           data: xx,
+           texture: Ex
+         })
+       }
+       loadData(xx, Ex, Hx) {
+         const Kx = rx.DDSTools.GetDDSInfo(xx),
+           vx = (Kx.isRGB || Kx.isLuminance || Kx.mipmapCount > 1) && Ex.generateMipMaps && Math.max(Kx.width, Kx.height) >> Kx.mipmapCount - 1 === 1;
+         Hx(Kx.width, Kx.height, vx, Kx.isFourCC, (() => {
+           rx.DDSTools.UploadDDSLevels(Ex.bS(), Ex, xx, Kx, vx, 1)
+         }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L49` → after: `L42-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L42-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L42-L51) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L49)

```diff
-     xr.HEADER_LEN = 64, xr.COMPRESSED_2D = 0, xr.COMPRESSED_3D = 1, xr.TEX_2D = 2, xr.TEX_3D = 3;
+   },
+   53962: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => cx
+     });
+     var Kx = Hx(41527),
+       rx = Hx(41544),
+       vx = Hx(41522),
+       Bx = Hx(41529),
+       ox = Hx(41593);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L51-L77` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L53-L54) · [Before (L51-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L51-L77)

```diff
-       constructor(rr) {
-         this._pendingActions = new Array, this._workerInfos = rr.map((rr => ({
-           workerPromise: Promise.resolve(rr),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const rr of this._workerInfos) rr.workerPromise.then((rr => {
-           rr.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(rr) {
-         this._executeOnIdleWorker(rr) || this._pendingActions.push(rr)
-       }
-       _executeOnIdleWorker(rr) {
- ... (11 more removed lines; see GitHub link above)
+       constructor(xx, Ex, Hx, Kx) {
+         this.name = xx, this.worldAxisForNormal = Ex, this.worldAxisForFileX = Hx, this.worldAxisForFileY = Kx
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L80-L87` → after: `L57-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L57-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L57-L85) · [Before (L80-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L80-L87)

```diff
-     class Zr extends Vr {
-       constructor(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zr.DefaultOptions;
-         super([]), this._maxWorkers = rr, this._createWorkerAsync = Wr, this._options = or
-       }
-       push(rr) {
-         if (!this._executeOnIdleWorker(rr))
-           if (this._workerInfos.length < this._maxWorkers) {
+     class cx {
+       static _NearestPow2Floor(xx) {
+         return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(xx) {
+         if (!xx.isCube) return null;
+         xx.r_()?.bS().flushFramebuffer();
+         const Ex = xx.getSize().width,
+           Hx = xx._sphericalPolynomialTargetSize,
+           Kx = Hx > 0 ? this._NearestPow2Floor(Hx) : 0,
+           rx = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
+           vx = Kx > 0 && Kx < Ex && rx,
+           Bx = vx ? Math.max(0, Math.round(Math.log2(Ex / Kx))) : 0,
+           ox = vx ? Math.max(1, Math.floor(Ex / Math.pow(2, Bx))) : Ex,
+           fx = xx.readPixels(0, Bx, void 0, !1),
+           cx = xx.readPixels(1, Bx, void 0, !1);
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L89-L90` → after: `L87-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L87-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L87-L96) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L89-L90)

```diff
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
+               size: px,
+               right: vx,
+               left: rx,
+               up: Bx,
+               down: fx,
+               front: cx,
+               back: Tx,
+               format: 5,
+               type: rx instanceof Float32Array ? 1 : 0,
+               gammaSpace: Zx
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L92-L103` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L98) · [Before (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L92-L103)

```diff
-             this._workerInfos.push(Wr), this._execute(Wr, rr)
-           } else this._pendingActions.push(rr)
-       }
-       _execute(rr, Wr) {
-         rr.timeoutId && (clearTimeout(rr.timeoutId), delete rr.timeoutId), super._execute(rr, ((or, mr) => {
-           Wr(or, (() => {
-             mr(), rr.idle && (rr.timeoutId = setTimeout((() => {
-               rr.workerPromise.then((rr => {
-                 rr.terminate()
-               }));
-               const Wr = this._workerInfos.indexOf(rr); - 1 !== Wr && this._workerInfos.splice(Wr, 1)
-             }), this._options.idleTimeElapsedBeforeRelease))
+             xx(this.ConvertCubeMapToSphericalPolynomial(hx))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L108-L116` → after: `L184-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L184-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L184-L195) · [Before (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L108-L116)

```diff
-     Zr.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
-     };
-     var dr, Rr, gr, Xr = or(41513);
- 
-     function nr(rr, Wr) {
-       const or = Wr?.jsDecoderModule || KTX2DECODER;
-       rr && (rr.wasmBaseUrl && (or.Transcoder.WasmBaseUrl = rr.wasmBaseUrl), rr.wasmUASTCToASTC && (or.LiteTranscoder_UASTC_ASTC.WasmModuleURL = rr.wasmUASTCToASTC), rr.wasmUASTCToBC7 && (or.LiteTranscoder_UASTC_BC7.WasmModuleURL = rr.wasmUASTCToBC7), rr.wasmUASTCToRGBA_UNORM &&  … [truncated]
-     }
+     cx._FileFaces = [new fx("right", new Kx.m(1, 0, 0), new Kx.m(0, 0, -1), new Kx.m(0, -1, 0)), new fx("left", new Kx.m(-1, 0, 0), new Kx.m(0, 0, 1), new Kx.m(0, -1, 0)), new fx("up", new Kx.m(0, 1, 0), new Kx.m(1, 0, 0), new Kx.m(0, 0, 1)), new fx("down", new Kx.m(0, -1, 0), ne … [truncated]
+   },
+   53956: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       DDSTools: () => Zx
+     });
+     var Kx = Hx(41544),
+       rx = Hx(41392),
+       vx = Hx(53962),
+       Bx = Hx(41617);
+     const ox = 131072,
+       fx = 131072;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L119-L133` → after: `L198-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L198-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L198-L218) · [Before (L119-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L119-L133)

```diff
-       let Wr;
-       "undefined" === typeof rr && "undefined" !== typeof KTX2DECODER && (rr = KTX2DECODER), onmessage = or => {
-         if (or.data) switch (or.data.action) {
-           case "init": {
-             const mr = or.data.urls;
-             mr && (mr.jsDecoderModule && "undefined" === typeof rr && (importScripts(mr.jsDecoderModule), rr = KTX2DECODER), nr(mr)), or.data.wasmBinaries && nr(void 0, {
-               ...or.data.wasmBinaries,
-               jsDecoderModule: rr
-             }), Wr = new rr.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             rr.KTX2Decoder.DefaultDecoderOptions = or.data.options;
+       return xx.charCodeAt(0) + (xx.charCodeAt(1) << 8) + (xx.charCodeAt(2) << 16) + (xx.charCodeAt(3) << 24)
+     }
+     const Tx = cx("DXT1"),
+       px = cx("DXT3"),
+       hx = cx("DXT5"),
+       Px = cx("DX10");
+     class Zx {
+       static GetDDSInfo(xx) {
+         const Ex = new Int32Array(xx.buffer, xx.byteOffset, 31),
+           Hx = new Int32Array(xx.buffer, xx.byteOffset, 35);
+         let Kx = 1;
+         Ex[2] & ox && (Kx = Math.max(1, Ex[7]));
+         const rx = Ex[21],
+           vx = rx === Px ? Hx[32] : 0;
+         let Bx = 0;
+         switch (rx) {
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L135-L153` → after: `L220-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L220-L228) · [Before (L135-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L135-L153)

```diff
-           case "decode":
-             Wr.decode(or.data.data, or.data.caps, or.data.options).then((rr => {
-               const Wr = [];
-               for (let or = 0; or < rr.mipmaps.length; ++or) {
-                 const mr = rr.mipmaps[or];
-                 mr && mr.data && Wr.push(mr.data.buffer)
-               }
-               postMessage({
-                 action: "decoded",
-                 success: !0,
-                 decodedData: rr
-               }, Wr)
-             })).catch((rr => {
-               postMessage({
-                 action: "decoded",
-                 success: !1,
- ... (3 more removed lines; see GitHub link above)
+           case Px:
+             if (10 === vx) {
+               Bx = 2;
+               break
+             }
+             if (2 === vx) {
+               Bx = 1;
+               break
+             }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L155-L214` → after: `L230-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L230-L240) · [Before (L155-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L155-L214)

```diff
-       }
-     }! function(rr) {
-       rr[rr.ETC1S = 0] = "ETC1S", rr[rr.UASTC4x4 = 1] = "UASTC4x4", rr[rr.RGBA32 = 2] = "RGBA32"
-     }(dr || (dr = {})),
-     function(rr) {
-       rr[rr.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", rr[rr.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", rr[rr.BC7_RGBA = 1] = "BC7_RGBA", rr[rr.BC3_RGBA = 2] = "BC3_RGBA", rr[rr.BC1_RGB = 3] = "BC1_RGB", rr[rr.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", rr[rr.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(Rr || (Rr = {})),
-     function(rr) {
-       rr[rr.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", rr[rr.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", rr[rr.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", rr[rr.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(gr || (gr = {}));
-     class Er {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
-       }
-       static _Initialize(rr) {
-         if (Er._WorkerPoolPromise || Er._DecoderModulePromise) return;
- ... (44 more removed lines; see GitHub link above)
+         return {
+           width: Ex[4],
+           height: Ex[3],
+           mipmapCount: Kx,
+           isFourCC: 4 === (4 & Ex[20]),
+           isRGB: 64 === (64 & Ex[20]),
+           isLuminance: (Ex[20] & fx) === fx,
+           isCube: 512 === (512 & Ex[28]),
+           isCompressed: rx === Tx || rx === px || rx === hx,
+           dxgiFormat: vx,
+           textureType: Bx
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L217-L255` → after: `L243-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L243-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L243-L264) · [Before (L217-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L217-L255)

```diff
-       async _uploadAsync(rr, Wr, or) {
-         const mr = await this._decodeAsync(rr, or);
-         this._createTexture(mr, Wr, or)
-       }
-       async _decodeAsync(rr, Wr) {
-         const or = this._engine.getCaps(),
-           mr = {
-             astc: !!or.astc,
-             bptc: !!or.bptc,
-             s3tc: !!or.s3tc,
-             pvrtc: !!or.pvrtc,
-             etc2: !!or.etc2,
-             etc1: !!or.etc1
-           };
-         if (Er._WorkerPoolPromise) {
-           const or = await Er._WorkerPoolPromise;
- ... (23 more removed lines; see GitHub link above)
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
+         const ox = new Float32Array(Kx),
+           fx = new Uint16Array(rx, Hx);
+         let cx = 0;
+         for (let Tx = 0; Tx < Ex; Tx++)
+           for (let Ex = 0; Ex < xx; Ex++) {
+             const Hx = 4 * (Ex + Tx * xx);
+             ox[cx] = (0, Bx.d)(fx[Hx]), ox[cx + 1] = (0, Bx.d)(fx[Hx + 1]), ox[cx + 2] = (0, Bx.d)(fx[Hx + 2]), Zx.StoreLODInAlphaChannel ? ox[cx + 3] = vx : ox[cx + 3] = (0, Bx.d)(fx[Hx + 3]), cx += 4
+           }
+         return ox
+       }
+       static _GetHalfFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
+         if (Zx.StoreLODInAlphaChannel) {
+           const ox = new Uint16Array(Kx),
+             fx = new Uint16Array(rx, Hx);
+           let cx = 0;
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L257-L267` → after: `L266-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L266-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L266-L278) · [Before (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L257-L267)

```diff
-         if (Er._DecoderModulePromise) {
-           const mr = await Er._DecoderModulePromise;
-           return Er.DefaultDecoderOptions.isDirty && (Er._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Er.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((xr, Vr) => {
-             mr.decode(rr, or, Wr).then((rr => {
-               xr(rr)
-             })).catch((rr => {
-               Vr({
-                 message: rr
-               })
-             }))
-           }))
+         return new Uint16Array(rx, Hx, Kx)
+       }
+       static _GetFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
+         if (Zx.StoreLODInAlphaChannel) {
+           const Bx = new Float32Array(Kx),
+             ox = new Float32Array(rx, Hx);
+           let fx = 0;
+           for (let Hx = 0; Hx < Ex; Hx++)
+             for (let Ex = 0; Ex < xx; Ex++) {
+               const Kx = 4 * (Ex + Hx * xx);
+               Bx[fx] = ox[Kx], Bx[fx + 1] = ox[Kx + 1], Bx[fx + 2] = ox[Kx + 2], Bx[fx + 3] = vx, fx += 4
+             }
+           return Bx
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L269-L277` → after: `L280-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L280-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L280-L371) · [Before (L269-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L269-L277)

```diff
-         throw new Error("KTX2 decoder module is not available")
-       }
-       _createTexture(rr, Wr, or) {
-         if ((rr.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, Wr), or && (or.transcodedFormat = rr.transcodedFormat, or.isInGammaSpace = rr.isInGammaSpace, or.hasAlpha = rr.hasAlpha, or.transcoderName = rr.transcoderName);
-         let mr = !0;
-         switch (rr.transcodedFormat) {
-           case 32856:
-             Wr.type = 0, Wr.format = 5;
+         return new Float32Array(rx, Hx, Kx)
+       }
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
+         const ox = new Uint16Array(Kx),
+           fx = new Float32Array(rx, Hx);
+         let cx = 0;
+         for (let Tx = 0; Tx < Ex; Tx++)
+           for (let Ex = 0; Ex < xx; Ex++) ox[cx] = (0, Bx.i)(fx[cx]), ox[cx + 1] = (0, Bx.i)(fx[cx + 1]), ox[cx + 2] = (0, Bx.i)(fx[cx + 2]), Zx.StoreLODInAlphaChannel ? ox[cx + 3] = (0, Bx.i)(vx) : ox[cx + 3] = (0, Bx.i)(fx[cx + 3]), cx += 4;
+         return ox
+       }
+       static _GetFloatAsUIntRGBAArrayBuffer(xx, Ex, Hx, rx, vx, Bx) {
+         const ox = new Uint8Array(rx),
+           fx = new Float32Array(vx, Hx);
+         let cx = 0;
+         for (let Tx = 0; Tx < Ex; Tx++)
+           for (let Ex = 0; Ex < xx; Ex++) {
+ ... (76 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L279-L280` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L373-L374) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L279-L280)

```diff
-           case 33321:
-             Wr.type = 0, Wr.format = 6;
+           case hx:
+             Dx = 16, wx = 33779;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L282-L283` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L376-L377) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L282-L283)

```diff
-           case 33323:
-             Wr.type = 0, Wr.format = 7;
+           case 113:
+             Xx = !0, Fx = 64;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L286-L299` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L398) · [Before (L286-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L286-L299)

```diff
-             Wr.format = rr.transcodedFormat, mr = !1
-         }
-         if (Wr._gammaSpace = rr.isInGammaSpace, Wr.generateMipMaps = rr.mipmaps.length > 1, Wr.width = rr.mipmaps[0].width, Wr.height = rr.mipmaps[0].height, rr.errors) throw new Error("KTX2 container - could not transcode the data. " + rr.errors);
-         for (let xr = 0; xr < rr.mipmaps.length; ++xr) {
-           const or = rr.mipmaps[xr];
-           if (!or || !or.data) throw new Error("KTX2 container - could not transcode one of the image");
-           mr ? (Wr.width = or.width, Wr.height = or.height, this._engine._uploadDataToTextureDirectly(Wr, or.data, 0, xr, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Wr, rr.transcodedFormat, or.width, or.height, or.data, 0, xr)
-         }
-         Wr._extension = ".ktx2", Wr.isReady = !0, this._engine._bindTextureDirectly(3553, null)
-       }
-       static IsValid(rr) {
-         if (rr.byteLength >= 12) {
-           const Wr = new Uint8Array(rr.buffer, rr.byteOffset, 12);
-           if (171 === Wr[0] && 75 === Wr[1] && 84 === Wr[2] && 88 === Wr[3] && 32 === Wr[4] && 50 === Wr[5] && 48 === Wr[6] && 187 === Wr[7] && 13 === Wr[8] && 10 === Wr[9] && 26 === Wr[10] && 10 === Wr[11]) return !0
+             return void rx.d.Error(["Unsupported FourCC code:", (qx = ux, String.fromCharCode(255 & qx, qx >> 8 & 255, qx >> 16 & 255, qx >> 24 & 255))])
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L301-L416` → after: `L400-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L400-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L400-L448) · [Before (L301-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L301-L416)

```diff
-         return !1
-       }
-     }
- 
-     function Br(rr) {
-       switch (rr) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
- ... (100 more removed lines; see GitHub link above)
+         var qx;
+         const gx = Zx._ExtractLongWordOrder(Gx[23]),
+           Vx = Zx._ExtractLongWordOrder(Gx[24]),
+           Ix = Zx._ExtractLongWordOrder(Gx[25]),
+           lx = Zx._ExtractLongWordOrder(Gx[26]);
+         Xx && (wx = xx._getRGBABufferInternalSizedFormat(Kx.textureType)), bx = 1, Gx[2] & ox && !1 !== Bx && (bx = Math.max(1, Gx[7]));
+         const yx = jx || 0,
+           Ux = xx.getCaps();
+         for (let rx = yx; rx < fx; rx++) {
+           for (ax = Gx[4], Rx = Gx[3], Qx = 0; Qx < bx; ++Qx) {
+             if (-1 === cx || cx === Qx) {
+               const vx = -1 === cx ? Qx : 0;
+               if (!Kx.isCompressed && Kx.isFourCC) {
+                 Ex.format = 5, nx = ax * Rx * 4;
+                 let Kx = null;
+                 if (xx._badOS || xx._badDesktopOS || !Ux.textureHalfFloat && !Ux.textureFloat) 128 === Fx ? (Kx = Zx._GetFloatAsUIntRGBAArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, Hx.buffer, vx), Sx && 0 == vx && Sx.push(Zx._GetFloatRGBAArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L419-L450` → after: `L452-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L452-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/338.js#L452-L465) · [Before (L419-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/338.js#L419-L450)

```diff
-         }), this._ktx2DecoderOptions = rr, rr
-       }
-     };
-     class Nr {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(rr, Wr, or, mr) {
-         if (Array.isArray(rr)) return;
-         Wr._invertVScale = !Wr.invertY;
-         const Vr = Wr.pD(),
-           Zr = new xr(rr, 6),
-           dr = Br(Zr.glInternalFormat);
-         null !== dr ? (Wr.format = dr, Wr._useSRGBBuffer = Vr._getUseSRGBBuffer(!0, !Wr.generateMipMaps), Wr._gammaSpace = !0) : Wr.format = Zr.glInternalFormat;
-         const Rr = Zr.numberOfMipmapLevels > 1 && Wr.generateMipMaps;
-         Vr._unpackFlipY(!0), Zr.uploadLevels(Wr, Wr.generateMipMaps), Wr.width = Zr.pixelWidth, Wr.height = Zr.pixelHeight, Vr._setCubeMapTextureParams(Wr, Rr, Zr.numberOfMipmapLevels - 1), Wr.isReady = !0, Wr.onLoadedObservable.notifyObservers(Wr), Wr.onLoadedObservable.clear(), … [truncated]
- ... (16 more removed lines; see GitHub link above)
+           if (void 0 !== jx) break
+         }
+         Sx && Sx.length > 0 ? Kx.sphericalPolynomial = vx.d.ConvertCubeMapToSphericalPolynomial({
+           size: Gx[4],
+           right: Sx[0],
+           left: Sx[1],
+           up: Sx[2],
+           down: Sx[3],
+           front: Sx[4],
+           back: Sx[5],
+           format: 5,
+           type: 1,
+           gammaSpace: !1
+         }) : Kx.sphericalPolynomial = void 0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/339.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/339.js#L4)

```diff
-   53842: (rr, Wr, or) => {
+   53984: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/339.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/339.js#L6)

```diff
-       _TGATextureLoader: () => dr
+       _ENVTextureLoader: () => sx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L8` → after: `L8-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L8-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/339.js#L8-L1420) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/339.js#L8)

```diff
-     var mr = or(41230);
+     var Kx = Hx(41470),
+       rx = Hx(41527),
+       vx = Hx(41544),
+       Bx = Hx(41522),
+       ox = Hx(41354),
+       fx = Hx(41554),
+       cx = (Hx(41630), Hx(41556)),
+       Tx = Hx(41657),
+       px = Hx(41363),
+       hx = Hx(41384),
+       Px = Hx(41563),
+       Zx = Hx(41586),
+       jx = Hx(41552),
+       Yx = Hx(41448),
+       Sx = Hx(53989);
+     let dx = (() => {
+ ... (1397 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L12-L23` → after: `L1425-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1425-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/339.js#L1425-L1438) · [Before (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/339.js#L12-L23)

```diff
-       return {
-         id_length: rr[Wr++],
-         colormap_type: rr[Wr++],
-         image_type: rr[Wr++],
-         colormap_index: rr[Wr++] | rr[Wr++] << 8,
-         colormap_length: rr[Wr++] | rr[Wr++] << 8,
-         colormap_size: rr[Wr++],
-         origin: [rr[Wr++] | rr[Wr++] << 8, rr[Wr++] | rr[Wr++] << 8],
-         width: rr[Wr++] | rr[Wr++] << 8,
-         height: rr[Wr++] | rr[Wr++] << 8,
-         pixel_size: rr[Wr++],
-         flags: rr[17]
+       for (let Bx = 0; Bx < Ux.length; Bx++)
+         if (Ex.getUint8(Hx++) !== Ux[Bx]) return ax.d.Error("Not a babylon environment map"), null;
+       let Kx, rx = "";
+       for (; Kx = Ex.getUint8(Hx++);) rx += String.fromCharCode(Kx);
+       let vx = JSON.parse(rx);
+       return vx = Mx(vx), vx.binaryDataPosition = Hx, vx.specular && (vx.specular.lodGenerationScale = vx.specular.lodGenerationScale || .8), vx
+     }
+ 
+     function Mx(xx) {
+       if (xx.version > 2) throw new Error(`Unsupported babylon environment map version "${xx.version}". Latest supported version is "2".`);
+       return 2 === xx.version ? xx : xx = {
+         ...xx,
+         version: 2,
+         imageType: yx
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L28-L66` → after: `L1443-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1443-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/339.js#L1443-L1502) · [Before (L28-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/339.js#L28-L66)

```diff
-       if (Wr.length < 19) return void mr.c.Error("Unable to load TGA file - Not enough data to contain header");
-       let or = 18;
-       const Vr = xr(Wr);
-       if (Vr.id_length + or > Wr.length) return void mr.c.Error("Unable to load TGA file - Not enough data");
-       or += Vr.id_length;
-       let dr, Rr = !1,
-         gr = !1,
-         Xr = !1;
-       switch (Vr.image_type) {
-         case 9:
-           Rr = !0;
-         case 1:
-           gr = !0;
-           break;
-         case 10:
-           Rr = !0;
- ... (23 more removed lines; see GitHub link above)
+       const Hx = (Ex = Mx(Ex)).specular;
+       let Kx = Math.log2(Ex.width);
+       if (Kx = Math.round(Kx) + 1, Hx.mipmaps.length !== 6 * Kx) throw new Error(`Unsupported specular mipmaps number "${Hx.mipmaps.length}"`);
+       const rx = new Array(Kx);
+       for (let vx = 0; vx < Kx; vx++) {
+         rx[vx] = new Array(6);
+         for (let Kx = 0; Kx < 6; Kx++) {
+           const Bx = Hx.mipmaps[6 * vx + Kx];
+           rx[vx][Kx] = new Uint8Array(xx.buffer, xx.byteOffset + Ex.binaryDataPosition + Bx.position, Bx.length)
+         }
+       }
+       return rx
+     }
+ 
+     function ex(xx, Ex) {
+       Ex = Mx(Ex);
+ ... (44 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L68-L85` → after: `L1504-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1504-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/339.js#L1504-L1506) · [Before (L68-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/339.js#L68-L85)

```diff
-       } else dr = Wr.subarray(or, or + (gr ? Vr.width * Vr.height : Sr));
-       switch ((48 & Vr.flags) >> 4) {
-         default:
-         case 2:
-           Br = 0, Ur = 1, pr = Vr.width, Nr = 0, zr = 1, Dr = Vr.height;
-           break;
-         case 0:
-           Br = 0, Ur = 1, pr = Vr.width, Nr = Vr.height - 1, zr = -1, Dr = -1;
-           break;
-         case 3:
-           Br = Vr.width - 1, Ur = -1, pr = -1, Nr = 0, zr = 1, Dr = Vr.height;
-           break;
-         case 1:
-           Br = Vr.width - 1, Ur = -1, pr = -1, Nr = Vr.height - 1, zr = -1, Dr = -1
-       }
-       const Kr = "_getImageData" + (Xr ? "Grey" : "") + Vr.pixel_size + "bits",
- ... (2 more removed lines; see GitHub link above)
+           px()
+         }
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L87-L113` → after: `L1508-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1508-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/339.js#L1508-L1562) · [Before (L87-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/339.js#L87-L113)

```diff
-     const Zr = {
-       GetTGAHeader: xr,
-       UploadContent: Vr,
-       _getImageData8bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
-         const gr = or,
-           Xr = Wr,
-           nr = rr.width,
-           Sr = rr.height;
-         let Er, Br, Nr, Ur = 0;
-         const zr = new Uint8Array(nr * Sr * 4);
-         for (Nr = mr; Nr !== Vr; Nr += xr)
-           for (Br = Zr; Br !== Rr; Br += dr, Ur++) Er = gr[Ur], zr[4 * (Br + nr * Nr) + 3] = 255, zr[4 * (Br + nr * Nr) + 2] = Xr[3 * Er + 0], zr[4 * (Br + nr * Nr) + 1] = Xr[3 * Er + 1], zr[4 * (Br + nr * Nr) + 0] = Xr[3 * Er + 2];
-         return zr
-       },
-       _getImageData16bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
-         const gr = or,
- ... (11 more removed lines; see GitHub link above)
+     async function Ox(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yx;
+       const Kx = xx.bS();
+       xx.format = 5, xx.type = 0, xx.generateMipMaps = !0, xx._cachedAnisotropicFilteringLevel = null, Kx.updateTextureSamplingMode(3, xx), await ix(xx, Ex, !0, Hx), xx.isReady = !0
+     }
+     async function Wx(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yx,
+         rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const vx = xx.bS(),
+         Bx = new ox.e(vx, 5),
+         cx = new fx.b(vx, Bx);
+       xx._irradianceTexture = cx, cx._dominantDirection = rx, Bx.isCube = !0, Bx.format = 5, Bx.type = 0, Bx.generateMipMaps = !0, Bx._cachedAnisotropicFilteringLevel = null, Bx.generateMipMaps = !0, Bx.width = Hx, Bx.height = Hx, vx.updateTextureSamplingMode(3, Bx), await ix(Bx, … [truncated]
+     }
+     async function ix(xx, Ex, rx) {
+       let Bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yx;
+       if (!(0, Kx.h)(xx.width)) throw new Error("Texture size must be a power of two");
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L115-L155` → after: `L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/339.js#L1564) · [Before (L115-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/339.js#L115-L155)

```diff
-         return Ur
-       },
-       _getImageData24bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
-         const gr = or,
-           Xr = rr.width,
-           nr = rr.height;
-         let Sr, Er, Br = 0;
-         const Nr = new Uint8Array(Xr * nr * 4);
-         for (Er = mr; Er !== Vr; Er += xr)
-           for (Sr = Zr; Sr !== Rr; Sr += dr, Br += 3) Nr[4 * (Sr + Xr * Er) + 3] = 255, Nr[4 * (Sr + Xr * Er) + 2] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 1] = gr[Br + 1], Nr[4 * (Sr + Xr * Er) + 0] = gr[Br + 2];
-         return Nr
-       },
-       _getImageData32bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
-         const gr = or,
-           Xr = rr.width,
-           nr = rr.height;
- ... (25 more removed lines; see GitHub link above)
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L157` → after: `L1566-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1566-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/339.js#L1566-L1625) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/339.js#L157)

```diff
-     };
+       const Gx = [];
+       for (let Hx = 0; Hx < Ex.length; Hx++)
+         for (let Kx = 0; Kx < 6; Kx++) {
+           const rx = Ex[Hx][Kx],
+             vx = (0, lx.g)(rx),
+             ox = new Blob([vx], {
+               type: Bx
+             }),
+             fx = URL.createObjectURL(ox);
+           let cx;
+           if (Tx._features.forceBitmapOverHTMLImageElement) cx = Tx.createImageBitmap(ox, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none"
+           }).then((async Ex => await Lx(Ex, Tx, px, Px, fx, Kx, Hx, hx, jx, Zx, xx)));
+           else {
+             const Ex = new Image;
+ ... (44 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L162-L163` → after: `L1630-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1630-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/339.js#L1630-L1661) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/339.js#L162-L163)

```diff
-       loadCubeData() {
-         throw ".env not supported in Cube."
+       loadCubeData(xx, Ex, Hx, Kx, rx) {
+         if (Array.isArray(xx)) return;
+         const vx = kx(xx);
+         if (vx) {
+           Ex.width = vx.width, Ex.height = vx.width;
+           try {
+             Cx || (Cx = !0, fx.b.prototype._sphericalPolynomialTargetSize = 0, fx.b.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(fx.b.prototype, "sphericalPolynomial", {
+               get: function() {
+                 if (this._texture) {
+                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Nx.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
+                     this._texture._sphericalPolynomial = xx, this._texture._sphericalPolynomialComputed = !0
+                   }))), null
+                 }
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L165-L169` → after: `L1663-L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1663-L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/339.js#L1663-L1694) · [Before (L165-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/339.js#L165-L169)

```diff
-       loadData(rr, Wr, or) {
-         const mr = new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength),
-           Zr = xr(mr);
-         or(Zr.width, Zr.height, Wr.generateMipMaps, !1, (() => {
-           Vr(Wr, mr)
+       loadData() {
+         throw ".env not supported in 2d."
+       }
+     }
+   },
+   53989: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => cx,
+       f: () => Tx
+     });
+     var Kx = Hx(41691),
+       rx = Hx(41792),
+       vx = Hx(41363),
+       Bx = Hx(41384),
+       ox = Hx(41882);
+     const fx = {
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/340.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/340.js#L4)

```diff
-   53847: (rr, Wr, or) => {
+   53971: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/340.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/340.js#L6-L7)

```diff
-       ReadExrDataAsync: () => nW,
-       _ExrTextureLoader: () => XW
+       _IESTextureLoader: () => ox
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9-L26` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/340.js#L8) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/340.js#L9-L26)

```diff
-     var mr = or(41230),
-       xr = or(41396),
-       Vr = or(41488);
-     const Zr = 4,
-       dr = 4,
-       Rr = 1,
-       gr = 2,
-       Xr = 8,
-       nr = 65536,
-       Sr = nr >> 3,
-       Er = 14,
-       Br = 65537,
-       Nr = 1 << Er,
-       Ur = Nr - 1,
-       zr = 59,
-       Dr = 63,
- ... (2 more removed lines; see GitHub link above)
+     var Kx = Hx(41544);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28-L33` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/340.js#L10-L11) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/340.js#L28-L33)

```diff
-     function lr(rr, Wr) {
-       const or = new Uint8Array(rr);
-       let mr = 0;
-       for (; 0 != or[Wr.value + mr];) mr += 1;
-       const xr = (new TextDecoder).decode(or.slice(Wr.value, Wr.value + mr));
-       return Wr.value = Wr.value + mr + 1, xr
+     function rx(xx) {
+       return xx.split(" ").filter((xx => "" !== xx)).map((xx => parseFloat(xx)))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L36-L163` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/340.js#L14-L17) · [Before (L36-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/340.js#L36-L163)

```diff
-     function Qr(rr, Wr) {
-       const or = rr.getInt32(Wr.value, !0);
-       return Wr.value += Zr, or
-     }
- 
-     function Fr(rr, Wr) {
-       const or = rr.getUint32(Wr.value, !0);
-       return Wr.value += Zr, or
-     }
- 
-     function ar(rr, Wr) {
-       const or = rr.getUint8(Wr.value);
-       return Wr.value += Rr, or
-     }
- 
-     function Cr(rr, Wr) {
- ... (112 more removed lines; see GitHub link above)
+     function vx(xx, Ex, Hx) {
+       for (; Hx.length !== Ex;) {
+         const Ex = rx(xx.lines[xx.index++]);
+         Hx.push(...Ex)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L167-L171` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/340.js#L21-L44) · [Before (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/340.js#L167-L171)

```diff
-     function cr(rr) {
-       for (let Wr = 1; Wr < rr.length; Wr++) {
-         const or = rr[Wr - 1] + rr[Wr] - 128;
-         rr[Wr] = or
-       }
+     function Bx(xx, Ex, Hx) {
+       let rx = 0,
+         vx = 0,
+         Bx = 0,
+         ox = 0,
+         fx = 0,
+         cx = 0;
+       for (let Kx = 0; Kx < xx.numberOfHorizontalAngles - 1; Kx++)
+         if (Hx < xx.horizontalAngles[Kx + 1] || Kx === xx.numberOfHorizontalAngles - 2) {
+           vx = Kx, Bx = xx.horizontalAngles[Kx], ox = xx.horizontalAngles[Kx + 1];
+           break
+         } for (let Kx = 0; Kx < xx.numberOfVerticalAngles - 1; Kx++)
+         if (Ex < xx.verticalAngles[Kx + 1] || Kx === xx.numberOfVerticalAngles - 2) {
+           rx = Kx, fx = xx.verticalAngles[Kx], cx = xx.verticalAngles[Kx + 1];
+           break
+         } const Tx = ox - Bx,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L725-L726` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/340.js#L50-L51) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/340.js#L725-L726)

```diff
-       loadCubeData(rr, Wr, or, mr, xr) {
-         throw ".exr not supported in Cube."
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L729-L743` → after: `L54-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L54-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/340.js#L54-L98) · [Before (L729-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/340.js#L729-L743)

```diff
-         const xr = new DataView(rr.buffer),
-           Vr = {
-             value: 0
-           },
-           Zr = tr(xr, Vr);
-         RW(Zr, xr, Vr, dW.DefaultOutputType).then((rr => {
-           gW(rr, Zr, xr, Vr);
-           const mr = Zr.dataWindow.xMax - Zr.dataWindow.xMin + 1,
-             dr = Zr.dataWindow.yMax - Zr.dataWindow.yMin + 1;
-           or(mr, dr, Wr.generateMipMaps, !1, (() => {
-             const or = Wr.pD();
-             Wr.format = Zr.format, Wr.type = rr.textureType, Wr.invertY = !1, Wr._gammaSpace = !Zr.linearSpace, rr.byteArray && or._uploadDataToTextureDirectly(Wr, rr.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((rr => {
-           mr.c.Error("Failed to load EXR texture: ", rr)
+         const Kx = function(xx) {
+           const Ex = {
+               lines: new TextDecoder("utf-8").decode(xx).split("\n"),
+               index: 0
+             },
+             Hx = {
+               version: Ex.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
+             };
+           for (Ex.index = 1; Ex.lines.length > 0 && !Ex.lines[Ex.index].includes("TILT=");) Ex.index++;
+           Ex.lines[Ex.index].includes("INCLUDE"), Ex.index++;
+           const Kx = rx(Ex.lines[Ex.index++]);
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L4-L239` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/341.js#L4) · [Before (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L239)

```diff
-   53933: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Zr
-     });
-     var mr = or(41233);
-     const xr = "bakedVertexAnimation",
-       Vr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
-     const Zr = {
-       name: xr,
-       shader: Vr
-     }
-   },
-   53880: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Zr
- ... (220 more removed lines; see GitHub link above)
+   53979: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L241` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/341.js#L6) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/341.js#L241)

```diff
-       defaultVertexShader: () => AW
+       _BasisTextureLoader: () => dx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L243-L337` → after: `L8-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L8-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/341.js#L8-L138) · [Before (L243-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/341.js#L243-L337)

```diff
-     var mr = or(41233);
-     const xr = "decalVertexDeclaration",
-       Vr = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
-     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
-     const Zr = {
-         name: xr,
-         shader: Vr
-       },
-       dr = "defaultVertexDeclaration",
-       Rr = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     mr.b.IncludesShadersStore[dr] || (mr.b.IncludesShadersStore[dr] = Rr);
-     const gr = {
-       name: dr,
-       shader: Rr
-     };
-     var Xr = or(53855),
- ... (79 more removed lines; see GitHub link above)
+     var Kx, rx = Hx(41636),
+       vx = Hx(41392),
+       Bx = Hx(43572),
+       ox = Hx(41354);
+ 
+     function fx() {
+       const xx = 0,
+         Ex = 1,
+         Hx = 2,
+         Kx = 3,
+         rx = 6,
+         vx = 8,
+         Bx = 9,
+         ox = 10,
+         fx = 14;
+       let cx = null;
+ ... (115 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L339-L354` → after: `L140-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L140-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/341.js#L140-L234) · [Before (L339-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/341.js#L339-L354)

```diff
-     var jr = or(53920),
-       rW = or(53925),
-       WW = or(53933);
-     const oW = "prePassVertex",
-       mW = "#ifdef PREPASS_DEPTH\nvViewPos=(view*worldPos).rgb;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvNormViewDepth=((view*worldPos).z-cameraInfo.x)/(cameraInfo.y-cameraInfo.x);\n#endif\n#ifdef PREPASS_LOCAL_POSITION\nvPosition=positionUpdated.xyz;\n#endif\n#if (defined … [truncated]
-     mr.b.IncludesShadersStore[oW] || (mr.b.IncludesShadersStore[oW] = mW);
-     const xW = {
-         name: oW,
-         shader: mW
-       },
-       VW = "uvVariableDeclaration",
-       ZW = "#if !defined(UV{X}) && defined(MAINUV{X})\nvec2 uv{X}=vec2(0.,0.);\n#endif\n#ifdef MAINUV{X}\nvMainUV{X}=uv{X};\n#endif\n";
-     mr.b.IncludesShadersStore[VW] || (mr.b.IncludesShadersStore[VW] = ZW);
-     const dW = {
-         name: VW,
-         shader: ZW
+     let Tx = null,
+       px = null,
+       hx = 0;
+     const Px = async () => (Tx || (Tx = new Promise(((xx, Ex) => {
+       px ? xx(px) : rx.e.LoadFileAsync(rx.e.GetBabylonScriptURL(cx.WasmModuleURL)).then((Hx => {
+         if ("function" !== typeof URL) return Ex("Basis transcoder requires an environment with a URL constructor");
+         const Kx = URL.createObjectURL(new Blob([`(${fx})()`], {
+           type: "application/javascript"
+         }));
+         px = new Worker(Kx), async function(xx, Ex, Hx) {
+           return await new Promise(((Kx, vx) => {
+             const Bx = Ex => {
+               "init" === Ex.data.action ? (xx.removeEventListener("message", Bx), Kx(xx)) : "error" === Ex.data.action && vx(Ex.data.error || "error initializing worker")
+             };
+             xx.addEventListener("message", Bx), xx.postMessage({
+               action: "init",
+ ... (79 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L356-L368` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/341.js#L236-L237) · [Before (L356-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/341.js#L356-L368)

```diff
-       RW = "samplerVertexImplementation",
-       gW = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nif (v_INFONAME_==0.)\n{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uvUpdated,1.0,0.0));}\n#ifdef UV2\nelse if (v_INFONAME_==1.)\n{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv2Updated,1.0,0.0));}\n#endif\n#ifd … [truncated]
-     mr.b.IncludesShadersStore[RW] || (mr.b.IncludesShadersStore[RW] = gW);
-     const XW = {
-         name: RW,
-         shader: gW
-       },
-       nW = "bumpVertex",
-       SW = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     mr.b.IncludesShadersStore[nW] || (mr.b.IncludesShadersStore[nW] = SW);
-     const EW = {
-       name: nW,
-       shader: SW
+       TranscodeAsync: Zx,
+       LoadTextureFromTranscodeResult: Yx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L370-L395` → after: `L239-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L239-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/341.js#L239-L284) · [Before (L370-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/341.js#L370-L395)

```diff
-     var BW = or(53936),
-       NW = or(53941);
-     const UW = "shadowsVertex",
-       zW = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\nvPositionFromCamera{X}=view*worldPos;for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++) {vPositionFromLight{X}[i]=lightMatrix{X}[i]*worldPos;\n#ifdef USE_REVERSE_DEPTHBUFFER\nvDepthMetric{X}[i]=(-vPositionFromLight{X}[i].z+light{ … [truncated]
-     mr.b.IncludesShadersStore[UW] || (mr.b.IncludesShadersStore[UW] = zW);
-     const DW = {
-       name: UW,
-       shader: zW
-     };
-     var pW = or(53947);
-     const KW = "pointCloudVertex",
-       LW = "#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n";
-     mr.b.IncludesShadersStore[KW] || (mr.b.IncludesShadersStore[KW] = LW);
-     const lW = {
-       name: KW,
-       shader: LW
- ... (10 more removed lines; see GitHub link above)
+     class dx {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(xx, Ex, Hx, Kx, vx) {
+         if (Array.isArray(xx)) return;
+         const Bx = Ex.bS().getCaps(),
+           ox = {
+             supportedCompressionFormats: {
+               etc1: !!Bx.etc1,
+               s3tc: !!Bx.s3tc,
+               pvrtc: !!Bx.pvrtc,
+               etc2: !!Bx.etc2,
+               astc: !!Bx.astc,
+               bc7: !!Bx.bptc
+             }
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L6)

```diff
-   53868: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Zr
+   54005: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       _HDRTextureLoader: () => Tx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8-L15` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/342.js#L8-L74) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/342.js#L8-L15)

```diff
-     var mr = or(41233);
-     or(53855), or(53860);
-     const xr = "defaultUboDeclaration",
-       Vr = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
-     const Zr = {
-       name: xr,
-       shader: Vr
+     var Kx = Hx(41527);
+     class rx {
+       static ConvertPanoramaToCubemap(xx, Ex, Hx, Kx) {
+         let rx, vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!xx) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (xx.length != Ex * Hx * 3) {
+           if (xx.length != Ex * Hx * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           rx = 4
+         } else rx = 3;
+         return {
+           front: this.CreateCubemapTexture(Kx, this.FACE_FRONT, xx, Ex, Hx, vx, Bx, rx),
+           back: this.CreateCubemapTexture(Kx, this.FACE_BACK, xx, Ex, Hx, vx, Bx, rx),
+           left: this.CreateCubemapTexture(Kx, this.FACE_LEFT, xx, Ex, Hx, vx, Bx, rx),
+           right: this.CreateCubemapTexture(Kx, this.FACE_RIGHT, xx, Ex, Hx, vx, Bx, rx),
+           up: this.CreateCubemapTexture(Kx, this.FACE_UP, xx, Ex, Hx, vx, Bx, rx),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L17-L28` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/342.js#L76-L80) · [Before (L17-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/342.js#L17-L28)

```diff
-   },
-   53891: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Zr
-     });
-     var mr = or(41233);
-     const xr = "mainUVVaryingDeclaration",
-       Vr = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
-     const Zr = {
-       name: xr,
-       shader: Vr
+ 
+     function vx(xx, Ex, Hx, Kx, rx, vx) {
+       rx > 0 ? (rx = function(xx, Ex) {
+         return Ex > 1023 ? xx * Math.pow(2, 1023) * Math.pow(2, Ex - 1023) : Ex < -1074 ? xx * Math.pow(2, -1074) * Math.pow(2, Ex + 1074) : xx * Math.pow(2, Ex)
+       }(1, rx - 136), xx[vx + 0] = Ex * rx, xx[vx + 1] = Hx * rx, xx[vx + 2] = Kx * rx) : (xx[vx + 0] = 0, xx[vx + 1] = 0, xx[vx + 2] = 0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L30-L41` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/342.js#L82-L86) · [Before (L30-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/342.js#L30-L41)

```diff
-   },
-   53860: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => Zr
-     });
-     var mr = or(41233);
-     const xr = "meshUboDeclaration",
-       Vr = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
-     const Zr = {
-       name: xr,
-       shader: Vr
+ 
+     function Bx(xx, Ex) {
+       let Hx, Kx = "";
+       for (let rx = Ex; rx < xx.length - Ex && (Hx = String.fromCharCode(xx[rx]), "\n" != Hx); rx++) Kx += Hx;
+       return Kx
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L43-L54` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L88-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/342.js#L88-L109) · [Before (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/342.js#L43-L54)

```diff
-   },
-   53855: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Zr
-     });
-     var mr = or(41233);
-     const xr = "sceneUboDeclaration",
-       Vr = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
-     const Zr = {
-       name: xr,
-       shader: Vr
+ 
+     function ox(xx) {
+       let Ex = Bx(xx, 0);
+       if ("#" != Ex[0] || "?" != Ex[1]) throw "Bad HDR Format.";
+       let Hx = !1,
+         Kx = !1,
+         rx = 0;
+       do {
+         rx += Ex.length + 1, Ex = Bx(xx, rx), "FORMAT=32-bit_rle_rgbe" == Ex ? Kx = !0 : 0 == Ex.length && (Hx = !0)
+       } while (!Hx);
+       if (!Kx) throw "HDR Bad header format, unsupported FORMAT";
+       rx += Ex.length + 1, Ex = Bx(xx, rx);
+       const vx = /^-Y (.*) \+X (.*)$/g.exec(Ex);
+       if (!vx || vx.length < 3) throw "HDR Bad header format, no size";
+       const ox = parseInt(vx[2]),
+         fx = parseInt(vx[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L56-L231` → after: `L111-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L111-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/342.js#L111-L171) · [Before (L56-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/342.js#L56-L231)

```diff
-   },
-   53959: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       defaultPixelShader: () => cW
-     });
-     var mr = or(41233);
-     const xr = "decalFragmentDeclaration",
-       Vr = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
-     const Zr = {
-         name: xr,
-         shader: Vr
-       },
-       dr = "defaultFragmentDeclaration",
-       Rr = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     mr.b.IncludesShadersStore[dr] || (mr.b.IncludesShadersStore[dr] = Rr);
- ... (160 more removed lines; see GitHub link above)
+ 
+     function fx(xx, Ex) {
+       return function(xx, Ex) {
+         let Hx = Ex.height;
+         const Kx = Ex.width;
+         let rx, Bx, ox, fx, Tx, px, hx, Px, Zx = Ex.dataPosition;
+         const jx = new ArrayBuffer(4 * Kx),
+           Yx = new Uint8Array(jx),
+           Sx = new ArrayBuffer(Ex.width * Ex.height * 4 * 3),
+           dx = new Float32Array(Sx);
+         for (; Hx > 0;) {
+           if (rx = xx[Zx++], Bx = xx[Zx++], ox = xx[Zx++], fx = xx[Zx++], 2 != rx || 2 != Bx || 128 & ox || Ex.width < 8 || Ex.width > 32767) return cx(xx, Ex);
+           if ((ox << 8 | fx) != Kx) throw "HDR Bad header format, wrong scan line width";
+           for (px = 0, Px = 0; Px < 4; Px++)
+             for (hx = (Px + 1) * Kx; px < hx;)
+               if (rx = xx[Zx++], Bx = xx[Zx++], rx > 128) {
+ ... (45 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L6)

```diff
-   53993: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Zr
+   54014: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       _KTXTextureLoader: () => jx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L8-L145` → after: `L8-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L8-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/343.js#L8-L451) · [Before (L8-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/343.js#L8-L145)

```diff
-     var mr = or(41233);
-     const xr = "clipPlaneFragment",
-       Vr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
-     const Zr = {
-       name: xr,
-       shader: Vr
-     }
-   },
-   53983: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Zr
-     });
-     var mr = or(41233);
-     const xr = "clipPlaneFragmentDeclaration",
-       Vr = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (122 more removed lines; see GitHub link above)
+     var Kx = Hx(41392);
+     class rx {
+       constructor(xx, Ex) {
+         if (this.data = xx, this.isInvalid = !1, !rx.IsValid(xx)) return this.isInvalid = !0, void Kx.d.Error("texture missing KTX identifier");
+         const Hx = Uint32Array.BYTES_PER_ELEMENT,
+           vx = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Hx),
+           Bx = 67305985 === vx.getUint32(0, !0);
+         return this.glType = vx.getUint32(1 * Hx, Bx), this.glTypeSize = vx.getUint32(2 * Hx, Bx), this.glFormat = vx.getUint32(3 * Hx, Bx), this.glInternalFormat = vx.getUint32(4 * Hx, Bx), this.glBaseInternalFormat = vx.getUint32(5 * Hx, Bx), this.pixelWidth = vx.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(xx, Ex) {
+         switch (this.loadType) {
+           case rx.COMPRESSED_2D:
+             this._upload2DCompressedLevels(xx, Ex);
+           case rx.TEX_2D:
+           case rx.COMPRESSED_3D:
+           case rx.TEX_3D:
+ ... (428 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/344.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/344.js#L4-L6)

```diff
-   53993: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Zr
+   54020: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       _TGATextureLoader: () => ox
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/344.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/344.js#L8-L11)

```diff
-     var mr = or(41233);
-     const xr = "clipPlaneFragment",
-       Vr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     var Kx = Hx(41392);
+ 
+     function rx(xx) {
+       let Ex = 0;
+       return {
+         id_length: xx[Ex++],
+         colormap_type: xx[Ex++],
+         image_type: xx[Ex++],
+         colormap_index: xx[Ex++] | xx[Ex++] << 8,
+         colormap_length: xx[Ex++] | xx[Ex++] << 8,
+         colormap_size: xx[Ex++],
+         origin: [xx[Ex++] | xx[Ex++] << 8, xx[Ex++] | xx[Ex++] << 8],
+         width: xx[Ex++] | xx[Ex++] << 8,
+         height: xx[Ex++] | xx[Ex++] << 8,
+         pixel_size: xx[Ex++],
+         flags: xx[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L13-L112` → after: `L88-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L88-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/344.js#L88-L99) · [Before (L13-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/344.js#L13-L112)

```diff
-       name: xr,
-       shader: Vr
-     }
-   },
-   53983: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Zr
-     });
-     var mr = or(41233);
-     const xr = "clipPlaneFragmentDeclaration",
-       Vr = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
-     const Zr = {
-       name: xr,
-       shader: Vr
-     }
- ... (84 more removed lines; see GitHub link above)
+       GetTGAHeader: rx,
+       UploadContent: vx,
+       _getImageData8bits: function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
+         const cx = Hx,
+           Tx = Ex,
+           px = xx.width,
+           hx = xx.height;
+         let Px, Zx, jx, Yx = 0;
+         const Sx = new Uint8Array(px * hx * 4);
+         for (jx = Kx; jx !== vx; jx += rx)
+           for (Zx = Bx; Zx !== fx; Zx += ox, Yx++) Px = cx[Yx], Sx[4 * (Zx + px * jx) + 3] = 255, Sx[4 * (Zx + px * jx) + 2] = Tx[3 * Px + 0], Sx[4 * (Zx + px * jx) + 1] = Tx[3 * Px + 1], Sx[4 * (Zx + px * jx) + 0] = Tx[3 * Px + 2];
+         return Sx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L114-L121` → after: `L101-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L101-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/344.js#L101-L171) · [Before (L114-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/344.js#L114-L121)

```diff
-       Br = "skyPixelShader",
-       Nr = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
-     mr.b.ShadersStore[Br] || (mr.b.ShadersStore[Br] = Nr);
-     const Ur = [xr.c, Vr.b, Zr.e, dr.e, Rr.e, gr.b, Xr.d, Er];
-     for (const Dr of Ur) mr.b.IncludesShadersStore[Dr.name] || (mr.b.IncludesShadersStore[Dr.name] = Dr.shader);
-     const zr = {
-       name: Br,
-       shader: Nr
+       _getImageData16bits: function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
+         const cx = Hx,
+           Tx = xx.width,
+           px = xx.height;
+         let hx, Px, Zx, jx = 0;
+         const Yx = new Uint8Array(Tx * px * 4);
+         for (Zx = Kx; Zx !== vx; Zx += rx)
+           for (Px = Bx; Px !== fx; Px += ox, jx += 2) {
+             hx = cx[jx + 0] + (cx[jx + 1] << 8);
+             const xx = 255 * ((31744 & hx) >> 10) / 31 | 0,
+               Ex = 255 * ((992 & hx) >> 5) / 31 | 0,
+               Hx = 255 * (31 & hx) / 31 | 0;
+             Yx[4 * (Px + Tx * Zx) + 0] = xx, Yx[4 * (Px + Tx * Zx) + 1] = Ex, Yx[4 * (Px + Tx * Zx) + 2] = Hx, Yx[4 * (Px + Tx * Zx) + 3] = 32768 & hx ? 0 : 255
+           }
+         return Yx
+       },
+ ... (55 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L6)

```diff
-   53871: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Zr
+   54025: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       ReadExrDataAsync: () => pE,
+       _ExrTextureLoader: () => TE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L8-L30` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/345.js#L9-L771) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/345.js#L8-L30)

```diff
-     var mr = or(41233);
-     const xr = "helperFunctions",
-       Vr = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
-     const Zr = {
-       name: xr,
-       shader: Vr
-     }
-   },
-   64685: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       rgbdDecodePixelShader: () => Rr
-     });
-     var mr = or(41233),
-       xr = or(53871);
-     const Vr = "rgbdDecodePixelShader",
- ... (7 more removed lines; see GitHub link above)
+     var Kx = Hx(41392),
+       rx = Hx(41544),
+       vx = Hx(41617);
+     const Bx = 4,
+       ox = 4,
+       fx = 1,
+       cx = 2,
+       Tx = 8,
+       px = 65536,
+       hx = px >> 3,
+       Px = 14,
+       Zx = 65537,
+       jx = 1 << Px,
+       Yx = jx - 1,
+       Sx = 59,
+       dx = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/346.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/346.js#L4)

```diff
-   53871: (rr, Wr, or) => {
+   54113: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "bakedVertexAnimation",
+       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54070: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L8` → after: `L21-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L21-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/346.js#L21-L126) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/346.js#L8)

```diff
-     var mr = or(41233);
+     var Kx = Hx(41401);
+     const rx = "bakedVertexAnimationDeclaration",
+       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54064: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "bonesDeclaration",
+       vx = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+ ... (90 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L11-L17` → after: `L129-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L129-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/346.js#L129-L239) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/346.js#L11-L17)

```diff
-     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
-     const Zr = {
-       name: xr,
-       shader: Vr
-     }
-   },
-   64704: (rr, Wr, or) => {
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54075: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "instancesDeclaration",
+       vx = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+       name: rx,
+ ... (95 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L19-L27` → after: `L241-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L241-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/346.js#L241-L392) · [Before (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/346.js#L19-L27)

```diff
-       rgbdEncodePixelShader: () => Rr
-     });
-     var mr = or(41233),
-       xr = or(53871);
-     const Vr = "rgbdEncodePixelShader",
-       Zr = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     mr.b.ShadersStore[Vr] || (mr.b.ShadersStore[Vr] = Zr);
-     const dr = [xr.e];
-     for (const gr of dr) mr.b.IncludesShadersStore[gr.name] || (mr.b.IncludesShadersStore[gr.name] = gr.shader);
+       defaultVertexShader: () => nE
+     });
+     var Kx = Hx(41401);
+     const rx = "decalVertexDeclaration",
+       vx = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+         name: rx,
+         shader: vx
+       },
+       ox = "defaultVertexDeclaration",
+       fx = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     Kx.d.IncludesShadersStore[ox] || (Kx.d.IncludesShadersStore[ox] = fx);
+     const cx = {
+       name: ox,
+       shader: fx
+ ... (136 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/347.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/347.js#L4)

```diff
-   53933: (rr, Wr, or) => {
+   54047: (xx, Ex, Hx) => {
```
