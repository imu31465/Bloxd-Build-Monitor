# Changed — Bundle Modifications Report (Part 022 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `22 / 76` (**279** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 44. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L336-L361` → after: `L611-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L611-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L611-L636) · [Before (L336-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L336-L361)

```diff
-     }
-   },
-   44328: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => rt,
-       f: () => Ot,
-       g: () => Gt
-     });
-     var Lt = ht(44301),
-       Rt = ht(1434),
-       At = ht(44325);
-     const bt = 1024;
- 
-     function Ut(tt) {
-       return 6e4 + Math.ceil(tt / 16384 * 1e3)
-     }
- ... (10 more removed lines; see GitHub link above)
+       update(rr) {
+         let {
+           state: Wr
+         } = rr, or = Wr.facet(Lr), mr = (or.override || Wr.languageDataAt("autocomplete", nr(Wr)).map(Ur)).map((Wr => (this.active.find((rr => rr.source == Wr)) || new tr(Wr, this.active.some((rr => 0 != rr.state)) ? 1 : 0)).update(rr, or)));
+         mr.length == this.active.length && mr.every(((rr, Wr) => rr == this.active[Wr])) && (mr = this.active);
+         let xr = this.open,
+           Vr = rr.effects.some((rr => rr.is(Ir)));
+         xr && rr.docChanged && (xr = xr.map(rr.changes)), rr.selection || mr.some((Wr => Wr.hasResult() && rr.changes.touchesRange(Wr.from, Wr.to))) || ! function(rr, Wr) {
+           if (rr == Wr) return !0;
+           for (let or = 0, mr = 0;;) {
+             for (; or < rr.length && !rr[or].hasResult();) or++;
+             for (; mr < Wr.length && !Wr[mr].hasResult();) mr++;
+             let xr = or == rr.length,
+               Vr = mr == Wr.length;
+             if (xr || Vr) return xr == Vr;
+             if (rr[or++].result != Wr[mr++].result) return !1
+ ... (10 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L365-L370` → after: `L644-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L644-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L644-L650) · [Before (L365-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L365-L370)

```diff
-     function et(tt, pt, ht) {
-       return new At.d(`Segment ${tt} failed with ${pt}${null===ht?"":` (${ht})`}`, pt, ht)
-     }
- 
-     function kt(tt) {
-       if (tt < 200 || tt > 299) throw et("POST", tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+     function cr(rr, Wr) {
+       let or = {
+         "aria-autocomplete": "list",
+         "aria-haspopup": "listbox",
+         "aria-controls": rr
+       };
+       return Wr > -1 && (or["aria-activedescendant"] = rr + "-" + Wr), or
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L374-L383` → after: `L655-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L655-L657) · [Before (L374-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L374-L383)

```diff
-       if ((tt < 200 || tt > 299) && (!pt || 412 !== tt)) throw et("PUT", tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function Tt(tt) {
-       var pt, ht;
-       if (tt.ok) return null;
-       let Lt;
-       try {
-         Lt = await tt.text()
-       } catch (Rt) {
-         return console.warn("Session replay couldn't read storage's error answer", Rt), null
+       if (rr.isUserEvent("input.complete")) {
+         let or = rr.annotation(Er);
+         if (or && Wr.activateOnCompletion(or)) return 12
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L385` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L659-L660) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L385)

```diff
-       return null !== (pt = null === (ht = /<Code>([^<]+)<\/Code>/.exec(Lt)) || void 0 === ht ? void 0 : ht[1]) && void 0 !== pt ? pt : null
+       let or = rr.isUserEvent("input.type");
+       return or && Wr.activateOnTyping ? 5 : or ? 1 : rr.isUserEvent("delete.backward") ? 2 : rr.selection ? 8 : rr.docChanged ? 16 : 0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L388-L447` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L663-L665) · [Before (L388-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L388-L447)

```diff
-       constructor(tt) {
-         var pt;
-         let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = tt, this.deadline = void 0, this.relay = void 0, this.deadline = ht.deadline, this.relay = null !== (pt = ht.relay) && void 0 !== pt ? pt : null
-       }
-       requestPutUrl(tt) {
-         return this.presign(tt)
-       }
-       requestPostTargets(tt) {
-         return this.presign(tt)
-       }
-       async presign(tt) {
-         const pt = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
- ... (44 more removed lines; see GitHub link above)
+       constructor(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this.source = rr, this.state = Wr, this.explicit = or
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L449-L450` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L667-L668) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L449-L450)

```diff
-       async sendThroughRelay(tt, pt, ht) {
-         return null === this.relay ? null : await this.relay.send(tt, pt, ht, this.signal(Ut(pt.byteLength)), this.deadline)
+       hasResult() {
+         return !1
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L452-L454` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L670-L671) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L452-L454)

```diff
-       signal(tt) {
-         const pt = (0, Rt.t)(tt);
-         return void 0 === this.deadline ? pt : (0, Rt.j)([this.deadline, pt])
+       get isPending() {
+         return 1 == this.state
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L456-L462` → after: `L673-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L673-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L673-L682) · [Before (L456-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L456-L462)

```diff
-     }
-     class rt {
-       async requestPutUrl(tt) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
-         }
+       update(rr, Wr) {
+         let or = Gr(rr, Wr),
+           mr = this;
+         (8 & or || 16 & or && this.touches(rr)) && (mr = new tr(mr.source, 0)), 4 & or && 0 == mr.state && (mr = new tr(this.source, 1)), mr = mr.updateFor(rr, or);
+         for (let xr of rr.effects)
+           if (xr.is(zr)) mr = new tr(mr.source, 1, xr.value);
+           else if (xr.is(Dr)) mr = new tr(mr.source, 0);
+         else if (xr.is(Ir))
+           for (let rr of xr.value) rr.source == mr.source && (mr = rr);
+         return mr
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L464-L473` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L684-L685) · [Before (L464-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L464-L473)

```diff
-       async requestPostTargets(tt) {
-         return {
-           targets: Array.from({
-             length: tt.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
-         }
+       updateFor(rr, Wr) {
+         return this.map(rr.changes)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L475-L476` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L687-L688) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L475-L476)

```diff
-       put() {
-         return Promise.resolve()
+       map(rr) {
+         return this
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L478-L479` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L690-L691) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L478-L479)

```diff
-       post() {
-         return Promise.resolve()
+       touches(rr) {
+         return rr.changes.touchesRange(nr(rr.state))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L482-L513` → after: `L694-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L694-L696) · [Before (L482-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L482-L513)

```diff
-   },
-   44265: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => bt
-     });
-     var Lt = ht(39649),
-       Rt = ht.n(Lt);
- 
-     function At() {
-       return Rt()('(()=>{var tt={12:(tt,pt,ht)=>{function Lt(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Rt(tt){return tt instanceof Uint8Array&&(!Lt()||!Buffer.isBuffer(tt))}function At(tt){return tt  … [truncated]
-     }
-     class bt {
-       constructor() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = tt, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
- ... (16 more removed lines; see GitHub link above)
+     class er extends tr {
+       constructor(rr, Wr, or, mr, xr, Vr) {
+         super(rr, 3, Wr), this.limit = or, this.result = mr, this.from = xr, this.to = Vr
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L515-L516` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L698-L699) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L515-L516)

```diff
-       forgetWaiting() {
-         this.waiting.clear(), this.stopWatchdog()
+       hasResult() {
+         return !0
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L518-L557` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L701) · [Before (L518-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L518-L557)

```diff
-       close() {
-         this.fail(new Error("page recording packer closed"))
-       }
-       start() {
-         if (null !== this.failure) return null;
-         try {
-           this.worker = new At
-         } catch (tt) {
-           return this.broke(`didn't start: ${String(tt)}`), null
-         }
-         return this.worker.onmessage = tt => {
-           const {
-             id: pt,
-             bytes: ht,
-             inflatedBytes: Lt
-           } = tt.data, Rt = this.waiting.get(pt);
- ... (24 more removed lines; see GitHub link above)
+       updateFor(rr, Wr) {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L559-L564` → after: `L703-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L703-L715) · [Before (L559-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L559-L564)

```diff
-         this.failure ??= tt, this.stopWatchdog(), null === (pt = this.worker) || void 0 === pt || pt.terminate(), this.worker = null;
-         for (const {
-             reject: ht
-           }
-           of this.waiting.values()) ht(tt);
-         this.waiting.clear()
+         if (!(3 & Wr)) return this.map(rr.changes);
+         let mr = this.result;
+         mr.map && !rr.changes.empty && (mr = mr.map(mr, rr.changes));
+         let xr = rr.changes.mapPos(this.from),
+           Vr = rr.changes.mapPos(this.to, 1),
+           dr = nr(rr.state);
+         if (dr > Vr || !mr || 2 & Wr && (nr(rr.startState) == this.from || dr < this.limit)) return new tr(this.source, 4 & Wr ? 1 : 0);
+         let Rr = rr.changes.mapPos(this.limit);
+         return function(rr, Wr, or, mr) {
+           if (!rr) return !1;
+           let xr = Wr.sliceDoc(or, mr);
+           return "function" == typeof rr ? rr(xr, or, mr, Wr) : Sr(rr, !0).test(xr)
+         }(mr.validFor, rr.state, xr, Vr) ? new er(this.source, this.explicit, Rr, mr, xr, Vr) : mr.update && (mr = mr.update(mr, xr, Vr, new Zr(rr.state, dr, !1))) ? new er(this.source, this.explicit, Rr, mr, mr.from, null !== (or = mr.to) && void 0 !== or ? or : nr(rr.state)) :  … [truncated]
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L566-L578` → after: `L717-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L717-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L717-L722) · [Before (L566-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L566-L578)

```diff
-     }
-   },
-   44247: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Rt
-     });
-     var Lt = ht(44250);
- 
-     function Rt(tt) {
-       const pt = (new TextEncoder).encode(tt);
-       return {
-         bytes: (0, Lt.d)(pt),
-         inflatedBytes: pt.byteLength
+       map(rr) {
+         if (rr.empty) return this;
+         return (this.result.map ? this.result.map(this.result, rr) : this.result) ? new er(this.source, this.explicit, rr.mapPos(this.limit), this.result, rr.mapPos(this.from), rr.mapPos(this.to, 1)) : new tr(this.source, 0)
+       }
+       touches(rr) {
+         return rr.changes.touchesRange(this.from, this.to)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L581-L601` → after: `L725-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L725-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L725-L732) · [Before (L581-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L581-L601)

```diff
-   },
-   44270: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => At
-     });
-     const Lt = 20;
-     let Rt = Date.now() - performance.now();
- 
-     function At() {
-       const tt = performance.now(),
-         pt = Date.now();
-       return Math.abs(pt - (tt + Rt)) > Lt && (Rt = pt - tt), tt + Rt
-     }
-   },
-   44279: (tt, pt, ht) => {
-     ht.d(pt, {
- ... (5 more removed lines; see GitHub link above)
+     const Ir = mr.H.define({
+         map: (rr, Wr) => rr.map((rr => rr.map(Wr)))
+       }),
+       vr = mr.I.define({
+         create: () => Or.start(),
+         update: (rr, Wr) => rr.update(Wr),
+         provide: rr => [xr.ub.from(rr, (rr => rr.tooltip)), xr.i.contentAttributes.from(rr, (rr => rr.attrs))]
+       });
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L603-L612` → after: `L734-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L734-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L734-L740) · [Before (L603-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L603-L612)

```diff
-     function bt() {
-       return {
-         segmentUploadUrl: `${At.clientSideServerUrls.indexUrl}${Lt.o}`,
-         manifestUrl: `${At.clientSideServerUrls.indexUrl}${Lt.k}`,
-         timeline: {
-           url: `${At.clientSideServerUrls.indexUrl}${Rt.m}`,
-           maxEvents: Rt.h,
-           maxBodyBytes: Rt.d
-         }
-       }
+     function Mr(rr, Wr) {
+       const or = Wr.completion.apply || Wr.completion.label;
+       let mr = rr.state.field(vr).active.find((rr => rr.source == Wr.source));
+       return mr instanceof er && ("string" == typeof or ? rr.dispatch({
+         ...Br(rr.state, or, mr.from, mr.to),
+         annotations: Er.of(Wr.completion)
+       }) : or(rr, Wr.completion, mr.from, mr.to), !0)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L614-L622` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L742) · [Before (L614-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L614-L622)

```diff
-   },
-   44301: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Rt,
-       e: () => bt,
-       i: () => At
-     });
-     var Lt = ht(2052);
-     const Rt = 32768;
+     const Jr = Ar(vr, Mr);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L625` → after: `L745-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L745-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L745-L757) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L625)

```diff
-       return (new TextEncoder).encode(tt).byteLength
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
+       return or => {
+         let mr = or.state.field(vr, !1);
+         if (!mr || !mr.open || mr.open.disabled || Date.now() - mr.open.timestamp < or.state.facet(Lr).interactionDelay) return !1;
+         let Vr, Zr = 1;
+         "page" == Wr && (Vr = (0, xr.H)(or, mr.open.tooltip)) && (Zr = Math.max(2, Math.floor(Vr.dom.offsetHeight / Vr.dom.querySelector("li").offsetHeight) - 1));
+         let {
+           length: dr
+         } = mr.open.options, Rr = mr.open.selected > -1 ? mr.open.selected + Zr * (rr ? 1 : -1) : rr ? 0 : dr - 1;
+         return Rr < 0 ? Rr = "page" == Wr ? 0 : dr - 1 : Rr >= dr && (Rr = "page" == Wr ? dr - 1 : 0), or.dispatch({
+           effects: Fr.of(Rr)
+         }), !0
+       }
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L627-L629` → after: `L759-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L759-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L759-L764) · [Before (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L627-L629)

```diff
-     const bt = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
+     const Hr = rr => !!rr.state.field(vr, !1) && (rr.dispatch({
+       effects: zr.of(!0)
+     }), !0);
+     class ur {
+       constructor(rr, Wr) {
+         this.active = rr, this.context = Wr, this.time = Date.now(), this.updates = [], this.done = void 0
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L631-L646` → after: `L766-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L766-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L766-L770) · [Before (L631-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L631-L646)

```diff
-       async fetch(tt, pt, ht, Rt, At) {
-         if (this.inFlightBytes + ht > 49152) return await fetch(tt, pt);
-         this.inFlightBytes += ht, this.countLabel(Rt, 1), null === At || void 0 === At || At(!0);
-         const bt = () => {
-           this.inFlightBytes -= ht, this.countLabel(Rt, -1)
-         };
-         let Ut;
-         try {
-           Ut = await fetch(tt, {
-             ...pt,
-             keepalive: !0
-           })
-         } catch (et) {
-           var Gt;
-           if (bt(), null !== (Gt = pt.signal) && void 0 !== Gt && Gt.aborted || (0, Lt.c)()) throw et;
-           return console.info("Session replay keepalive request failed; retrying without keepalive.", et), null === At || void 0 === At || At(!1), await fetch(tt, pt)
+     }
+     const Tr = xr.o.fromClass(class {
+         constructor(rr) {
+           this.view = rr, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
+           for (let Wr of rr.state.field(vr).active) Wr.isPending && this.startQuery(Wr)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L648-L658` → after: `L772-L15800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L772-L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L772-L15800) · [Before (L648-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L648-L658)

```diff
-         return bt(), Ut
-       }
-       isInFlight(tt) {
-         var pt;
-         return (null !== (pt = this.inFlightLabels.get(tt)) && void 0 !== pt ? pt : 0) > 0
-       }
-       sendBeacon(tt, pt) {
-         const ht = At(pt);
-         return !(this.inFlightBytes + ht > 57344) && this.beaconSent(navigator.sendBeacon(tt, new Blob([pt], {
-           type: "text/plain"
-         })), ht)
+         update(rr) {
+           let Wr = rr.state.field(vr),
+             or = rr.state.facet(Lr);
+           if (!rr.selectionSet && !rr.docChanged && rr.startState.field(vr) == Wr) return;
+           let mr = rr.transactions.some((rr => {
+             let Wr = Gr(rr, or);
+             return 8 & Wr || (rr.selection || rr.docChanged) && !(3 & Wr)
+           }));
+           for (let dr = 0; dr < this.running.length; dr++) {
+             let Wr = this.running[dr];
+             if (mr || Wr.context.abortOnDocChange && rr.docChanged || Wr.updates.length + rr.transactions.length > 50 && Date.now() - Wr.time > 1e3) {
+               for (let rr of Wr.context.abortListeners) try {
+                 rr()
+               } catch (Zr) {
+                 (0, xr.cb)(this.view.state, Zr)
+               }
+ ... (15013 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L660-L661` → after: `L15802-L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R15802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L15802-L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L15802-L15830) · [Before (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L660-L661)

```diff
-       sendUploadBeacon(tt, pt, ht) {
-         return !(this.inFlightBytes + ht > 40960) && this.beaconSent(navigator.sendBeacon(tt, pt), ht)
+       return xr = Vr.type.prop(dr) && (mr = or ? (0, Rr.jb)(rr, Vr.from, 1) : (0, Rr.jb)(rr, Vr.to, -1)) && mr.matched ? or ? mr.end.to : mr.end.from : or ? Vr.to : Vr.from, Zr.n.cursor(xr, or ? -1 : 1)
+     }
+ 
+     function jr(rr, Wr) {
+       return qr(rr, (or => {
+         if (!or.empty) return Hr(or, Wr);
+         let mr = rr.moveVertically(or, Wr);
+         return mr.head != or.head ? mr : rr.moveToLineBoundary(or, Wr)
+       }))
+     }
+     const rW = rr => jr(rr, !1),
+       WW = rr => jr(rr, !0);
+ 
+     function oW(rr) {
+       let Wr, or = rr.scrollDOM.clientHeight < rr.scrollDOM.scrollHeight - 2,
+         mr = 0,
+ ... (13 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L663-L665` → after: `L15832-L15849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R15832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L15832-L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L15832-L15849) · [Before (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L663-L665)

```diff
-       countLabel(tt, pt) {
-         var ht;
-         void 0 !== tt && this.inFlightLabels.set(tt, (null !== (ht = this.inFlightLabels.get(tt)) && void 0 !== ht ? ht : 0) + pt)
+     }
+ 
+     function mW(rr, Wr) {
+       let or, mr = oW(rr),
+         {
+           state: xr
+         } = rr,
+         Vr = Mr(xr.selection, (or => or.empty ? rr.moveVertically(or, Wr, mr.height) : Hr(or, Wr)));
+       if (Vr.eq(xr.selection)) return !1;
+       if (mr.selfScroll) {
+         let Wr = rr.coordsAtPos(xr.selection.main.head),
+           Zr = rr.scrollDOM.getBoundingClientRect(),
+           Rr = Zr.top + mr.marginTop,
+           gr = Zr.bottom - mr.marginBottom;
+         Wr && Wr.top > Rr && Wr.bottom < gr && (or = dr.i.scrollIntoView(Vr.main.head, {
+           y: "start",
+ ... (2 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L667-L670` → after: `L15851-L15863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R15851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L15851-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L15851-L15863) · [Before (L667-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L667-L670)

```diff
-       beaconSent(tt, pt) {
-         return tt && (this.inFlightBytes += pt, setTimeout((() => {
-           this.inFlightBytes -= pt
-         }), 1e4)), tt
+       return rr.dispatch(Jr(xr, Vr), {
+         effects: or
+       }), !0
+     }
+     const xW = rr => mW(rr, !1),
+       VW = rr => mW(rr, !0);
+ 
+     function ZW(rr, Wr, or) {
+       let mr = rr.lineBlockAt(Wr.head),
+         xr = rr.moveToLineBoundary(Wr, or);
+       if (xr.head == Wr.head && xr.head != (or ? mr.to : mr.from) && (xr = rr.moveToLineBoundary(Wr, or, !1)), !or && xr.head == mr.from && mr.length) {
+         let or = /^\s*/.exec(rr.state.sliceDoc(mr.from, Math.min(mr.from + 100, mr.to)))[0].length;
+         or && Wr.head != mr.from + or && (xr = Zr.n.cursor(mr.from + or))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L673-L698` → after: `L15867-L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R15867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L15867-L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L15867-L15963) · [Before (L673-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L673-L698)

```diff
-   },
-   44310: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => bt
-     });
-     var Lt = ht(44301),
-       Rt = ht(1434);
-     const At = 6e4;
-     async function bt(tt, pt) {
-       const ht = JSON.stringify(pt);
-       try {
-         const pt = await Lt.e.fetch(tt, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
- ... (10 more removed lines; see GitHub link above)
+ 
+     function dW(rr, Wr, or) {
+       let mr = !1,
+         xr = Mr(rr.selection, (Wr => {
+           let xr = (0, Rr.jb)(rr, Wr.head, -1) || (0, Rr.jb)(rr, Wr.head, 1) || Wr.head > 0 && (0, Rr.jb)(rr, Wr.head - 1, 1) || Wr.head < rr.doc.length && (0, Rr.jb)(rr, Wr.head + 1, -1);
+           if (!xr || !xr.end) return Wr;
+           mr = !0;
+           let Vr = xr.start.from == Wr.head ? xr.end.to : xr.end.from;
+           return or ? Zr.n.range(Wr.anchor, Vr) : Zr.n.cursor(Vr)
+         }));
+       return !!mr && (Wr(Jr(rr, xr)), !0)
+     }
+ 
+     function RW(rr, Wr) {
+       let or = Mr(rr.state.selection, (rr => {
+         let or = Wr(rr);
+ ... (81 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L713-L743` → after: `L15969-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L15969-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L15969-L16059) · [Before (L713-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L713-L743)

```diff
-       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt;
-       const {
-         domSegments: Ut,
-         ...Gt
-       } = tt.manifest, et = () => ({
-         ...tt,
-         manifest: {
-           ...Gt,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), kt = (0, Lt.i)(JSON.stringify(et())), mt = [];
-       let Tt = {
-           request: et(),
- ... (15 more removed lines; see GitHub link above)
+       if (rr.state.readOnly) return !1;
+       let or = "delete.selection",
+         {
+           state: mr
+         } = rr,
+         xr = mr.changeByRange((mr => {
+           let {
+             from: xr,
+             to: Vr
+           } = mr;
+           if (xr == Vr) {
+             let Zr = Wr(mr);
+             Zr < xr ? (or = "delete.backward", Zr = aW(rr, Zr, !1)) : Zr > xr && (or = "delete.forward", Zr = aW(rr, Zr, !0)), xr = Math.min(xr, Zr), Vr = Math.max(Vr, Zr)
+           } else xr = aW(rr, xr, !1), Vr = aW(rr, Vr, !0);
+           return xr == Vr ? {
+             range: mr
+ ... (75 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L745` → after: `L16061-L16116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R16061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L16061-L16116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L16061-L16116) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L745)

```diff
-       return mt.push(Tt), mt
+       return Wr
+     }
+ 
+     function hW(rr, Wr, or) {
+       if (rr.readOnly) return !1;
+       let mr = [],
+         xr = [];
+       for (let Vr of kW(rr)) {
+         if (or ? Vr.to == rr.doc.length : 0 == Vr.from) continue;
+         let Wr = rr.doc.lineAt(or ? Vr.to + 1 : Vr.from - 1),
+           dr = Wr.length + 1;
+         if (or) {
+           mr.push({
+             from: Vr.to,
+             to: Wr.to
+           }, {
+ ... (40 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L749-L770` → after: `L16121-L16124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R16121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L16121-L16124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L16121-L16124) · [Before (L749-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L749-L770)

```diff
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt;
-       return Ut(tt, function(tt) {
-         var pt;
-         return [...tt.creatorGrants.map((tt => ({
-           list: "creatorGrants",
-           value: tt
-         }))), ...tt.manifest.games.map((tt => ({
-           list: "games",
-           value: tt
-         }))), ...tt.manifest.videoSegments.map((tt => ({
-           list: "videoSegments",
-           value: tt
-         }))), ...tt.manifest.telemetrySegments.map((tt => ({
-           list: "telemetrySegments",
-           value: tt
-         }))), ...(null !== (pt = tt.manifest.domSegments) && void 0 !== pt ? pt : []).map((tt => ({
- ... (6 more removed lines; see GitHub link above)
+       return Wr => {
+         let {
+           state: or,
+           dispatch: mr
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L772` → after: `L16126-L16184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R16126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L16126-L16184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L16126-L16184) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L772)

```diff
-         return pt
+         if (or.readOnly) return !1;
+         let xr = or.changeByRange((Wr => {
+           let {
+             from: mr,
+             to: xr
+           } = Wr, Vr = or.doc.lineAt(mr), dr = !rr && mr == xr && function(rr, Wr) {
+             if (/\(\)|\[\]|\{\}/.test(rr.sliceDoc(Wr - 1, Wr + 1))) return {
+               from: Wr,
+               to: Wr
+             };
+             let or, mr = (0, Rr.sb)(rr).resolveInner(Wr),
+               xr = mr.childBefore(Wr),
+               Vr = mr.childAfter(Wr);
+             return xr && Vr && xr.to <= Wr && Vr.from >= Wr && (or = xr.type.prop(gr.h.closedBy)) && or.indexOf(Vr.name) > -1 && rr.doc.lineAt(xr.to).from == rr.doc.lineAt(Vr.from).from && !/\S/.test(rr.sliceDoc(xr.to, Vr.from)) ? {
+               from: xr.to,
+               to: Vr.from
+ ... (43 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L775-L778` → after: `L16187-L16831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R16187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L16187-L16831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L16187-L16831) · [Before (L775-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L775-L778)

```diff
-   },
-   44325: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Lt
+     const eW = rr => {
+         let {
+           state: Wr,
+           dispatch: or
+         } = rr;
+         return !Wr.readOnly && (or(Wr.update(tW(Wr, ((rr, or) => {
+           or.push({
+             from: rr.from,
+             insert: Wr.facet(Rr.hb)
+           })
+         })), {
+           userEvent: "input.indent"
+         })), !0)
+       },
+       IW = rr => {
+         let {
+ ... (629 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L780` → after: `L16833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R16833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L16833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L16833) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L780)

```diff
-     class Lt extends Error {
+     class No {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L782-L783` → after: `L16835-L17035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R16835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L16835-L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L16835-L17035) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L782-L783)

```diff
-         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(tt), this.status = pt, this.storageCode = ht
+         this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Wr, this.timeoutMS = Wr, this.callbacks.push(rr)
+       }
+       yn() {
+         if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
+           this.isTimeExhausted = !0;
+           var rr = this.callbacks.slice();
+           this.callbacks.length = 0, rr.forEach((rr => {
+             try {
+               rr()
+             } catch (Wr) {
+               console.error("TimeoutLatch callback error:", Wr)
+             }
+           }))
+         }
+       }
+       cancel() {
+ ... (185 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L787` → after: `L17112-L17137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R17112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L17112-L17137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L17112-L17137) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L787)

```diff
-   44293: (tt, pt, ht) => {
+   53244: (rr, Wr, or) => {
+     function mr() {
+       var rr = arguments[0];
+       "string" == typeof rr && (rr = document.createElement(rr));
+       var Wr = 1,
+         or = arguments[1];
+       if (or && "object" == typeof or && null == or.nodeType && !Array.isArray(or)) {
+         for (var mr in or)
+           if (Object.prototype.hasOwnProperty.call(or, mr)) {
+             var Vr = or[mr];
+             "string" == typeof Vr ? rr.setAttribute(mr, Vr) : null != Vr && (rr[mr] = Vr)
+           } Wr++
+       }
+       for (; Wr < arguments.length; Wr++) xr(rr, arguments[Wr]);
+       return rr
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L789-L799` → after: `L17139-L17140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R17139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L17139-L17140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L17139-L17140) · [Before (L789-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L789-L799)

```diff
-       d: () => Rt,
-       h: () => At,
-       j: () => bt,
-       k: () => Ut,
-       m: () => Lt
-     });
-     const Lt = "/index/replay/timeline",
-       Rt = 102400,
-       At = 100,
-       bt = 64,
-       Ut = 32768
+       c: () => mr
+     })
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L801` → after: `L17142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R17142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L17142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L17142) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L801)

```diff
-   44286: (tt, pt, ht) => {
+   53236: (rr, Wr, or) => {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L803-L808` → after: `L17144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R17144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L17144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L17144) · [Before (L803-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L803-L808)

```diff
-       d: () => Ut,
-       h: () => Gt,
-       k: () => Rt,
-       n: () => At,
-       o: () => Lt,
-       s: () => bt
+       b: () => Zr
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L810-L812` → after: `L17146-L17154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R17146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L17146-L17154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L17146-L17154) · [Before (L810-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L810-L812)

```diff
-     const Lt = "/index/replay/segment-upload-url",
-       Rt = "/index/replay/manifest";
-     const At = 65536;
+     const mr = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
+       xr = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
+       Vr = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
+     class Zr {
+       constructor(rr, Wr) {
+         this.rules = [];
+         let {
+           finish: or
+         } = Wr || {};
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L814-L817` → after: `L17156-L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R17156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L17156-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L17156-L17226) · [Before (L814-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L814-L817)

```diff
-     function bt(tt) {
-       return {
-         count: Math.ceil(tt.segmentDurationMs / tt.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * tt.bitrate / 8 * (tt.partDurationMs / 1e3)) + 32768
+         function mr(rr) {
+           return /^@/.test(rr) ? [rr] : rr.split(/,\s*/)
+         }
+ 
+         function xr(rr, Wr, Vr, Zr) {
+           let dr = [],
+             Rr = /^@(\w+)\b/.exec(rr[0]),
+             gr = Rr && "keyframes" == Rr[1];
+           if (Rr && null == Wr) return Vr.push(rr[0] + ";");
+           for (let or in Wr) {
+             let Zr = Wr[or];
+             if (/&/.test(or)) xr(or.split(/,\s*/).map((Wr => rr.map((rr => Wr.replace(/&/, rr))))).reduce(((rr, Wr) => rr.concat(Wr))), Zr, Vr);
+             else if (Zr && "object" == typeof Zr) {
+               if (!Rr) throw new RangeError("The value of a property (" + or + ") should be a primitive value.");
+               xr(mr(or), Zr, dr, gr)
+             } else null != Zr && dr.push(or.replace(/_.*/, "").replace(/[A-Z]/g, (rr => "-" + rr.toLowerCase())) + ": " + Zr + ";")
+ ... (55 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (174 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L4)

```diff
-   44371: (tt, pt, ht) => {
+   53231: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L6-L7` → after: `L6-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L6-L28) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L6-L7)

```diff
-       b: () => ie,
-       f: () => HO
+       c: () => DW,
+       g: () => kr,
+       ChangeSet: () => hr,
+       j: () => wW,
+       n: () => Mr,
+       q: () => cW,
+       r: () => Hr,
+       v: () => Or,
+       y: () => xW,
+       E: () => MW,
+       A: () => JW,
+       F: () => GW,
+       H: () => LW,
+       I: () => Pr,
+       M: () => Nr,
+       P: () => lW,
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L9-L141` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L30-L31) · [Before (L9-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L9-L141)

```diff
-     const Lt = "0.9.4",
-       Rt = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: Lt
-       };
-     var At = Rt;
-     const bt = "$early_access_features",
-       Ut = "$active_feature_flags",
-       Gt = "$feature_flag_details",
-       et = "$feature_flag_errors",
-       kt = "$feature_flag_evaluated_at",
-       mt = "$feature_flag_request_id",
-       Tt = "$minimal_flag_called_events",
-       Ot = "$enabled_feature_flags",
- ... (117 more removed lines; see GitHub link above)
+     let mr = [],
+       xr = [];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L144-L159` → after: `L34-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L34-L40) · [Before (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L144-L159)

```diff
-       var pt;
-       const ht = [];
-       return null !== (pt = JSON.stringify(tt, (function(tt, pt) {
-         if ("bigint" == typeof pt) return pt.toString();
-         if ("function" != typeof pt && "symbol" != typeof pt) {
-           if (pt instanceof Error) return {
-             name: pt.name,
-             message: pt.message,
-             stack: pt.stack
-           };
-           if (pt && "object" == typeof pt) {
-             for (; ht.length > 0 && ht[ht.length - 1] !== this;) ht.pop();
-             if (ht.includes(pt)) return "[Circular]";
-             ht.push(pt)
-           }
-           return pt
+       if (rr < 768) return !1;
+       for (let Wr = 0, or = mr.length;;) {
+         let Vr = Wr + or >> 1;
+         if (rr < mr[Vr]) or = Vr;
+         else {
+           if (!(rr >= xr[Vr])) return !0;
+           Wr = Vr + 1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L161` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L42-L43) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L161)

```diff
-       }))) && void 0 !== pt ? pt : "null"
+         if (Wr == or) return !1
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L191-L192` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L47-L52) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L191-L192)

```diff
-       return null === tt || "object" != typeof tt
-     }
+       return rr >= 127462 && rr <= 127487
+     }(() => {
+       let rr = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+       for (let Wr = 0, or = 0; Wr < rr.length; Wr++)(Wr % 2 ? xr : mr).push(or += rr[Wr])
+     })();
+     const dr = 8205;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L195` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L55) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L195)

```diff
-       return {}.toString.call(tt) === `[object ${pt}]`
+       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? gr : Xr)(rr, Wr, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L198-L207` → after: `L58-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L58-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L58-L74) · [Before (L198-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L198-L207)

```diff
-     function nh(tt) {
-       switch ({}.toString.call(tt)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return Zh(tt, Error)
+     function gr(rr, Wr, or) {
+       if (Wr == rr.length) return Wr;
+       Wr && Sr(rr.charCodeAt(Wr)) && Er(rr.charCodeAt(Wr - 1)) && Wr--;
+       let mr = nr(rr, Wr);
+       for (Wr += Br(mr); Wr < rr.length;) {
+         let xr = nr(rr, Wr);
+         if (mr == dr || xr == dr || or && Vr(xr)) Wr += Br(xr), mr = xr;
+         else {
+           if (!Zr(xr)) break;
+           {
+             let or = 0,
+               mr = Wr - 2;
+             for (; mr >= 0 && Zr(nr(rr, mr));) or++, mr -= 2;
+             if (or % 2 == 0) break;
+             Wr += 2
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L211-L212` → after: `L79-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L79-L85) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L211-L212)

```diff
-     function vh(tt) {
-       return "u" > typeof Event && Zh(tt, Event)
+     function Xr(rr, Wr, or) {
+       for (; Wr > 0;) {
+         let mr = gr(rr, Wr - 2, or);
+         if (mr < Wr) return mr;
+         Wr--
+       }
+       return 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L216-L220` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L89-L92) · [Before (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L216-L220)

```diff
-       try {
-         return tt instanceof pt
-       } catch (tt) {
-         return !1
-       }
+       let or = rr.charCodeAt(Wr);
+       if (!Er(or) || Wr + 1 == rr.length) return or;
+       let mr = rr.charCodeAt(Wr + 1);
+       return Sr(mr) ? mr - 56320 + (or - 55296 << 10) + 65536 : or
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L226-L233` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L95-L96) · [Before (L226-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L226-L233)

```diff
-     function xh(tt, pt, ht, Lt, Rt, At, bt) {
-       try {
-         var Ut = tt[At](bt),
-           Gt = Ut.value
-       } catch (tt) {
-         return void ht(tt)
-       }
-       Ut.done ? pt(Gt) : Promise.resolve(Gt).then(Lt, Rt)
+     function Sr(rr) {
+       return rr >= 56320 && rr < 57344
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L237-L252` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L100) · [Before (L237-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L237-L252)

```diff
-       return function() {
-         var pt = this,
-           ht = arguments;
-         return new Promise((function(Lt, Rt) {
-           var At = tt.apply(pt, ht);
- 
-           function bt(tt) {
-             xh(At, Lt, Rt, bt, Ut, "next", tt)
-           }
- 
-           function Ut(tt) {
-             xh(At, Lt, Rt, bt, Ut, "throw", tt)
-           }
-           bt(void 0)
-         }))
-       }
+       return rr >= 55296 && rr < 56320
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L274-L275` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L103-L104) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L274-L275)

```diff
-     function ah(tt, pt, ht, Lt, Rt) {
-       return pt > ht && (Lt.warn("min cannot be greater than max."), pt = ht), sh(tt) ? tt > ht ? (Lt.warn(" cannot be  greater than max: " + ht + ". Using max value instead."), ht) : pt > tt ? (Lt.warn(" cannot be less than min: " + pt + ". Using min value instead."), pt) : tt : … [truncated]
+     function Br(rr) {
+       return rr < 65536 ? 1 : 2
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L277-L279` → after: `L106-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L106-L109) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L277-L279)

```diff
-     var Eh = class {
-       constructor(tt) {
-         this._buckets = {}, this._onBucketRateLimited = tt._onBucketRateLimited, this._bucketSize = ah(tt.bucketSize, 0, 100, tt._logger), this._refillRate = ah(tt.refillRate, 0, this._bucketSize, tt._logger), this._refillInterval = ah(tt.refillInterval, 0, 864e5, tt._logger)
+     class Nr {
+       lineAt(rr) {
+         if (rr < 0 || rr > this.length) throw new RangeError(`Invalid position ${rr} in document of length ${this.length}`);
+         return this.lineInner(rr, !1, 1, 0)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L281-L283` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L111-L113) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L281-L283)

```diff
-       _applyRefill(tt, pt) {
-         const ht = Math.floor((pt - tt.lastAccess) / this._refillInterval);
-         ht > 0 && (tt.tokens = Math.min(tt.tokens + ht * this._refillRate, this._bucketSize), tt.lastAccess = tt.lastAccess + ht * this._refillInterval)
+       line(rr) {
+         if (rr < 1 || rr > this.lines) throw new RangeError(`Invalid line number ${rr} in ${this.lines}-line document`);
+         return this.lineInner(rr, !0, 1, 0)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L285-L293` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L115-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L115-L118) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L285-L293)

```diff
-       consumeRateLimit(tt) {
-         var pt;
-         const ht = Date.now(),
-           Lt = String(tt);
-         let Rt = this._buckets[Lt];
-         return Rt ? this._applyRefill(Rt, ht) : (Rt = {
-           tokens: this._bucketSize,
-           lastAccess: ht
-         }, this._buckets[Lt] = Rt), 0 === Rt.tokens || (Rt.tokens--, 0 === Rt.tokens && (null === (pt = this._onBucketRateLimited) || void 0 === pt || pt.call(this, tt)), 0 === Rt.tokens)
+       replace(rr, Wr, or) {
+         [rr, Wr] = Fr(this, rr, Wr);
+         let mr = [];
+         return this.decompose(0, rr, mr, 2), or.length && or.decompose(0, or.length, mr, 3), this.decompose(Wr, this.length, mr, 1), zr.from(mr, this.length - (Wr - rr) + or.length)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L295-L296` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L120-L121) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       append(rr) {
+         return this.replace(this.length, this.length, rr)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L298-L440` → after: `L123-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L123-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L123-L138) · [Before (L298-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L298-L440)

```diff
-     };
-     const Sh = "Mobile",
-       Jh = "Android",
-       tL = "Tablet",
-       pL = "Android Tablet",
-       hL = "iPad",
-       LL = "Apple Watch",
-       RL = "Safari",
-       AL = "BlackBerry",
-       bL = "Samsung Internet",
-       UL = "Chrome",
-       GL = "Chrome iOS",
-       eL = "Internet Explorer",
-       kL = "Internet Explorer Mobile",
-       mL = "Opera",
-       TL = "Microsoft Edge",
- ... (127 more removed lines; see GitHub link above)
+       slice(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
+         [rr, Wr] = Fr(this, rr, Wr);
+         let or = [];
+         return this.decompose(rr, Wr, or, 0), zr.from(or, Wr - rr)
+       }
+       eq(rr) {
+         if (rr == this) return !0;
+         if (rr.length != this.length || rr.lines != this.lines) return !1;
+         let Wr = this.scanIdentical(rr, 1),
+           or = this.length - this.scanIdentical(rr, -1),
+           mr = new Kr(this),
+           xr = new Kr(rr);
+         for (let Vr = Wr, Zr = Wr;;) {
+           if (mr.next(Vr), xr.next(Vr), Vr = 0, mr.lineBreak != xr.lineBreak || mr.done != xr.done || mr.value != xr.value) return !1;
+           if (Zr += mr.value.length, mr.done || Zr >= or) return !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L442-L480` → after: `L140-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L140-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L140-L150) · [Before (L442-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L442-L480)

```diff
-         return ["", ""]
-       },
-       JL = function(tt) {
-         return xL.test(tt) ? fL : wL.test(tt) ? KL : NL.test(tt) ? iL : new RegExp(BL, "i").test(tt) ? BL : new RegExp("(Windows Phone|WPDesktop)", "i").test(tt) ? QL : /iPad/.test(tt) ? hL : /iPod/.test(tt) ? "iPod Touch" : /iPhone/.test(tt) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\ … [truncated]
-       },
-       tR = function(tt, pt) {
-         var ht;
-         const Lt = JL(tt);
-         return Lt === hL || Lt === pL || "Kobo" === Lt || "Kindle Fire" === Lt || Lt === ML ? tL : Lt === fL || Lt === iL || Lt === KL || Lt === BL ? "Console" : Lt === LL ? "Wearable" : Lt ? Sh : "Android" === (null == pt ? void 0 : pt.userAgentDataPlatform) && (null !== (ht = n … [truncated]
-         var Rt, At, bt
-       },
-       pR = /\bFBAV\/(\d+(?:\.\d+)*)/i,
-       hR = [
-         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
-         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
-         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", pR],
- ... (23 more removed lines; see GitHub link above)
+       }
+       iter() {
+         return new Kr(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
+       }
+       iterRange(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
+         return new Lr(this, rr, Wr)
+       }
+       iterLines(rr, Wr) {
+         let or;
+         if (null == rr) or = this.iter();
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L482-L483` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L152-L154) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L482-L483)

```diff
-           const Lt = tt.charCodeAt(ht + 1);
-           56320 > Lt || Lt > 57343 ? pt += "\ufffd" : (pt += tt[ht] + tt[ht + 1], ht++)
+           null == Wr && (Wr = this.lines + 1);
+           let mr = this.line(rr).from;
+           or = this.iterRange(mr, Math.max(mr, Wr == this.lines + 1 ? this.length : Wr <= 1 ? 0 : this.line(Wr - 1).to))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L488-L495` → after: `L171-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L171-L178) · [Before (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L488-L495)

```diff
- 
-     function bR(tt, pt) {
-       if (!pt) return tt;
-       let ht = [];
-       try {
-         ht = Object.keys(pt)
-       } catch (tt) {
-         ht = []
+     class Ur extends Nr {
+       constructor(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(rr) {
+           let Wr = -1;
+           for (let or of rr) Wr += or.length + 1;
+           return Wr
+         }(rr);
+         super(), this.text = rr, this.length = Wr
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L497-L502` → after: `L180-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L180-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L180-L191) · [Before (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L497-L502)

```diff
-       for (const Lt of ht) {
-         let ht;
-         try {
-           ht = pt[Lt]
-         } catch (tt) {
-           ht = RR
+       get lines() {
+         return this.text.length
+       }
+       get children() {
+         return null
+       }
+       lineInner(rr, Wr, or, mr) {
+         for (let xr = 0;; xr++) {
+           let Vr = this.text[xr],
+             Zr = mr + Vr.length;
+           if ((Wr ? or : Zr) >= rr) return new Qr(mr, Zr, or, Vr);
+           mr = Zr + 1, or++
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L511-L536` → after: `L194-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L194-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L194-L223) · [Before (L511-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L511-L536)

```diff
-       return tt
-     }
-     Date, Date;
-     const UR = 3e5;
-     var GR = class {
-       record(tt) {
-         if ("too-large" === tt.kind) return;
-         if ("retry-later" !== tt.kind) return void this.reset();
-         if (!tt.retryAfterMs) return;
-         const pt = this.isOpen(),
-           ht = Date.now(),
-           Lt = Math.min(tt.retryAfterMs, UR);
-         if (!pt) return this._installedAt = ht, void(this._until = ht + Lt);
-         this._until = Math.max(this._until, Math.min(ht + Lt, this._installedAt + UR))
-       }
-       remainingMs() {
- ... (10 more removed lines; see GitHub link above)
+       decompose(rr, Wr, or, mr) {
+         let xr = rr <= 0 && Wr >= this.length ? this : new Ur(pr(this.text, rr, Wr), Math.min(Wr, this.length) - Math.max(0, rr));
+         if (1 & mr) {
+           let rr = or.pop(),
+             Wr = Dr(xr.text, rr.text.slice(), 0, xr.length);
+           if (Wr.length <= 32) or.push(new Ur(Wr, rr.length + xr.length));
+           else {
+             let rr = Wr.length >> 1;
+             or.push(new Ur(Wr.slice(0, rr)), new Ur(Wr.slice(rr)))
+           }
+         } else or.push(xr)
+       }
+       replace(rr, Wr, or) {
+         if (!(or instanceof Ur)) return super.replace(rr, Wr, or);
+         [rr, Wr] = Fr(this, rr, Wr);
+         let mr = Dr(this.text, Dr(or.text, pr(this.text, 0, rr)), Wr),
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L538-L539` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L225-L226) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       flatten(rr) {
+         for (let Wr of this.text) rr.push(Wr)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L541-L570` → after: `L228-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L228-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L228-L235) · [Before (L541-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L541-L570)

```diff
-     };
-     const eR = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
- 
-     function kR(tt, pt) {
-       return "string" == typeof(ht = tt) && eR.test(ht) ? tt : pt();
-       var ht
-     }
- 
-     function mR(tt, pt) {
-       const ht = new Error(pt);
-       try {
-         Object.defineProperty(ht, "name", {
-           value: tt,
-           writable: !0,
-           enumerable: !0,
-           configurable: !0
- ... (14 more removed lines; see GitHub link above)
+       scanIdentical() {
+         return 0
+       }
+       static split(rr, Wr) {
+         let or = [],
+           mr = -1;
+         for (let xr of rr) or.push(xr), mr += xr.length + 1, 32 == or.length && (Wr.push(new Ur(or, mr)), or = [], mr = -1);
+         return mr > -1 && Wr.push(new Ur(or, mr)), Wr
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L573-L592` → after: `L238-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L238-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L238-L273) · [Before (L573-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L573-L592)

```diff
- 
-     function rR(tt, pt) {
-       const ht = setTimeout(tt, pt);
-       return null != ht && ht.unref && (null == ht || ht.unref()), ht
-     }
- 
-     function fR(tt, pt, ht) {
-       return KR.apply(this, arguments)
-     }
- 
-     function KR() {
-       return (KR = Hh((function*(tt, pt, ht) {
-         let Lt;
-         try {
-           return yield Promise.race([tt, new Promise(((tt, Rt) => {
-             Lt = rR((() => {
- ... (4 more removed lines; see GitHub link above)
+     class zr extends Nr {
+       constructor(rr, Wr) {
+         super(), this.children = rr, this.length = Wr, this.lines = 0;
+         for (let or of rr) this.lines += or.lines
+       }
+       lineInner(rr, Wr, or, mr) {
+         for (let xr = 0;; xr++) {
+           let Vr = this.children[xr],
+             Zr = mr + Vr.length,
+             dr = or + Vr.lines - 1;
+           if ((Wr ? dr : Zr) >= rr) return Vr.lineInner(rr, Wr, or, mr);
+           mr = Zr + 1, or = dr + 1
+         }
+       }
+       decompose(rr, Wr, or, mr) {
+         for (let xr = 0, Vr = 0; Vr <= Wr && xr < this.children.length; xr++) {
+ ... (20 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L594-L597` → after: `L275-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L275-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L275-L289) · [Before (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L594-L597)

```diff
-             }), pt)
-           }))])
-         } finally {
-           clearTimeout(Lt)
+               return super.replace(xr, Zr, dr)
+             }
+             xr = Zr + 1
+           }
+         return super.replace(rr, Wr, or)
+       }
+       sliceString(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
+           or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
+         [rr, Wr] = Fr(this, rr, Wr);
+         let mr = "";
+         for (let xr = 0, Vr = 0; xr < this.children.length && Vr <= Wr; xr++) {
+           let Zr = this.children[xr],
+             dr = Vr + Zr.length;
+           Vr > rr && xr && (mr += or), rr < dr && Wr > Vr && (mr += Zr.sliceString(rr - Vr, Wr - Vr, or)), Vr = dr + 1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L599-L608` → after: `L291-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L291-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L291-L323) · [Before (L599-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L599-L608)

```diff
-       }))).apply(this, arguments)
-     }
- 
-     function iR(tt) {
-       return iR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
-         return typeof tt
-       } : function(tt) {
-         return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
-       }, iR(tt)
-     }
+         return mr
+       }
+       flatten(rr) {
+         for (let Wr of this.children) Wr.flatten(rr)
+       }
+       scanIdentical(rr, Wr) {
+         if (!(rr instanceof zr)) return 0;
+         let or = 0,
+           [mr, xr, Vr, Zr] = Wr > 0 ? [0, 0, this.children.length, rr.children.length] : [this.children.length - 1, rr.children.length - 1, -1, -1];
+         for (;; mr += Wr, xr += Wr) {
+           if (mr == Vr || xr == Zr) return or;
+           let dr = this.children[mr],
+             Rr = rr.children[xr];
+           if (dr != Rr) return or + dr.scanIdentical(Rr, Wr);
+           or += dr.length + 1
+         }
+ ... (17 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L610-L629` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L325-L330) · [Before (L610-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L610-L629)

```diff
-     function qR(tt, pt, ht) {
-       return (pt = function(tt) {
-         var pt = function(tt) {
-           if ("object" != iR(tt) || !tt) return tt;
-           var pt = tt[Symbol.toPrimitive];
-           if (void 0 !== pt) {
-             var ht = pt.call(tt, "string");
-             if ("object" != iR(ht)) return ht;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(tt)
-         }(tt);
-         return "symbol" == iR(pt) ? pt : pt + ""
-       }(pt)) in tt ? Object.defineProperty(tt, pt, {
-         value: ht,
-         enumerable: !0,
- ... (4 more removed lines; see GitHub link above)
+         function Xr(rr) {
+           let Wr;
+           if (rr.lines > xr && rr instanceof zr)
+             for (let or of rr.children) Xr(or);
+           else rr.lines > Vr && (dr > Vr || !dr) ? (nr(), Zr.push(rr)) : rr instanceof Ur && dr && (Wr = gr[gr.length - 1]) instanceof Ur && rr.lines + Wr.lines <= 32 ? (dr += rr.lines, Rr += rr.length + 1, gr[gr.length - 1] = new Ur(Wr.text.concat(rr.text), Wr.length + 1 + rr.le … [truncated]
+         }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L631-L637` → after: `L332-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L332-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L332-L336) · [Before (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L631-L637)

```diff
-     function oR(tt, pt) {
-       var ht = Object.keys(tt);
-       if (Object.getOwnPropertySymbols) {
-         var Lt = Object.getOwnPropertySymbols(tt);
-         pt && (Lt = Lt.filter((function(pt) {
-           return Object.getOwnPropertyDescriptor(tt, pt).enumerable
-         }))), ht.push.apply(ht, Lt)
+         function nr() {
+           0 != dr && (Zr.push(1 == gr.length ? gr[0] : zr.from(gr, Rr)), Rr = -1, dr = gr.length = 0)
+         }
+         for (let Sr of rr) Xr(Sr);
+         return nr(), 1 == Zr.length ? Zr[0] : new zr(Zr, Wr)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L642-L649` → after: `L340-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L340-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L340-L346) · [Before (L642-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L642-L649)

```diff
-     function IR(tt) {
-       for (var pt = 1; arguments.length > pt; pt++) {
-         var ht = null != arguments[pt] ? arguments[pt] : {};
-         pt % 2 ? oR(Object(ht), !0).forEach((function(pt) {
-           qR(tt, pt, ht[pt])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(ht)) : oR(Object(ht)).forEach((function(pt) {
-           Object.defineProperty(tt, pt, Object.getOwnPropertyDescriptor(ht, pt))
-         }))
+     function Dr(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
+       for (let xr = 0, Vr = 0, Zr = !0; Vr < rr.length && xr <= mr; Vr++) {
+         let dr = rr[Vr],
+           Rr = xr + dr.length;
+         Rr >= or && (Rr > mr && (dr = dr.slice(0, mr - xr)), xr < or && (dr = dr.slice(or - xr)), Zr ? (Wr[Wr.length - 1] += dr, Zr = !1) : Wr.push(dr)), xr = Rr + 1
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L688` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L352) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L688)

```diff
-       return tt && ht ? pt.length === Object.keys(ht).length && pt.every((pt => tt[pt] === ht[pt])) : tt === ht
+       return Dr(rr, [""], Wr, or)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L690-L706` → after: `L354-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L354-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L354-L380) · [Before (L690-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L690-L706)

```diff
-     var jR = class {
-       constructor(tt, pt) {
-         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = tt, this.stackParser = pt, this.modifiers = ht
-       }
-       buildFromUnknown(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const ht = pt && pt.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           Lt = this.buildCoercingContext(ht, pt, 0).apply(tt),
-           Rt = this.buildParsingContext(pt),
-           At = this.parseStacktrace(Lt, Rt);
-         return {
-           $exception_list: this.convertToExceptionList(At, ht),
- ... (1 more removed lines; see GitHub link above)
+     Nr.empty = new Ur([""], 0);
+     class Kr {
+       constructor(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.dir = Wr, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [rr], this.offsets = [Wr > 0 ? 1 : (rr instanceof Ur ? rr.text.length : rr.children.length) << 1]
+       }
+       nextInner(rr, Wr) {
+         for (this.done = this.lineBreak = !1;;) {
+           let or = this.nodes.length - 1,
+             mr = this.nodes[or],
+             xr = this.offsets[or],
+             Vr = xr >> 1,
+             Zr = mr instanceof Ur ? mr.text.length : mr.children.length;
+           if (Vr == (Wr > 0 ? Zr : 0)) {
+             if (0 == or) return this.done = !0, this.value = "", this;
+             Wr > 0 && this.offsets[or - 1]++, this.nodes.pop(), this.offsets.pop()
+ ... (11 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L709-L714` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L383-L385) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L709-L714)

```diff
-       modifyFrames(tt) {
-         var pt = this;
-         return Hh((function*() {
-           for (const ht of tt) ht.stacktrace && ht.stacktrace.frames && Qh(ht.stacktrace.frames) && (ht.stacktrace.frames = yield pt.applyModifiers(ht.stacktrace.frames));
-           return tt
-         }))()
+       next() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return rr < 0 && (this.nextInner(-rr, -this.dir), rr = this.value.length), this.nextInner(rr, this.dir)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L716-L723` → after: `L387-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L387-L390) · [Before (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L716-L723)

```diff
-       coerceFallback(tt) {
-         var pt;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (pt = tt.syntheticException) || void 0 === pt ? void 0 : pt.stack,
-           synthetic: !0
-         }
+     }
+     class Lr {
+       constructor(rr, Wr, or) {
+         this.value = "", this.done = !1, this.cursor = new Kr(rr, Wr > or ? -1 : 1), this.pos = Wr > or ? rr.length : 0, this.from = Math.min(Wr, or), this.to = Math.max(Wr, or)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L725-L735` → after: `L392-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L392-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L392-L400) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L725-L735)

```diff
-       parseStacktrace(tt, pt) {
-         var ht;
-         let Lt, Rt;
-         if (null != tt.cause && (Lt = this.parseStacktrace(tt.cause, pt)), "" != tt.stack && null != tt.stack) try {
-           Rt = this.applyChunkIds(this.stackParser(tt.stack, tt.synthetic ? pt.skipFirstLines : 0), pt.chunkIdMap)
-         } catch (tt) {}
-         return IR(IR({}, tt), {}, {
-           cause: Lt,
-           stack: Rt,
-           errors: null === (ht = tt.errors) || void 0 === ht ? void 0 : ht.map((tt => this.parseStacktrace(tt, pt)))
-         })
+       nextInner(rr, Wr) {
+         if (Wr < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
+         rr += Math.max(0, Wr < 0 ? this.pos - this.to : this.from - this.pos);
+         let or = Wr < 0 ? this.pos - this.from : this.to - this.pos;
+         rr > or && (rr = or), or -= rr;
+         let {
+           value: mr
+         } = this.cursor.next(rr);
+         return this.pos += (mr.length + rr) * Wr, this.value = mr.length <= or ? mr : Wr < 0 ? mr.slice(mr.length - or) : mr.slice(0, or), this.done = !this.value, this
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L737-L738` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L402-L404) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L737-L738)

```diff
-       applyChunkIds(tt, pt) {
-         return tt.map((tt => (tt.filename && pt && (tt.chunk_id = pt[tt.filename]), tt)))
+       next() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return rr < 0 ? rr = Math.max(rr, this.from - this.pos) : rr > 0 && (rr = Math.min(rr, this.to - this.pos)), this.nextInner(rr, this.cursor.dir)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L740-L743` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L406-L407) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L740-L743)

```diff
-       applyCoercers(tt, pt) {
-         for (const ht of this.coercers)
-           if (ht.match(tt)) return ht.coerce(tt, pt);
-         return this.coerceFallback(pt)
+       get lineBreak() {
+         return this.cursor.lineBreak && "" != this.value
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L745-L792` → after: `L409-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L409-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L409-L412) · [Before (L745-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L745-L792)

```diff
-       applyModifiers(tt) {
-         var pt = this;
-         return Hh((function*() {
-           let ht = tt;
-           for (const tt of pt.modifiers) ht = yield tt(ht);
-           return ht
-         }))()
-       }
-       convertToExceptionList(tt, pt) {
-         const ht = [],
-           Lt = (tt, Rt, At) => {
-             var bt;
-             const Ut = ht.length,
-               Gt = void 0 === Rt ? IR(IR({
-                 type: "string" == typeof pt.type && pt.type.length > 0 ? pt.type : "generic"
-               }, "boolean" == typeof pt.handled ? {
- ... (32 more removed lines; see GitHub link above)
+     }
+     class lr {
+       constructor(rr) {
+         this.inner = rr, this.afterBreak = !0, this.value = "", this.done = !1
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L794-L808` → after: `L414-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L414-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L414-L421) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L794-L808)

```diff
-       getAggregateErrors(tt) {
-         try {
-           if (nh(tt)) {
-             let ht = Object.getPrototypeOf(tt);
-             for (let Lt = 0; ht && 100 > Lt; Lt++) {
-               var pt;
-               const Lt = null === (pt = Object.getOwnPropertyDescriptor(ht, "constructor")) || void 0 === pt ? void 0 : pt.value;
-               if ("function" == typeof Lt && "AggregateError" === Lt.name) {
-                 const pt = tt.errors;
-                 return Qh(pt) ? pt : void 0
-               }
-               ht = Object.getPrototypeOf(ht)
-             }
-           }
-         } catch (tt) {}
+       next() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           {
+             done: Wr,
+             lineBreak: or,
+             value: mr
+           } = this.inner.next(rr);
+         return Wr && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Wr ? (this.done = !0, this.value = "") : or ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = mr, this.afterBreak = !1), this
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L810-L885` → after: `L423-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L423-L424) · [Before (L810-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L810-L885)

```diff
-       buildCoercingContext(tt, pt) {
-         var ht = this;
-         let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Rt = 0,
-           At = 0,
-           bt = !1;
-         const Ut = new Set,
-           Gt = [],
-           et = {},
-           kt = function(tt, pt) {
-             let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const kt = mt(pt, Lt),
-               Tt = kt.apply;
-             if (kt.apply = pt => {
-                 Gt.push(tt);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       get lineBreak() {
+         return !1
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L949-L965` → after: `L427-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L427-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L427-L437) · [Before (L949-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L949-L965)

```diff
- 
-     function wR(tt) {
-       for (let pt = 1; 10 >= pt; pt++) {
-         const ht = tt.length - 2 * pt;
-         if (0 > ht) break;
-         let Lt = !0;
-         for (let Rt = 0; pt > Rt; Rt++)
-           if (!NR(tt[ht + Rt], tt[ht + pt + Rt])) {
-             Lt = !1;
-             break
-           } if (Lt) {
-           for (let Lt = 0; pt > Lt; Lt++) tt[ht + Lt] = tt[ht + pt + Lt];
-           return tt.length = ht + pt, {
-             start: ht,
-             length: pt
-           }
- ... (1 more removed lines; see GitHub link above)
+     "undefined" != typeof Symbol && (Nr.prototype[Symbol.iterator] = function() {
+       return this.iter()
+     }, Kr.prototype[Symbol.iterator] = Lr.prototype[Symbol.iterator] = lr.prototype[Symbol.iterator] = function() {
+       return this
+     });
+     class Qr {
+       constructor(rr, Wr, or, mr) {
+         this.from = rr, this.to = Wr, this.number = or, this.text = mr
+       }
+       get length() {
+         return this.to - this.from
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L969-L972` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L441-L442) · [Before (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L969-L972)

```diff
-     function xR(tt, pt) {
-       const ht = pt.start + pt.length,
-         Lt = VR(tt, pt);
-       Lt && tt.splice(ht + Lt === tt.length ? ht : pt.start, Lt)
+     function Fr(rr, Wr, or) {
+       return [Wr = Math.max(0, Math.min(rr.length, Wr)), Math.max(Wr, Math.min(rr.length, or))]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L976-L978` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L446) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L976-L978)

```diff
-       let ht = pt.start;
-       for (; ht > 0 && NR(tt[ht - 1], tt[ht - 1 + pt.length]);) ht--;
-       return pt.start - ht
+       return Rr(rr, Wr, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L982-L985` → after: `L450-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L450-L456) · [Before (L982-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L982-L985)

```diff
-       const ht = pt.start + pt.length;
-       let Lt = ht;
-       for (; tt.length > Lt && NR(tt[Lt], tt[Lt - pt.length]);) Lt++;
-       return Lt - ht
+       let or = rr.charCodeAt(Wr);
+       if (!((mr = or) >= 55296 && mr < 56320) || Wr + 1 == rr.length) return or;
+       var mr;
+       let xr = rr.charCodeAt(Wr + 1);
+       return function(rr) {
+         return rr >= 56320 && rr < 57344
+       }(xr) ? xr - 56320 + (or - 55296 << 10) + 65536 : or
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L988-L992` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L459-L460) · [Before (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L988-L992)

```diff
-     function cR(tt, pt) {
-       const ht = pt[0];
-       let Lt = tt.length - (ht ? HR(tt, ht) : 0);
-       for (const Rt of pt) Lt -= VR(tt, Rt);
-       return Lt
+     function Ar(rr) {
+       return rr <= 65535 ? String.fromCharCode(rr) : (rr -= 65536, String.fromCharCode(55296 + (rr >> 10), 56320 + (1023 & rr)))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L995-L1001` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L463-L464) · [Before (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L995-L1001)

```diff
-     function zR(tt, pt, ht) {
-       for (let Lt = 0; tt.length > Lt; Lt++) {
-         const Rt = tt[(pt + Lt) % tt.length],
-           At = tt[(ht + Lt) % tt.length];
-         if (Rt !== At) return At > Rt
-       }
-       return !1
+     function fr(rr) {
+       return rr < 65536 ? 1 : 2
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1003-L1046` → after: `L466-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L466-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L466-L483) · [Before (L1003-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1003-L1046)

```diff
-     var aR = class {
-         match(tt) {
-           return this.isDOMException(tt) || this.isDOMError(tt)
-         }
-         coerce(tt, pt) {
-           const ht = Ch(tt.stack);
-           return {
-             type: this.getType(tt),
-             value: this.getValue(tt),
-             stack: ht ? tt.stack : void 0,
-             cause: tt.cause ? pt.next(tt.cause) : void 0,
-             synthetic: !1
-           }
-         }
-         getType(tt) {
-           return this.isDOMError(tt) ? "DOMError" : "DOMException"
- ... (28 more removed lines; see GitHub link above)
+     const wr = /\r\n?|\n/;
+     var Or = function(rr) {
+       return rr[rr.Simple = 0] = "Simple", rr[rr.TrackDel = 1] = "TrackDel", rr[rr.TrackBefore = 2] = "TrackBefore", rr[rr.TrackAfter = 3] = "TrackAfter", rr
+     }(Or || (Or = {}));
+     class kr {
+       constructor(rr) {
+         this.sections = rr
+       }
+       get length() {
+         let rr = 0;
+         for (let Wr = 0; Wr < this.sections.length; Wr += 2) rr += this.sections[Wr];
+         return rr
+       }
+       get newLength() {
+         let rr = 0;
+         for (let Wr = 0; Wr < this.sections.length; Wr += 2) {
+ ... (2 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1048-L1049` → after: `L485-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L485-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L485-L494) · [Before (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1048-L1049)

```diff
-         getType(tt) {
-           return tt.name || tt.constructor.name
+         return rr
+       }
+       get empty() {
+         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
+       }
+       iterGaps(rr) {
+         for (let Wr = 0, or = 0, mr = 0; Wr < this.sections.length;) {
+           let xr = this.sections[Wr++],
+             Vr = this.sections[Wr++];
+           Vr < 0 ? (rr(or, mr, xr), mr += xr) : mr += Vr, or += xr
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1051-L1053` → after: `L496-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L496-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L496-L505) · [Before (L1051-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1051-L1053)

```diff
-         getMessage(tt, pt) {
-           const ht = tt.message;
-           return String(ht.error && "string" == typeof ht.error.message ? ht.error.message : ht)
+       }
+       iterChangedRanges(rr) {
+         Gr(this, rr, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+       }
+       get invertedDesc() {
+         let rr = [];
+         for (let Wr = 0; Wr < this.sections.length;) {
+           let or = this.sections[Wr++],
+             mr = this.sections[Wr++];
+           mr < 0 ? rr.push(or, mr) : rr.push(mr, or)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1055-L1062` → after: `L507-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L507-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L507-L531) · [Before (L1055-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1055-L1062)

```diff
-         getStack(tt) {
-           try {
-             const pt = tt.stacktrace;
-             if ("string" == typeof pt && pt.length > 0) return pt;
-             const ht = tt.stack;
-             return "string" == typeof ht && ht.length > 0 ? ht : void 0
-           } catch (tt) {
-             return
+         return new kr(rr)
+       }
+       composeDesc(rr) {
+         return this.empty ? rr : rr.empty ? this : er(this, rr)
+       }
+       mapDesc(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return rr.empty ? this : tr(this, rr, Wr)
+       }
+       mapPos(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
+           or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Or.Simple,
+           mr = 0,
+           xr = 0;
+         for (let Vr = 0; Vr < this.sections.length;) {
+           let Zr = this.sections[Vr++],
+ ... (9 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1065-L1087` → after: `L535-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L535-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L535-L543) · [Before (L1065-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1065-L1087)

```diff
-       },
-       SR = class {
-         match(tt) {
-           return !!Fh(tt, "ErrorEvent") && (null != tt.error || this._hasUsableMessage(tt))
-         }
-         coerce(tt, pt) {
-           var ht;
-           if (null != tt.error) return pt.apply(tt.error);
-           const Lt = pt.apply(tt.message);
-           return IR(IR({}, Lt), {}, {
-             stack: null !== (ht = this._buildLocationStack(tt)) && void 0 !== ht ? ht : Lt.stack,
-             synthetic: !0
-           })
-         }
-         _hasUsableMessage(tt) {
-           return Ch(tt.message) && tt.message.length > 0
- ... (7 more removed lines; see GitHub link above)
+         if (rr > mr) throw new RangeError(`Position ${rr} is out of range for changeset of length ${mr}`);
+         return xr
+       }
+       touchesRange(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
+         for (let or = 0, mr = 0; or < this.sections.length && mr <= Wr;) {
+           let xr = mr + this.sections[or++];
+           if (this.sections[or++] >= 0 && mr <= Wr && xr >= rr) return !(mr < rr && xr > Wr) || "cover";
+           mr = xr
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1089-L1093` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L545) · [Before (L1089-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1089-L1093)

```diff
-       };
-     const JR = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
-     var tA = class {
-       match(tt) {
-         return "string" == typeof tt
+         return !1
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1095-L1102` → after: `L547-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L547-L552) · [Before (L1095-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1095-L1102)

```diff
-       coerce(tt, pt) {
-         var ht;
-         const [Lt, Rt] = this.getInfos(tt);
-         return {
-           type: null != Lt ? Lt : "Error",
-           value: null != Rt ? Rt : tt,
-           stack: null === (ht = pt.syntheticException) || void 0 === ht ? void 0 : ht.stack,
-           synthetic: !0
+       toString() {
+         let rr = "";
+         for (let Wr = 0; Wr < this.sections.length;) {
+           let or = this.sections[Wr++],
+             mr = this.sections[Wr++];
+           rr += (rr ? " " : "") + or + (mr >= 0 ? ":" + mr : "")
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1105-L1109` → after: `L556-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L556-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L556-L564) · [Before (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1105-L1109)

```diff
-       getInfos(tt) {
-         let pt = "Error",
-           ht = tt;
-         const Lt = tt.match(JR);
-         return Lt && (pt = Lt[1], ht = Lt[2]), [pt, ht]
+       toJSON() {
+         return this.sections
+       }
+       static fromJSON(rr) {
+         if (!Array.isArray(rr) || rr.length % 2 || rr.some((rr => "number" != typeof rr))) throw new RangeError("Invalid JSON representation of ChangeDesc");
+         return new kr(rr)
+       }
+       static create(rr) {
+         return new kr(rr)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1124-L1147` → after: `L567-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L567-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L567-L588) · [Before (L1124-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1124-L1147)

```diff
-     var LA = class {
-         match(tt) {
-           return "object" == typeof tt && null !== tt
-         }
-         coerce(tt, pt) {
-           var ht, Lt;
-           const Rt = this.getErrorPropertyFromObject(tt);
-           return Rt ? pt.apply(Rt) : {
-             type: this.getType(tt),
-             value: this.getValue(tt),
-             stack: null !== (ht = this.getStack(tt)) && void 0 !== ht ? ht : null === (Lt = pt.syntheticException) || void 0 === Lt ? void 0 : Lt.stack,
-             level: this.isSeverityLevel(tt.level) ? tt.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(tt) {
- ... (8 more removed lines; see GitHub link above)
+     class hr extends kr {
+       constructor(rr, Wr) {
+         super(rr), this.inserted = Wr
+       }
+       apply(rr) {
+         if (this.length != rr.length) throw new RangeError("Applying change set to a document with the wrong length");
+         return Gr(this, ((Wr, or, mr, xr, Vr) => rr = rr.replace(mr, mr + (or - Wr), Vr)), !1), rr
+       }
+       mapDesc(rr) {
+         return tr(this, rr, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
+       }
+       invert(rr) {
+         let Wr = this.sections.slice(),
+           or = [];
+         for (let mr = 0, xr = 0; mr < Wr.length; mr += 2) {
+           let Vr = Wr[mr],
+ ... (6 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1149-L1151` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L590) · [Before (L1149-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1149-L1151)

```diff
-           if ("message" in tt && "string" == typeof tt.message) return tt.message;
-           const pt = this.getObjectClassName(tt);
-           return `${pt&&"Object"!==pt?`'${pt}'`:"Object"} captured as exception with keys: ${hA(tt)}`
+           xr += Vr
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1153-L1160` → after: `L592-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L592-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L592-L625) · [Before (L1153-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1153-L1160)

```diff
-         isSeverityLevel(tt) {
-           return Ch(tt) && !jh(tt) && pA.indexOf(tt) >= 0
-         }
-         getStack(tt) {
-           try {
-             return Ch(tt.stacktrace) && tt.stacktrace.length > 0 ? tt.stacktrace : Ch(tt.stack) && tt.stack.length > 0 ? tt.stack : void 0
-           } catch (tt) {
-             return
+         return new hr(Wr, or)
+       }
+       compose(rr) {
+         return this.empty ? rr : rr.empty ? this : er(this, rr, !0)
+       }
+       map(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return rr.empty ? this : tr(this, rr, Wr, !0)
+       }
+       iterChanges(rr) {
+         Gr(this, rr, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+       }
+       get desc() {
+         return kr.create(this.sections)
+       }
+       filter(rr) {
+ ... (18 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1163-L1176` → after: `L628-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L628-L630) · [Before (L1163-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1163-L1176)

```diff
-         getErrorPropertyFromObject(tt) {
-           for (const pt in tt)
-             if ({}.hasOwnProperty.call(tt, pt)) {
-               const ht = tt[pt];
-               if (nh(ht)) return ht
-             }
-         }
-         getObjectClassName(tt) {
-           try {
-             const pt = Object.getPrototypeOf(tt);
-             return pt ? pt.constructor.name : void 0
-           } catch (tt) {
-             return
-           }
+         return {
+           changes: new hr(Wr, or),
+           filtered: kr.create(mr)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1178-L1181` → after: `L632-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L632-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L632-L638) · [Before (L1178-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1178-L1181)

```diff
-       },
-       RA = class {
-         match(tt) {
-           return vh(tt)
+       }
+       toJSON() {
+         let rr = [];
+         for (let Wr = 0; Wr < this.sections.length; Wr += 2) {
+           let or = this.sections[Wr],
+             mr = this.sections[Wr + 1];
+           mr < 0 ? rr.push(or) : 0 == mr ? rr.push([or]) : rr.push([or].concat(this.inserted[Wr >> 1].toJSON()))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1183-L1190` → after: `L640-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L640-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L640-L670) · [Before (L1183-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1183-L1190)

```diff
-         coerce(tt, pt) {
-           var ht;
-           const Lt = tt.constructor.name;
-           return {
-             type: Lt,
-             value: `${Lt} captured as exception with keys: ${hA(tt)}`,
-             stack: null === (ht = pt.syntheticException) || void 0 === ht ? void 0 : ht.stack,
-             synthetic: !0
+         return rr
+       }
+       static of (rr, Wr, or) {
+         let mr = [],
+           xr = [],
+           Vr = 0,
+           Zr = null;
+ 
+         function dr() {
+           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !mr.length) return;
+           Vr < Wr && cr(mr, Wr - Vr, -1);
+           let rr = new hr(mr, xr);
+           Zr = Zr ? Zr.compose(rr.map(Zr)) : rr, mr = [], xr = [], Vr = 0
+         }
+         return function rr(Rr) {
+           if (Array.isArray(Rr))
+ ... (15 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1192-L1204` → after: `L672-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L672-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L672-L690) · [Before (L1192-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1192-L1204)

```diff
-         }
-       },
-       AA = class {
-         match(tt) {
-           return gh(tt)
-         }
-         coerce(tt, pt) {
-           var ht;
-           return {
-             type: "Error",
-             value: `Primitive value captured as exception: ${String(tt)}`,
-             stack: null === (ht = pt.syntheticException) || void 0 === ht ? void 0 : ht.stack,
-             synthetic: !0
+         }(rr), dr(!Zr), Zr
+       }
+       static empty(rr) {
+         return new hr(rr ? [rr, -1] : [], [])
+       }
+       static fromJSON(rr) {
+         if (!Array.isArray(rr)) throw new RangeError("Invalid JSON representation of ChangeSet");
+         let Wr = [],
+           or = [];
+         for (let mr = 0; mr < rr.length; mr++) {
+           let xr = rr[mr];
+           if ("number" == typeof xr) Wr.push(xr, -1);
+           else {
+             if (!Array.isArray(xr) || "number" != typeof xr[0] || xr.some(((rr, Wr) => Wr && "string" != typeof rr))) throw new RangeError("Invalid JSON representation of ChangeSet");
+             if (1 == xr.length) Wr.push(xr[0], 0);
+             else {
+ ... (3 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1207-L1210` → after: `L693-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L693-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L693-L728) · [Before (L1207-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1207-L1210)

```diff
-       },
-       bA = class {
-         match(tt) {
-           return Fh(tt, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(tt)
+         return new hr(Wr, or)
+       }
+       static createSet(rr, Wr) {
+         return new hr(rr, Wr)
+       }
+     }
+ 
+     function cr(rr, Wr, or) {
+       let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == Wr && or <= 0) return;
+       let xr = rr.length - 2;
+       xr >= 0 && or <= 0 && or == rr[xr + 1] ? rr[xr] += Wr : xr >= 0 && 0 == Wr && 0 == rr[xr] ? rr[xr + 1] += or : mr ? (rr[xr] += Wr, rr[xr + 1] += or) : rr.push(Wr, or)
+     }
+ 
+     function br(rr, Wr, or) {
+       if (0 == or.length) return;
+ ... (20 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1212-L1218` → after: `L730-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L730-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L730-L770) · [Before (L1212-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1212-L1218)

```diff
-         isCustomEventWrappingRejection(tt) {
-           if (!vh(tt)) return !1;
-           try {
-             const pt = tt.detail;
-             return null != pt && "object" == typeof pt && "reason" in pt
-           } catch (tt) {
-             return !1
+       }
+     }
+ 
+     function tr(rr, Wr, or) {
+       let mr = [],
+         xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
+         Vr = new Ir(rr),
+         Zr = new Ir(Wr),
+         dr = 0;
+       for (let Rr = -1;;) {
+         if (++dr > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
+         if (Vr.done && Zr.len || Zr.done && Vr.len) throw new Error("Mismatched change set lengths");
+         if (-1 == Vr.ins && -1 == Zr.ins) {
+           let rr = Math.min(Vr.len, Zr.len);
+           cr(mr, rr, -1), Vr.forward(rr), Zr.forward(rr)
+         } else if (Zr.ins >= 0 && (Vr.ins < 0 || Rr == Vr.i || 0 == Vr.off && (Zr.len < Vr.len || Zr.len == Vr.len && !or))) {
+ ... (25 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1221-L1245` → after: `L773-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L773-L774) · [Before (L1221-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1221-L1245)

```diff
-         coerce(tt, pt) {
-           var ht;
-           const Lt = this.getUnhandledRejectionReason(tt);
-           return gh(Lt) ? {
-             type: "UnhandledRejection",
-             value: `Non-Error promise rejection captured with value: ${String(Lt)}`,
-             stack: null === (ht = pt.syntheticException) || void 0 === ht ? void 0 : ht.stack,
-             synthetic: !0
-           } : pt.apply(Lt)
-         }
-         getUnhandledRejectionReason(tt) {
-           try {
-             if ("reason" in tt) return tt.reason;
-             if ("detail" in tt && null != tt.detail && "object" == typeof tt.detail && "reason" in tt.detail) return tt.detail.reason
-           } catch (tt) {}
-           return tt
- ... (9 more removed lines; see GitHub link above)
+       }
+     }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1247-L1252` → after: `L776-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L776-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L776-L798) · [Before (L1247-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1247-L1252)

```diff
-     function mA(tt) {
-       var pt;
-       return tt ? {
-         enabled: null !== (pt = tt.enabled) && void 0 !== pt ? pt : kA.enabled,
-         max_bytes: OA(tt.max_bytes, kA.max_bytes)
-       } : IR({}, kA)
+     function er(rr, Wr) {
+       let or = [],
+         mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
+         xr = new Ir(rr),
+         Vr = new Ir(Wr),
+         Zr = 0;
+       for (let dr = !1;;) {
+         if (++Zr > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
+         if (xr.done && Vr.done) return mr ? hr.createSet(or, mr) : kr.create(or);
+         if (0 == xr.ins) cr(or, xr.len, 0, dr), xr.next();
+         else if (0 != Vr.len || Vr.done) {
+           if (xr.done || Vr.done) throw new Error("Mismatched change set lengths");
+           {
+             let rr = Math.min(xr.len2, Vr.len),
+               Wr = or.length;
+             if (-1 == xr.ins) {
+ ... (7 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1254` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L800) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1254)

```diff
-     var TA = class {
+     class Ir {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1256` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L802) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1256)

```diff
-         this._entries = [], this._totalBytes = 0, this._config = mA(tt)
+         this.set = rr, this.i = 0, this.next()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1258-L1259` → after: `L804-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L804-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L804-L808) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1258-L1259)

```diff
-       setConfig(tt) {
-         this._config = mA(tt), this._trimToMaxBytes()
+       next() {
+         let {
+           sections: rr
+         } = this.set;
+         this.i < rr.length ? (this.len = rr[this.i++], this.ins = rr[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1261-L1296` → after: `L810-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L810-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L810-L829) · [Before (L1261-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1261-L1296)

```diff
-       add(tt) {
-         const pt = function(tt) {
-           let pt;
-           try {
-             pt = ih(tt)
-           } catch (tt) {
-             return
-           }
-           try {
-             const tt = JSON.parse(pt);
-             if (!Bh(tt)) return;
-             const ht = tt,
-               Lt = ht[UA],
-               Rt = ht[GA];
-             if (!Ch(Lt) || 0 === Lt.trim().length) return;
-             if (!Ch(Rt) && !sh(Rt)) return;
- ... (20 more removed lines; see GitHub link above)
+       get done() {
+         return -2 == this.ins
+       }
+       get len2() {
+         return this.ins < 0 ? this.len : this.ins
+       }
+       get text() {
+         let {
+           inserted: rr
+         } = this.set, Wr = this.i - 2 >> 1;
+         return Wr >= rr.length ? Nr.empty : rr[Wr]
+       }
+       textBit(rr) {
+         let {
+           inserted: Wr
+         } = this.set, or = this.i - 2 >> 1;
+ ... (4 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1298-L1299` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L831-L832) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1298-L1299)

```diff
-       getAttachable() {
-         return this._entries.map((tt => tt.step))
+       forward2(rr) {
+         -1 == this.ins ? this.forward(rr) : rr == this.ins ? this.next() : (this.ins -= rr, this.off += rr)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1301-L1302` → after: `L834-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L834-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L834-L857) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1301-L1302)

```diff
-       clear() {
-         this._entries = [], this._totalBytes = 0
+     }
+     class vr {
+       constructor(rr, Wr, or) {
+         this.from = rr, this.to = Wr, this.flags = or
+       }
+       get anchor() {
+         return 32 & this.flags ? this.to : this.from
+       }
+       get head() {
+         return 32 & this.flags ? this.from : this.to
+       }
+       get empty() {
+         return this.from == this.to
+       }
+       get assoc() {
+         return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
+ ... (8 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1304-L1305` → after: `L859-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L859-L861) · [Before (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1304-L1305)

```diff
-       size() {
-         return this._entries.length
+       map(rr) {
+         let Wr, or, mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return this.empty ? Wr = or = rr.mapPos(this.from, mr) : (Wr = rr.mapPos(this.from, 1), or = rr.mapPos(this.to, -1)), Wr == this.from && or == this.to ? this : new vr(Wr, or, this.flags)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1307-L1310` → after: `L863-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L863-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L863-L877) · [Before (L1307-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1307-L1310)

```diff
-       _trimToMaxBytes() {
-         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
-           const tt = this._entries.shift();
-           tt && (this._totalBytes -= tt.bytes)
+       extend(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
+           or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (rr <= this.anchor && Wr >= this.anchor) return Mr.range(rr, Wr, void 0, void 0, or);
+         let mr = Math.abs(rr - this.anchor) > Math.abs(Wr - this.anchor) ? rr : Wr;
+         return Mr.range(this.anchor, mr, void 0, void 0, or)
+       }
+       eq(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.anchor == rr.anchor && this.head == rr.head && this.goalColumn == rr.goalColumn && (!Wr || !this.empty || this.assoc == rr.assoc)
+       }
+       toJSON() {
+         return {
+           anchor: this.anchor,
+           head: this.head
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1313` → after: `L880-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L880-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L880-L967) · [Before (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1313)

```diff
-     };
+       static fromJSON(rr) {
+         if (!rr || "number" != typeof rr.anchor || "number" != typeof rr.head) throw new RangeError("Invalid JSON representation for SelectionRange");
+         return Mr.range(rr.anchor, rr.head)
+       }
+       static create(rr, Wr, or) {
+         return new vr(rr, Wr, or)
+       }
+     }
+     class Mr {
+       constructor(rr, Wr) {
+         this.zS = rr, this.mainIndex = Wr
+       }
+       map(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return rr.empty ? this : Mr.create(this.zS.map((or => or.map(rr, Wr))), this.mainIndex)
+       }
+ ... (72 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1316-L1318` → after: `L970-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L970-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L970-L971) · [Before (L1316-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1316-L1318)

```diff
-       if (!sh(tt) || 1 / 0 === tt || -1 / 0 === tt) return pt;
-       const ht = Math.floor(tt);
-       return 0 > ht ? pt : ht
+       for (let or of rr.zS)
+         if (or.to > Wr) throw new RangeError("Selection points outside of document")
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1320-L1325` → after: `L973-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L973-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L973-L997) · [Before (L1320-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1320-L1325)

```diff
-     const rA = tt => {
-       if ("string" != typeof tt) return tt;
-       try {
-         return JSON.parse(tt)
-       } catch (Rt) {
-         return tt
+     let qr = 0;
+     class Hr {
+       constructor(rr, Wr, or, mr, xr) {
+         this.combine = rr, this.compareInput = Wr, this.compare = or, this.isStatic = mr, this.id = qr++, this.default = rr([]), this.extensions = "function" == typeof xr ? xr(this) : xr
+       }
+       get reader() {
+         return this
+       }
+       static define() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         return new Hr(rr.combine || (rr => rr), rr.compareInput || ((rr, Wr) => rr === Wr), rr.compare || (rr.combine ? (rr, Wr) => rr === Wr : ur), !!rr.static, rr.enables)
+       }
+       of(rr) {
+         return new Tr([], this, 0, rr)
+       }
+       compute(rr, Wr) {
+ ... (9 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1333-L1334` → after: `L1001-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1001-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1001-L1002) · [Before (L1333-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1333-L1334)

```diff
-     function KA(tt) {
-       return "string" == typeof tt ? tt : void 0
+     function ur(rr, Wr) {
+       return rr == Wr || rr.length == Wr.length && rr.every(((rr, or) => rr === Wr[or]))
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1336-L1357` → after: `L1004-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1004-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1004-L1024) · [Before (L1336-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1336-L1357)

```diff
-     const iA = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       qA = "NativeGzipValidationError",
-       oA = tt => tt.length >= 2 && 31 === tt[0] && 139 === tt[1],
-       IA = (tt, pt) => tt === mh.GZipJS || pt === mh.GZipJS || "gzip" === pt,
-       QA = tt => !(!tt || "object" != typeof tt) && "NotReadableError" === ("name" in tt ? String(tt.name) : "");
-     let YA;
-     const BA = tt => {
-         throw mR(qA, `Native gzip produced invalid output: ${tt}`)
-       },
-       DA = (MA = Hh((function*(tt, pt) {
-         18 > tt.size && BA("too-short");
-         const ht = new Uint8Array(yield tt.slice(0, 10).arrayBuffer());
-         oA(ht) && 8 === ht[2] || BA("invalid-header");
-         const Lt = new DataView(yield tt.slice(tt.size - 8).arrayBuffer());
-         Lt.getUint32(0, !0) !== (tt => {
-           const pt = (() => {
- ... (6 more removed lines; see GitHub link above)
+     class Tr {
+       constructor(rr, Wr, or, mr) {
+         this.dependencies = rr, this.facet = Wr, this.type = or, this.value = mr, this.id = qr++
+       }
+       dynamicSlot(rr) {
+         var Wr;
+         let or = this.value,
+           mr = this.facet.compareInput,
+           xr = this.id,
+           Vr = rr[xr] >> 1,
+           Zr = 2 == this.type,
+           dr = !1,
+           Rr = !1,
+           gr = [];
+         for (let Xr of this.dependencies) "doc" == Xr ? dr = !0 : "selection" == Xr ? Rr = !0 : 0 == (1 & (null !== (Wr = rr[Xr.id]) && void 0 !== Wr ? Wr : 1)) && gr.push(rr[Xr.id]);
+         return {
+ ... (5 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1359-L1393` → after: `L1026-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1026-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1026-L1035) · [Before (L1359-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1359-L1393)

```diff
-             return YA
-           })();
-           let ht = 4294967295;
-           for (let Lt = 0; tt.length > Lt; Lt++) ht = pt[255 & (ht ^ tt[Lt])] ^ ht >>> 8;
-           return (4294967295 ^ ht) >>> 0
-         })(pt) && BA("invalid-crc");
-         const Rt = pt.length >>> 0;
-         Lt.getUint32(4, !0) !== Rt && BA("invalid-size")
-       })), function(tt, pt) {
-         return MA.apply(this, arguments)
-       });
-     var MA;
- 
-     function CA() {
-       return CA = Hh((function*(tt) {
-         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
- ... (19 more removed lines; see GitHub link above)
+             return 0
+           },
+           reconfigure: (rr, Wr) => {
+             let dr, Rr = Wr.config.address[xr];
+             if (null != Rr) {
+               let xr = XW(Wr, Rr);
+               if (this.dependencies.every((or => or instanceof Hr ? Wr.facet(or) === rr.facet(or) : !(or instanceof Pr) || Wr.field(or, !1) == rr.field(or, !1))) || (Zr ? Yr(dr = or(rr), xr, mr) : mr(dr = or(rr), xr))) return rr.values[Vr] = xr, 0
+             } else dr = or(rr);
+             return rr.values[Vr] = dr, 1
+           }
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1442-L1445` → after: `L1040-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1040-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1040-L1044) · [Before (L1442-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1442-L1445)

```diff
-     function pb(tt) {
-       return function(tt) {
-         return gA.test(tt)
-       }(tt) || wA.test(tt) || xA.test(tt)
+     function Yr(rr, Wr, or) {
+       if (rr.length != Wr.length) return !1;
+       for (let mr = 0; mr < rr.length; mr++)
+         if (!or(rr[mr], Wr[mr])) return !1;
+       return !0
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1448-L1449` → after: `L1047-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1047-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1047-L1050) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1448-L1449)

```diff
-     function hb(tt) {
-       return tt.split("&", 129).length > 128
+     function sr(rr, Wr) {
+       let or = !1;
+       for (let mr of Wr) 1 & gW(rr, mr) && (or = !0);
+       return or
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1453-L1459` → after: `L1054-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1054-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1054-L1057) · [Before (L1453-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1453-L1459)

```diff
-       return pb(tt) || pt.includes(";") && function(tt) {
-         return tt.split(";").some((tt => pb(tt.split("=", 1)[0])))
-       }(pt) ? lA : vA.test(pt) ? ht ? eb(pt, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : lA : pt
-     }
+       let mr = or.map((Wr => rr[Wr.id])),
+         xr = or.map((rr => rr.type)),
+         Vr = mr.filter((rr => !(1 & rr))),
+         Zr = rr[Wr.id] >> 1;
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1461-L1470` → after: `L1059-L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1059-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1059-L1067) · [Before (L1461-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1461-L1470)

```diff
-     function Rb(tt, pt) {
-       const ht = new URLSearchParams;
-       let Lt = !1,
-         Rt = !1;
-       for (const [At, bt] of new URLSearchParams(tt)) {
-         const tt = kb(At),
-           Ut = kb(bt);
-         Lt || (Lt = tt !== At || Ut !== bt);
-         const Gt = Lb(tt, Ut, pt);
-         Lt || (Lt = Gt !== Ut), Rt = pb(tt) || Gt !== Ut, ht.append(tt, Gt)
+       function dr(rr) {
+         let or = [];
+         for (let Wr = 0; Wr < mr.length; Wr++) {
+           let Vr = XW(rr, mr[Wr]);
+           if (2 == xr[Wr])
+             for (let rr of Vr) or.push(rr);
+           else or.push(Vr)
+         }
+         return Wr.combine(or)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1473-L1475` → after: `L1070-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1070-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1070-L1086) · [Before (L1473-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1473-L1475)

```diff
-         changed: Lt,
-         lastFieldSensitive: Rt,
-         serialized: ht.toString()
+         create(rr) {
+           for (let Wr of mr) gW(rr, Wr);
+           return rr.values[Zr] = dr(rr), 1
+         },
+         update(rr, or) {
+           if (!sr(rr, Vr)) return 0;
+           let mr = dr(rr);
+           return Wr.compare(mr, rr.values[Zr]) ? 0 : (rr.values[Zr] = mr, 1)
+         },
+         reconfigure(rr, xr) {
+           let Vr = sr(rr, mr),
+             Rr = xr.config.facets[Wr.id],
+             gr = xr.facet(Wr);
+           if (Rr && !Vr && ur(or, Rr)) return rr.values[Zr] = gr, 0;
+           let Xr = dr(rr);
+           return Wr.compare(Xr, gr) ? (rr.values[Zr] = gr, 0) : (rr.values[Zr] = Xr, 1)
+ ... (1 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1478-L1487` → after: `L1089-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1089-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1089-L1094) · [Before (L1478-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1478-L1487)

```diff
- 
-     function Ab(tt, pt) {
-       if (!tt.includes("=")) return {
-         value: bb(tt, pt),
-         lastFieldSensitive: !1
-       };
-       const ht = Rb(tt, pt);
-       return {
-         value: ht.changed ? ht.serialized : tt,
-         lastFieldSensitive: ht.lastFieldSensitive
+     const ir = Hr.define({
+       static: !0
+     });
+     class Pr {
+       constructor(rr, Wr, or, mr, xr) {
+         this.id = rr, this.createF = Wr, this.updateF = or, this.compareF = mr, this.spec = xr, this.provides = void 0
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1489-L1510` → after: `L1096-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1096-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1096-L1105) · [Before (L1489-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1489-L1510)

```diff
-     }
- 
-     function bb(tt, pt) {
-       return pt ? eb(tt, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : vA.test(tt) ? lA : tt
-     }
- 
-     function Ub(tt, pt, ht) {
-       return "#" === tt ? !pt.fragment && (pt.fragment = !0) : "?" === tt && (pt.fragment ? "=" !== ht && !pt.fragmentQuery && (pt.fragmentQuery = !0) : !pt.query && (pt.query = !0))
-     }
- 
-     function Gb(tt, pt) {
-       var ht;
-       if (tt.length > 8192 && yA.test(tt)) return lA;
- ... (6 more removed lines; see GitHub link above)
+       static define(rr) {
+         let Wr = new Pr(qr++, rr.create, rr.update, rr.compare || ((rr, Wr) => rr === Wr), rr);
+         return rr.provide && (Wr.provides = rr.provide(Wr)), Wr
+       }
+       create(rr) {
+         let Wr = rr.facet(ir).find((rr => rr.field == this));
+         return ((null === Wr || void 0 === Wr ? void 0 : Wr.create) || this.createF)(rr)
+       }
+       slot(rr) {
+         let Wr = rr[this.id] >> 1;
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1512-L1572` → after: `L1107-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1107-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1107-L1116) · [Before (L1512-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1512-L1572)

```diff
-           address: tt.slice(0, pt),
-           suffix: tt.slice(pt)
-         }
-       }(tt) : {
-         address: tt,
-         suffix: ""
-       };
-       let At;
-       try {
-         At = new URL(Lt)
-       } catch (tt) {
-         return lA + Rt
-       }
-       const bt = At.search.slice(1),
-         Ut = "" !== At.hash,
-         Gt = function(tt) {
- ... (45 more removed lines; see GitHub link above)
+           create: rr => (rr.values[Wr] = this.create(rr), 1),
+           update: (rr, or) => {
+             let mr = rr.values[Wr],
+               xr = this.updateF(mr, or);
+             return this.compareF(mr, xr) ? 0 : (rr.values[Wr] = xr, 1)
+           },
+           reconfigure: (rr, or) => {
+             let mr, xr = rr.facet(ir),
+               Vr = or.facet(ir);
+             return (mr = xr.find((rr => rr.field == this))) && mr != Vr.find((rr => rr.field == this)) ? (rr.values[Wr] = mr.create(rr), 1) : null != or.config.address[this.id] ? (rr.values[Wr] = or.field(this), 0) : (rr.values[Wr] = this.create(rr), 1)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1574-L1585` → after: `L1118-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1118-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1118-L1128) · [Before (L1574-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1574-L1585)

```diff
-           return ht
-         }(tt);
-         if (0 === ht.length) return Gb(tt, pt);
-         let Lt = "",
-           Rt = 0;
-         for (const At of ht) Lt += Gb(tt.slice(Rt, At), IR(IR({}, pt), {}, {
-           stripPunctuation: !1
-         })), Rt = At;
-         return Lt + Gb(tt.slice(Rt), pt)
-       }(ht, IR(IR({}, pt), {}, {
-         stripPunctuation: pt.stripPunctuation && ht.length !== tt.length
-       }))))
+         }
+       }
+       init(rr) {
+         return [this, ir.of({
+           field: this,
+           create: rr
+         })]
+       }
+       get extension() {
+         return this
+       }
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1589` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1136) · [Before (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1589)

```diff
-       return tt.replace(PA, lA)
+       return Wr => new VW(Wr, rr)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1591-L1600` → after: `L1138-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1138-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1138-L1148) · [Before (L1591-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1591-L1600)

```diff
- 
-     function mb(tt) {
-       let pt = 0,
-         ht = !1;
-       for (let Lt = tt.length - 1; Lt >= 0; Lt--) {
-         let Rt = tt.charCodeAt(Lt) - 48;
-         if (0 > Rt || Rt > 9) return !1;
-         ht && (Rt *= 2, Rt > 9 && (Rt -= 9)), pt += Rt, ht = !ht
-       }
-       return pt % 10 == 0
+     const xW = {
+       highest: mW(0),
+       high: mW(oW),
+       default: mW(WW),
+       low: mW(rW),
+       lowest: mW(jr)
+     };
+     class VW {
+       constructor(rr, Wr) {
+         this.inner = rr, this.prec = Wr
+       }
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1602-L1617` → after: `L1150-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1150-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1150-L1161) · [Before (L1602-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1602-L1617)

```diff
- 
-     function Tb(tt) {
-       const pt = [];
-       for (let At = SA.exec(tt); null !== At; At = SA.exec(tt)) pt.push({
-         digits: At[0],
-         start: At.index,
-         end: At.index + At[0].length
-       });
-       let ht = "",
-         Lt = 0,
-         Rt = 0;
-       for (; pt.length > Rt;) {
-         let At = "",
-           bt = -1;
-         for (let tt = Rt; pt.length > tt && (At += pt[tt].digits, 19 >= At.length); tt++) At.length >= 13 && mb(At) && (bt = tt);
-         0 > bt ? Rt++ : (ht += tt.slice(Lt, pt[Rt].start) + lA, Lt = pt[bt].end, Rt = bt + 1)
+     class ZW {
+       of(rr) {
+         return new dW(this, rr)
+       }
+       reconfigure(rr) {
+         return ZW.reconfigure.of({
+           compartment: this,
+           extension: rr
+         })
+       }
+       get(rr) {
+         return rr.config.compartments.get(this)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1621-L1630` → after: `L1164-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1164-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1164-L1166) · [Before (L1621-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1621-L1630)

```diff
-     const Ob = {}.propertyIsEnumerable;
- 
-     function rb(tt, pt) {
-       try {
-         return ib(tt, pt, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
-       } catch (tt) {
-         return []
+     class dW {
+       constructor(rr, Wr) {
+         this.compartment = rr, this.inner = Wr
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1633-L1670` → after: `L1169-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1169-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1169-L1171) · [Before (L1633-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1633-L1670)

```diff
- 
-     function fb(tt, pt, ht, Lt) {
-       if (0 >= ht.remainingNodes) return {
-         stringValue: LR
-       };
-       if (ht.remainingNodes--, Wh(tt)) return {
-         boolValue: tt
-       };
-       if ("bigint" == typeof tt) return function(tt, pt) {
-         const ht = tt.toString(),
-           Lt = BigInt("9223372036854775808");
-         return tt >= Lt || -Lt > tt ? (null == pt || pt.debug(`Attribute ${ht} is outside the int64 range; encoding it as a string`), {
-           stringValue: ht
-         }) : {
-           intValue: ht
-         }
- ... (22 more removed lines; see GitHub link above)
+     class RW {
+       constructor(rr, Wr, or, mr, xr, Vr) {
+         for (this.base = rr, this.compartments = Wr, this.dynamicSlots = or, this.address = mr, this.staticValues = xr, this.facets = Vr, this.statusTemplate = []; this.statusTemplate.length < or.length;) this.statusTemplate.push(0)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1672-L1703` → after: `L1173-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1173-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1173-L1211) · [Before (L1672-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1672-L1703)

```diff
-       if ("string" == typeof tt) return {
-         stringValue: AR(tt)
-       };
-       if ("function" == typeof tt) return {
-         stringValue: "[Function]"
-       };
-       if ("symbol" == typeof tt) return {
-         stringValue: String(tt)
-       };
-       if ("object" == typeof tt && null !== tt) {
-         if (ht.ancestors.has(tt)) return {
-           stringValue: "[Circular]"
-         };
-         if (Lt >= 20) return {
-           stringValue: LR
-         };
- ... (16 more removed lines; see GitHub link above)
+       staticFacet(rr) {
+         let Wr = this.address[rr.id];
+         return null == Wr ? rr.default : this.staticValues[Wr >> 1]
+       }
+       static resolve(rr, Wr, or) {
+         let mr = [],
+           xr = Object.create(null),
+           Vr = new Map;
+         for (let nr of function(rr, Wr, or) {
+             let mr = [
+                 [],
+                 [],
+                 [],
+                 [],
+                 []
+               ],
+ ... (23 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1705-L1707` → after: `L1213-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1213-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1213-L1228) · [Before (L1705-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1705-L1707)

```diff
-           } : {
-             kvlistValue: {
-               values: ib(tt, pt, ht, Lt + 1)
+             return Vr(rr, WW), mr.reduce(((rr, Wr) => rr.concat(Wr)))
+           }(rr, Wr, Vr)) nr instanceof Pr ? mr.push(nr) : (xr[nr.facet.id] || (xr[nr.facet.id] = [])).push(nr);
+         let Zr = Object.create(null),
+           dr = [],
+           Rr = [];
+         for (let nr of mr) Zr[nr.id] = Rr.length << 1, Rr.push((rr => nr.slot(rr)));
+         let gr = null === or || void 0 === or ? void 0 : or.config.facets;
+         for (let nr in xr) {
+           let rr = xr[nr],
+             Wr = rr[0].facet,
+             mr = gr && gr[nr] || [];
+           if (rr.every((rr => 0 == rr.type)))
+             if (Zr[Wr.id] = dr.length << 1 | 1, ur(mr, rr)) dr.push(or.facet(Wr));
+             else {
+               let mr = Wr.combine(rr.map((rr => rr.value)));
+               dr.push(or && Wr.compare(mr, or.facet(Wr)) ? or.facet(Wr) : mr)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1713-L1715` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1235-L1236) · [Before (L1713-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1713-L1715)

```diff
-       }
-       return {
-         stringValue: AR(String(tt))
+         let Xr = Rr.map((rr => rr(Zr)));
+         return new RW(rr, Vr, Xr, Zr, dr, xr)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1719-L1777` → after: `L1240-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1240-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1240-L1248) · [Before (L1719-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1719-L1777)

```diff
-     function Kb(tt, pt, ht, Lt) {
-       const Rt = [],
-         At = Math.min(tt.length, 1e3);
-       let bt = 0;
-       for (; At > bt && ht.remainingNodes > 0; bt++) try {
-         const At = bt in tt ? tt[bt] : void 0;
-         if (Xh(At)) continue;
-         Rt.push(fb(At, pt, ht, Lt))
-       } catch (tt) {
-         Rt.push({
-           stringValue: RR
-         })
-       }
-       return tt.length > bt && Rt.push({
-         stringValue: LR
-       }), Rt
- ... (43 more removed lines; see GitHub link above)
+     function gW(rr, Wr) {
+       if (1 & Wr) return 2;
+       let or = Wr >> 1,
+         mr = rr.status[or];
+       if (4 == mr) throw new Error("Cyclic dependency between fields and/or facets");
+       if (2 & mr) return mr;
+       rr.status[or] = 4;
+       let xr = rr.computeSlot(rr, rr.config.dynamicSlots[or]);
+       return rr.status[or] = 2 | xr
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1782-L1785` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1252) · [Before (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1782-L1785)

```diff
-       const ht = bR({}, tt),
-         Lt = {};
-       for (const Rt of ob)({}).hasOwnProperty.call(ht, Rt) && (Lt[Rt] = ht[Rt], delete ht[Rt]);
-       return [...rb(ht, pt), ...rb(Lt, pt)]
+       return 1 & Wr ? rr.config.staticValues[Wr >> 1] : rr.values[Wr >> 1]
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1787-L1833` → after: `L1254-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1254-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1254-L1271) · [Before (L1787-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1787-L1833)

```diff
-     const Qb = {
-         darwin: "macOS",
-         win32: "Windows",
-         cygwin: "Windows",
-         linux: "Linux",
-         android: "Android",
-         freebsd: "FreeBSD",
-         openbsd: "OpenBSD",
-         netbsd: "NetBSD",
-         sunos: "SunOS",
-         aix: "AIX",
-         haiku: "Haiku",
-         "Mac OS X": "macOS"
-       },
-       Yb = {
-         trace: {
- ... (31 more removed lines; see GitHub link above)
+     const nW = Hr.define(),
+       SW = Hr.define({
+         combine: rr => rr.some((rr => rr)),
+         static: !0
+       }),
+       EW = Hr.define({
+         combine: rr => rr.length ? rr[0] : void 0,
+         static: !0
+       }),
+       BW = Hr.define(),
+       NW = Hr.define(),
+       UW = Hr.define(),
+       zW = Hr.define({
+         combine: rr => !!rr.length && rr[0]
+       });
+     class DW {
+ ... (2 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1835-L1871` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1273-L1274) · [Before (L1835-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1835-L1871)

```diff
-     }
- 
-     function Mb(tt, pt, ht, Lt) {
-       const Rt = tt.level || "info",
-         {
-           text: At,
-           number: bt
-         } = Yb[Rt] || Bb,
-         Ut = function() {
-           let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(tt) + "000000"
-         }(sh(Lt) ? Lt : void 0),
-         Gt = {};
-       pt.distinctId && (Gt.posthogDistinctId = pt.distinctId), pt.sessionId && (Gt.sessionId = pt.sessionId), pt.windowId && (Gt["window.id"] = pt.windowId), Xh(pt.sessionStartTimestamp) || (Gt.sessionStartTimestamp = String(pt.sessionStartTimestamp)), Xh(pt.lastActivityTimestamp … [truncated]
-       const et = IR({}, Gt),
-         kt = tt.attributes;
- ... (21 more removed lines; see GitHub link above)
+       static define() {
+         return new pW
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1889-L1903` → after: `L1277-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1277-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1277-L1279) · [Before (L1889-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1889-L1903)

```diff
- 
-     function jb(tt, pt, ht, Lt) {
-       return {
-         resourceLogs: [{
-           resource: {
-             attributes: Ib(pt)
-           },
-           scopeLogs: [{
-             scope: {
-               name: ht,
-               version: Lt
-             },
-             logRecords: tt
-           }]
-         }]
+     class pW {
+       of(rr) {
+         return new DW(this, rr)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1906` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1282) · [Before (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1906)

```diff
-     var lb = class {
+     class KW {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1908-L1919` → after: `L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1284) · [Before (L1908-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1908-L1919)

```diff
-         this._onFire = tt, this._firesAt = 0
-       }
-       get pending() {
-         return !!this._timer
-       }
-       arm(tt) {
-         this.clear(), this._firesAt = Date.now() + tt, this._timer = rR((() => {
-           this._timer = void 0, this._onFire()
-         }), tt)
-       }
-       armNoEarlierThan(tt) {
-         this._timer && Date.now() + tt <= this._firesAt || this.arm(tt)
+         this.map = rr
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1921-L1922` → after: `L1286-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1286-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1286-L1287) · [Before (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1921-L1922)

```diff
-       clear() {
-         this._timer && (clearTimeout(this._timer), this._timer = void 0)
+       of(rr) {
+         return new LW(this, rr)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1935-L1940` → after: `L1290-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1290-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1290-L1292) · [Before (L1935-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1935-L1940)

```diff
-     var db = class {
-       constructor(tt, pt, ht, Lt, Rt) {
-         let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
-           bt = arguments.length > 6 ? arguments[6] : void 0;
-         var Ut;
-         this._instance = tt, this._config = pt, this._logger = ht, this._getContext = Lt, this._onReady = Rt, this._waitForStoragePersist = At, this._scopeName = bt, this._flushTimer = new lb((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
+     class LW {
+       constructor(rr, Wr) {
+         this.type = rr, this.value = Wr
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1942-L1943` → after: `L1294-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1294-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1294-L1296) · [Before (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1942-L1943)

```diff
-       clearQueue() {
-         this._queueGeneration++, this._instance.setPersistedProperty(kh.LogsQueue, [])
+       map(rr) {
+         let Wr = this.type.map(this.value, rr);
+         return void 0 === Wr ? void 0 : Wr == this.value ? this : new LW(this.type, Wr)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1945-L1946` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1298-L1299) · [Before (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1945-L1946)

```diff
-       reset() {
-         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
+       is(rr) {
+         return this.type == rr
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1948-L1949` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1301-L1302) · [Before (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1948-L1949)

```diff
-       onReconnect() {
-         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
+       static define() {
+         return new KW((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (rr => rr))
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1951-L1975` → after: `L1304-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1304-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1304-L1309) · [Before (L1951-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L1951-L1975)

```diff
-       captureLog(tt, pt) {
-         var ht;
-         if (this._instance.isDisabled) return;
-         if (this._instance.optedOut) return;
-         if (!(null == tt ? void 0 : tt.body)) return;
-         const Lt = this._runBeforeSend(tt);
-         if (null === Lt) return;
-         if (!Lt.body) return void this._logger.info("Log was rejected in beforeSend function");
-         if (!this._checkRateLimit()) return;
-         const Rt = {
-           record: Mb(Lt, null !== (ht = null == pt ? void 0 : pt.context) && void 0 !== ht ? ht : this._getContext(), this._logger, null == pt ? void 0 : pt.occurredAtMs)
-         };
-         this._onReady((() => this._enqueue(Rt)))
-       }
-       _runBeforeSend(tt) {
-         const pt = this._config.beforeSend;
- ... (9 more removed lines; see GitHub link above)
+       static mapEffects(rr, Wr) {
+         if (!rr.length) return rr;
+         let or = [];
+         for (let mr of rr) {
+           let rr = mr.map(Wr);
+           rr && or.push(rr)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2079-L2088` → after: `L1314-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1314-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1314-L1317) · [Before (L2079-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2079-L2088)

```diff
- 
-     function Pb(tt, pt, ht, Lt) {
-       let Rt = "";
-       return Lt && (Rt = Object.keys(Lt).sort().map((tt => `${JSON.stringify(tt)}:${JSON.stringify(Lt[tt])}`)).join(",")), `${tt}\0${pt}\0${null!=ht?ht:""}\0${Rt}`
-     }
-     var gb = class {
-       constructor(tt, pt, ht) {
-         this._instance = tt, this._config = pt, this._logger = ht, this._series = new Map, this._flushTimer = new lb((() => this.flush().catch((tt => {
-           this._logger.error("Metrics flush failed:", tt)
-         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new GR, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+     LW.reconfigure = LW.define(), LW.appendConfig = LW.define();
+     class lW {
+       constructor(rr, Wr, or, mr, xr, Vr) {
+         this.startState = rr, this.changes = Wr, this.selection = or, this.effects = mr, this.annotations = xr, this.scrollIntoView = Vr, this._doc = null, this._state = null, or && Jr(or, Wr.newLength), xr.some((rr => rr.type == lW.time)) || (this.annotations = xr.concat(lW.time … [truncated]
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2090-L2099` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1319-L1320) · [Before (L2090-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2090-L2099)

```diff
-       count(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           ht = arguments.length > 2 ? arguments[2] : void 0;
-         this._capture({
-           name: tt,
-           type: "count",
-           value: pt,
-           unit: null == ht ? void 0 : ht.unit,
-           attributes: null == ht ? void 0 : ht.attributes
-         })
+       static create(rr, Wr, or, mr, xr, Vr) {
+         return new lW(rr, Wr, or, mr, xr, Vr)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2101-L2108` → after: `L1322-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1322-L1323) · [Before (L2101-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2101-L2108)

```diff
-       gauge(tt, pt, ht) {
-         this._capture({
-           name: tt,
-           type: "gauge",
-           value: pt,
-           unit: null == ht ? void 0 : ht.unit,
-           attributes: null == ht ? void 0 : ht.attributes
-         })
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2110-L2117` → after: `L1325-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1325-L1326) · [Before (L2110-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2110-L2117)

```diff
-       histogram(tt, pt, ht) {
-         this._capture({
-           name: tt,
-           type: "histogram",
-           value: pt,
-           unit: null == ht ? void 0 : ht.unit,
-           attributes: null == ht ? void 0 : ht.attributes
-         })
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2119-L2197` → after: `L1328-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1328-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1328-L1329) · [Before (L2119-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2119-L2197)

```diff
-       flush() {
-         var tt = this;
-         const pt = this._flushPromise,
-           ht = function() {
-             var ht = Hh((function*() {
-               pt && (yield pt.catch((() => {}))), yield tt._doFlush()
-             }));
-             return function() {
-               return ht.apply(this, arguments)
-             }
-           }()().finally((() => {
-             this._flushPromise === ht && (this._flushPromise = null)
-           }));
-         return this._flushPromise = ht, ht
-       }
-       drainWindow() {
- ... (63 more removed lines; see GitHub link above)
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2199-L2211` → after: `L1331-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1331-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1331-L1333) · [Before (L2199-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2199-L2211)

```diff
-       _runBeforeSend(tt) {
-         const pt = this._config.beforeSend;
-         if (!pt) return tt;
-         const ht = Qh(pt) ? pt : [pt];
-         let Lt = tt;
-         for (const Rt of ht) try {
-           const tt = Rt(Lt);
-           if (!tt) return this._logger.info("Metric was rejected in beforeSend function"), null;
-           Lt = tt
-         } catch (tt) {
-           return this._logger.error("Error in beforeSend function for metric:", tt), null
-         }
-         return Lt
+       annotation(rr) {
+         for (let Wr of this.annotations)
+           if (Wr.type == rr) return Wr.value
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2213-L2256` → after: `L1335-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1335-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1335-L1336) · [Before (L2213-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2213-L2256)

```diff
-       _armFlushTimer() {
-         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
-       }
-       _nextFlushDelay() {
-         return Math.max(sb(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
-       }
-       _doFlush() {
-         var tt = this;
-         return Hh((function*() {
-           if (tt._flushTimer.clear(), 0 === tt._series.size) return;
-           const pt = tt._series;
-           tt._series = new Map, tt._seriesCapWarned = !1, tt._typeByName = new Map, tt._typeCollisionWarned = new Set;
-           const ht = tt._generation,
-             Lt = yield tt._instance._sendMetricsBatch(tt._buildPayload(pt));
-           if (ht === tt._generation) switch (tt._retryAfter.record(Lt), "retry-later" === Lt.kind ? (tt._consecutiveFlushFailures++, tt._flushJitter = Xb()) : (tt._consecutiveFlushFailures = 0, tt._flushJitter = 1), tt._flushTimer.pending && tt._flushTimer.arm(tt._nextFlushDelay( … [truncated]
-             case "ok":
- ... (28 more removed lines; see GitHub link above)
+       get docChanged() {
+         return !this.changes.empty
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2258-L2329` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1338-L1339) · [Before (L2258-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2258-L2329)

```diff
-       _buildMetrics(tt) {
-         const pt = ub(Date.now()),
-           ht = new Map;
-         for (const bt of tt.values()) {
-           var Lt;
-           const tt = Pb(bt.type, bt.name, bt.unit, void 0);
-           let Ut = ht.get(tt);
-           Ut || (Ut = IR({
-             name: bt.name
-           }, bt.unit && {
-             unit: bt.unit
-           }), "count" === bt.type ? Ut.sum = {
-             aggregationTemporality: 1,
-             isMonotonic: !0,
-             dataPoints: []
-           } : "gauge" === bt.type ? Ut.gauge = {
- ... (56 more removed lines; see GitHub link above)
+       get reconfigured() {
+         return this.startState.config != this.state.config
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2331-L2375` → after: `L1341-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1341-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1341-L1345) · [Before (L2331-L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2331-L2375)

```diff
-     };
-     const Fb = function(tt) {
-         let {
-           debugEnabled: pt
-         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const ht = {
-           _log(ht) {
-             let Lt;
-             try {
-               Lt = typeof window > "u" ? void 0 : window
-             } catch (tt) {
-               return
-             }
-             for (var At = arguments.length, bt = new Array(At > 1 ? At - 1 : 0), Ut = 1; Ut < At; Ut++) bt[Ut - 1] = arguments[Ut];
-             Lt && (Rt.DEBUG || Lt.POSTHOG_DEBUG || pt) && !Mh(Lt.console) && Lt.console && ("__rrweb_original__" in Lt.console[ht] ? Lt.console[ht].__rrweb_original__ : Lt.console[ht])(tt, ...bt)
-           },
- ... (29 more removed lines; see GitHub link above)
+       isUserEvent(rr) {
+         let Wr = this.annotation(lW.userEvent);
+         return !(!Wr || !(Wr == rr || Wr.length > rr.length && Wr.slice(0, rr.length) == rr && "." == Wr[rr.length]))
+       }
+     }
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2378` → after: `L1348-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1348-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1348-L1356) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2378)

```diff
-       Qh(tt) && tt.forEach(pt)
+       let or = [];
+       for (let mr = 0, xr = 0;;) {
+         let Vr, Zr;
+         if (mr < rr.length && (xr == Wr.length || Wr[xr] >= rr[mr])) Vr = rr[mr++], Zr = rr[mr++];
+         else {
+           if (!(xr < Wr.length)) return or;
+           Vr = Wr[xr++], Zr = Wr[xr++]
+         }!or.length || or[or.length - 1] < Vr ? or.push(Vr, Zr) : or[or.length - 1] < Zr && (or[or.length - 1] = Zr)
+       }
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2381-L2386` → after: `L1359-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1359-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1359-L1368) · [Before (L2381-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2381-L2386)

```diff
-     function yb(tt, pt) {
-       if (!Xh(tt))
-         if (Qh(tt)) tt.forEach(pt);
-         else if ((tt => tt instanceof FormData)(tt)) tt.forEach(((tt, ht) => pt(tt, ht)));
-       else
-         for (const ht in tt) oh.call(tt, ht) && pt(tt[ht], ht)
+     function FW(rr, Wr, or) {
+       var mr;
+       let xr, Vr, Zr;
+       return or ? (xr = Wr.changes, Vr = hr.empty(Wr.changes.length), Zr = rr.changes.compose(Wr.changes)) : (xr = Wr.changes.map(rr.changes), Vr = rr.changes.mapDesc(Wr.changes, !0), Zr = rr.changes.compose(xr)), {
+         changes: Zr,
+         selection: Wr.selection ? Wr.selection.map(Vr) : null === (mr = rr.selection) || void 0 === mr ? void 0 : mr.map(xr),
+         effects: LW.mapEffects(rr.effects, xr).concat(LW.mapEffects(Wr.effects, Vr)),
+         annotations: rr.annotations.length ? rr.annotations.concat(Wr.annotations) : Wr.annotations,
+         scrollIntoView: rr.scrollIntoView || Wr.scrollIntoView
+       }
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2395-L2400` → after: `L1371-L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1371-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1371-L1380) · [Before (L2395-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2395-L2400)

```diff
-     function wb(tt) {
-       const pt = Object.keys(tt);
-       let ht = pt.length;
-       const Lt = new Array(ht);
-       for (; ht--;) Lt[ht] = [pt[ht], tt[pt[ht]]];
-       return Lt
+     function aW(rr, Wr, or) {
+       let mr = Wr.selection,
+         xr = fW(Wr.annotations);
+       return Wr.userEvent && (xr = xr.concat(lW.userEvent.of(Wr.userEvent))), {
+         changes: Wr.changes instanceof hr ? Wr.changes : hr.of(Wr.changes || [], or, rr.facet(EW)),
+         selection: mr && (mr instanceof Mr ? mr : Mr.single(mr.anchor, mr.head)),
+         effects: fW(Wr.effects),
+         annotations: xr,
+         scrollIntoView: !!Wr.scrollIntoView
+       }
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2402-L2408` → after: `L1382-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1382-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1382-L1408) · [Before (L2402-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2402-L2408)

```diff
-     const xb = function(tt) {
-         return function() {
-           try {
-             for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
-             return tt.apply(this, ht)
-           } catch (tt) {
-             nb.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), nb.critical(tt)
+ 
+     function CW(rr, Wr, or) {
+       let mr = aW(rr, Wr.length ? Wr[0] : {}, rr.doc.length);
+       Wr.length && !1 === Wr[0].filter && (or = !1);
+       for (let Vr = 1; Vr < Wr.length; Vr++) {
+         !1 === Wr[Vr].filter && (or = !1);
+         let xr = !!Wr[Vr].sequential;
+         mr = FW(mr, aW(rr, Wr[Vr], xr ? mr.changes.newLength : rr.doc.length), xr)
+       }
+       let xr = lW.create(rr, mr.changes, mr.selection, mr.effects, mr.annotations, mr.scrollIntoView);
+       return function(rr) {
+         let Wr = rr.startState,
+           or = Wr.facet(UW),
+           mr = rr;
+         for (let xr = or.length - 1; xr >= 0; xr--) {
+           let Vr = or[xr](rr);
+ ... (11 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2411-L2424` → after: `L1412-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1412-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1412-L1427) · [Before (L2411-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2411-L2424)

```diff
-       },
-       Hb = function(tt) {
-         const pt = {};
-         return yb(tt, (function(tt, ht) {
-           (Ch(tt) && tt.length > 0 || sh(tt)) && (pt[ht] = tt)
-         })), pt
-       };
- 
-     function Vb(tt) {
-       const pt = IR({}, tt);
-       for (const ht of ["name", "message", "stack", "cause", "errors"]) try {
-         ht in tt && (pt[ht] = tt[ht])
-       } catch (tt) {}
-       return pt
+         if (!0 !== or) {
+           let mr, xr;
+           if (!1 === or) xr = rr.changes.invertedDesc, mr = hr.empty(Wr.doc.length);
+           else {
+             let Wr = rr.changes.filter(or);
+             mr = Wr.changes, xr = Wr.filtered.mapDesc(Wr.changes).invertedDesc
+           }
+           rr = lW.create(Wr, mr, rr.selection && rr.selection.map(xr), LW.mapEffects(rr.effects, xr), rr.annotations, rr.scrollIntoView)
+         }
+         let mr = Wr.facet(NW);
+         for (let xr = mr.length - 1; xr >= 0; xr--) {
+           let or = mr[xr](rr);
+           rr = or instanceof lW ? or : Array.isArray(or) && 1 == or.length && or[0] instanceof lW ? or[0] : CW(Wr, fW(or), !1)
+         }
+         return rr
+       }(xr) : xr)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2426` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1429-L1430) · [Before (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2426)

```diff
-     const cb = ["herokuapp.com", "vercel.app", "netlify.app"];
+     lW.time = DW.define(), lW.userEvent = DW.define(), lW.addToHistory = DW.define(), lW.remote = DW.define();
+     const AW = [];
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2429-L2445` → after: `L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1433) · [Before (L2429-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2429-L2445)

```diff
-       const pt = null == tt ? void 0 : tt.hostname;
-       if (!Ch(pt)) return !1;
-       const ht = pt.split(".").slice(-2).join(".");
-       for (const Lt of cb)
-         if (ht === Lt) return !1;
-       return !0
-     }
- 
-     function ab(tt, pt, ht, Lt) {
-       const {
-         capture: Rt = !1,
-         passive: At = !0
-       } = null != Lt ? Lt : {};
-       null == tt || tt.addEventListener(pt, ht, {
-         capture: Rt,
-         passive: At
- ... (1 more removed lines; see GitHub link above)
+       return null == rr ? AW : Array.isArray(rr) ? rr : [rr]
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2449` → after: `L1445-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1445-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1445-L1458) · [Before (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2449)

```diff
-       return "ph_toolbar_internal" === tt.name
+       return Wr => {
+         if (!/\S/.test(Wr)) return wW.Space;
+         if (function(rr) {
+             if (kW) return kW.test(rr);
+             for (let Wr = 0; Wr < rr.length; Wr++) {
+               let or = rr[Wr];
+               if (/\w/.test(or) || or > "\x80" && (or.toUpperCase() != or.toLowerCase() || OW.test(or))) return !0
+             }
+             return !1
+           }(Wr)) return wW.Word;
+         for (let or = 0; or < rr.length; or++)
+           if (Wr.indexOf(rr[or]) > -1) return wW.Word;
+         return wW.Other
+       }
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2451-L2463` → after: `L1460-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1460-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1460-L1464) · [Before (L2451-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2451-L2463)

```diff
-     const Sb = tt => {
-       if (ph) {
-         try {
-           const pt = tt + "=",
-             ht = ph.cookie.split(";").filter((tt => tt.length));
-           for (let tt = 0; ht.length > tt; tt++) {
-             let Lt = ht[tt];
-             for (;
-               " " == Lt.charAt(0);) Lt = Lt.substring(1, Lt.length);
-             if (0 === Lt.indexOf(pt)) return decodeURIComponent(Lt.substring(pt.length, Lt.length))
-           }
-         } catch (tt) {}
-         return null
+     class cW {
+       constructor(rr, Wr, or, mr, xr, Vr) {
+         this.config = rr, this.doc = Wr, this.selection = or, this.values = mr, this.status = rr.statusTemplate.slice(), this.computeSlot = xr, Vr && (Vr._state = this);
+         for (let Zr = 0; Zr < this.config.dynamicSlots.length; Zr++) gW(this, Zr << 1);
+         this.computeSlot = null
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2465-L2503` → after: `L1466-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1466-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1466-L1477) · [Before (L2465-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2465-L2503)

```diff
-     };
-     Math.trunc || (Math.trunc = function(tt) {
-       return 0 > tt ? Math.ceil(tt) : Math.floor(tt)
-     }), Number.isInteger || (Number.isInteger = function(tt) {
-       return sh(tt) && isFinite(tt) && Math.floor(tt) === tt
-     });
-     var Jb = class tt {
-         constructor(tt) {
-           if (this.bytes = tt, 16 !== tt.length) throw new TypeError("not 128-bit length")
-         }
-         static fromFieldsV7(pt, ht, Lt, Rt) {
-           if (!Number.isInteger(pt) || !Number.isInteger(ht) || !Number.isInteger(Lt) || !Number.isInteger(Rt) || 0 > pt || 0 > ht || 0 > Lt || 0 > Rt || pt > 0xffffffffffff || ht > 4095 || Lt > 1073741823 || Rt > 4294967295) throw new RangeError("invalid field value");
-           const At = new Uint8Array(16);
-           return At[0] = pt / Math.pow(2, 40), At[1] = pt / Math.pow(2, 32), At[2] = pt / Math.pow(2, 24), At[3] = pt / Math.pow(2, 16), At[4] = pt / 256, At[5] = pt, At[6] = 112 | ht >>> 8, At[7] = ht, At[8] = 128 | Lt >>> 24, At[9] = Lt >>> 16, At[10] = Lt >>> 8, At[11] = Lt, A … [truncated]
-         }
-         toString() {
- ... (23 more removed lines; see GitHub link above)
+       field(rr) {
+         let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           or = this.config.address[rr.id];
+         if (null != or) return gW(this, or), XW(this, or);
+         if (Wr) throw new RangeError("Field is not present in this state")
+       }
+       update() {
+         for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
+         return CW(this, Wr, !0)
+       }
+       applyTransaction(rr) {
+         let Wr, or = this.config,
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2505-L2527` → after: `L1479-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1479-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1479-L1485) · [Before (L2505-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2505-L2527)

```diff
-             this._timestamp = 0;
-             const tt = this.generateOrAbort();
-             if (Mh(tt)) throw new Error("Could not generate UUID after timestamp reset");
-             return tt
-           }
-         }
-         generateOrAbort() {
-           const tt = (() => {
-             const tt = Date.now();
-             return sh(tt) && isFinite(tt) ? Math.min(Math.max(Math.floor(tt), 0), 0xffffffffffff) : 0
-           })();
-           if (tt > this._timestamp) this._timestamp = tt, this._resetCounter();
-           else {
-             if (this._timestamp >= tt + 1e4) return;
-             this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
-           }
- ... (7 more removed lines; see GitHub link above)
+             base: mr,
+             compartments: xr
+           } = or;
+         for (let Zr of rr.effects) Zr.is(ZW.reconfigure) ? (or && (xr = new Map, or.compartments.forEach(((rr, Wr) => xr.set(Wr, rr))), or = null), xr.set(Zr.value.compartment, Zr.value.extension)) : Zr.is(LW.reconfigure) ? (or = null, mr = Zr.value) : Zr.is(LW.appendConfig) && ( … [truncated]
+         if (or) Wr = rr.startState.values.slice();
+         else {
+           or = RW.resolve(mr, xr, this), Wr = new cW(or, this.doc, this.selection, or.dynamicSlots.map((() => null)), ((rr, Wr) => Wr.reconfigure(rr, this)), null).values
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2529-L2538` → after: `L1487-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1487-L1488) · [Before (L2529-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2529-L2538)

```diff
-       };
-     let pU = tt => {
-       if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
-       for (let pt = 0; tt.length > pt; pt++) tt[pt] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
-       return tt
-     };
-     Sp && !Mh(Sp.crypto) && crypto.getRandomValues && (pU = tt => crypto.getRandomValues(tt));
-     var hU = class {
-       nextUint32() {
-         return this._buffer.length > this._cursor || (pU(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
+         let Vr = rr.startState.facet(SW) ? rr.newSelection : rr.newSelection.asSingle();
+         new cW(or, rr.newDoc, Vr, Wr, ((Wr, or) => or.update(Wr, rr)), rr)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2540-L2541` → after: `L1490-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1490-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1490-L1498) · [Before (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2540-L2541)

```diff
-       constructor() {
-         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
+       replaceSelection(rr) {
+         return "string" == typeof rr && (rr = this.toText(rr)), this.changeByRange((Wr => ({
+           changes: {
+             from: Wr.from,
+             to: Wr.to,
+             insert: rr
+           },
+           range: Mr.cursor(Wr.from + rr.length)
+         })))
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2543-L2613` → after: `L1500-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1500-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1500-L1512) · [Before (L2543-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2543-L2613)

```diff
-     };
-     let LU;
-     const RU = () => AU().toString(),
-       AU = () => (LU || (LU = new tU)).generate();
-     let bU = "";
-     const UU = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
-     let GU = null;
-     const eU = {
-       _is_supported() {
-         if (!lh(GU)) return GU;
-         if (GU = !1, ph) try {
-           const tt = `__ph_cookie_support_${RU()}`;
-           eU._set(tt, "xyz"), GU = '"xyz"' === Sb(tt), eU._remove(tt)
-         } catch (Lt) {
-           GU = !1
-         }
- ... (55 more removed lines; see GitHub link above)
+       changeByRange(rr) {
+         let Wr = this.selection,
+           or = rr(Wr.zS[0]),
+           mr = this.changes(or.changes),
+           xr = [or.range],
+           Vr = fW(or.effects);
+         for (let Zr = 1; Zr < Wr.zS.length; Zr++) {
+           let or = rr(Wr.zS[Zr]),
+             dr = this.changes(or.changes),
+             Rr = dr.map(mr);
+           for (let rr = 0; rr < Zr; rr++) xr[rr] = xr[rr].map(Rr);
+           let gr = mr.mapDesc(dr, !0);
+           xr.push(or.range.map(gr)), mr = mr.compose(Rr), Vr = LW.mapEffects(Vr, Rr).concat(LW.mapEffects(fW(or.effects), gr))
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2615-L2620` → after: `L1514-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1514-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1514-L1517) · [Before (L2615-L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2615-L2620)

```diff
-       },
-       _remove(tt, pt) {
-         if ((null == ph ? void 0 : ph.cookie) && (!pt || !lh(Sb(tt)))) try {
-           eU._set(tt, "", -1, pt)
-         } catch (tt) {
-           return
+         return {
+           changes: mr,
+           selection: Mr.create(xr, Wr.mainIndex),
+           effects: Vr
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2623-L2779` → after: `L1520-L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1520-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1520-L1522) · [Before (L2623-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2623-L2779)

```diff
-     };
-     let kU = null;
-     const mU = {
-         _is_supported() {
-           if (!lh(kU)) return kU;
-           let tt = !0;
-           if (Mh(Sp)) tt = !1;
-           else try {
-             const pt = "__mplssupport__";
-             mU._set(pt, "xyz"), '"xyz"' !== mU._get(pt) && (tt = !1), mU._remove(pt)
-           } catch (Rt) {
-             tt = !1
-           }
-           return tt || nb.error("localStorage unsupported; falling back to cookie store"), kU = tt, tt
-         },
-         _error(tt) {
- ... (141 more removed lines; see GitHub link above)
+       changes() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+         return rr instanceof hr ? rr : hr.of(rr, this.doc.length, this.facet(cW.lineSeparator))
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2781-L2784` → after: `L1524-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1524-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1524-L1525) · [Before (L2781-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2781-L2784)

```diff
-     };
-     var CU = class {
-       constructor(tt) {
-         this._instance = tt
+       toText(rr) {
+         return Nr.of(rr.split(this.facet(cW.lineSeparator) || wr))
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2786-L2787` → after: `L1527-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1527-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1527-L1530) · [Before (L2786-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2786-L2787)

```diff
-       get _config() {
-         return this._instance.config
+       sliceDoc() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
+         return this.doc.sliceString(rr, Wr, this.lineBreak)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2789-L2790` → after: `L1532-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1532-L1534) · [Before (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2789-L2790)

```diff
-       get consent() {
-         return this._getDnt() ? 0 : this._storedConsent
+       facet(rr) {
+         let Wr = this.config.address[rr.id];
+         return null == Wr ? rr.default : (gW(this, Wr), XW(this, Wr))
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2792-L2793` → after: `L1536-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1536-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1536-L1546) · [Before (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2792-L2793)

```diff
-       isOptedOut() {
-         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
+       toJSON(rr) {
+         let Wr = {
+           doc: this.sliceDoc(),
+           selection: this.selection.toJSON()
+         };
+         if (rr)
+           for (let or in rr) {
+             let mr = rr[or];
+             mr instanceof Pr && null != this.config.address[mr.id] && (Wr[or] = mr.spec.toJSON(this.field(rr[or]), this))
+           }
+         return Wr
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2795-L2796` → after: `L1548-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1548-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1548-L1563) · [Before (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2795-L2796)

```diff
-       isOptedIn() {
-         return !this.isOptedOut()
+       static fromJSON(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           or = arguments.length > 2 ? arguments[2] : void 0;
+         if (!rr || "string" != typeof rr.doc) throw new RangeError("Invalid JSON representation for EditorState");
+         let mr = [];
+         if (or)
+           for (let xr in or)
+             if (Object.prototype.hasOwnProperty.call(rr, xr)) {
+               let Wr = or[xr],
+                 Vr = rr[xr];
+               mr.push(Wr.init((rr => Wr.spec.fromJSON(Vr, rr))))
+             } return cW.create({
+           doc: rr.doc,
+           selection: Mr.fromJSON(rr.selection),
+           extensions: Wr.extensions ? mr.concat([Wr.extensions]) : mr
+         })
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2798-L2799` → after: `L1565-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1565-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1565-L1570) · [Before (L2798-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2798-L2799)

```diff
-       isExplicitlyOptedOut() {
-         return 0 === this.consent
+       static create() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           Wr = RW.resolve(rr.extensions || [], new Map),
+           or = rr.doc instanceof Nr ? rr.doc : Nr.of((rr.doc || "").split(Wr.staticFacet(cW.lineSeparator) || wr)),
+           mr = rr.selection ? rr.selection instanceof Mr ? rr.selection : Mr.single(rr.selection.anchor, rr.selection.head) : Mr.single(0);
+         return Jr(mr, or.length), Wr.staticFacet(SW) || (mr = mr.asSingle()), new cW(Wr, or, mr, Wr.dynamicSlots.map((() => null)), ((rr, Wr) => Wr.create(rr)), null)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2801-L2802` → after: `L1572-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1572-L1573) · [Before (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2801-L2802)

```diff
-       isRejected() {
-         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
+       get tabSize() {
+         return this.facet(cW.tabSize)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2804-L2805` → after: `L1575-L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1575-L1576) · [Before (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2804-L2805)

```diff
-       optInOut(tt) {
-         this.gf._set(this._storageKey, tt ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
+       get lineBreak() {
+         return this.facet(cW.lineSeparator) || "\n"
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2807-L2808` → after: `L1578-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1578-L1579) · [Before (L2807-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2807-L2808)

```diff
-       reset() {
-         this.gf._remove(this._storageKey, this._config.cross_subdomain_cookie)
+       get readOnly() {
+         return this.facet(zW)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2810-L2816` → after: `L1581-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1581-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1581-L1598) · [Before (L2810-L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2810-L2816)

```diff
-       get _storageKey() {
-         const {
-           token: tt,
-           opt_out_capturing_cookie_prefix: pt,
-           consent_persistence_name: ht
-         } = this._instance.config;
-         return ht || (pt ? pt + tt : "__ph_opt_in_out_" + tt)
+       phrase(rr) {
+         for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
+         for (let xr of this.facet(cW.phrases))
+           if (Object.prototype.hasOwnProperty.call(xr, rr)) {
+             rr = xr[rr];
+             break
+           } return or.length && (rr = rr.replace(/\$(\$|\d*)/g, ((rr, Wr) => {
+           if ("$" == Wr) return "$";
+           let mr = +(Wr || 1);
+           return !mr || mr > or.length ? rr : or[mr - 1]
+         }))), rr
+       }
+       languageDataAt(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
+           mr = [];
+         for (let xr of this.facet(nW))
+ ... (2 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2818-L2820` → after: `L1600-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1600-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1600-L1602) · [Before (L2818-L2820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2818-L2820)

```diff
-       get _storedConsent() {
-         const tt = this.gf._get(this._storageKey);
-         return Nh(tt) ? 1 : rh(wh, tt) ? 0 : -1
+       charCategorizer(rr) {
+         let Wr = this.languageDataAt("wordChars", rr);
+         return hW(Wr.length ? Wr[0] : "")
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2822-L2829` → after: `L1604-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1604-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1604-L1613) · [Before (L2822-L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2822-L2829)

```diff
-       get gf() {
-         const tt = this._config.opt_out_capturing_persistence_type,
-           pt = "localStorage" === tt ? mU : eU,
-           ht = pt._is_supported() ? pt : BU;
-         if (!this._persistentStore || this._persistentStore !== ht) {
-           this._persistentStore = ht;
-           const pt = "localStorage" === tt ? eU : mU;
-           pt._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Nh(pt._get(this._storageKey))), pt._remove(this._storageKey, this._config.cross_subdomain_cookie))
+       wordAt(rr) {
+         let {
+           text: Wr,
+           from: or,
+           length: mr
+         } = this.doc.lineAt(rr), xr = this.charCategorizer(rr), Vr = rr - or, Zr = rr - or;
+         for (; Vr > 0;) {
+           let rr = ar(Wr, Vr, !1);
+           if (xr(Wr.slice(rr, Vr)) != wW.Word) break;
+           Vr = rr
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2831-L2834` → after: `L1615-L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1615-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1615-L1620) · [Before (L2831-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2831-L2834)

```diff
-         return this._persistentStore
-       }
-       _getDnt() {
-         return !!this._config.respect_dnt && [null == th ? void 0 : th.doNotTrack, null == th ? void 0 : th.msDoNotTrack, eh.doNotTrack, null == th ? void 0 : th.globalPrivacyControl].some((tt => Nh(tt)))
+         for (; Zr < mr;) {
+           let rr = ar(Wr, Zr);
+           if (xr(Wr.slice(Zr, rr)) != wW.Word) break;
+           Zr = rr
+         }
+         return Vr == Zr ? null : Mr.range(Vr + or, Zr + or)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2836` → after: `L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1622) · [Before (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2836)

```diff
-     };
+     }
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2839-L2847` → after: `L1625-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1625-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1625-L1639) · [Before (L2839-L2847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2839-L2847)

```diff
-       var ht;
-       const Lt = null == tt || null === (ht = tt.config) || void 0 === ht ? void 0 : ht.get_current_url;
-       if (!Yh(Lt)) return pt;
-       try {
-         const tt = Lt(pt);
-         return Ch(tt) && tt ? tt : pt
-       } catch (tt) {
-         return nb.error("Error in get_current_url, falling back to window.location.href", tt), pt
-       }
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         mr = {};
+       for (let xr of rr)
+         for (let rr of Object.keys(xr)) {
+           let Wr = xr[rr],
+             Vr = mr[rr];
+           if (void 0 === Vr) mr[rr] = Wr;
+           else if (Vr === Wr || void 0 === Wr);
+           else {
+             if (!Object.hasOwnProperty.call(or, rr)) throw new Error("Config merge conflict for field " + rr);
+             mr[rr] = or[rr](Vr, Wr)
+           }
+         }
+       for (let xr in Wr) void 0 === mr[xr] && (mr[xr] = Wr[xr]);
+       return mr
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2849-L2856` → after: `L1641-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1641-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1641-L1657) · [Before (L2849-L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2849-L2856)

```diff
- 
-     function lU(tt) {
-       var pt;
-       return tt instanceof Element && ("__POSTHOG_TOOLBAR__" === tt.id || !!(null === (pt = tt.closest) || void 0 === pt ? void 0 : pt.call(tt, ".toolbar-global-fade-container")))
-     }
- 
-     function XU(tt) {
-       return !!tt && 1 === tt.nodeType
+     cW.allowMultipleSelections = SW, cW.tabSize = Hr.define({
+       combine: rr => rr.length ? rr[0] : 4
+     }), cW.lineSeparator = EW, cW.readOnly = zW, cW.phrases = Hr.define({
+       compare(rr, Wr) {
+         let or = Object.keys(rr),
+           mr = Object.keys(Wr);
+         return or.length == mr.length && or.every((or => rr[or] == Wr[or]))
+       }
+     }), cW.languageData = nW, cW.changeFilter = BW, cW.transactionFilter = NW, cW.transactionExtender = UW, ZW.reconfigure = LW.define();
+     class GW {
+       eq(rr) {
+         return this == rr
+       }
+       range(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
+         return eW.create(rr, Wr, this)
+ ... (1 more added lines; see GitHub link above)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2860-L2864` → after: `L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1661) · [Before (L2860-L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2860-L2864)

```diff
-       return !!tt && !!tt.tagName && tt.tagName.toLowerCase() === pt.toLowerCase()
-     }
- 
-     function dU(tt) {
-       return !!tt && 3 === tt.nodeType
+       return rr == Wr || rr.constructor == Wr.constructor && rr.eq(Wr)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2866-L2872` → after: `L1663-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1663-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1663-L1670) · [Before (L2866-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2866-L2872)

```diff
- 
-     function WU(tt) {
-       return !!tt && 11 === tt.nodeType && XU(tt.host)
-     }
- 
-     function uU(tt) {
-       return tt ? fh(tt).split(/\s+/) : []
+     GW.prototype.startSide = GW.prototype.endSide = 0, GW.prototype.point = !1, GW.prototype.mapMode = Or.TrackDel;
+     class eW {
+       constructor(rr, Wr, or) {
+         this.from = rr, this.to = Wr, this.value = or
+       }
+       static create(rr, Wr, or) {
+         return new eW(rr, Wr, or)
+       }
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2876-L2896` → after: `L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1674) · [Before (L2876-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2876-L2896)

```diff
-       const ht = function(tt) {
-         var pt;
-         const ht = null == Sp || null === (pt = Sp.location) || void 0 === pt ? void 0 : pt.href;
-         return Mh(ht) ? void 0 : jU(tt, ht)
-       }(pt);
-       return !!(ht && tt && tt.some((tt => ht.match(tt))))
-     }
- 
-     function gU(tt) {
-       let pt = "";
-       switch (typeof tt.className) {
-         case "string":
-           pt = tt.className;
-           break;
-         case "object":
-           pt = (tt.className && "baseVal" in tt.className ? tt.className.baseVal : null) || tt.getAttribute("class") || "";
- ... (5 more removed lines; see GitHub link above)
+       return rr.from - Wr.from || rr.value.startSide - Wr.value.startSide
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2898-L2913` → after: `L1676-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1676-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1676-L1719) · [Before (L2898-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2898-L2913)

```diff
- 
-     function FU(tt) {
-       return Xh(tt) ? null : fh(tt).split(/(\s+)/).filter((tt => rG(tt))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
-     }
- 
-     function nU(tt) {
-       let pt = "";
-       return AG(tt) && !bG(tt) && tt.childNodes && tt.childNodes.length && yb(tt.childNodes, (function(tt) {
-         var ht;
-         dU(tt) && tt.textContent && (pt += null !== (ht = FU(tt.textContent)) && void 0 !== ht ? ht : "")
-       })), fh(pt)
-     }
- 
-     function vU(tt) {
-       var pt;
-       return Mh(tt.target) ? tt.srcElement || null : (null === (pt = tt.target) || void 0 === pt ? void 0 : pt.shadowRoot) ? tt.composedPath()[0] || null : tt.target || null
+     class vW {
+       constructor(rr, Wr, or, mr) {
+         this.from = rr, this.to = Wr, this.value = or, this.Tor = mr
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(rr, Wr, or) {
+         let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           xr = or ? this.to : this.from;
+         for (let Vr = mr, Zr = xr.length;;) {
+           if (Vr == Zr) return Vr;
+           let mr = Vr + Zr >> 1,
+             dr = xr[mr] - rr || (or ? this.value[mr].endSide : this.value[mr].startSide) - Wr;
+           if (mr == Vr) return dr >= 0 ? Vr : Zr;
+           dr >= 0 ? Zr = mr : Vr = mr + 1
+ ... (28 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2915-L2922` → after: `L1721-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1721-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1721-L1868) · [Before (L2915-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2915-L2922)

```diff
-     const ZU = ["a", "button", "form", "input", "select", "textarea", "label"];
- 
-     function yU(tt, pt) {
-       const ht = tt.matches || tt.matchesSelector || tt.msMatchesSelector || tt.mozMatchesSelector || tt.webkitMatchesSelector || tt.oMatchesSelector;
-       try {
-         return !!ht && ht.call(tt, pt)
-       } catch (tt) {
-         return !1
+     class MW {
+       constructor(rr, Wr, or, mr) {
+         this.chunkPos = rr, this.chunk = Wr, this.nextLayer = or, this.Tor = mr
+       }
+       static create(rr, Wr, or, mr) {
+         return new MW(rr, Wr, or, mr)
+       }
+       get length() {
+         let rr = this.chunk.length - 1;
+         return rr < 0 ? 0 : Math.max(this.chunkEnd(rr), this.nextLayer.length)
+       }
+       get size() {
+         if (this.Mn) return 0;
+         let rr = this.nextLayer.size;
+         for (let Wr of this.chunk) rr += Wr.value.length;
+         return rr
+ ... (132 more added lines; see GitHub link above)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2925-L2930` → after: `L1871-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1871-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1871-L1900) · [Before (L2925-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2925-L2930)

```diff
- 
-     function NU(tt, pt) {
-       if (Mh(pt)) return !0;
-       for (const ht of tt)
-         if (pt.some((tt => yU(ht, tt)))) return !0;
-       return !1
+     MW.empty = new MW([], [], null, -1), MW.empty.nextLayer = MW.empty;
+     class JW {
+       finishChunk(rr) {
+         this.chunks.push(new vW(this.from, this.to, this.value, this.Tor)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.Tor), this.Tor = -1, rr && (this.from = [], this.to = [], this.value = [])
+       }
+       constructor() {
+         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.Tor = -1, this.setMaxPoint = -1, this.nextLayer = null
+       }
+       add(rr, Wr, or) {
+         this.addInner(rr, Wr, or) || (this.nextLayer || (this.nextLayer = new JW)).add(rr, Wr, or)
+       }
+       addInner(rr, Wr, or) {
+         let mr = rr - this.lastTo || or.startSide - this.last.endSide;
+         if (mr <= 0 && (rr - this.lastFrom || or.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
+         return !(mr < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = rr), this.from.push(rr - this.chunkStart), this.to.push(Wr - this.chunkStart), this.last = or, this.lastFrom = rr, this.lastTo = Wr, this.value.push(or), or.poi … [truncated]
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2933-L2935` → after: `L1903-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1903-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1903-L1913) · [Before (L2933-L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2933-L2935)

```diff
-     function wU(tt) {
-       const pt = tt.parentNode;
-       return !(!pt || !XU(pt)) && pt
+     function qW(rr, Wr, or) {
+       let mr = new Map;
+       for (let Vr of rr)
+         for (let rr = 0; rr < Vr.chunk.length; rr++) Vr.chunk[rr].Tor <= 0 && mr.set(Vr.chunk[rr], Vr.chunkPos[rr]);
+       let xr = new Set;
+       for (let Vr of Wr)
+         for (let rr = 0; rr < Vr.chunk.length; rr++) {
+           let Wr = mr.get(Vr.chunk[rr]);
+           null == Wr || (or ? or.mapPos(Wr) : Wr) != Vr.chunkPos[rr] || (null === or || void 0 === or ? void 0 : or.touchesRange(Wr, Wr + Vr.chunk[rr].length)) || xr.add(Vr.chunk[rr])
+         }
+       return xr
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2937-L2957` → after: `L1915-L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1915-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1915-L1918) · [Before (L2937-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2937-L2957)

```diff
-     const xU = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
-       HU = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
-       VU = [...HU, "+", "-", "\u2212", "\u2013"],
-       cU = VU.length + 10,
-       zU = ["button", "a", "input", "select", "textarea", "label"],
-       aU = ["button", "link", "tab", "menuitem", "option"],
-       EU = (tt, pt) => /[a-z0-9]/i.test(pt) ? rh(VU, pt) ? new RegExp(`\\b${pt}\\b`).test(tt) : tt.includes(pt) : tt === pt,
-       SU = tt => rh(zU, tt.tagName.toLowerCase()) || rh(aU, (tt.getAttribute("role") || "").toLowerCase());
- 
-     function JU(tt) {
-       let pt = "",
-         ht = "";
-       const Lt = tt => {
-         XU(tt) && AG(tt) && !bG(tt) && (pt += ` ${nU(tt)}`, ht = ht || tt.getAttribute("aria-label") || "", yb(tt.childNodes, Lt))
-       };
-       Lt(tt), pt = fh(pt.replace(/\s+/g, " "));
- ... (5 more removed lines; see GitHub link above)
+     class HW {
+       constructor(rr, Wr, or) {
+         let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = rr, this.skip = Wr, this.Yor = or, this.rank = mr
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2959-L2988` → after: `L1920-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1920-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1920-L1938) · [Before (L2959-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2959-L2988)

```diff
-     }
-     const tG = [".ph-no-rageclick", ".ph-no-capture"],
-       pG = ["", "text", "search", "email", "password", "url", "tel", "number"];
- 
-     function hG(tt, pt) {
-       if (!Sp || LG(tt)) return !1;
-       let ht, Lt, Rt;
-       var At, bt;
-       if (Wh(pt) ? (ht = !!pt && tG, Lt = void 0, Rt = !1) : (ht = null !== (At = null == pt ? void 0 : pt.css_selector_ignorelist) && void 0 !== At ? At : tG, Lt = null == pt ? void 0 : pt.content_ignorelist, Rt = null !== (bt = null == pt ? void 0 : pt.ignore_text_selection) && … [truncated]
-       if (Rt && function(tt) {
-           return !(!tt || !XU(tt)) && (!!sU(tt, "textarea") || (sU(tt, "input") ? rh(pG, (tt.getAttribute("type") || "").toLowerCase()) : function(tt) {
-             var pt;
-             if (tt.isContentEditable) return !0;
-             const ht = null === (pt = tt.getAttribute) || void 0 === pt ? void 0 : pt.call(tt, "contenteditable");
-             return "true" === ht || "" === ht
-           }(tt)))
- ... (14 more removed lines; see GitHub link above)
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       get endSide() {
+         return this.value ? this.value.endSide : 0
+       }
+       goto(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(rr, Wr, !1), this
+       }
+       gotoInner(rr, Wr, or) {
+         for (; this.chunkIndex < this.layer.chunk.length;) {
+           let Wr = this.layer.chunk[this.chunkIndex];
+           if (!(this.skip && this.skip.has(Wr) || this.layer.chunkEnd(this.chunkIndex) < rr || Wr.Tor < this.Yor)) break;
+           this.chunkIndex++, or = !1
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2990-L2997` → after: `L1940-L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1940-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1940-L1948) · [Before (L2990-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L2990-L2997)

```diff
-         return ht.some((tt => EU(Lt, tt) || EU(Rt, tt)))
-       }(Lt, function(tt, pt) {
-         for (const ht of pt)
-           if (SU(ht)) return JU(ht);
-         for (const ht of pt) {
-           try {
-             if ("pointer" !== (null == Sp ? void 0 : Sp.getComputedStyle(ht).getPropertyValue("cursor"))) break
-           } catch (tt) {
+         this.next()
+       }
+       forward(rr, Wr) {
+         (this.to - rr || this.endSide - Wr) < 0 && this.gotoInner(rr, Wr, !0)
+       }
+       next() {
+         for (;;) {
+           if (this.chunkIndex == this.layer.chunk.length) {
+             this.from = this.to = 1e9, this.value = null;
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3003-L3004` → after: `L1957-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1957-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1957-L1970) · [Before (L3003-L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3003-L3004)

```diff
-         return JU(tt)
-       }(tt, Ut)) || NU(Ut, ht))
+       }
+       setRangeIndex(rr) {
+         if (rr == this.layer.chunk[this.chunkIndex].value.length) {
+           if (this.chunkIndex++, this.skip)
+             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
+           this.rangeIndex = 0
+         } else this.rangeIndex = rr
+       }
+       nextChunk() {
+         this.chunkIndex++, this.rangeIndex = 0, this.next()
+       }
+       compare(rr) {
+         return this.from - rr.from || this.startSide - rr.startSide || this.rank - rr.rank || this.to - rr.to || this.endSide - rr.endSide
+       }
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3006-L3031` → after: `L1972-L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1972-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L1972-L2002) · [Before (L3006-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3006-L3031)

```diff
-     const LG = tt => !tt || sU(tt, "html") || !XU(tt),
-       RG = (tt, pt) => {
-         if (!Sp || LG(tt)) return {
-           parentIsUsefulElement: !1,
-           targetElementList: []
-         };
-         let ht = !1;
-         const Lt = [tt];
-         let Rt = tt;
-         for (; Rt.parentNode && !sU(Rt, "body");) {
-           if (WU(Rt.parentNode)) {
-             Lt.push(Rt.parentNode.host), Rt = Rt.parentNode.host;
-             continue
-           }
-           const At = wU(Rt);
-           if (!At) break;
- ... (10 more removed lines; see GitHub link above)
+     class uW {
+       constructor(rr) {
+         this.heap = rr
+       }
+       static from(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
+           mr = [];
+         for (let xr = 0; xr < rr.length; xr++)
+           for (let Vr = rr[xr]; !Vr.Mn; Vr = Vr.nextLayer) Vr.Tor >= or && mr.push(new HW(Vr, Wr, or, xr));
+         return 1 == mr.length ? mr[0] : new uW(mr)
+       }
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       goto(rr) {
+ ... (15 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3033-L3056` → after: `L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L2004) · [Before (L3033-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3033-L3056)

```diff
-       };
- 
-     function AG(tt) {
-       const pt = new Set;
-       let ht = 0;
-       for (let At = tt; At.parentNode && !sU(At, "body"); At = At.parentNode) {
-         if (ht++ >= 1e3 || pt.has(At)) return !1;
-         pt.add(At);
-         const tt = gU(At);
-         if (rh(tt, "ph-sensitive") || rh(tt, "ph-no-capture")) return !1
-       }
-       if (rh(gU(tt), "ph-include")) return !0;
-       const Lt = tt.type || "";
-       if (Ch(Lt)) switch (Lt.toLowerCase()) {
-         case "hidden":
-         case "password":
- ... (8 more removed lines; see GitHub link above)
+       }
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3065-L3070` → after: `L2007-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2007-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L2007-L2013) · [Before (L3065-L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3065-L3070)

```diff
-     function OG(tt) {
-       let pt = 0,
-         ht = !1;
-       for (let Lt = tt.length - 1; Lt >= 0; Lt--) {
-         let Rt = tt.charCodeAt(Lt) - 48;
-         ht && (Rt *= 2, Rt > 9 && (Rt -= 9)), pt += Rt, ht = !ht
+     function TW(rr, Wr) {
+       for (let or = rr[Wr];;) {
+         let mr = 1 + (Wr << 1);
+         if (mr >= rr.length) break;
+         let xr = rr[mr];
+         if (mr + 1 < rr.length && xr.compare(rr[mr + 1]) >= 0 && (xr = rr[mr + 1], mr++), or.compare(xr) < 0) break;
+         rr[mr] = or, rr[Wr] = xr, Wr = mr
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3074-L3092` → after: `L2016-L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2016-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L2016-L2051) · [Before (L3074-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3074-L3092)

```diff
- 
-     function rG(tt) {
-       let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (Xh(tt)) return !1;
-       if (Ch(tt)) {
-         if (tt = fh(tt), pt ? UG.test((tt || "").replace(/[- ]/g, "")) : function(tt) {
-             let pt;
-             for (GG.lastIndex = 0; pt = GG.exec(tt);) {
-               const tt = pt[2];
-               if (!tt) continue;
-               const ht = tt.replace(/[- ]/g, "");
-               for (let pt = 0; ht.length > pt; pt++)
-                 for (const tt of eG) {
-                   const Lt = pt + tt;
-                   if (ht.length >= Lt) {
-                     const tt = ht.slice(pt, Lt);
- ... (3 more removed lines; see GitHub link above)
+     class YW {
+       constructor(rr, Wr, or) {
+         this.Yor = or, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = uW.from(rr, Wr, or)
+       }
+       goto(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.cursor.goto(rr, Wr), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = rr, this.endSide = Wr, this.openStart = -1, this.next(), this
+       }
+       forward(rr, Wr) {
+         for (; this.minActive > -1 && (this.activeTo[this.minActive] - rr || this.active[this.minActive].endSide - Wr) < 0;) this.removeActive(this.minActive);
+         this.cursor.forward(rr, Wr)
+       }
+       removeActive(rr) {
+         iW(this.active, rr), iW(this.activeTo, rr), iW(this.activeRank, rr), this.minActive = jW(this.active, this.activeTo)
+       }
+       addActive(rr) {
+ ... (20 more added lines; see GitHub link above)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3094-L3101` → after: `L2053-L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2053-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L2053-L2057) · [Before (L3094-L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3094-L3101)

```diff
-             return !1
-           }(tt)) return !1;
-         if (pt ? kG.test(tt) : function(tt) {
-             let pt;
-             for (mG.lastIndex = 0; pt = mG.exec(tt);) {
-               const tt = pt[1],
-                 ht = pt[3];
-               if (!(tt && ht && TG.test(tt) && TG.test(ht))) return !0
+             this.removeActive(mr), or && iW(or, mr)
+           } else {
+             if (!this.cursor.value) {
+               this.to = this.endSide = 1e9;
+               break
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3103-L3104` → after: `L2059-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2059-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L2059-L2088) · [Before (L3103-L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3103-L3104)

```diff
-             return !1
-           }(tt)) return !1
+             if (this.cursor.from > rr) {
+               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
+               break
+             } {
+               let rr = this.cursor.value;
+               if (rr.point) {
+                 if (!(Wr && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
+                   this.point = rr, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = rr.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
+                   break
+                 }
+                 this.cursor.next()
+               } else this.addActive(or), this.cursor.next()
+             }
+           }
+         }
+         if (or) {
+ ... (14 more added lines; see GitHub link above)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3109-L3111` → after: `L2092-L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2092-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L2092-L2105) · [Before (L3109-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3109-L3111)

```diff
-     function fG(tt) {
-       let pt = nU(tt);
-       return pt = `${pt} ${KG(tt)}`.trim(), rG(pt) ? pt : ""
+     function sW(rr, Wr, or, mr, xr, Vr) {
+       rr.goto(Wr), or.goto(mr);
+       let Zr = mr + xr,
+         dr = mr,
+         Rr = mr - Wr,
+         gr = !!Vr.boundChange;
+       for (let Xr = !1;;) {
+         let Wr = rr.to + Rr - or.to,
+           mr = Wr || rr.endSide - or.endSide,
+           xr = mr < 0 ? rr.to + Rr : or.to,
+           nr = Math.min(xr, Zr);
+         if (rr.point || or.point ? (rr.point && or.point && tW(rr.point, or.point) && yW(rr.activeForPoint(rr.to), or.activeForPoint(or.to)) || Vr.comparePoint(dr, nr, rr.point, or.point), Xr = !1) : (Xr && Vr.boundChange(dr), nr > dr && !yW(rr.active, or.active) && Vr.compareRan … [truncated]
+         dr = xr, mr <= 0 && rr.next(), mr >= 0 && or.next()
+       }
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3114-L3124` → after: `L2108-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2108-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L2108-L2112) · [Before (L3114-L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3114-L3124)

```diff
-     function KG(tt) {
-       let pt = "";
-       return tt && tt.childNodes && tt.childNodes.length && yb(tt.childNodes, (function(tt) {
-         var ht;
-         if (tt && "span" === (null === (ht = tt.tagName) || void 0 === ht ? void 0 : ht.toLowerCase())) try {
-           const ht = nU(tt);
-           pt = `${pt} ${ht}`.trim(), tt.childNodes && tt.childNodes.length && (pt = `${pt} ${KG(tt)}`.trim())
-         } catch (tt) {
-           nb.error("[AutoCapture]", tt)
-         }
-       })), pt
+     function yW(rr, Wr) {
+       if (rr.length != Wr.length) return !1;
+       for (let or = 0; or < rr.length; or++)
+         if (rr[or] != Wr[or] && !tW(rr[or], Wr[or])) return !1;
+       return !0
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3127-L3128` → after: `L2115-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2115-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L2115-L2117) · [Before (L3127-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3127-L3128)

```diff
-     function iG(tt) {
-       return tt.replace(/"|\\"/g, '\\"')
+     function iW(rr, Wr) {
+       for (let or = Wr, mr = rr.length - 1; or < mr; or++) rr[or] = rr[or + 1];
+       rr.pop()
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3131-L3133` → after: `L2120-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2120-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L2120-L2122) · [Before (L3131-L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3131-L3133)

```diff
-     function qG(tt) {
-       const pt = tt.attr__class;
-       if (pt) return Qh(pt) ? pt : uU(pt)
+     function PW(rr, Wr, or) {
+       for (let mr = rr.length - 1; mr >= Wr; mr--) rr[mr + 1] = rr[mr];
+       rr[Wr] = or
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3184-L3252` → after: `L2126-L2129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2126-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L2126-L2129) · [Before (L3184-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3184-L3252)

```diff
-       let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       const Lt = tt.config.segment;
-       if (!Lt) return pt();
-       const {
-         analytics: Rt,
-         filterProperties: At
-       } = (tt => Yh(tt.register))(bt = Lt) ? {
-         analytics: bt
-       } : bt;
-       var bt;
-       ! function(tt, pt, ht, Lt) {
-         const Rt = pt => {
-             const Rt = () => pt.anonymousId() || RU();
-             tt.config.get_device_id = Rt, Lt && pt.id() && (tt.register({
-               distinct_id: pt.id(),
-               $device_id: Rt()
- ... (53 more removed lines; see GitHub link above)
+       let or = -1,
+         mr = 1e9;
+       for (let xr = 0; xr < Wr.length; xr++)(Wr[xr] - mr || rr[xr].endSide - rr[or].endSide) < 0 && (or = xr, mr = Wr[xr]);
+       return or
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L3256-L3293` → after: `L2132-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2132-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/323.js#L2132-L2143) · [Before (L3256-L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/323.js#L3256-L3293)

```diff
-     function CG(tt) {
-       let {
-         organization: pt,
-         projectId: ht,
-         prefix: Lt,
-         severityAllowList: Rt = ["error"],
-         sendExceptionsToPostHog: At = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       return bt => {
-         var Ut, Gt, et, kt, mt;
-         if ("*" !== Rt && !Rt.includes(bt.level) || !tt.__loaded) return bt;
-         bt.tags || (bt.tags = {});
-         const Tt = tt.requestRouter.endpointFor("ui", `/project/${tt.config.token}/person/${tt.get_distinct_id()}`);
-         bt.tags["PostHog Person URL"] = Tt, tt.sessionRecordingStarted() && (bt.tags["PostHog Recording URL"] = tt.get_session_replay_url({
-           withTimestamp: !0
-         }));
- ... (22 more removed lines; see GitHub link above)
+     function ro(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rr.length,
+         mr = 0;
+       for (let xr = 0; xr < or && xr < rr.length;) 9 == rr.charCodeAt(xr) ? (mr += Wr - mr % Wr, xr++) : (mr++, xr = ar(rr, xr));
+       return mr
+     }
+ 
+     function Wo(rr, Wr, or, mr) {
+       for (let xr = 0, Vr = 0;;) {
+         if (Vr >= Wr) return xr;
+         if (xr == rr.length) break;
+         Vr += 9 == rr.charCodeAt(xr) ? or - Vr % or : 1, xr = ar(rr, xr)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L6)

```diff
-   44650: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       playDocsSound: () => Gt
+   53314: rr => {
+     function Wr(rr) {
+       var Wr = new Error("Cannot find module '" + rr + "'");
+       throw Wr.code = "MODULE_NOT_FOUND", Wr
+     }
+     Wr.keys = () => [], Wr.resolve = Wr, Wr.id = 53314, rr.exports = Wr
+   },
+   53382: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => mr,
+       h: () => xr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L8-L72` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/324.js#L16-L19) · [Before (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/324.js#L8-L72)

```diff
-     var Lt = ht(7199),
-       Rt = ht(40308),
-       At = ht(1429),
-       bt = ht(40312);
-     const Ut = new Map;
- 
-     function Gt(tt, pt, ht, Gt, et) {
-       let kt, mt = 0;
-       if (pt) kt = new Lt.Howl({
-         src: [`${At.clientSideServerUrls.staticUrl}/sounds/music/${tt}.mp3`],
-         html5: !0,
-         volume: ht
-       });
-       else {
-         const pt = (0, Rt.s)(tt);
-         mt = pt.ms / 1e3, kt = Ut.get(tt), kt || (kt = new Lt.Howl({
- ... (49 more removed lines; see GitHub link above)
+     const mr = "Sends one question to the AI",
+       xr = {
+         title: mr,
+         "data-asks-ai": !0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L75` → after: `L4339-L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4339-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/324.js#L4339-L4348) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/324.js#L75)

```diff
-   }
+     Wr.keys = () => [], Wr.resolve = Wr, Wr.id = 53363, rr.exports = Wr
+   },
+   53305: () => {},
+   53351: () => {},
+   53336: () => {},
+   53366: () => {},
+   53348: () => {},
+   53343: () => {},
+   53328: () => {},
+   53355: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4-L2655` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/325.js#L4) · [Before (L4-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/325.js#L4-L2655)

```diff
-   45044: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Kt,
-       g: () => ot
-     });
-     var Lt = ht(44827),
-       Rt = ht(44835),
-       At = ht(44943),
-       bt = ht(41258),
-       Ut = ht(41225),
-       Gt = ht(45047),
-       et = ht(42964),
-       kt = ht(41278),
-       mt = ht(44716),
-       Tt = ht(42300),
-       Ot = ht(41955),
- ... (2636 more removed lines; see GitHub link above)
+   53298: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L2659-L3714` → after: `L8-L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L8-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/325.js#L8-L6410) · [Before (L2659-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/325.js#L2659-L3714)

```diff
-     var Lt, Rt, At = ht(41225);
-     ! function(tt) {
-       tt[tt.LOCAL = 0] = "LOCAL", tt[tt.WORLD = 1] = "WORLD", tt[tt.BONE = 2] = "BONE"
-     }(Lt || (Lt = {}));
-     class bt {}
-     bt.X = new At.s(1, 0, 0), bt.Y = new At.s(0, 1, 0), bt.Z = new At.s(0, 0, 1),
-       function(tt) {
-         tt[tt.X = 0] = "X", tt[tt.Y = 1] = "Y", tt[tt.Z = 2] = "Z"
-       }(Rt || (Rt = {}))
-   },
-   44818: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Gt,
-       f: () => et
-     });
-     var Lt = ht(41225);
- ... (1040 more removed lines; see GitHub link above)
+     const mr = String.raw`interface Map<K, V> {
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
+ ... (6387 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L3716` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/325.js#L6412) · [Before (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/325.js#L3716)

```diff
-   45261: (tt, pt, ht) => {
+   53296: (rr, Wr, or) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L3720-L6324` → after: `L6416-L6692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6416-L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/325.js#L6416-L6692) · [Before (L3720-L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/325.js#L3720-L6324)

```diff
-     var Lt = ht(41225),
-       Rt = ht(41329),
-       At = ht(45254),
-       bt = ht(44980),
-       Ut = ht(45129),
-       Gt = ht(45269),
-       et = ht(45141),
-       kt = ht(44928),
-       mt = ht(42964),
-       Tt = ht(44863),
-       Ot = ht(45153),
-       rt = ht(41251),
-       ft = ht(45274),
-       Kt = ht(44897);
-     class it {
-       get boundingBias() {
- ... (2589 more removed lines; see GitHub link above)
+     const mr = String.raw`import type {
+ 	GameApi,
+ 	Console,
+ 	EntityId,
+ 	Pos,
+ 	LifeformId,
+ 	PlayerId,
+ 	PlayerDbId,
+ 	LifeformBodyPart,
+ 	PlayerAttemptDamageOtherPlayerOpts,
+ 	HittingSoundOverride,
+ 	DamageCause,
+ 	ItemName,
+ 	EnchantmentAttributes,
+ 	EnchantmentPerk,
+ 	EnchantmentTier,
+ ... (261 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L6326-L7749` → after: `L6694-L7377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6694-L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/325.js#L6694-L7377) · [Before (L6326-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/325.js#L6326-L7749)

```diff
-     function tp() {
-       Jt || (Jt = !0, (0, vt.e)("BABYLON.Mesh", St))
-     }(Lt = St.prototype).I9 ?? (Lt.I9 = (0, Zt.j)("Mesh", "I9")), (Rt = St.prototype).simplify ?? (Rt.simplify = (0, Zt.j)("Mesh", "simplify")), (At = St.prototype).thinInstanceAdd ?? (At.thinInstanceAdd = (0, Zt.j)("Mesh", "thinInstanceAdd")), (bt = St.prototype).thinInstanceAdd … [truncated]
-   },
-   45254: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => rt
-     });
-     var Lt = ht(44827),
-       Rt = ht(41225),
-       At = ht(44980),
-       bt = ht(44716),
-       Ut = ht(41329),
-       Gt = ht(42964),
-       et = ht(44835),
-       kt = ht(45249),
- ... (1408 more removed lines; see GitHub link above)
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
+ 	/** Game API */
+ 	const api: GameApi
+ 
+ 	/**
+ 	 * Called every tick, 20 times per second
+ ... (668 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L56` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L9) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L56)

```diff
-   44980: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Ut,
-       e: () => ft,
-       i: () => et,
-       l: () => Gt
-     });
-     var Lt = ht(44768),
-       Rt = ht(42964),
-       At = ht(44897),
-       bt = ht(44804);
-     class Ut {
-       get mF() {
-         return this._isDisposed
-       }
-       constructor(tt, pt, ht) {
- ... (37 more removed lines; see GitHub link above)
+   53300: (rr, Wr, or) => {
+     function mr() {
+       return mr = Object.assign ? Object.assign.bind() : function(rr) {
+         for (var Wr = 1; Wr < arguments.length; Wr++) {
+           var or = arguments[Wr];
+           for (var mr in or)({}).hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L58-L71` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/326.js#L11-L12) · [Before (L58-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/326.js#L58-L71)

```diff
-       }
-       update(tt) {
-         this.create(tt)
-       }
-       updateDirectly(tt, pt, ht) {
-         let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, tt, Lt ? pt : pt * Float32Array.BYTES_PER_ELEMENT, ht ? ht * this.byteStride : void 0), this._data = 0 === pt && void 0 === ht ? tt : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
-       }
+         return rr
+       }, mr.apply(null, arguments)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L73-L119` → after: `L14-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L14-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/326.js#L14-L114) · [Before (L73-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/326.js#L73-L119)

```diff
-     class Gt {
-       get mF() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(tt) {
-         const pt = 0 != tt;
-         this._instanceDivisor = tt, pt !== this._instanced && (this._instanced = pt, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const tt = this.getData();
-         return tt ? Array.isArray(tt) ? tt.length / (this.byteStride / 4) - this.byteOffset / 4 : (tt.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(tt, pt, ht, Lt, Rt, bt, mt, Tt, Ot, rt) {
- ... (31 more removed lines; see GitHub link above)
+     or.d(Wr, {
+       d: () => Sr,
+       f: () => dr
+     });
+     var xr = !1;
+     try {
+       xr = "undefined" !== typeof localStorage
+     } catch (Br) {}
+     var Vr = "undefined" !== typeof process,
+       Zr = xr && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Vr && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+ ... (85 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L184-L205` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/326.js#L120) · [Before (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/326.js#L184-L205)

```diff
-       switch (tt) {
-         case Gt.UVKind:
-         case Gt.UV2Kind:
-         case Gt.UV3Kind:
-         case Gt.UV4Kind:
-         case Gt.UV5Kind:
-         case Gt.UV6Kind:
-           return 2;
-         case Gt.NormalKind:
-         case Gt.PositionKind:
-           return 3;
-         case Gt.ColorKind:
-         case Gt.ColorInstanceKind:
-         case Gt.MatricesIndicesKind:
-         case Gt.MatricesIndicesExtraKind:
-         case Gt.MatricesWeightsKind:
- ... (6 more removed lines; see GitHub link above)
+       throw new Error("Method '" + rr + "' is not implemented.")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L208-L210` → after: `L123-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L123-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/326.js#L123-L148) · [Before (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/326.js#L208-L210)

```diff
-     function kt(tt) {
-       return tt instanceof Int8Array ? Gt.BYTE : tt instanceof Uint8Array ? Gt.UNSIGNED_BYTE : tt instanceof Int16Array ? Gt.SHORT : tt instanceof Uint16Array ? Gt.UNSIGNED_SHORT : tt instanceof Int32Array ? Gt.INT : tt instanceof Uint32Array ? Gt.UNSIGNED_INT : Gt.FLOAT
-     }
+     function gr(rr, Wr) {
+       return function() {
+         for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
+         var Vr = Wr.apply(void 0, mr),
+           dr = "string" === typeof Vr ? Vr.slice(0, 80) + "..." : Vr;
+         return Zr.apply(void 0, ["> " + rr].concat(mr)), Zr("< " + dr), Vr
+       }
+     }
+     var Xr = function(rr) {
+         return mr({}, rr.getDefaultCompilerOptions(), {
+           jsx: rr.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+           module: rr.ModuleKind.ESNext,
+           suppressOutputPathCheck: !0,
+           skipLibCheck: !0,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L213-L357` → after: `L151-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L151-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/326.js#L151-L195) · [Before (L213-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/326.js#L213-L357)

```diff
-       return (0, At.p)(tt)
-     }
- 
-     function Tt(tt, pt, ht, Lt, Rt, bt, Ut, Gt) {
-       (0, At.i)(tt, pt, ht, Lt, Rt, bt, Ut, ((tt, pt) => {
-         for (let ht = 0; ht < Lt; ht++) Gt(tt[ht], pt + ht)
-       }))
-     }
- 
-     function Ot(tt, pt, ht, Lt, Rt, bt, Ut, Gt) {
-       return (0, At.m)(tt, pt, ht, Lt, Rt, bt, Ut, Gt)
-     }
-     Gt._Counter = 0, Gt.BYTE = 5120, Gt.UNSIGNED_BYTE = 5121, Gt.SHORT = 5122, Gt.UNSIGNED_SHORT = 5123, Gt.INT = 5124, Gt.UNSIGNED_INT = 5125, Gt.FLOAT = 5126, Gt.HALF_FLOAT = 5131, Gt.PositionKind = "position", Gt.NormalKind = "normal", Gt.TangentKind = "tangent", Gt.UVKind = " … [truncated]
-     let rt = !1;
- 
-     function ft() {
- ... (129 more removed lines; see GitHub link above)
+       return {
+         args: [],
+         createDirectory: function() {
+           return Rr("createDirectory")
+         },
+         directoryExists: gr("directoryExists", (function(Wr) {
+           return Array.from(rr.keys()).some((function(rr) {
+             return rr.startsWith(Wr)
+           }))
+         })),
+         exit: function() {
+           return Rr("exit")
+         },
+         fileExists: gr("fileExists", (function(Wr) {
+           return rr.has(Wr) || rr.has(nr(Wr))
+         })),
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L618-L763` → after: `L200-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L200-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/326.js#L200-L218) · [Before (L618-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/326.js#L618-L763)

```diff
-     function it(tt, pt) {
-       if (pt) {
-         const {
-           requestAnimationFrame: ht
-         } = pt;
-         if ("function" === typeof ht) return ht(tt)
-       }
-       if ((0, ft.l)()) {
-         const {
-           requestAnimationFrame: ht
-         } = pt || window;
-         if ("function" === typeof ht) return ht(tt)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(tt);
-       return setTimeout(tt, 16)
-     }
-     class qt {
- ... (130 more removed lines; see GitHub link above)
+     function Er(rr, Wr, or) {
+       var xr = new Map;
+       return {
+         compilerHost: mr({}, rr, {
+           getCanonicalFileName: function(rr) {
+             return rr
+           },
+           getDefaultLibFileName: function() {
+             return "/" + or.getDefaultLibFileName(Wr)
+           },
+           getNewLine: function() {
+             return rr.newLine
+           },
+           getSourceFile: function(mr, Vr) {
+             var Zr, dr;
+             return xr.get(mr) || (dr = or.createSourceFile(mr, rr.readFile(mr), null != (Zr = null != Vr ? Vr : Wr.target) ? Zr : Xr(or).target, !1), xr.set(dr.fileName, dr), dr)
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L765-L804` → after: `L220-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L220-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/326.js#L220-L227) · [Before (L765-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/326.js#L765-L804)

```diff
-         } else if (0 !== this._frameHandler) {
-           const tt = this._frameHandler;
-           if (this._frameHandler = 0, (0, ft.l)()) {
-             const {
-               cancelAnimationFrame: pt
-             } = this.getHostWindow() || window;
-             if ("function" === typeof pt) return pt(tt)
-           } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(tt);
-           return clearTimeout(tt)
-         }
-       }
-       gC() {
-         this.onBeginFrameObservable.notifyObservers(this)
-       }
-       Xm() {
-         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
- ... (24 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(Wr) {
+           var or = xr.has(Wr.fileName);
+           return rr.writeFile(Wr.fileName, Wr.text), xr.set(Wr.fileName, Wr), or
+         },
+         deleteFile: function(Wr) {
+           var or = xr.has(Wr.fileName);
+           return xr.delete(Wr.fileName), rr.deleteFile(Wr.fileName), or
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/327.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/327.js#L2)

```diff
- export const ids = [327, 719];
+ export const ids = [327];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L32` → after: `L4-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L125586) · [Before (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L32)

```diff
-   44701: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Lt
-     });
-     class Lt {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersRepository : Lt.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersStore : Lt.ShadersStoreWGSL
-       }
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.IncludesShadersStore : Lt.IncludesShadersStoreWGSL
-       }
-     }
-     Lt.ShadersRepository = "src/Shaders/", Lt.ShadersStore = {}, Lt.IncludesShadersStore = {}, Lt.ShadersRepositoryWGSL = "src/ShadersWGSL/", Lt.ShadersStoreWGSL = {}, Lt.IncludesShadersStoreWGSL = {}
- ... (13 more removed lines; see GitHub link above)
+   53320: (rr, Wr, or) => {
+     var mr = "/index.js",
+       xr = {};
+     (rr => {
+       var Wr = Object.defineProperty,
+         xr = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (rr, or) => {
+           for (var mr in or) Wr(rr, mr, {
+             get: or[mr],
+             enumerable: !0
+           })
+         }),
+         Vr = {};
+       xr(Vr, {
+         ANONYMOUS: () => Y4,
+         AccessFlags: () => gV,
+         AssertionLevel: () => Ko,
+ ... (125567 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/328.js#L4)

```diff
-   44897: (tt, pt, ht) => {
+   53611: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/328.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/328.js#L6-L12)

```diff
-       e: () => Tt,
-       g: () => mt,
-       i: () => Gt,
-       k: () => Ot,
-       m: () => et,
-       p: () => Ut,
-       t: () => kt
+       collectImportedWorldCodePluginNames: () => gr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L14-L451` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/328.js#L8-L11) · [Before (L14-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/328.js#L14-L451)

```diff
-     var Lt = ht(42964),
-       Rt = ht(44903);
- 
-     function At(tt, pt, ht, Lt) {
-       switch (pt) {
-         case 5120: {
-           let pt = tt.getInt8(ht);
-           return Lt && (pt = Math.max(pt / 127, -1)), pt
-         }
-         case 5121: {
-           let pt = tt.getUint8(ht);
-           return Lt && (pt /= 255), pt
-         }
-         case 5122: {
-           let pt = tt.getInt16(ht, !0);
-           return Lt && (pt = Math.max(pt / 32767, -1)), pt
- ... (422 more removed lines; see GitHub link above)
+     var mr = or(3945),
+       xr = or(40667),
+       Vr = or(53320),
+       Zr = or.n(Vr);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L454-L538` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/328.js#L14-L22) · [Before (L454-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/328.js#L454-L538)

```diff
-       tt.processor && tt.processor.initializeShaders && tt.processor.initializeShaders(tt.processingContext)
-     }
- 
-     function Bt(tt, pt, ht, Lt) {
-       pt.processor?.preProcessShaderCode && (tt = pt.processor.preProcessShaderCode(tt, pt.isFragment)), dt(tt, pt, (tt => {
-         pt.processCodeAfterIncludes && (tt = pt.processCodeAfterIncludes(pt.isFragment ? "fragment" : "vertex", tt, pt.defines));
-         const Rt = function(tt, pt, ht) {
-           let Lt = function(tt, pt) {
-             if (pt.processor?.noPrecision) return tt;
-             const ht = pt.shouldUseHighPrecisionShader; - 1 === tt.indexOf("precision highp float") ? tt = ht ? "precision highp float;\n" + tt : "precision mediump float;\n" + tt : ht || (tt = tt.replace("precision highp float", "precision mediump float"));
-             return tt
-           }(tt, pt);
-           if (!pt.processor) return Lt;
-           if (0 === pt.processor.shaderLanguage && -1 !== Lt.indexOf("#version 3") && (Lt = Lt.replace("#version 300 es", ""), !pt.processor.parseGLES3)) return Lt;
-           const Rt = pt.defines,
-             At = st(pt, ht);
- ... (69 more removed lines; see GitHub link above)
+       return Zr().isImportDeclaration(rr) && Zr().isStringLiteral(rr.moduleSpecifier) && function(rr) {
+         const Wr = rr.importClause;
+         if (!Wr) return !0;
+         if (Wr.isTypeOnly) return !1;
+         const or = Wr.namedBindings;
+         return !(or && !Zr().isNamespaceImport(or)) || !!Wr.name || or.elements.some((rr => !rr.isTypeOnly))
+       }(rr) || Zr().isExportDeclaration(rr) && rr.moduleSpecifier && Zr().isStringLiteral(rr.moduleSpecifier) && function(rr) {
+         return !rr.isTypeOnly && (!rr.exportClause || !Zr().isNamedExports(rr.exportClause) || 0 === rr.exportClause.elements.length || rr.exportClause.elements.some((rr => !rr.isTypeOnly)))
+       }(rr) ? rr.moduleSpecifier.text : Zr().isImportEqualsDeclaration(rr) && !rr.isTypeOnly && Zr().isExternalModuleReference(rr.moduleReference) && rr.moduleReference.expression && Zr().isStringLiteral(rr.moduleReference.expression) ? rr.moduleReference.expression.text : Zr().i … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L542-L787` → after: `L26-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L26-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/328.js#L26-L37) · [Before (L542-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/328.js#L542-L787)

```diff
-       for (; tt.canRead;) {
-         tt.lineIndex++;
-         const Rt = tt.currentLine;
-         if (Rt.indexOf("#") >= 0) {
-           const Lt = Qt.exec(Rt);
-           if (Lt && Lt.length) {
-             switch (Lt[0]) {
-               case "#ifdef": {
-                 const Lt = new At;
-                 pt.children.push(Lt);
-                 const bt = Ct(Rt, 6);
-                 Lt.children.push(bt), jt(tt, Lt, bt, ht);
-                 break
-               }
-               case "#else":
-               case "#elif":
- ... (230 more removed lines; see GitHub link above)
+       if (!Wr.startsWith("./") && !Wr.startsWith("../")) return;
+       const xr = ((rr.includes("/") ? rr.slice(0, rr.lastIndexOf("/") + 1) : "") + Wr).split("/"),
+         Vr = [];
+       for (const mr of xr)
+         if ("" !== mr && "." !== mr)
+           if (".." !== mr) Vr.push(mr);
+           else {
+             if (0 === Vr.length) return;
+             Vr.pop()
+           } const Zr = Vr.join("/");
+       for (const dr of [Zr, `${Zr}.ts`, `${Zr}.js`])
+         if (dr in or && !(0, mr.m)(dr)) return dr
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L791-L1013` → after: `L41-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L41-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/328.js#L41-L57) · [Before (L791-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/328.js#L791-L1013)

```diff
-       let pt = "",
-         ht = tt.firstChild;
-       for (; ht;) 3 === ht.nodeType && (pt += ht.textContent), ht = ht.nextSibling;
-       return pt
-     }
-     ht.d(pt, {
-       e: () => bt,
-       g: () => At,
-       j: () => Rt,
-       l: () => Lt
-     })
-   },
-   44882: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Lt,
-       f: () => Rt,
- ... (207 more removed lines; see GitHub link above)
+       const Wr = new Set,
+         or = (0, xr.c)(rr);
+       if (!or) return [];
+       const mr = [or],
+         Vr = new Set;
+       for (; mr.length > 0;) {
+         const or = mr.pop();
+         if (!or || Vr.has(or)) continue;
+         Vr.add(or);
+         const gr = Zr().createSourceFile(or, rr[or], Zr().ScriptTarget.Latest, !1),
+           Xr = gr => {
+             const nr = dr(gr),
+               Sr = nr ? (0, xr.u)(nr) : null;
+             if (Sr) Wr.add(Sr);
+             else if (nr) {
+               const Wr = Rr(or, nr, rr);
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1015-L1050` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/328.js#L59) · [Before (L1015-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/328.js#L1015-L1050)

```diff
-           }
-           Bt()
-         }
-         return ft
-       },
-       Bt = (tt, pt, ht, Lt, Rt) => {
-         const bt = new FileReader,
-           Ut = {
-             onCompleteObservable: new At.c,
-             abort: () => bt.abort()
-           };
-         return bt.onloadend = () => Ut.onCompleteObservable.notifyObservers(Ut), Rt && (bt.onerror = () => {
-           Rt(new qt(`Unable to read ${tt.name}`, tt))
-         }), bt.onload = tt => {
-           pt(tt.target.result)
-         }, ht && (bt.onprogress = ht), Lt ? bt.readAsArrayBuffer(tt) : bt.readAsText(tt), Ut
- ... (20 more removed lines; see GitHub link above)
+             Zr().forEachChild(gr, Xr)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1052-L1258` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/328.js#L61) · [Before (L1052-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/328.js#L1052-L1258)

```diff
-           try {
-             const tt = Rt ? st(kt) : dt(kt);
-             pt(tt, void 0, rt)
-           } catch (Ut) {
-             Gt ? Gt(void 0, Ut) : Tt.c.Error(Ut.message || "Failed to parse the Data URL")
-           }
-           return Ot.d.SetImmediate((() => {
-             tt.onCompleteObservable.notifyObservers(tt)
-           })), tt
-         }
-         return Mt(kt, ((tt, ht) => {
-           pt(tt, ht?.responseURL, ht?.getResponseHeader("content-type"))
-         }), ht, Lt, Rt, Gt ? tt => {
-           Gt(tt.request, new Kt(tt.message, tt.request))
-         } : void 0, et)
-       },
- ... (191 more removed lines; see GitHub link above)
+         Xr(gr)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1260-L1283` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/328.js#L63) · [Before (L1260-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/328.js#L1260-L1283)

```diff
-       const bt = new Uint32Array(2048),
-         Ut = new Uint32Array(64),
-         Gt = new Uint32Array(64);
-       for (let Lt = 1; Lt < 1024; ++Lt) {
-         let tt = Lt << 13,
-           pt = 0;
-         for (; 0 === (8388608 & tt);) tt <<= 1, pt -= 8388608;
-         tt &= -8388609, pt += 947912704, bt[Lt] = tt | pt
-       }
-       for (let Lt = 1024; Lt < 2048; ++Lt) bt[Lt] = 939524096 + (Lt - 1024 << 13);
-       for (let Lt = 1; Lt < 31; ++Lt) Ut[Lt] = Lt << 23;
-       Ut[31] = 1199570944, Ut[32] = 2147483648;
-       for (let Lt = 33; Lt < 63; ++Lt) Ut[Lt] = 2147483648 + (Lt - 32 << 23);
-       Ut[63] = 3347054592;
-       for (let Lt = 1; Lt < 64; ++Lt) 32 !== Lt && (Gt[Lt] = 1024);
-       return Lt = {
- ... (8 more removed lines; see GitHub link above)
+       return [...Wr].sort()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1325-L1357` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/328.js#L66-L69) · [Before (L1325-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/328.js#L1325-L1357)

```diff
-   44734: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Rt,
-       e: () => bt
-     });
-     let Lt = [];
-     class Rt {
-       static SetImmediate(tt) {
-         0 === Lt.length && setTimeout((() => {
-           const tt = Lt;
-           Lt = [];
-           for (const pt of tt) pt()
-         }), 1), Lt.push(tt)
-       }
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+   53363: rr => {
+     function Wr(rr) {
+       var Wr = new Error("Cannot find module '" + rr + "'");
+       throw Wr.code = "MODULE_NOT_FOUND", Wr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1360-L1509` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/328.js#L73-L79) · [Before (L1360-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/328.js#L1360-L1509)

```diff
-   44877: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Lt
-     });
-     class Lt {
-       constructor() {
-         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
-       }
-       static get IsCustomRequestAvailable() {
-         return Object.keys(Lt.CustomRequestHeaders).length > 0 || Lt.CustomRequestModifiers.length > 0
-       }
-       static _CleanUrl(tt) {
-         return tt = (tt = tt.replace("file:http:", "http:")).replace("file:https:", "https:")
-       }
-       static _ShouldSkipRequestModifications(tt) {
-         return Lt.SkipRequestModificationForBabylonCDN && (tt.includes("preview.babylonjs.com") || tt.includes("cdn.babylonjs.com"))
- ... (134 more removed lines; see GitHub link above)
+   53351: () => {},
+   53336: () => {},
+   53366: () => {},
+   53348: () => {},
+   53343: () => {},
+   53328: () => {},
+   53355: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L6)

```diff
-   44936: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => At
+   53389: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => lr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L8-L46` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/329.js#L8-L18) · [Before (L8-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/329.js#L8-L46)

```diff
-     var Lt = ht(42964),
-       Rt = ht(41278);
-     class At {
-       static Instantiate(tt) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[tt]) return this.RegisteredExternalClasses[tt];
-         const pt = (0, Rt.d)(tt);
-         if (pt) return pt;
-         Lt.c.Warn(tt + " not found, you may have missed an import.");
-         const ht = tt.split(".");
-         let At = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let Lt = 0, Rt = ht.length; Lt < Rt; Lt++) At = At[ht[Lt]];
-         return "function" !== typeof At ? null : At
-       }
-     }
-     At.RegisteredExternalClasses = {}
-   },
- ... (23 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(6925),
+       Vr = or(2016),
+       Zr = or(1247),
+       dr = or.n(Zr),
+       Rr = or(1733),
+       gr = or(1329),
+       Xr = or(6901),
+       nr = or(6916),
+       Sr = or(6920),
+       Er = or(1425);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L49-L51` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/329.js#L21) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/329.js#L49-L51)

```diff
-       const pt = bt(tt),
-         ht = Ut(tt);
-       return pt - tt > tt - ht ? ht : pt
+       return rr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L54-L59` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/329.js#L25-L27) · [Before (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/329.js#L54-L59)

```diff
-     function bt(tt) {
-       return tt--, tt |= tt >> 1, tt |= tt >> 2, tt |= tt >> 4, tt |= tt >> 8, tt |= tt >> 16, ++tt
-     }
- 
-     function Ut(tt) {
-       return tt |= tt >> 1, tt |= tt >> 2, tt |= tt >> 4, tt |= tt >> 8, (tt |= tt >> 16) - (tt >> 1)
+     function Nr(rr, Wr) {
+       const or = Br(rr).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${Wr}" title="${or}" aria-label="${or}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L63-L72` → after: `L31-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L31-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/329.js#L31-L44) · [Before (L63-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/329.js#L63-L72)

```diff
-       let ht;
-       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
-         case 1:
-           ht = Ut(tt);
-           break;
-         case 2:
-           ht = At(tt);
-           break;
-         default:
-           ht = bt(tt)
+       const or = [],
+         mr = rr.toLowerCase(),
+         xr = Wr.toLowerCase();
+       let Vr = 0;
+       for (; Vr < rr.length;) {
+         const Zr = mr.indexOf(xr, Vr);
+         if (-1 === Zr) {
+           or.push(rr.slice(Vr));
+           break
+         }
+         Zr > Vr && or.push(rr.slice(Vr, Zr)), or.push((0, Er.jsx)("mark", {
+           className: "DocsHighlight",
+           children: rr.slice(Zr, Zr + Wr.length)
+         }, Zr)), Vr = Zr + Wr.length
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L74` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/329.js#L46) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/329.js#L74)

```diff
-       return Math.min(ht, pt)
+       return or
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L76-L235` → after: `L48-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L48-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/329.js#L48-L277) · [Before (L76-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/329.js#L76-L235)

```diff
-     ht.d(pt, {
-       d: () => Ut,
-       f: () => Gt,
-       j: () => Lt,
-       n: () => Rt,
-       o: () => At
-     })
-   },
-   44928: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => ot,
-       f: () => Qt,
-       j: () => it,
-       m: () => qt
-     });
-     var Lt, Rt = ht(41258),
- ... (144 more removed lines; see GitHub link above)
+     var zr = or(1644),
+       Dr = or(1618),
+       pr = or(40720),
+       Kr = or(40722);
+     const Lr = {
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
+ ... (214 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L237-L613` → after: `L279-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L279-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/329.js#L279-L423) · [Before (L237-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/329.js#L237-L613)

```diff
-         }))
-       }
-       static GetAssetUrl(tt) {
-         if (!tt) return "";
-         if (Lt.AssetBaseUrl && tt.startsWith(Lt._DefaultAssetsUrl)) {
-           const pt = Lt.AssetBaseUrl.endsWith("/") ? Lt.AssetBaseUrl.slice(0, -1) : Lt.AssetBaseUrl;
-           return tt.replace(Lt._DefaultAssetsUrl, pt)
-         }
-         return tt
-       }
-       static GetBabylonScriptURL(tt, pt) {
-         if (!tt) return "";
-         if (tt.startsWith(Lt._DefaultCdnUrl))
-           if (Lt.ScriptBaseUrl) {
-             const pt = Lt.ScriptBaseUrl.endsWith("/") ? Lt.ScriptBaseUrl.slice(0, -1) : Lt.ScriptBaseUrl;
-             tt = tt.replace(Lt._DefaultCdnUrl, pt)
- ... (361 more removed lines; see GitHub link above)
+         }), [Ar, gW]);
+         const XW = Object.values(Lr).find((rr => (null === rr || void 0 === rr ? void 0 : rr.pageStep) === Hr));
+         return (0, Er.jsx)(pr.g, {
+           tutorial: "docsOverview",
+           step: null !== (lr = null === XW || void 0 === XW ? void 0 : XW.pageStep) && void 0 !== lr ? lr : "docsPanel",
+           text: Pr(null !== (Qr = null === XW || void 0 === XW ? void 0 : XW.pageText) && void 0 !== Qr ? Qr : "codeEditor:tutorialDocsPanel"),
+           enabled: Cr,
+           placement: "left",
+           onPrevious: XW ? void 0 : ar,
+           children: (0, Er.jsxs)("div", {
+             className: "DocsPanel",
+             ref: wr,
+             children: [(0, Er.jsx)("div", {
+               className: "DocsPanelHeader",
+               "data-panel-drag": !0,
+               children: (0, Er.jsx)("span", {
+ ... (129 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L6)

```diff
-   45274: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Lt
+   53598: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       openSeasonPassRewardsCreditedPopup: () => Zr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L8-L738` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/330.js#L8-L10) · [Before (L8-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/330.js#L8-L738)

```diff
-     let Lt = !1
-   },
-   44821: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => rt
-     });
-     var Lt = ht(44827),
-       Rt = ht(44835),
-       At = ht(41258),
-       bt = ht(41225),
-       Ut = ht(41251),
-       Gt = ht(42119),
-       et = ht(44845);
-     class kt {
-       get wrapU() {
-         return this._wrapU
- ... (715 more removed lines; see GitHub link above)
+     var mr = or(1604),
+       xr = or(1613),
+       Vr = or(1425);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L741-L1218` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/330.js#L13-L32) · [Before (L741-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/330.js#L741-L1218)

```diff
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const Lt = tt.getInternalTexture();
-       if (!Lt) return null;
-       const Rt = tt._readPixelsSync(pt, ht);
-       return Rt ? rt(Rt, tt.getSize(), Lt.invertY) : null
-     }
-     async function Kt(tt) {
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const Lt = tt.getInternalTexture();
-       if (!Lt) return null;
-       const Rt = await tt.readPixels(pt, ht);
-       return Rt ? rt(Rt, tt.getSize(), Lt.invertY) : null
-     }
-     var it = ht(45274),
- ... (462 more removed lines; see GitHub link above)
+       mr.NotificationProvider.showCustomPopup({
+         body: Wr => (0, Vr.jsx)(xr.j, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: Wr
+           },
+           children: (0, Vr.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: rr.map((rr => {
+               let {
+                 name: Wr,
+                 amount: or
+               } = rr;
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1220-L1289` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/330.js#L34-L36) · [Before (L1220-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/330.js#L1220-L1289)

```diff
-         })(), tt.SerializeBuffers = !0, tt.ForceSerializeBuffers = !1, tt.OnTextureLoadErrorObservable = new At.c, tt._SerializeInternalTextureUniqueId = !1, tt._CubeTextureParser = (tt, pt, ht) => {
-           throw (0, et.k)("CubeTexture")
-         }, tt._CreateMirror = (tt, pt, ht, Lt) => {
-           throw (0, et.k)("MirrorTexture")
-         }, tt._CreateRenderTargetTexture = (tt, pt, ht, Lt, Rt) => {
-           throw (0, et.k)("RenderTargetTexture")
-         }, tt.NEAREST_SAMPLINGMODE = 1, tt.NEAREST_NEAREST_MIPLINEAR = 8, tt.BILINEAR_SAMPLINGMODE = 2, tt.LINEAR_LINEAR_MIPNEAREST = 11, tt.TRILINEAR_SAMPLINGMODE = 3, tt.LINEAR_LINEAR_MIPLINEAR = 3, tt.NEAREST_NEAREST_MIPNEAREST = 4, tt.NEAREST_LINEAR_MIPNEAREST = 5, tt.NEAREST … [truncated]
-       })(),
-       It = !1;
- 
-     function Qt() {
-       It || (It = !0, (0, Gt.e)("BABYLON.Texture", ot), qt.d._TextureParser = ot.Parse)
-     }
-   },
-   44845: (tt, pt, ht) => {
-     ht.d(pt, {
- ... (54 more removed lines; see GitHub link above)
+         }),
+         unlockPointerKey: "seasonPassRewardsCredited"
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/331.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/331.js#L4)

```diff
-   45069: (tt, pt, ht) => {
+   53613: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/331.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/331.js#L6-L7)

```diff
-       e: () => bt,
-       g: () => Ut
+       ensureLocalBloxdTypes: () => zr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L9-L15` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/331.js#L8-L42) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/331.js#L9-L15)

```diff
-     var Lt = ht(42964),
-       Rt = ht(44854),
-       At = ht(45044),
-       bt = {};
-     class Ut {
-       constructor(tt) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = tt, this.checkInputs = () => {}
+     var mr = or(6953),
+       xr = or(53298),
+       Vr = or(53296),
+       Zr = or(40653),
+       dr = or(40667),
+       Rr = or(40681);
+     const gr = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function Xr(rr) {
+       return rr.replace(/^\//, "")
+     }
+ 
+     function nr(rr) {
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L17-L19` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L44-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/331.js#L44-L59) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/331.js#L17-L19)

```diff
-       add(tt) {
-         const pt = tt.getSimpleName();
-         this.attached[pt] ? Lt.c.Warn("camera input of type " + pt + " already exists on camera") : (this.attached[pt] = tt, tt.camera = this.camera, tt.checkInputs && (this.checkInputs = this._addCheckInputs(tt.checkInputs.bind(tt))), this.attachedToElement && tt.attachControl(t … [truncated]
+       return or
+     }
+     async function Nr(rr, Wr, or) {
+       const mr = nr(Wr),
+         xr = await (0, Rr.h)(rr, mr);
+       if (!xr) return;
+       const Vr = new Set([Sr(Wr), "package.json"]);
+       if (or)
+         for (const Rr of Object.keys(Wr.files)) Vr.add(Rr);
+       const Zr = await Br(xr),
+         dr = new Set;
+       for (const nr of Zr) {
+         if (Vr.has(nr)) continue;
+         await (0, Rr.C)(rr, `${mr}/${nr}`);
+         const Wr = nr.split("/");
+         for (let rr = 1; rr < Wr.length; rr++) dr.add(Wr.slice(0, rr).join("/"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L21-L92` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/331.js#L61-L66) · [Before (L21-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/331.js#L21-L92)

```diff
-       remove(tt) {
-         for (const pt in this.attached) {
-           const ht = this.attached[pt];
-           if (ht === tt) return ht.detachControl(), ht.camera = null, delete this.attached[pt], void this.rebuildInputCheck()
-         }
-       }
-       removeByType(tt) {
-         for (const pt in this.attached) {
-           const ht = this.attached[pt];
-           ht.getClassName() === tt && (ht.detachControl(), ht.camera = null, delete this.attached[pt], this.rebuildInputCheck())
-         }
-       }
-       _addCheckInputs(tt) {
-         const pt = this.checkInputs;
-         return () => {
-           pt(), tt()
- ... (56 more removed lines; see GitHub link above)
+       const gr = [...dr].sort(((rr, Wr) => Wr.split("/").length - rr.split("/").length));
+       for (const nr of gr) try {
+         await (0, Rr.C)(rr, `${mr}/${nr}`)
+       } catch (Xr) {
+         if (Xr instanceof DOMException && "InvalidModificationError" === Xr.name) continue;
+         throw Xr
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L438-L441` → after: `L70-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L70-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/331.js#L70-L94) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/331.js#L438-L441)

```diff
-     function Qt(tt, pt, ht) {
-       let Lt = "";
-       for (const Rt of tt) Lt += Rt;
-       return new ot(Lt, pt, null, ht, tt)
+     function Ur(rr) {
+       const Wr = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const mr of Object.values(Zr.e)) Wr[mr.specifier] = [`.${mr.typesVfsPath}`];
+       const or = [];
+       for (const mr of rr)
+         for (const rr of Object.keys(mr.files)) or.push(Xr((0, dr.x)(mr.name, rr)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L443-L450` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/331.js#L96-L107) · [Before (L443-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/331.js#L443-L450)

```diff
- 
-     function Yt(tt, pt) {
-       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-         Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       const Rt = pt.useDelayedTextureLoading;
-       pt.useDelayedTextureLoading = !1;
-       const At = new ot(tt, pt, null, !1, null, null, null, void 0, !0, ht, Lt);
-       return pt.useDelayedTextureLoading = Rt, At
+     async function zr(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const or = new Set(Wr.map((rr => rr.name))),
+         Sr = Object.values(Zr.e).flatMap((Wr => {
+           const mr = Xr(Wr.typesVfsPath),
+             xr = `${nr(Wr)}/package.json`;
+           return [...or.has(Wr.name) ? Object.entries(Wr.files).map((or => {
+             let [mr, xr] = or;
+             return (0, Rr.J)(rr, Xr((0, dr.x)(Wr.name, mr)), xr)
+           })) : [], (0, Rr.J)(rr, mr, Wr.types), (0, Rr.J)(rr, xr, Er(Wr))]
+         }));
+       await Promise.all([(0, Rr.J)(rr, "node_modules/@bloxd/index.d.ts", mr.default), (0, Rr.J)(rr, "node_modules/@bloxd/globals.d.ts", Vr.c), (0, Rr.J)(rr, "node_modules/@bloxd/lib.d.ts", xr.b), (0, Rr.J)(rr, "node_modules/@bloxd/package.json", gr), (0, Rr.J)(rr, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L4)

```diff
-   45033: (tt, pt, ht) => {
+   53788: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L8-L51` → after: `L8-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L8-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L8-L132) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L8-L51)

```diff
-     var Lt = ht(44827),
-       Rt = ht(44835),
-       At = ht(41225),
-       bt = ht(45036),
-       Ut = ht(45069),
-       Gt = ht(45017),
-       et = ht(44928);
-     let kt = (() => {
-       var tt;
-       let pt, ht, bt, Ut, kt, mt, Tt, Ot, rt, ft, Kt, it = [],
-         qt = [],
-         ot = [],
-         It = [],
-         Qt = [],
-         Yt = [],
-         Bt = [],
- ... (28 more removed lines; see GitHub link above)
+     var mr = or(41374),
+       xr = or(41396),
+       Vr = or(41368),
+       Zr = or(41379),
+       dr = or(41457);
+     class Rr {
+       constructor(rr, Wr, or, mr) {
+         this.name = rr, this.worldAxisForNormal = Wr, this.worldAxisForFileX = or, this.worldAxisForFileY = mr
+       }
+     }
+     class gr {
+       static _NearestPow2Floor(rr) {
+         return rr <= 1 ? 1 : 1 << Math.floor(Math.log2(rr))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(rr) {
+         if (!rr.isCube) return null;
+ ... (109 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L53-L724` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L134-L136) · [Before (L53-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L53-L724)

```diff
-               } else if (-1 !== this.keysUp.indexOf(ht.keyCode) || -1 !== this.keysDown.indexOf(ht.keyCode) || -1 !== this.keysLeft.indexOf(ht.keyCode) || -1 !== this.keysRight.indexOf(ht.keyCode) || -1 !== this.keysUpward.indexOf(ht.keyCode) || -1 !== this.keysDownward.indexOf(h … [truncated]
-               const pt = this._keys.indexOf(ht.keyCode);
-               pt >= 0 && this._keys.splice(pt, 1), tt || ht.preventDefault()
-             }
-           })))
-         }
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
-         }
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const tt = this.camera,
-               pt = tt.movement.input,
-               ht = pt.getEntry("keyboard", "translate"),
-               Lt = pt.getEntry("keyboard", "rotate"),
-               Rt = Lt?.sensitivity ?? 1,
- ... (656 more removed lines; see GitHub link above)
+               } else zr = (0, xr.d)(zr, 0, Kr), Dr = (0, xr.d)(Dr, 0, Kr), pr = (0, xr.d)(pr, 0, Kr);
+               const Lr = new dr.d(zr, Dr, pr);
+               mr.addLight(Sr, Lr, Ur), Rr += Ur, Nr += gr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L726` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L138) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L726)

```diff
-             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+             Er += Xr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L729-L753` → after: `L141-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L141-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L141-L201) · [Before (L729-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L729-L753)

```diff
-         checkInputs() {
-           if (null === this._offsetX || null === this._offsetY) return;
-           if (0 === this._offsetX && 0 === this._offsetY) return;
-           const tt = this.camera,
-             pt = tt.movement.input,
-             ht = pt.getEntry("touch", "rotate"),
-             Lt = pt.getEntry("touch", "translate"),
-             Rt = tt._calculateHandednessMultiplier(),
-             bt = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
-           if (ht) {
-             const pt = ht.sensitivity ?? 1 / this.touchAngularSensibility;
-             tt.cameraRotation.y = this._offsetX * Rt * pt, bt && (tt.cameraRotation.x = -this._offsetY * Rt * pt)
-           }
-           if (!bt && Lt) {
-             const pt = tt._computeLocalCameraSpeed(),
-               ht = Lt.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
- ... (9 more removed lines; see GitHub link above)
+         const Er = 6 * (4 * Math.PI) / 6 / Rr;
+         return mr.scaleInPlace(Er), mr.convertIncidentRadianceToIrradiance(), mr.convertIrradianceToLambertianRadiance(), Vr.d.FromHarmonics(mr)
+       }
+     }
+     gr._FileFaces = [new Rr("right", new mr.j(1, 0, 0), new mr.j(0, 0, -1), new mr.j(0, -1, 0)), new Rr("left", new mr.j(-1, 0, 0), new mr.j(0, 0, 1), new mr.j(0, -1, 0)), new Rr("up", new mr.j(0, 1, 0), new mr.j(1, 0, 0), new mr.j(0, 0, 1)), new Rr("down", new mr.j(0, -1, 0), ne … [truncated]
+   },
+   53783: (rr, Wr, or) => {
+     or.d(Wr, {
+       DDSTools: () => Br
+     });
+     var mr = or(41396),
+       xr = or(41230),
+       Vr = or(53788),
+       Zr = or(41488);
+     const dr = 131072,
+       Rr = 131072;
+ ... (45 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L797-L798` → after: `L204-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L204-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L204-L213) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L797-L798)

```diff
-       addKeyboard() {
-         return this.add(new kt), this
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         const dr = new Float32Array(mr),
+           Rr = new Uint16Array(xr, or);
+         let gr = 0;
+         for (let Xr = 0; Xr < Wr; Xr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + Xr * rr);
+             dr[gr] = (0, Zr.b)(Rr[or]), dr[gr + 1] = (0, Zr.b)(Rr[or + 1]), dr[gr + 2] = (0, Zr.b)(Rr[or + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = Vr : dr[gr + 3] = (0, Zr.b)(Rr[or + 3]), gr += 4
+           }
+         return dr
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L800-L802` → after: `L215-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L215-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L215-L227) · [Before (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L800-L802)

```diff
-       addMouse() {
-         let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new Ot(tt), this.add(this._mouseInput)), this
+       static _GetHalfFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         if (Br.StoreLODInAlphaChannel) {
+           const dr = new Uint16Array(mr),
+             Rr = new Uint16Array(xr, or);
+           let gr = 0;
+           for (let or = 0; or < Wr; or++)
+             for (let Wr = 0; Wr < rr; Wr++) {
+               const mr = 4 * (Wr + or * rr);
+               dr[gr] = Rr[mr], dr[gr + 1] = Rr[mr + 1], dr[gr + 2] = Rr[mr + 2], dr[gr + 3] = (0, Zr.d)(Vr), gr += 4
+             }
+           return dr
+         }
+         return new Uint16Array(xr, or, mr)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L804-L805` → after: `L229-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L229-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L229-L241) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L804-L805)

```diff
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
+       static _GetFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         if (Br.StoreLODInAlphaChannel) {
+           const Zr = new Float32Array(mr),
+             dr = new Float32Array(xr, or);
+           let Rr = 0;
+           for (let or = 0; or < Wr; or++)
+             for (let Wr = 0; Wr < rr; Wr++) {
+               const mr = 4 * (Wr + or * rr);
+               Zr[Rr] = dr[mr], Zr[Rr + 1] = dr[mr + 1], Zr[Rr + 2] = dr[mr + 2], Zr[Rr + 3] = Vr, Rr += 4
+             }
+           return Zr
+         }
+         return new Float32Array(xr, or, mr)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L807-L808` → after: `L243-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L243-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L243-L249) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L807-L808)

```diff
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new it, this.add(this._mouseWheelInput)), this
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         const dr = new Uint16Array(mr),
+           Rr = new Float32Array(xr, or);
+         let gr = 0;
+         for (let Xr = 0; Xr < Wr; Xr++)
+           for (let Wr = 0; Wr < rr; Wr++) dr[gr] = (0, Zr.d)(Rr[gr]), dr[gr + 1] = (0, Zr.d)(Rr[gr + 1]), dr[gr + 2] = (0, Zr.d)(Rr[gr + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = (0, Zr.d)(Vr) : dr[gr + 3] = (0, Zr.d)(Rr[gr + 3]), gr += 4;
+         return dr
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L810-L811` → after: `L251-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L251-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L251-L260) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L810-L811)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       static _GetFloatAsUIntRGBAArrayBuffer(rr, Wr, or, xr, Vr, Zr) {
+         const dr = new Uint8Array(xr),
+           Rr = new Float32Array(Vr, or);
+         let gr = 0;
+         for (let Xr = 0; Xr < Wr; Xr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + Xr * rr);
+             dr[gr] = 255 * (0, mr.d)(Rr[or]), dr[gr + 1] = 255 * (0, mr.d)(Rr[or + 1]), dr[gr + 2] = 255 * (0, mr.d)(Rr[or + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = Zr : dr[gr + 3] = 255 * (0, mr.d)(Rr[or + 3]), gr += 4
+           }
+         return dr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L813-L814` → after: `L262-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L262-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L262-L271) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new qt), this
+       static _GetHalfFloatAsUIntRGBAArrayBuffer(rr, Wr, or, xr, Vr, dr) {
+         const Rr = new Uint8Array(xr),
+           gr = new Uint16Array(Vr, or);
+         let Xr = 0;
+         for (let nr = 0; nr < Wr; nr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + nr * rr);
+             Rr[Xr] = 255 * (0, mr.d)((0, Zr.b)(gr[or])), Rr[Xr + 1] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 1])), Rr[Xr + 2] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 2])), Br.StoreLODInAlphaChannel ? Rr[Xr + 3] = dr : Rr[Xr + 3] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 3])), Xr += 4
+           }
+         return Rr
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L816-L817` → after: `L273-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L273-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L273-L282) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+       static _GetRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = new Uint8Array(mr),
+           Xr = new Uint8Array(xr, or);
+         let nr = 0;
+         for (let Sr = 0; Sr < Wr; Sr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + Sr * rr);
+             gr[nr] = Xr[or + Vr], gr[nr + 1] = Xr[or + Zr], gr[nr + 2] = Xr[or + dr], gr[nr + 3] = Xr[or + Rr], nr += 4
+           }
+         return gr
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L819-L822` → after: `L284-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L284-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L284-L360) · [Before (L819-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L819-L822)

```diff
-     }(ot = Bt.prototype).addDeviceOrientation ?? (ot.addDeviceOrientation = (0, Yt.j)("FreeCameraInputsManager", "addDeviceOrientation")), (It = Bt.prototype).addVirtualJoystick ?? (It.addVirtualJoystick = (0, Yt.j)("FreeCameraInputsManager", "addVirtualJoystick")), (Qt = Bt.prot … [truncated]
-     var Dt = ht(44738),
-       Mt = ht(41278);
-     let Ct = (() => {
+       static _ExtractLongWordOrder(rr) {
+         return 0 === rr || 255 === rr || -16777216 === rr ? 0 : 1 + Br._ExtractLongWordOrder(rr >> 8)
+       }
+       static _GetRGBArrayBuffer(rr, Wr, or, mr, xr, Vr, Zr, dr) {
+         const Rr = new Uint8Array(mr),
+           gr = new Uint8Array(xr, or);
+         let Xr = 0;
+         for (let nr = 0; nr < Wr; nr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 3 * (Wr + nr * rr);
+             Rr[Xr] = gr[or + Vr], Rr[Xr + 1] = gr[or + Zr], Rr[Xr + 2] = gr[or + dr], Xr += 3
+           }
+         return Rr
+       }
+       static _GetLuminanceArrayBuffer(rr, Wr, or, mr, xr) {
+         const Vr = new Uint8Array(mr),
+ ... (61 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L824-L1033` → after: `L362-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L362-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/332.js#L362-L429) · [Before (L824-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/332.js#L824-L1033)

```diff
-         let pt, ht, Ut, Gt, kt = bt.i,
-           mt = [],
-           Tt = [],
-           Ot = [],
-           rt = [],
-           ft = [],
-           Kt = [],
-           it = [],
-           qt = [];
-         return tt = class extends kt {
-           get angularSensibility() {
-             const tt = this.inputs.attached.mouse;
-             return tt ? tt.angularSensibility : 0
-           }
-           set angularSensibility(tt) {
-             const pt = this.inputs.attached.mouse;
- ... (194 more removed lines; see GitHub link above)
+         const cr = Br._ExtractLongWordOrder(pr[23]),
+           br = Br._ExtractLongWordOrder(pr[24]),
+           Gr = Br._ExtractLongWordOrder(pr[25]),
+           tr = Br._ExtractLongWordOrder(pr[26]);
+         kr && (fr = rr._getRGBABufferInternalSizedFormat(mr.textureType)), ar = 1, pr[2] & dr && !1 !== Zr && (ar = Math.max(1, pr[7]));
+         const er = Nr || 0,
+           Ir = rr.getCaps();
+         for (let xr = er; xr < Rr; xr++) {
+           for (Lr = pr[4], lr = pr[3], Cr = 0; Cr < ar; ++Cr) {
+             if (-1 === gr || gr === Cr) {
+               const Vr = -1 === gr ? Cr : 0;
+               if (!mr.isCompressed && mr.isFourCC) {
+                 Wr.format = 5, Ar = Lr * lr * 4;
+                 let mr = null;
+                 if (rr._badOS || rr._badDesktopOS || !Ir.textureHalfFloat && !Ir.textureFloat) 128 === Or ? (mr = Br._GetFloatAsUIntRGBAArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, or.buffer, Vr), zr && 0 == Vr && zr.push(Br._GetFloatRGBAArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, … [truncated]
+                 else {
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L2)

```diff
- export const ids = [333];
+ export const ids = [332, 333];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L6)

```diff
-   45084: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Tt
+   53799: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       _DDSTextureLoader: () => Vr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L8-L293` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L8-L24) · [Before (L8-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L8-L293)

```diff
-     var Lt = ht(44827),
-       Rt = ht(44835),
-       At = ht(41225),
-       bt = ht(41329),
-       Ut = ht(45047),
-       Gt = ht(44968),
-       et = ht(41278),
-       kt = ht(45031),
-       mt = ht(44854);
-     let Tt = (() => {
-       var tt, pt;
-       let ht, Tt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt = Ut.c,
-         Mt = [],
-         Ct = [],
-         jt = [],
-         lt = [],
- ... (270 more removed lines; see GitHub link above)
+     var mr = or(41368),
+       xr = or(53783);
+     class Vr {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(rr, Wr, or, Vr) {
+         const Zr = Wr.pD();
+         let dr, Rr = !1,
+           gr = 1e3;
+         if (Array.isArray(rr))
+           for (let mr = 0; mr < rr.length; mr++) {
+             const or = rr[mr];
+             dr = xr.DDSTools.GetDDSInfo(or), Wr.width = dr.width, Wr.height = dr.height, Rr = (dr.isRGB || dr.isLuminance || dr.mipmapCount > 1) && Wr.generateMipMaps, Zr._unpackFlipY(dr.isCompressed), xr.DDSTools.UploadDDSLevels(Zr, Wr, or, dr, Rr, 6, -1, mr), dr.isFourCC || 1 ! … [truncated]
+           } else {
+             const Vr = rr;
+ ... (1 more added lines; see GitHub link above)
```
