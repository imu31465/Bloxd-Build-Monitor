# Changed — Bundle Modifications Report (Part 018 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `18 / 73` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (101 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 54. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1005-L1007` → after: `L826-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L826-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L826-L828) · [Before (L1005-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1005-L1007)

```diff
-                   Hx = URL.createObjectURL(cx.FilesToLoad[xx])
-                 } catch (ux) {
-                   Hx = URL.createObjectURL(cx.FilesToLoad[xx])
+                   return ke(Me)
+                 } finally {
+                   Fe.pop()
```

#### 55. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1009` → after: `L830-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L830-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L830-L856) · [Before (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1009)

```diff
-                 jx.src = Hx, ix = !0
+               }, Be > 4 || Be > 0 && -1 !== Fe.indexOf(ee)) return Pe.coerceFallback(Ue);
+             const ie = "object" == typeof ee && null !== ee || "function" == typeof ee;
+             if (0 === Be && fe >= 50 || ie && Qe.has(ee)) return;
+             ie && Qe.add(ee), 0 === Be && fe++;
+             const de = Pe.getAggregateErrors(ee);
+             let me, Oe;
+             Ne || (Ne = !!de);
+             try {
+               if (me = Pe.applyCoercers(ee, Ue), !me) throw ge
+             } catch (ee) {
+               if (ee === ge) return void(0 === Be && fe--);
+               if (!Ne) throw ee;
+               me = Pe.coerceFallback(Ue)
+             }
+             if (!de || fe >= 50) return me;
+             try {
+ ... (11 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1011` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L858) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1011)

```diff
-                 jx.src = ""
+                 fe++, Be = Pe.coerceFallback(Ke(Me + 1))
```

#### 57. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1013` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L860) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1013)

```diff
-               return jx
+               Be && Re.push(Be)
```

#### 58. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1016-L1018` → after: `L885-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L885-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L885-L909) · [Before (L1016-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1016-L1018)

```diff
-           Wx()
-         }
-         return jx
+         })
+       }
+     };
+     const Af = /^([a-z][a-z0-9.+-]+):/i,
+       af = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+ 
+     function of(ee) {
+       if (!ee || "<anonymous>" === ee) return !1;
+       const Me = Af.exec(ee);
+       return !Me || af.includes(Me[1].toLowerCase())
+     }
+ 
+     function wf(ee, Me, Pe, Be, fe) {
+       const Ee = {
+         platform: ee,
+         filename: Me,
+ ... (9 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1020-L1041` → after: `L911-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L911-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L911-L918) · [Before (L1020-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1020-L1041)

```diff
-       Wx = (xx, Hx, Ox, rx, Kx) => {
-         const cx = new FileReader,
-           Jx = {
-             onCompleteObservable: new hx.c,
-             abort: () => cx.abort()
-           };
-         return cx.onloadend = () => Jx.onCompleteObservable.notifyObservers(Jx), Kx && (cx.onerror = () => {
-           Kx(new fx(`Unable to read ${xx.name}`, xx))
-         }), cx.onload = xx => {
-           Hx(xx.target.result)
-         }, Ox && (cx.onprogress = Ox), rx ? cx.readAsArrayBuffer(xx) : cx.readAsText(xx), Jx
-       },
-       Yx = (xx, Hx, Ox, rx, Kx, tx, Sx) => {
-         if (xx.name) return Wx(xx, Hx, Ox, Kx, tx ? xx => {
-           tx(void 0, xx)
-         } : void 0);
- ... (6 more removed lines; see GitHub link above)
+       Xf = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       lf = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       Gf = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+       Vf = (ee, Me) => {
+         const Pe = Xf.exec(ee);
+         if (Pe) {
+           const [, ee, Be, fe] = Pe;
+           return wf(Me, ee, "?", +Be, +fe)
```

#### 60. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1043-L1046` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L920) · [Before (L1043-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1043-L1046)

```diff
-         const {
-           match: ox,
-           type: Ix
-         } = bx(Dx);
+         const Be = lf.exec(ee);
```

#### 61. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1048-L1056` → after: `L922-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L922-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L922-L924) · [Before (L1048-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1048-L1056)

```diff
-           const xx = {
-             onCompleteObservable: new hx.c,
-             abort: () => () => {}
-           };
-           try {
-             const xx = Kx ? Mx(Dx) : Qx(Dx);
-             Hx(xx, void 0, Ix)
-           } catch (Jx) {
-             tx ? tx(void 0, Jx) : ix.d.Error(Jx.message || "Failed to parse the Data URL")
+           if (Be[2] && 0 === Be[2].indexOf("eval")) {
+             const ee = Gf.exec(Be[2]);
+             ee && (Be[2] = ee[1], Be[3] = ee[2], Be[4] = ee[3])
```

#### 62. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1058-L1168` → after: `L926-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L926-L927) · [Before (L1058-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1058-L1168)

```diff
-           return Xx.c.SetImmediate((() => {
-             xx.onCompleteObservable.notifyObservers(xx)
-           })), xx
-         }
-         return Fx(Dx, ((xx, Ox) => {
-           Hx(xx, Ox?.responseURL, Ox?.getResponseHeader("content-type"))
-         }), Ox, rx, Kx, tx ? xx => {
-           tx(xx.request, new Nx(xx.message, xx.request))
-         } : void 0, Sx)
-       },
-       Fx = (xx, Hx, Ox, cx, Jx, tx, Dx) => {
-         null !== cx && (cx ?? (cx = Sx.c.LastCreatedScene?.offlineProvider)), xx = Tx.CleanUrl(xx), xx = Tx.PreprocessUrl(xx);
-         const ox = Tx.BaseUrl + xx;
-         let Xx = !1;
-         const Ix = {
-             onCompleteObservable: new hx.c,
- ... (95 more removed lines; see GitHub link above)
+           const [ee, Pe] = Jf(Be[1] || "?", Be[2]);
+           return wf(Me, Pe, ee, Be[3] ? +Be[3] : void 0, Be[4] ? +Be[4] : void 0)
```

#### 63. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1171-L1173` → after: `L930-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L930-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L930-L932) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1171-L1173)

```diff
-       dx = () => "undefined" !== typeof location && "file:" === location.protocol,
-       Gx = xx => jx.test(xx),
-       bx = xx => {
+       yf = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       Lf = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       Cf = (ee, Me) => {
```

#### 64. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1175-L1181` → after: `L934-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L934-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L934-L941) · [Before (L1175-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1175-L1181)

```diff
-         if (null === Hx || 0 === Hx.length) return {
-           match: !1,
-           type: ""
-         };
-         return {
-           match: !0,
-           type: Hx[0].replace("data:", "").replace(";base64,", "")
+         if (Pe) {
+           if (Pe[3] && Pe[3].indexOf(" > eval") > -1) {
+             const ee = Lf.exec(Pe[3]);
+             ee && (Pe[1] = Pe[1] || "eval", Pe[3] = ee[1], Pe[4] = ee[2], Pe[5] = "")
+           }
+           let ee = Pe[3],
+             Be = Pe[1] || "?";
+           return [Be, ee] = Jf(Be, ee), wf(Me, ee, Be, Pe[4] ? +Pe[4] : void 0, Pe[5] ? +Pe[5] : void 0)
```

#### 65. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1183` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L943-L944) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1183)

```diff
-       };
+       },
+       Wf = /\(error: (.*)\)/;
```

#### 66. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1185-L1186` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L946-L947) · [Before (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1185-L1186)

```diff
-     function Mx(xx) {
-       return (0, tx.c)(xx.split(",")[1])
+     function Yf(ee, Me) {
+       return ee.filename === Me.filename && ee.function === Me.function && ee.module === Me.module && ee.lineno === Me.lineno && ee.colno === Me.colno
```

#### 67. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1237-L1238` → after: `L950-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L950-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L950-L966) · [Before (L1237-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1237-L1238)

```diff
-     function lx() {
-       nx || (nx = !0, sx(Mx, Qx, Tx, Gx, dx, Yx, zx, Wx, Fx, ax), Dx.e.loadFile = Yx, Dx.e.loadImage = zx, ox.l.loadFile = Yx)
+     function Tf(ee) {
+       for (let Me = 1; 10 >= Me; Me++) {
+         const Pe = ee.length - 2 * Me;
+         if (0 > Pe) break;
+         let Be = !0;
+         for (let fe = 0; Me > fe; fe++)
+           if (!Yf(ee[Pe + fe], ee[Pe + Me + fe])) {
+             Be = !1;
+             break
+           } if (Be) {
+           for (let Be = 0; Me > Be; Be++) ee[Pe + Be] = ee[Pe + Me + Be];
+           return ee.length = Pe + Me, {
+             start: Pe,
+             length: Me
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1249-L1285` → after: `L969-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L969-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L969-L973) · [Before (L1249-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1249-L1285)

```diff
-     function Kx() {
-       if (rx) return rx;
-       const xx = new ArrayBuffer(4),
-         Hx = new Float32Array(xx),
-         Ox = new Uint32Array(xx),
-         Kx = new Uint32Array(512),
-         hx = new Uint32Array(512);
-       for (let rx = 0; rx < 256; ++rx) {
-         const xx = rx - 127;
-         xx < -24 ? (Kx[rx] = 0, Kx[256 | rx] = 32768, hx[rx] = 24, hx[256 | rx] = 24) : xx < -14 ? (Kx[rx] = 1024 >> -xx - 14, Kx[256 | rx] = 1024 >> -xx - 14 | 32768, hx[rx] = -xx - 1, hx[256 | rx] = -xx - 1) : xx <= 15 ? (Kx[rx] = xx + 15 << 10, Kx[256 | rx] = xx + 15 << 10 | 3 … [truncated]
-       }
-       const cx = new Uint32Array(2048),
-         Jx = new Uint32Array(64),
-         tx = new Uint32Array(64);
-       for (let rx = 1; rx < 1024; ++rx) {
-         let xx = rx << 13,
- ... (21 more removed lines; see GitHub link above)
+     function xf(ee, Me) {
+       const Pe = Me.start + Me.length,
+         Be = qf(ee, Me);
+       Be && ee.splice(Pe + Be === ee.length ? Pe : Me.start, Be)
+     }
```

#### 69. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1287-L1292` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L975-L978) · [Before (L1287-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1287-L1292)

```diff
-     function cx(xx) {
-       const Hx = Kx();
-       Hx.floatView[0] = xx;
-       const Ox = Hx.uint32View[0],
-         rx = Ox >> 23 & 511;
-       return Hx.baseTable[rx] + ((8388607 & Ox) >> Hx.shiftTable[rx])
+     function Hf(ee, Me) {
+       let Pe = Me.start;
+       for (; Pe > 0 && Yf(ee[Pe - 1], ee[Pe - 1 + Me.length]);) Pe--;
+       return Me.start - Pe
```

#### 70. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1295-L1297` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L981-L985) · [Before (L1295-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1295-L1297)

```diff
-     function Jx(xx) {
-       const Hx = Kx();
-       return Hx.uint32View[0] = Hx.mantissaTable[Hx.offsetTable[xx >> 10] + (1023 & xx)] + Hx.exponentTable[xx >> 10], Hx.floatView[0]
+     function qf(ee, Me) {
+       const Pe = Me.start + Me.length;
+       let Be = Pe;
+       for (; ee.length > Be && Yf(ee[Be], ee[Be - Me.length]);) Be++;
+       return Be - Pe
```

#### 71. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1299-L1338` → after: `L987-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L987-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L987-L992) · [Before (L1299-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1299-L1338)

```diff
-   },
-   42804: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => hx,
-       e: () => Kx,
-       i: () => rx
-     });
-     const rx = xx => {
-         const Hx = ArrayBuffer.isView(xx) ? new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength) : new Uint8Array(xx);
-         return "function" === typeof Hx.toBase64 ? Hx.toBase64() : function(xx) {
-           const Hx = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
-           let Ox, rx, Kx, hx, cx, Jx, tx, Sx = "",
-             Dx = 0;
-           for (; Dx < xx.length;) Ox = xx[Dx++], rx = Dx < xx.length ? xx[Dx++] : Number.NaN, Kx = Dx < xx.length ? xx[Dx++] : Number.NaN, hx = Ox >> 2, cx = (3 & Ox) << 4 | rx >> 4, Jx = (15 & rx) << 2 | Kx >> 6, tx = 63 & Kx, isNaN(rx) ? Jx = tx = 64 : isNaN(Kx) && (tx = 64), S … [truncated]
-           return Sx
-         }(Hx)
- ... (24 more removed lines; see GitHub link above)
+ 
+     function zf(ee, Me) {
+       const Pe = Me[0];
+       let Be = ee.length - (Pe ? Hf(ee, Pe) : 0);
+       for (const fe of Me) Be -= qf(ee, fe);
+       return Be
```

#### 72. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1342-L1345` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L996-L999) · [Before (L1342-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1342-L1345)

```diff
-       try {
-         if (xx()) return Hx(), !0
-       } catch (rx) {
-         return Ox?.(rx), !0
+       for (let Be = 0; ee.length > Be; Be++) {
+         const fe = ee[(Me + Be) % ee.length],
+           Ee = ee[(Pe + Be) % ee.length];
+         if (fe !== Ee) return Ee > fe
```

#### 73. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1349-L1366` → after: `L1003-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1003-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1003-L1093) · [Before (L1349-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1349-L1366)

```diff
-     const cx = function(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
-         Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
-         cx = arguments.length > 6 ? arguments[6] : void 0;
-       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && hx(xx, Hx, Ox)) return null;
-       const Jx = setInterval((() => {
-         hx(xx, Hx, Ox) ? clearInterval(Jx) : (Kx -= rx, Kx < 0 && (clearInterval(Jx), Ox?.(new Error("Operation timed out after maximum retries. " + (cx || "")), !0)))
-       }), rx);
-       return () => clearInterval(Jx)
-     }
-   },
-   42788: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => rx
-     });
-     class rx {
- ... (2 more removed lines; see GitHub link above)
+     var jf = class {
+         match(ee) {
+           return this.isDOMException(ee) || this.isDOMError(ee)
+         }
+         coerce(ee, Me) {
+           const Pe = bP(ee.stack);
+           return {
+             type: this.getType(ee),
+             value: this.getValue(ee),
+             stack: Pe ? ee.stack : void 0,
+             cause: ee.cause ? Me.next(ee.cause) : void 0,
+             synthetic: !1
+           }
+         }
+         getType(ee) {
+           return this.isDOMError(ee) ? "DOMError" : "DOMException"
+ ... (75 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1368-L1369` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1095-L1103) · [Before (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1368-L1369)

```diff
-       static get IsCustomRequestAvailable() {
-         return Object.keys(rx.CustomRequestHeaders).length > 0 || rx.CustomRequestModifiers.length > 0
+       coerce(ee, Me) {
+         var Pe;
+         const [Be, fe] = this.getInfos(ee);
+         return {
+           type: null != Be ? Be : "Error",
+           value: null != fe ? fe : ee,
+           stack: null === (Pe = Me.syntheticException) || void 0 === Pe ? void 0 : Pe.stack,
+           synthetic: !0
+         }
```

#### 75. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1371-L1372` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1105-L1109) · [Before (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1371-L1372)

```diff
-       static _CleanUrl(xx) {
-         return xx = (xx = xx.replace("file:http:", "http:")).replace("file:https:", "https:")
+       getInfos(ee) {
+         let Me = "Error",
+           Pe = ee;
+         const Be = ee.match(tf);
+         return Be && (Me = Be[1], Pe = Be[2]), [Me, Pe]
```

#### 76. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1374-L1375` → after: `L1111-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1111-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1111-L1120) · [Before (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1374-L1375)

```diff
-       static _ShouldSkipRequestModifications(xx) {
-         return rx.SkipRequestModificationForBabylonCDN && (xx.includes("preview.babylonjs.com") || xx.includes("cdn.babylonjs.com"))
+     };
+     const ME = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function PE(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Pe = Object.keys(ee);
+       if (Pe.sort(), !Pe.length) return "[object has no keys]";
+       for (let Be = Pe.length; Be > 0; Be--) {
+         const ee = Pe.slice(0, Be).join(", ");
+         if (Me >= ee.length) return Be === Pe.length ? ee : ee.length > Me ? `${ee.slice(0,Me)}...` : ee
```

#### 77. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1377-L1387` → after: `L1122-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1122-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1122-L1126) · [Before (L1377-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1377-L1387)

```diff
-       static _CollectCustomizations(xx) {
-         const Hx = {
-           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
-         };
-         if (rx._ShouldSkipRequestModifications(xx)) return {
-           url: xx,
-           headers: Hx
-         };
-         for (const Kx in rx.CustomRequestHeaders) {
-           const xx = rx.CustomRequestHeaders[Kx];
-           xx && (Hx[Kx] = xx)
+       return ""
+     }
+     var BE = class {
+         match(ee) {
+           return "object" == typeof ee && null !== ee
```

#### 78. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1389-L1391` → after: `L1128-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1128-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1128-L1136) · [Before (L1389-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1389-L1391)

```diff
-         const Ox = {
-           setRequestHeader: (xx, Ox) => {
-             Hx[xx] = Ox
+         coerce(ee, Me) {
+           var Pe, Be;
+           const fe = this.getErrorPropertyFromObject(ee);
+           return fe ? Me.apply(fe) : {
+             type: this.getType(ee),
+             value: this.getValue(ee),
+             stack: null !== (Pe = this.getStack(ee)) && void 0 !== Pe ? Pe : null === (Be = Me.syntheticException) || void 0 === Be ? void 0 : Be.stack,
+             level: this.isSeverityLevel(ee.level) ? ee.level : "error",
+             synthetic: !0
```

#### 79. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1399-L1401` → after: `L1139-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1139-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1139-L1229) · [Before (L1399-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1399-L1401)

```diff
-         return {
-           url: xx,
-           headers: Hx
+         getType(ee) {
+           if (yP(ee)) return ee.constructor.name;
+           const Me = "name" in ee ? ee.name : void 0;
+           return bP(Me) && !vP(Me) ? Me : "Error"
+         }
+         getValue(ee) {
+           if ("name" in ee && "string" == typeof ee.name) {
+             let Me = `'${ee.name}' captured as exception`;
+             return "message" in ee && "string" == typeof ee.message && (Me += ` with message: '${ee.message}'`), Me
+           }
+           if ("message" in ee && "string" == typeof ee.message) return ee.message;
+           const Me = this.getObjectClassName(ee);
+           return `${Me&&"Object"!==Me?`'${Me}'`:"Object"} captured as exception with keys: ${PE(ee)}`
+         }
+         isSeverityLevel(ee) {
+           return bP(ee) && !vP(ee) && ME.indexOf(ee) >= 0
+ ... (75 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1404-L1416` → after: `L1258-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1258-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1258-L1310) · [Before (L1404-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1404-L1416)

```diff
-       static async FetchAsync(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const Ox = Hx.method ?? "GET";
-         if ("undefined" !== typeof fetch) {
-           const {
-             url: Kx,
-             headers: hx
-           } = rx._CollectCustomizations(rx._CleanUrl(xx), Hx.headers ?? {});
-           return await fetch(Kx, {
-             method: Ox,
-             headers: hx,
-             body: Hx.body ?? void 0
-           })
+       setConfig(ee) {
+         this._config = KE(ee), this._trimToMaxBytes()
+       }
+       add(ee) {
+         const Me = function(ee) {
+           let Me;
+           try {
+             Me = mP(ee)
+           } catch (ee) {
+             return
+           }
+           try {
+             const ee = JSON.parse(Me);
+             if (!rP(ee)) return;
+             const Pe = ee,
+               Be = Pe[QE],
+ ... (37 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1442-L1443` → after: `L1313-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1313-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1313-L1412) · [Before (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1442-L1443)

```diff
-       get requestURL() {
-         return this._requestURL
+     };
+ 
+     function iE(ee, Me) {
+       if (!aP(ee) || 1 / 0 === ee || -1 / 0 === ee) return Me;
+       const Pe = Math.floor(ee);
+       return 0 > Pe ? Me : Pe
+     }
+     const dE = ee => {
+       if ("string" != typeof ee) return ee;
+       try {
+         return JSON.parse(ee)
+       } catch (fe) {
+         return ee
+       }
+     };
+ 
+ ... (84 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1445-L1446` → after: `L1414-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1414-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1414-L1470) · [Before (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1445-L1446)

```diff
-       get onprogress() {
-         return this._xhr.onprogress
+       return fe
+     }
+     const aE = "[redacted]",
+       oE = /^[A-Za-z0-9+/\n\r]+=*$/,
+       wE = /^[A-Za-z0-9_-]+={0,2}$/,
+       JE = /[-_]/,
+       XE = /^data:[^,\s]*;base64,/i,
+       lE = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       GE = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       VE = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       yE = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       LE = /[\s<>"]/,
+       CE = new RegExp(yE.source, "i"),
+       WE = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       YE = new RegExp(`^${WE.source}`, "i"),
+       TE = new RegExp(WE.source, "gi"),
+ ... (41 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1448-L1449` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1472-L1475) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1448-L1449)

```diff
-       set onprogress(xx) {
-         this._xhr.onprogress = xx
+       return {
+         changed: Be,
+         lastFieldSensitive: fe,
+         serialized: Pe.toString()
```

#### 84. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1451-L1452` → after: `L1477-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1477-L1487) · [Before (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1451-L1452)

```diff
-       get readyState() {
-         return this._xhr.readyState
+     }
+ 
+     function EN(ee, Me) {
+       if (!ee.includes("=")) return {
+         value: NN(ee, Me),
+         lastFieldSensitive: !1
+       };
+       const Pe = fN(ee, Me);
+       return {
+         value: Pe.changed ? Pe.serialized : ee,
+         lastFieldSensitive: Pe.lastFieldSensitive
```

#### 85. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1454-L1455` → after: `L1489-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1489-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1489-L1523) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1454-L1455)

```diff
-       get status() {
-         return this._xhr.status
+     }
+ 
+     function NN(ee, Me) {
+       return Me ? gN(ee, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : CE.test(ee) ? aE : ee
+     }
+ 
+     function QN(ee, Me, Pe) {
+       return "#" === ee ? !Me.fragment && (Me.fragment = !0) : "?" === ee && (Me.fragment ? "=" !== Pe && !Me.fragmentQuery && (Me.fragmentQuery = !0) : !Me.query && (Me.query = !0))
+     }
+ 
+     function FN(ee, Me) {
+       var Pe;
+       if (ee.length > 8192 && YE.test(ee)) return aE;
+ ... (19 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1457-L1458` → after: `L1525-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1525-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1525-L1598) · [Before (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1457-L1458)

```diff
-       get statusText() {
-         return this._xhr.statusText
+       const Ne = Ee.search.slice(1),
+         Qe = "" !== Ee.hash,
+         Fe = function(ee) {
+           const Me = ee.slice(1),
+             Pe = Me.indexOf("?");
+           return 0 > Pe ? {
+             head: Me,
+             tail: null
+           } : {
+             head: Me.slice(0, Pe),
+             tail: Me.slice(Pe + 1)
+           }
+         }(Ee.hash);
+       if (PN(Ne) || PN(Fe.head) || PN(null !== (Pe = Fe.tail) && void 0 !== Pe ? Pe : "")) return aE + fe;
+       let ge = !1;
+       (Ee.username || Ee.password) && (Ee.username = aE, Ee.password = "", ge = !0);
+ ... (58 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1460-L1461` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1600-L1617) · [Before (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1460-L1461)

```diff
-       get response() {
-         return this._xhr.response
+       return Me % 10 == 0
+     }
+ 
+     function kN(ee) {
+       const Me = [];
+       for (let Ee = hE.exec(ee); null !== Ee; Ee = hE.exec(ee)) Me.push({
+         digits: Ee[0],
+         start: Ee.index,
+         end: Ee.index + Ee[0].length
+       });
+       let Pe = "",
+         Be = 0,
+         fe = 0;
+       for (; Me.length > fe;) {
+         let Ee = "",
+           Ne = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1463-L1464` → after: `L1619-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1619-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1619-L1630) · [Before (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1463-L1464)

```diff
-       get responseURL() {
-         return this._xhr.responseURL
+       return Pe + ee.slice(Be)
+     }
+     const iN = {}.propertyIsEnumerable;
+ 
+     function dN(ee, Me) {
+       try {
+         return RN(ee, Me, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (ee) {
+         return []
```

#### 89. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1466-L1467` → after: `L1632-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1632-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1632-L1670) · [Before (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1466-L1467)

```diff
-       get responseText() {
-         return this._xhr.responseText
+     }
+ 
+     function mN(ee, Me, Pe, Be) {
+       if (0 >= Pe.remainingNodes) return {
+         stringValue: Mf
+       };
+       if (Pe.remainingNodes--, wP(ee)) return {
+         boolValue: ee
+       };
+       if ("bigint" == typeof ee) return function(ee, Me) {
+         const Pe = ee.toString(),
+           Be = BigInt("9223372036854775808");
+         return ee >= Be || -Be > ee ? (null == Me || Me.debug(`Attribute ${Pe} is outside the int64 range; encoding it as a string`), {
+           stringValue: Pe
+         }) : {
+           intValue: Pe
+ ... (23 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1469-L1470` → after: `L1672-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1672-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1672-L1712) · [Before (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1469-L1470)

```diff
-       get responseType() {
-         return this._xhr.responseType
+       if ("string" == typeof ee) return {
+         stringValue: Bf(ee)
+       };
+       if ("function" == typeof ee) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof ee) return {
+         stringValue: String(ee)
+       };
+       if ("object" == typeof ee && null !== ee) {
+         if (Pe.ancestors.has(ee)) return {
+           stringValue: "[Circular]"
+         };
+         if (Be >= 20) return {
+           stringValue: Mf
+         };
+ ... (25 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1472-L1473` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1714-L1715) · [Before (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1472-L1473)

```diff
-       set responseType(xx) {
-         this._xhr.responseType = xx
+       return {
+         stringValue: Bf(String(ee))
```

#### 92. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1475-L1476` → after: `L1717-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1717-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1717-L1730) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1475-L1476)

```diff
-       get timeout() {
-         return this._xhr.timeout
+     }
+ 
+     function ON(ee, Me, Pe, Be) {
+       const fe = [],
+         Ee = Math.min(ee.length, 1e3);
+       let Ne = 0;
+       for (; Ee > Ne && Pe.remainingNodes > 0; Ne++) try {
+         const Ee = Ne in ee ? ee[Ne] : void 0;
+         if (AP(Ee)) continue;
+         fe.push(mN(Ee, Me, Pe, Be))
+       } catch (ee) {
+         fe.push({
+           stringValue: Pf
+         })
```

#### 93. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1478-L1479` → after: `L1732-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1732-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1732-L1833) · [Before (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1478-L1479)

```diff
-       set timeout(xx) {
-         this._xhr.timeout = xx
+       return ee.length > Ne && fe.push({
+         stringValue: Mf
+       }), fe
+     }
+ 
+     function RN(ee, Me, Pe, Be) {
+       const fe = [];
+       for (const Ee in ee)
+         if (iN.call(ee, Ee)) {
+           if (!Ee) {
+             null == Me || Me.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (fe.length >= 1e3 || 0 >= Pe.remainingNodes) {
+             null == Me || Me.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+ ... (86 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1481-L1482` → after: `L1835-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1835-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1835-L1871) · [Before (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1481-L1482)

```diff
-       addEventListener(xx, Hx, Ox) {
-         this._xhr.addEventListener(xx, Hx, Ox)
+     }
+ 
+     function vN(ee, Me, Pe, Be) {
+       const fe = ee.level || "info",
+         {
+           text: Ee,
+           number: Ne
+         } = IN[fe] || DN,
+         Qe = function() {
+           let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(ee) + "000000"
+         }(aP(Be) ? Be : void 0),
+         Fe = {};
+       Me.distinctId && (Fe.posthogDistinctId = Me.distinctId), Me.sessionId && (Fe.sessionId = Me.sessionId), Me.windowId && (Fe["window.id"] = Me.windowId), AP(Me.sessionStartTimestamp) || (Fe.sessionStartTimestamp = String(Me.sessionStartTimestamp)), AP(Me.lastActivityTimestamp … [truncated]
+       const ge = Zf({}, Fe),
+         Ue = ee.attributes;
+ ... (21 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1484-L1485` → after: `L1873-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1873-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1873-L1903) · [Before (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1484-L1485)

```diff
-       removeEventListener(xx, Hx, Ox) {
-         this._xhr.removeEventListener(xx, Hx, Ox)
+       const Ke = {
+         timeUnixNano: Qe,
+         observedTimeUnixNano: Qe,
+         severityNumber: Ne,
+         severityText: Ee,
+         body: {
+           stringValue: bN(ee.body)
+         },
+         attributes: dN(ge, Pe)
+       };
+       return ee.trace_id && (Ke.traceId = ee.trace_id), ee.span_id && (Ke.spanId = ee.span_id), DP(ee.trace_flags) || (Ke.flags = ee.trace_flags), Ke
+     }
+ 
+     function nN(ee, Me, Pe) {
+       return uN(ee, Me, Pe)
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1487-L1488` → after: `L1905-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1905-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1905-L1908) · [Before (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1487-L1488)

```diff
-       abort() {
-         this._xhr.abort()
+     }
+     var aN = class {
+       constructor(ee) {
+         this._onFire = ee, this._firesAt = 0
```

#### 97. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1490-L1491` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1910-L1911) · [Before (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1490-L1491)

```diff
-       send(xx) {
-         this._xhr.send(xx)
+       get pending() {
+         return !!this._timer
```

#### 98. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1493-L1499` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1913-L1916) · [Before (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1493-L1499)

```diff
-       open(xx, Hx, Ox) {
-         const {
-           url: Kx,
-           headers: hx
-         } = rx._CollectCustomizations(Hx, Ox);
-         this._requestURL = rx._CleanUrl(Kx), this._xhr.open(xx, this._requestURL, !0);
-         for (const rx in hx) this._xhr.setRequestHeader(rx, hx[rx])
+       arm(ee) {
+         this.clear(), this._firesAt = Date.now() + ee, this._timer = kf((() => {
+           this._timer = void 0, this._onFire()
+         }), ee)
```

#### 99. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1501-L1502` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1918-L1919) · [Before (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1501-L1502)

```diff
-       setRequestHeader(xx, Hx) {
-         this._xhr.setRequestHeader(xx, Hx)
+       armNoEarlierThan(ee) {
+         this._timer && Date.now() + ee <= this._firesAt || this.arm(ee)
```

#### 100. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1504-L1505` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1921-L1922) · [Before (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1504-L1505)

```diff
-       getResponseHeader(xx) {
-         return this._xhr.getResponseHeader(xx)
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 101. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1508` → after: `L1929-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1929-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/296.js#L1929-L12783) · [Before (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/296.js#L1508)

```diff
-     rx.CustomRequestHeaders = {}, rx.CustomRequestModifiers = new Array, rx.SkipRequestModificationForBabylonCDN = !0
+ 
+     function wN(ee, Me, Pe, Be) {
+       const fe = Math.min(Math.max(0, Me - 1), 6),
+         Ee = ee * Math.pow(2, fe);
+       return Math.round((void 0 === Be ? Ee : Math.min(Ee, Math.max(Be, ee))) * Pe)
+     }
+     var JN = class {
+       constructor(ee, Me, Pe, Be, fe) {
+         let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           Ne = arguments.length > 6 ? arguments[6] : void 0;
+         var Qe;
+         this._instance = ee, this._config = Me, this._logger = Pe, this._getContext = Be, this._onReady = fe, this._waitForStoragePersist = Ee, this._scopeName = Ne, this._flushTimer = new aN((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
+       }
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(FP.LogsQueue, [])
+       }
+ ... (10839 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/297.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/297.js#L4-L6)

```diff
-   42861: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => hx
+   42832: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       playDocsSound: () => Fe
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L8-L19` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/297.js#L8-L26) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/297.js#L8-L19)

```diff
-     var rx = Ox(41066),
-       Kx = Ox(39478);
-     class hx {
-       static Instantiate(xx) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[xx]) return this.RegisteredExternalClasses[xx];
-         const Hx = (0, Kx.d)(xx);
-         if (Hx) return Hx;
-         rx.d.Warn(xx + " not found, you may have missed an import.");
-         const Ox = xx.split(".");
-         let hx = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let rx = 0, Kx = Ox.length; rx < Kx; rx++) hx = hx[Ox[rx]];
-         return "function" !== typeof hx ? null : hx
+     var Be = Pe(6016),
+       fe = Pe(38855),
+       Ee = Pe(1363),
+       Ne = Pe(38859);
+     const Qe = new Map;
+ 
+     function Fe(ee, Me, Pe, Fe, ge) {
+       let Ue, Ke = 0;
+       if (Me) Ue = new Be.Howl({
+         src: [`${Ee.clientSideServerUrls.staticUrl}/sounds/music/${ee}.mp3`],
+         html5: !0,
+         volume: Pe
+       });
+       else {
+         const Me = (0, fe.y)(ee);
+         Ke = Me.ms / 1e3, Ue = Qe.get(ee), Ue || (Ue = new Be.Howl({
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L21-L279` → after: `L28-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L28-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/297.js#L28-L71) · [Before (L21-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/297.js#L21-L279)

```diff
-     }
-     hx.RegisteredExternalClasses = {}
-   },
-   42624: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Kx
-     });
-     var rx = Ox(42579);
-     class Kx {
-       static get Now() {
-         return (0, rx.g)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
-       }
-     }
-   },
-   42651: (xx, Hx, Ox) => {
-     function rx(xx) {
- ... (243 more removed lines; see GitHub link above)
+       const ke = Me ? Ue.play() : Ue.play(Ne.b);
+       Ue.volume(Pe, ke), Fe > 0 && Ue.seek(Fe, ke);
+       const ie = () => {
+         const ee = Ue.duration();
+         return Me || ee > 0 ? ee : Ke
+       };
+       let de = !1;
+       const me = ee => {
+           de || (de = !0, Ue.off("play", Oe, ke), Ue.off("end", Re, ke), Ue.off("loaderror", Ze), Ue.off("playerror", ue, ke), Me && Ue.unload(), ge.onEnd(ee))
+         },
+         Oe = () => {
+           ge.onPlay(ie())
+         },
+         Re = () => {
+           me(!1)
+         },
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L4-L6)

```diff
-   43179: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => rx
+   42839: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       default: () => pe
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L8-L195` → after: `L8-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L8-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L8-L102) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L8-L195)

```diff
-     let rx = !1
-   },
-   42727: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Ix
-     });
-     var rx = Ox(42735),
-       Kx = Ox(42738),
-       hx = Ox(39463),
-       cx = Ox(39428),
-       Jx = Ox(39456),
-       tx = Ox(40270),
-       Sx = Ox(42751);
-     class Dx {
-       get wrapU() {
-         return this._wrapU
- ... (172 more removed lines; see GitHub link above)
+     Pe(7614);
+     var Be = Pe(59),
+       fe = Pe(42842),
+       Ee = Pe(43098),
+       Ne = Pe(43203),
+       Qe = Pe(43255),
+       Fe = Pe(43273),
+       ge = Pe(39666),
+       Ue = Pe(39545),
+       Ke = Pe(43402),
+       ke = Pe(43461),
+       ie = (Pe(43497), Pe(1394)),
+       de = Pe(219),
+       me = Pe(1355),
+       Oe = Pe(24),
+       Re = Pe(4009),
+ ... (79 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L197-L286` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L104-L107) · [Before (L197-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L197-L286)

```diff
-           this.qL()?.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this)))
-         }
-         get isRGBD() {
-           return null != this._texture && this._texture._isRGBD
-         }
-         set isRGBD(xx) {
-           xx !== this.isRGBD && (this._texture && (this._texture._isRGBD = xx), this.qL()?.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(this))))
-         }
-         get noMipmap() {
-           return !1
-         }
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
-         }
-         set lodGenerationOffset(xx) {
-           this._texture && (this._texture._lodGenerationOffset = xx)
- ... (74 more removed lines; see GitHub link above)
+           return {
+             positions: Int32Array.from(Pe),
+             values: Float64Array.from(Be),
+             count: Be.length
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L288-L324` → after: `L109-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L109-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L109-L115) · [Before (L288-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L288-L324)

```diff
-           return null
-         }
-         _rebuild() {}
-         clone() {
-           return null
-         }
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const xx = this.qL();
-           xx && xx.markAllMaterialsAsDirty(1)
-         }
- ... (21 more removed lines; see GitHub link above)
+         }(Me, aM)), [Me, aM]),
+         lM = be * EM.cameraFOV / 100,
+         GM = KM.height > 0 ? KM.width / KM.height : 1,
+         VM = (0, Be.useMemo)((() => function(ee, Me) {
+           return {
+             min: [ee.min[0] - Me[0], ee.min[1] - Me[1], ee.min[2] - Me[2]],
+             max: [ee.max[0] - Me[0] + 1, ee.max[1] - Me[1] + 1, ee.max[2] - Me[2] + 1]
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L326-L337` → after: `L117-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L117-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L117-L132) · [Before (L326-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L326-L337)

```diff
-         }
-         _readPixelsSync() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-           if (!this._texture) return null;
-           const hx = this.getSize();
-           let cx = hx.width,
-             Jx = hx.height;
-           const tx = this._getEngine();
+         }(Ce, aM)), [Ce, aM]),
+         yM = PM(VM, GM, lM),
+         LM = null !== nM && void 0 !== nM ? nM : yM,
+         CM = (0, Be.useRef)({
+           fittedView: yM,
+           fieldOfView: lM,
+           mouseSensitivity: EM.mouseSensitivity,
+           canLock: OM
+         });
+       CM.current = {
+         fittedView: yM,
+         fieldOfView: lM,
+         mouseSensitivity: EM.mouseSensitivity,
+         canLock: OM
+       };
+       const WM = (0, Be.useMemo)((() => {
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L339-L362` → after: `L134-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L134-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L134-L172) · [Before (L339-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L339-L362)

```diff
-           0 != Hx && (cx /= Math.pow(2, Hx), Jx /= Math.pow(2, Hx), cx = Math.round(cx), Jx = Math.round(Jx));
-           try {
-             return this._texture.isCube ? tx._readTexturePixelsSync(this._texture, cx, Jx, xx, Hx, Ox, rx, Kx) : tx._readTexturePixelsSync(this._texture, cx, Jx, -1, Hx, Ox, rx, Kx)
-           } catch (Sx) {
-             return null
-           }
-         }
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
-         }
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
-         }
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
-         }
- ... (8 more removed lines; see GitHub link above)
+           const ee = (ee, Pe, Be) => {
+               var fe, Ee, Ne;
+               return null !== (fe = null === (Ee = Me.frequencies[ee + aM[0]]) || void 0 === Ee || null === (Ne = Ee[Pe + aM[1]]) || void 0 === Ne ? void 0 : Ne[Be + aM[2]]) && void 0 !== fe ? fe : 0
+             },
+             Be = function(ee, Me, Pe, Be) {
+               let fe = 0,
+                 Ee = 1 / 0;
+               for (const Ke of [0, 1, 2]) {
+                 if (0 === Me[Ke]) {
+                   if (ee[Ke] < 0 || ee[Ke] > Pe[Ke]) return null;
+                   continue
+                 }
+                 const Be = (0 - ee[Ke]) / Me[Ke],
+                   Ne = (Pe[Ke] - ee[Ke]) / Me[Ke];
+                 fe = Math.max(fe, Math.min(Be, Ne)), Ee = Math.min(Ee, Math.max(Be, Ne))
+               }
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L364-L382` → after: `L174-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L174-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L174-L186) · [Before (L364-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L364-L382)

```diff
-           this.gL.notifyObservers(this), this.gL.clear(), this.metadata = null, super.dispose()
-         }
-         serialize() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !xx) return null;
-           const Hx = ix.c.Serialize(this);
-           return ix.c.AppendSerializedAnimations(this, Hx), Hx
-         }
-         static WhenAllReady(xx, Hx) {
-           let Ox = xx.length;
-           if (0 !== Ox)
-             for (let rx = 0; rx < xx.length; rx++) {
-               const Kx = xx[rx];
-               if (Kx.isReady()) 0 === --Ox && Hx();
-               else {
-                 const xx = Kx.onLoadObservable;
- ... (3 more removed lines; see GitHub link above)
+         }), [rM, Me, aM, LM, JM, Pe, Xe]),
+         {
+           keyHandlers: YM
+         } = (0, re.e)({
+           isEnabled: rM,
+           claimedKeyCodes: we,
+           wk: ee => {
+             AM((Me => function(ee, Me) {
+               const Pe = [Math.sin(ee.heading), 0, Math.cos(ee.heading)],
+                 Be = NM(NM(QM(Pe, Me.forward), QM(MM(ee.heading), Me.right)), [0, Me.up, 0]);
+               return {
+                 ...ee,
+                 position: NM(ee.position, Be)
```

#### 8. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L384-L458` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L188) · [Before (L384-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L384-L458)

```diff
-             } else Hx()
-         }
-         static _IsScene(xx) {
-           return "Scene" === xx.getClassName()
-         }
-       }, (() => {
-         const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(nx[Symbol.metadata] ?? null) : void 0;
-         Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], Sx = [(0, Kx.L)()], ox = [(0, Kx.L)()], Xx = [(0, Kx.L)("hasAlpha")], Ix = [(0, Kx.L)("getAlphaFromRGB")], jx = [(0, Kx.L)()], Nx = [(0, Kx.L)("coordinatesIndex")], Ax = [(0, Kx.L)()], fx = [(0, Kx.L)("coordinatesMode")], Tx = [(0,  … [truncated]
-           kind: "getter",
-           name: "wrapU",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wrapU" in xx,
-             get: xx => xx.wrapU
-           },
- ... (59 more removed lines; see GitHub link above)
+             }(null !== Me && void 0 !== Me ? Me : CM.current.fittedView, ee)))
```

#### 9. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L460-L591` → after: `L190-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L190-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L190-L245) · [Before (L460-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L460-L591)

```diff
-           metadata: hx
-         }, null, lx), (0, rx.h)(xx, null, Mx, {
-           kind: "getter",
-           name: "lodGenerationScale",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "lodGenerationScale" in xx,
-             get: xx => xx.lodGenerationScale
-           },
-           metadata: hx
-         }, null, lx), (0, rx.h)(xx, null, Qx, {
-           kind: "getter",
-           name: "linearSpecularLOD",
-           static: !1,
-           private: !1,
- ... (116 more removed lines; see GitHub link above)
+           onZoomChange: DM
+         });
+       (0, Be.useEffect)((() => {
+         const ee = gM.current;
+         if (!ee) return;
+         let Me;
+         try {
+           Me = function(ee, Me) {
+             const Pe = new fe.c(ee, !0, {
+                 stencil: !1
+               }, !0),
+               Be = new Ee.d(Pe),
+               [ie, de, me] = Se.L;
+             Be.clearColor = new ge.d(ie / 255, de / 255, me / 255, 1);
+             const Oe = new Ne.d("Heatmap3DCamera", Ue.qd.Zero(), Be);
+             Oe.fov = Me, Oe.minZ = .05;
+ ... (40 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L594-L605` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L263-L264) · [Before (L594-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L594-L605)

```diff
-           metadata: hx
-         }, yx, vx), (0, rx.h)(null, null, Ax, {
-           kind: "field",
-           name: "optimizeUVAllocation",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "optimizeUVAllocation" in xx,
-             get: xx => xx.optimizeUVAllocation,
-             set: (xx, Hx) => {
-               xx.optimizeUVAllocation = Hx
-             }
+           Pe = () => {
+             uM.current && (uM.current = !1, RM(!1))
```

#### 11. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L607-L617` → after: `L266-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L266-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L266-L326) · [Before (L607-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L607-L617)

```diff
-           metadata: hx
-         }, xH, HH), (0, rx.h)(null, null, fx, {
-           kind: "field",
-           name: "_coordinatesMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "_coordinatesMode" in xx,
-             get: xx => xx._coordinatesMode,
-             set: (xx, Hx) => {
-               xx._coordinatesMode = Hx
+           Be = Me => {
+             const Pe = !CM.current.canLock && document.activeElement === ee && 0 !== (1 & Me.buttons);
+             if (document.pointerLockElement !== ee && !Pe) return;
+             const Be = CM.current.mouseSensitivity * ne;
+             AM((ee => function(ee, Me, Pe) {
+               const Be = 2 * Math.PI;
+               return {
+                 ...ee,
+                 heading: ((ee.heading + Me) % Be + Be) % Be,
+                 pitch: Math.max(-ye, Math.min(ye, ee.pitch + Pe))
+               }
+             }(null !== ee && void 0 !== ee ? ee : CM.current.fittedView, Me.movementX * Be, Me.movementY * Be)))
+           };
+         return document.addEventListener("pointerlockchange", Me), document.addEventListener("pointerlockerror", Pe), document.addEventListener("pointermove", Be), () => {
+           document.removeEventListener("pointerlockchange", Me), document.removeEventListener("pointerlockerror", Pe), document.removeEventListener("pointermove", Be), document.pointerLockElement === ee && (0, Ie.b)()
+         }
+ ... (45 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L620-L631` → after: `L361-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L361-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L361-L372) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L620-L631)

```diff
-           metadata: hx
-         }, OH, rH), (0, rx.h)(null, null, Px, {
-           kind: "field",
-           name: "wrapR",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wrapR" in xx,
-             get: xx => xx.wrapR,
-             set: (xx, Hx) => {
-               xx.wrapR = Hx
-             }
+           tabIndex: 0,
+           "aria-label": pe("3D heatmap"),
+           onClick: () => {
+             const ee = gM.current;
+             if (null === ee) return;
+             if (ee.focus({
+                 preventScroll: !0
+               }), dM || !OM) return;
+             const Me = ee.requestPointerLock();
+             Me instanceof Promise ? Me.catch((ee => {
+               ee instanceof DOMException && ("WrongDocumentError" === ee.name || "NotSupportedError" === ee.name) && RM(!1)
+             })) : uM.current = !0
```

#### 13. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L633-L644` → after: `L374-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L374-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L374-L381) · [Before (L633-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L633-L644)

```diff
-           metadata: hx
-         }, KH, hH), (0, rx.h)(null, null, zx, {
-           kind: "field",
-           name: "anisotropicFilteringLevel",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "anisotropicFilteringLevel" in xx,
-             get: xx => xx.anisotropicFilteringLevel,
-             set: (xx, Hx) => {
-               xx.anisotropicFilteringLevel = Hx
-             }
+           ...YM,
+           onKeyDown: ee => {
+             if (rM && Ae.has(ee.code)) return ee.preventDefault(), void(() => {
+               const ee = gM.current;
+               null !== ee && document.pointerLockElement === ee ? (0, Ie.b)() : null === ee || void 0 === ee || ee.blur()
+             })();
+             const Me = ae[ee.code];
+             return rM && void 0 !== Me ? (ee.preventDefault(), void Te(Me)) : rM && (0, re.c)("replayPlayPause", ee.code) && !(0, re.c)("Zoom", ee.code) ? (ee.preventDefault(), void(ee.repeat || He())) : rM && ee.code === oe ? (ee.preventDefault(), void xe()) : rM && ee.code ===  … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L646-L657` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L383-L384) · [Before (L646-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L646-L657)

```diff
-           metadata: hx
-         }, cH, JH), (0, rx.h)(null, null, dx, {
-           kind: "field",
-           name: "invertZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "invertZ" in xx,
-             get: xx => xx.invertZ,
-             set: (xx, Hx) => {
-               xx.invertZ = Hx
-             }
+           onFocus: () => {
+             SM(!0)
```

#### 15. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L659-L670` → after: `L386-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L386-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L386-L409) · [Before (L659-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L659-L670)

```diff
-           metadata: hx
-         }, tH, SH), (0, rx.h)(null, null, Gx, {
-           kind: "field",
-           name: "lodLevelInAlpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "lodLevelInAlpha" in xx,
-             get: xx => xx.lodLevelInAlpha,
-             set: (xx, Hx) => {
-               xx.lodLevelInAlpha = Hx
-             }
+           onBlur: () => {
+             SM(!1), YM.onBlur()
+           }
+         }), kM && (0, De.jsx)("div", {
+           className: "StudioHeatmap3DUnavailable SmallTextLight",
+           children: pe("3D view isn't available in this browser.")
+         }), rM && (0, De.jsx)("div", {
+           className: "StudioHeatmap3DCrosshair"
+         }), (0, De.jsx)("div", {
+           className: "StudioHeatmap3DCoordinates SmallTextLight",
+           children: LM.position.map(((ee, Me) => (ee + aM[Me]).toFixed(2))).join(" ")
+         }), bM && (0, De.jsx)(ce, {
+           heading: LM.heading,
+           pitch: LM.pitch,
+           onViewFrom: ee => {
+             const Me = QM(ee, -1),
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L672-L683` → after: `L411-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L411-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L411-L417) · [Before (L672-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L672-L683)

```diff
-           metadata: hx
-         }, DH, oH), (0, rx.h)(null, null, sx, {
-           kind: "field",
-           name: "isRenderTarget",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "isRenderTarget" in xx,
-             get: xx => xx.isRenderTarget,
-             set: (xx, Hx) => {
-               xx.isRenderTarget = Hx
-             }
+           onTurn: (ee, Me) => {
+             AM((Pe => function(ee, Me, Pe, Be) {
+               return BM(ee, Me, {
+                 heading: ee.heading + Pe * qe,
+                 pitch: Math.max(-ye, Math.min(ye, ee.pitch + Be * qe))
+               })
+             }(null !== Pe && void 0 !== Pe ? Pe : CM.current.fittedView, fM(VM), ee, Me)))
```

#### 17. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L685-L711` → after: `L419-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L419-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L419-L617) · [Before (L685-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L685-L711)

```diff
-           metadata: hx
-         }, iH, XH), hx && Object.defineProperty(xx, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: hx
-         })
-       })(), xx.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, xx
-     })();
-     (ox = Ix.prototype).forceSphericalPolynomialsRecompute ?? (ox.forceSphericalPolynomialsRecompute = (0, Xx.j)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Ix.prototype, "sphericalPolynomial") || Object.defineProperty(Ix.prototype, "sph … [truncated]
-   },
-   43225: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Px,
-       c: () => Tx
-     });
- ... (11 more removed lines; see GitHub link above)
+           onFlip: () => {
+             AM((ee => function(ee, Me) {
+               return BM(ee, Me, {
+                 heading: ee.heading + Math.PI,
+                 pitch: -ee.pitch
+               })
+             }(null !== ee && void 0 !== ee ? ee : CM.current.fittedView, fM(VM))))
+           }
+         }), null !== WM && (0, De.jsx)("div", {
+           className: "StudioHeatmapMapReadout SmallTextLight",
+           children: null === ze ? pe("studio:heatmapBlockReadout", {
+             x: WM.x,
+             y: WM.y,
+             z: WM.z,
+             count: (0, ie.F)(WM.value)
+           }) : ze(WM.x, WM.y, WM.z, WM.value)
+ ... (183 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L714-L724` → after: `L620-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L620-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L620-L657) · [Before (L714-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L714-L724)

```diff
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const rx = Hx.width,
-         Kx = Hx.height;
-       if (xx instanceof Float32Array) {
-         let Hx = xx.byteLength / xx.BYTES_PER_ELEMENT;
-         const Ox = new Uint8Array(Hx);
-         for (; --Hx >= 0;) {
-           let rx = xx[Hx];
-           rx < 0 ? rx = 0 : rx > 1 && (rx = 1), Ox[Hx] = 255 * rx
-         }
-         xx = Ox
+       const Pe = (Pe, Be, fe) => new Ue.qd(0 === Pe ? ee[0] : Me[0], 0 === Be ? ee[1] : Me[1], 0 === fe ? ee[2] : Me[2]),
+         Be = [];
+       for (const fe of [0, 1])
+         for (const ee of [0, 1]) Be.push([Pe(0, fe, ee), Pe(1, fe, ee)], [Pe(fe, 0, ee), Pe(fe, 1, ee)], [Pe(fe, ee, 0), Pe(fe, ee, 1)]);
+       return Be
+     }
+ 
+     function eM(ee) {
+       return [Math.sin(ee.heading) * Math.cos(ee.pitch), -Math.sin(ee.pitch), Math.cos(ee.heading) * Math.cos(ee.pitch)]
+     }
+ 
+     function MM(ee) {
+       return [Math.cos(ee), 0, -Math.sin(ee)]
+     }
+ 
+     function PM(ee, Me, Pe) {
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L726-L735` → after: `L659-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L659-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L659-L669) · [Before (L726-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L726-L735)

```diff
-       const hx = document.createElement("canvas");
-       hx.width = rx, hx.height = Kx;
-       const cx = hx.getContext("2d");
-       if (!cx) return null;
-       const Jx = cx.createImageData(rx, Kx);
-       if (Jx.data.set(xx), cx.putImageData(Jx, 0, 0), Ox) {
-         const xx = document.createElement("canvas");
-         xx.width = rx, xx.height = Kx;
-         const Hx = xx.getContext("2d");
-         return Hx ? (Hx.translate(0, Kx), Hx.scale(1, -1), Hx.drawImage(hx, 0, 0), xx.toDataURL("image/png")) : null
+     }
+ 
+     function BM(ee, Me, Pe) {
+       const Be = EM(ee),
+         fe = EM(Pe),
+         Ee = NM(ee.position, QM(Me, -1)),
+         Ne = [0, 1, 2].reduce(((ee, Me) => NM(ee, QM(fe[Me], FM(Ee, Be[Me])))), [0, 0, 0]);
+       return {
+         position: NM(Me, Ne),
+         heading: Pe.heading,
+         pitch: Pe.pitch
```

#### 20. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L741-L746` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L674) · [Before (L741-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L741-L746)

```diff
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const rx = xx.getInternalTexture();
-       if (!rx) return null;
-       const Kx = xx._readPixelsSync(Hx, Ox);
-       return Kx ? Ix(Kx, xx.getSize(), rx.invertY) : null
+       return QM(NM(ee.min, ee.max), .5)
```

#### 21. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L748-L754` → after: `L676-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L676-L680) · [Before (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L748-L754)

```diff
-     async function Nx(xx) {
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const rx = xx.getInternalTexture();
-       if (!rx) return null;
-       const Kx = await xx.readPixels(Hx, Ox);
-       return Kx ? Ix(Kx, xx.getSize(), rx.invertY) : null
+ 
+     function EM(ee) {
+       const Me = eM(ee),
+         Pe = MM(ee.heading);
+       return [Me, Pe, gM(Me, Pe)]
```

#### 22. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1230-L1231` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L683-L684) · [Before (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L1230-L1231)

```diff
-     function Px() {
-       ax || (ax = !0, (0, tx.f)("BABYLON.Texture", Tx), fx.c._TextureParser = Tx.Parse)
+     function NM(ee, Me) {
+       return [ee[0] + Me[0], ee[1] + Me[1], ee[2] + Me[2]]
```

#### 23. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1233-L1289` → after: `L686-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L686-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/298.js#L686-L696) · [Before (L1233-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/298.js#L1233-L1289)

```diff
-   },
-   42751: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => rx
-     });
-     class rx {
-       constructor(xx, Hx) {
-         this.width = xx, this.height = Hx
-       }
-       toString() {
-         return `{W: ${this.width}, H: ${this.height}}`
-       }
-       getClassName() {
-         return "Size"
-       }
-       getHashCode() {
- ... (41 more removed lines; see GitHub link above)
+ 
+     function QM(ee, Me) {
+       return [ee[0] * Me, ee[1] * Me, ee[2] * Me]
+     }
+ 
+     function FM(ee, Me) {
+       return ee[0] * Me[0] + ee[1] * Me[1] + ee[2] * Me[2]
+     }
+ 
+     function gM(ee, Me) {
+       return [ee[1] * Me[2] - ee[2] * Me[1], ee[2] * Me[0] - ee[0] * Me[2], ee[0] * Me[1] - ee[1] * Me[0]]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   43003: (xx, Hx, Ox) => {
+   43218: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L7` → after: `L7-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L7-L644) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L7)

```diff
-       e: () => Jx
+       g: () => Ze
+     });
+     var Be = Pe(43010),
+       fe = Pe(43017),
+       Ee = Pe(43112),
+       Ne = Pe(39579),
+       Qe = Pe(39549),
+       Fe = Pe(43225),
+       ge = Pe(41287),
+       Ue = Pe(39593),
+       Ke = Pe(42895),
+       ke = Pe(40608),
+       ie = Pe(40247),
+       de = Pe(42970),
+       me = Pe(43032);
+     let Oe = (() => {
+ ... (622 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9-L12` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L646) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L9-L12)

```diff
-     var rx = Ox(41066),
-       Kx = Ox(42758),
-       hx = Ox(42986),
-       cx = {};
+     var Be = Pe(39549);
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L14-L15` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L648-L649) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L14-L15)

```diff
-       constructor(xx) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = xx, this.checkInputs = () => {}
+       constructor(ee, Me, Pe) {
+         this._cameraPosition = Me, this._behavior = Pe, this.activeInput = !1, this.speed = 1, this.q_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L17-L19` → after: `L651-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L651-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L651-L656) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L17-L19)

```diff
-       add(xx) {
-         const Hx = xx.getSimpleName();
-         this.attached[Hx] ? rx.d.Warn("camera input of type " + Hx + " already exists on camera") : (this.attached[Hx] = xx, xx.camera = this.camera, xx.checkInputs && (this.checkInputs = this._addCheckInputs(xx.checkInputs.bind(xx))), this.attachedToElement && xx.attachControl(t … [truncated]
+       computeCurrentFrameDeltas() {
+         const ee = this._scene.xd().getDeltaTime(),
+           Me = this._getEffectiveDeltaMs(ee);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.XMe(0), this.rotationDeltaCurrentFrame.XMe(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.FPe(this._calculateCurrentVelocity(this._p … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21-L25` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L658-L659) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L21-L25)

```diff
-       remove(xx) {
-         for (const Hx in this.attached) {
-           const Ox = this.attached[Hx];
-           if (Ox === xx) return Ox.detachControl(), Ox.camera = null, delete this.attached[Hx], void this.rebuildInputCheck()
-         }
+       resetRotationVelocity() {
+         this._rotationVelocity.XMe(0), this.rotationAccumulatedPixels.XMe(0)
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L27-L31` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L661-L662) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L27-L31)

```diff
-       removeByType(xx) {
-         for (const Hx in this.attached) {
-           const Ox = this.attached[Hx];
-           Ox.getClassName() === xx && (Ox.detachControl(), Ox.camera = null, delete this.attached[Hx], this.rebuildInputCheck())
-         }
+       resetPanVelocity() {
+         this._panVelocity.XMe(0), this.panAccumulatedPixels.XMe(0)
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L33-L37` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L664-L665) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L33-L37)

```diff
-       _addCheckInputs(xx) {
-         const Hx = this.checkInputs;
-         return () => {
-           Hx(), xx()
-         }
+       resetZoomVelocity() {
+         this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L39-L40` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L667-L668) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L39-L40)

```diff
-       attachInput(xx) {
-         this.attachedToElement && xx.attachControl(this.noPreventDefault)
+       get isInterpolating() {
+         return !!this._behavior?.isInterpolating
```

#### 10. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L42-L46` → after: `L670-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L670-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L670-L718) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L42-L46)

```diff
-       attachElement() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           xx = !hx.d.ForceAttachControlToAlwaysPreventDefault && xx, this.attachedToElement = !0, this.noPreventDefault = xx;
-           for (const Hx in this.attached) this.attached[Hx].attachControl(xx)
+       getFrameIndependentDecay(ee) {
+         const Me = this._scene.xd().getDeltaTime(),
+           Pe = this._getEffectiveDeltaMs(Me),
+           Be = 1e3 / this.referenceFrameRate;
+         return Math.pow(ee, Pe / Be)
+       }
+       getFrameIndependentInputScale(ee) {
+         const Me = 1 - ee;
+         if (Me <= 0) return 1;
+         return (1 - this.getFrameIndependentDecay(ee)) / Me
+       }
+       _getEffectiveDeltaMs(ee) {
+         return ee > 0 ? ee : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+       }
+       _calculateCurrentVelocity(ee, Me, Pe) {
+         let Be = ee;
+ ... (33 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L49-L52` → after: `L721-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L721-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L721-L737) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L49-L52)

```diff
-       detachElement() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Hx in this.attached) this.attached[Hx].detachControl(), xx && (this.attached[Hx].camera = null);
-         this.attachedToElement = !1
+       getEntries(ee, Me, Pe) {
+         const Be = [],
+           fe = this.inputMap;
+         for (let Ee = 0; Ee < fe.length; Ee++) {
+           const Ne = fe[Ee];
+           Ne.source === ee && Ne.interaction === Me && this._entryConditionsMatch(Ne, Pe) && Be.push(Ne)
+         }
+         return Be
+       }
+       addEntry(ee) {
+         const Me = this._entrySpecificity(ee);
+         let Pe = this.inputMap.length;
+         for (let Be = 0; Be < this.inputMap.length; Be++)
+           if (this._entrySpecificity(this.inputMap[Be]) < Me) {
+             Pe = Be;
+             break
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L54-L58` → after: `L739-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L739-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L739-L757) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L54-L58)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const xx in this.attached) {
-           const Hx = this.attached[xx];
-           Hx.checkInputs && (this.checkInputs = this._addCheckInputs(Hx.checkInputs.bind(Hx)))
+       setInteraction(ee, Me, Pe) {
+         const Be = this.resolveInteraction(ee, Me);
+         return Be && this._entryCoversAllConditionsOf(Be, Me) ? (Be.interaction = Pe, !0) : (this.addEntry({
+           source: ee,
+           ...Me ?? {},
+           interaction: Pe
+         }), !0)
+       }
+       _entryCoversAllConditionsOf(ee, Me) {
+         if (!Me) return !0;
+         const Pe = ee;
+         for (const Be of Object.keys(Me)) {
+           const ee = Me[Be];
+           if (void 0 !== ee)
+             if ("modifiers" === Be) {
+               const Me = Pe.modifiers ?? {};
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L61-L62` → after: `L761-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L761-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L761-L768) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       setInteractions(ee, Me, Pe) {
+         let Be = 0;
+         const fe = this.inputMap;
+         for (let Ee = 0; Ee < fe.length; Ee++) {
+           const Ne = fe[Ee];
+           Ne.source === ee && this._entryMatches(Ne, Me) && (Ne.interaction = Pe, Be++)
+         }
+         return Be
```

#### 14. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L64-L69` → after: `L770-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L770-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L770-L779) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L64-L69)

```diff
-       serialize(xx) {
-         const Hx = {};
-         for (const Ox in this.attached) {
-           const xx = this.attached[Ox],
-             rx = Kx.c.Serialize(xx);
-           Hx[xx.getClassName()] = rx
+       _entryMatches(ee, Me) {
+         switch (ee.source) {
+           case "pointer":
+             return (void 0 === ee.button || ee.button === Me?.button) && this._matchModifiers(ee.modifiers, Me?.modifiers);
+           case "wheel":
+             return this._matchModifiers(ee.modifiers, Me?.modifiers);
+           case "touch":
+             return void 0 === ee.touchCount || ee.touchCount === Me?.touchCount;
+           case "keyboard":
+             return (void 0 === ee.key || (Array.isArray(ee.key) ? -1 !== ee.key.indexOf(Me?.key ?? -1) : ee.key === Me?.key)) && this._matchModifiers(ee.modifiers, Me?.modifiers)
```

#### 15. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L73-L90` → after: `L782-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L782-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L782-L794) · [Before (L73-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L73-L90)

```diff
-       parse(xx) {
-         const Hx = xx.inputsmgr;
-         if (Hx) {
-           this.clear();
-           for (const xx in Hx) {
-             const Ox = cx[xx];
-             if (Ox) {
-               const rx = Hx[xx],
-                 hx = Kx.c.Parse((() => new Ox), rx, null);
-               this.add(hx)
-             }
-           }
-         } else
-           for (const Ox in this.attached) {
-             const Hx = cx[this.attached[Ox].getClassName()];
-             if (Hx) {
- ... (2 more removed lines; see GitHub link above)
+       _entryConditionsMatch(ee, Me) {
+         if (!Me) return !0;
+         switch (ee.source) {
+           case "pointer":
+             return (!("button" in Me) || ee.button === Me.button) && (!("modifiers" in Me) || this._entryModifiersMatch(ee.modifiers, Me.modifiers));
+           case "wheel":
+             return !("modifiers" in Me) || this._entryModifiersMatch(ee.modifiers, Me.modifiers);
+           case "touch":
+             return !("touchCount" in Me) || ee.touchCount === Me.touchCount;
+           case "keyboard":
+             if ("key" in Me) {
+               if (void 0 === ee.key) return void 0 === Me.key;
+               if (void 0 === Me.key || (Array.isArray(ee.key) ? -1 === ee.key.indexOf(Me.key) : ee.key !== Me.key)) return !1
```

#### 16. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L92` → after: `L796-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L796-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L796-L808) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L92)

```diff
-           }
+             return !("modifiers" in Me) || this._entryModifiersMatch(ee.modifiers, Me.modifiers)
+         }
+       }
+       _entrySpecificity(ee) {
+         let Me = 0;
+         return "button" in ee && void 0 !== ee.button && Me++, "key" in ee && void 0 !== ee.key && Me++, "touchCount" in ee && void 0 !== ee.touchCount && Me++, "modifiers" in ee && ee.modifiers && Me++, Me
+       }
+       _matchModifiers(ee, Me) {
+         return !ee || (void 0 === ee.ctrl || ee.ctrl === (Me?.ctrl ?? !1)) && ((void 0 === ee.shift || ee.shift === (Me?.shift ?? !1)) && (void 0 === ee.alt || ee.alt === (Me?.alt ?? !1)))
+       }
+       _entryModifiersMatch(ee, Me) {
+         if (!Me) return !ee;
+         return void 0 !== Me.ctrl || void 0 !== Me.shift || void 0 !== Me.alt ? (void 0 === Me.ctrl || ee?.ctrl === Me.ctrl) && ((void 0 === Me.shift || ee?.shift === Me.shift) && (void 0 === Me.alt || ee?.alt === Me.alt)) : !ee || void 0 === ee.ctrl && void 0 === ee.shift && voi … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L96` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L812) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L96)

```diff
-   43731: (xx, Hx, Ox) => {
+   43212: (ee, Me, Pe) => {
```

#### 18. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L98` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L814-L815) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L98)

```diff
-       d: () => Tx
+       b: () => Re,
+       c: () => me
```

#### 19. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L100-L104` → after: `L817-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L817-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L817-L822) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L100-L104)

```diff
-     var rx = Ox(42735),
-       Kx = Ox(42738),
-       hx = Ox(42610),
-       cx = Ox(39428),
-       Jx = Ox(42727),
+     var Be = Pe(43010),
+       fe = Pe(43017),
+       Ee = Pe(43218),
+       Ne = Pe(39549),
+       Qe = Pe(39558),
+       Fe = Pe(43232),
```

#### 20. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L106-L115` → after: `L824-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L824-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L824-L857) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L106-L115)

```diff
-       Sx = Ox(39478),
-       Dx = Ox(39463),
-       ox = Ox(42758),
-       ix = Ox(42540),
-       Xx = Ox(41066),
-       Ix = Ox(42780),
-       jx = Ox(40270),
-       Nx = Ox(42833);
-     var Ax = Ox(42617);
-     let fx = !1;
+       Ue = Pe(43238),
+       Ke = Pe(43243);
+     class ke extends Ue.b {
+       constructor(ee, Me, Pe) {
+         super(ee, Me, Pe), this.input = new Ke.d({
+           translate: (ee, Me, Pe) => {
+             this.panAccumulatedPixels.x += ee, this.panAccumulatedPixels.y += Me, this.panAccumulatedPixels.z += Pe
+           },
+           rotate: (ee, Me) => {
+             this.rotationAccumulatedPixels.x += ee, this.rotationAccumulatedPixels.y += Me
+           }
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+ ... (18 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L118-L125` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L860) · [Before (L118-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L118-L125)

```diff
-         let Hx, Ox, Sx, Tx, ax, Px, zx, Wx, Yx, Fx = Jx.d,
-           ux = [],
-           dx = [],
-           Gx = [],
-           bx = [],
-           Mx = [],
-           Qx = [],
-           mx = [],
+         let Me, Pe, ge, Ue, Ke = Ee.d,
```

#### 22. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L135-L243` → after: `L870-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L870-L871) · [Before (L135-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L135-L243)

```diff
-           set boundingBoxSize(xx) {
-             if (this._boundingBoxSize && this._boundingBoxSize.equals(xx)) return;
-             this._boundingBoxSize = xx;
-             const Hx = this.qL();
-             Hx && Hx.markAllMaterialsAsDirty(1)
-           }
-           get boundingBoxSize() {
-             return this._boundingBoxSize
-           }
-           set rotationY(xx) {
-             this._rotationY = xx, this.setReflectionTextureMatrix(cx.b.RotationY(this._rotationY))
-           }
-           get rotationY() {
-             return this._rotationY
-           }
-           get noMipmap() {
- ... (93 more removed lines; see GitHub link above)
+           get inertia() {
+             return this._targetInertia
```

#### 23. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L245-L302` → after: `L873-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L873-L874) · [Before (L245-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L245-L302)

```diff
-           getClassName() {
-             return "CubeTexture"
-           }
-           updateURL(xx) {
-             let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-               rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-               Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               tx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
-             this.name && !this.name.startsWith("data:") || (this.name = xx), this.url = xx, Hx && (this._forcedExtension = Hx);
-             const Sx = xx.lastIndexOf("."),
-               Dx = Hx || (Sx > -1 ? xx.substring(Sx).toLowerCase() : ""),
-               ox = 0 === Dx.indexOf(".dds"),
- ... (42 more removed lines; see GitHub link above)
+           set inertia(ee) {
+             this._targetInertia = ee, this.movement && (this.movement.panInertia = ee, this.movement.rotationInertia = ee)
```

#### 24. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L304-L311` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L876-L877) · [Before (L304-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L304-L311)

```diff
-           clone() {
-             let Hx = 0;
-             const Ox = this.irradianceTexture,
-               rx = ox.c.Clone((() => {
-                 const Ox = new xx(this.url, this.qL() || this._getEngine(), this._extensions, this._noMipmap, this._files);
-                 return Hx = Ox.uniqueId, Ox
-               }), this);
-             return rx.uniqueId = Hx, Ox && !this.irradianceTexture && (this.irradianceTexture = Ox), rx
+           constructor(ee, Me, Pe) {
+             super(ee, Me, Pe, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Ne.v(0, 0, 0), this.cameraRotation = new Ne.s(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Be.m)(this, me, !1), this.rotation =  … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L313-L346` → after: `L879-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L879-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L879-L949) · [Before (L313-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L313-L346)

```diff
-         }, (() => {
-           const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fx[Symbol.metadata] ?? null) : void 0;
-           Hx = [(0, Kx.L)()], Ox = [(0, Kx.J)()], Sx = [(0, Kx.J)()], Tx = [(0, Kx.L)("rotationY")], ax = [(0, Kx.L)("files")], Px = [(0, Kx.L)("forcedExtension")], zx = [(0, Kx.L)("extensions")], Wx = [(0, Kx.x)("textureMatrix")], Yx = [(0, Kx.x)("textureMatrixRefraction")], (0, … [truncated]
-             kind: "getter",
-             name: "boundingBoxSize",
-             static: !1,
-             private: !1,
-             access: {
-               has: xx => "boundingBoxSize" in xx,
-               get: xx => xx.boundingBoxSize
-             },
-             metadata: hx
-           }, null, ux), (0, rx.h)(xx, null, Tx, {
-             kind: "setter",
-             name: "rotationY",
-             static: !1,
- ... (18 more removed lines; see GitHub link above)
+           getFrontPosition(ee) {
+             this.getWorldMatrix();
+             const Me = Ne.o.qd[0],
+               Pe = Ne.o.qd[1];
+             return Pe.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(Pe, Me), Me.scaleInPlace(ee), this.globalPosition.add(Me)
+           }
+           _getLockedTargetPosition() {
+             if (!this.lockedTarget) return null;
+             if (this.lockedTarget.absolutePosition) {
+               const ee = this.lockedTarget;
+               ee.computeWorldMatrix().getTranslationToRef(ee.absolutePosition)
+             }
+             return this.lockedTarget.absolutePosition || this.lockedTarget
+           }
+           storeState() {
+             return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
+ ... (55 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L348-L359` → after: `L951-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L951-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L951-L952) · [Before (L348-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L348-L359)

```diff
-             },
-             metadata: hx
-           }, dx, Gx), (0, rx.h)(null, null, Ox, {
-             kind: "field",
-             name: "boundingBoxPosition",
-             static: !1,
-             private: !1,
-             access: {
-               has: xx => "boundingBoxPosition" in xx,
-               get: xx => xx.boundingBoxPosition,
-               set: (xx, Hx) => {
-                 xx.boundingBoxPosition = Hx
+               if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.tV(this._deferredRotationUpdate), this.rotationQuaternion) {
+                 this._deferredRotationUpdate.lengthSquared() && (Ne.g.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 :  … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L361-L372` → after: `L954-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L954-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L954-L991) · [Before (L361-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L361-L372)

```diff
-             },
-             metadata: hx
-           }, bx, Mx), (0, rx.h)(null, null, ax, {
-             kind: "field",
-             name: "_files",
-             static: !1,
-             private: !1,
-             access: {
-               has: xx => "_files" in xx,
-               get: xx => xx._files,
-               set: (xx, Hx) => {
-                 xx._files = Hx
+             }
+             this.cameraDirection.XMe(0), this.cameraRotation.set(0, 0), super._checkInputs()
+           }
+           _updateCameraRotationMatrix() {
+             this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Ne.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
+           }
+           _rotateUpVectorWithCameraRotationMatrix() {
+             return Ne.v.TransformNormalToRef(Ne.v.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
+           }
+           _getViewMatrix() {
+             return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuat … [truncated]
+           }
+           _computeViewMatrix(ee, Me, Pe) {
+             if (this.oW().useRightHandedSystem ? Ne.e.LookAtRHToRef(ee, Me, Pe, this._viewMatrix) : Ne.e.LookAtLHToRef(ee, Me, Pe, this._viewMatrix), this.parent) {
+               const ee = this.parent.getWorldMatrix();
+               this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(ee, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+ ... (22 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L374-L376` → after: `L993-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L993-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L993-L1008) · [Before (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L374-L376)

```diff
-             },
-             metadata: hx
-           }, Qx, mx), (0, rx.h)(null, null, Px, {
+               case Ee.d.RIG_MODE_VR:
+                 ee.rotationQuaternion && Me.rotationQuaternion && this.rotationQuaternion ? (ee.rotationQuaternion.tV(this.rotationQuaternion), Me.rotationQuaternion.tV(this.rotationQuaternion)) : (ee.rotation.tV(this.rotation), Me.rotation.tV(this.rotation)), ee.position.tV(this … [truncated]
+             }
+             super._updateRigCameras()
+           }
+           _getRigCamPositionAndTarget(Me, Pe) {
+             this.getTarget().subtractToRef(this.position, ee._TargetFocalPoint), ee._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
+             const Be = ee._TargetFocalPoint.addInPlace(this.position);
+             Ne.e.TranslationToRef(-Be.x, -Be.y, -Be.z, ee._TargetTransformMatrix), ee._TargetTransformMatrix.multiplyToRef(Ne.e.RotationAxis(Pe.upVector, Me), ee._RigCamTransformMatrix), Ne.e.TranslationToRef(Be.x, Be.y, Be.z, ee._TargetTransformMatrix), ee._RigCamTransformMatrix … [truncated]
+           }
+           getClassName() {
+             return "TargetCamera"
+           }
+         }, (() => {
+           const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ke[Symbol.metadata] ?? null) : void 0;
+           Me = [(0, fe.L)()], Pe = [(0, fe.H)()], ge = [(0, fe.L)()], Ue = [(0, fe.s)("lockedTargetId")], (0, Be.j)(null, null, Me, {
```

#### 29. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L378` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1010) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L378)

```diff
-             name: "_forcedExtension",
+             name: "updateUpVectorFromRotation",
```

#### 30. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L382-L383` → after: `L1014-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1014-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1014-L1015) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L382-L383)

```diff
-               has: xx => "_forcedExtension" in xx,
-               get: xx => xx._forcedExtension,
+               has: ee => "updateUpVectorFromRotation" in ee,
+               get: ee => ee.updateUpVectorFromRotation,
```

#### 31. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L385` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1017) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L385)

```diff
-                 xx._forcedExtension = Hx
+                 ee.updateUpVectorFromRotation = Me
```

#### 32. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L389` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1021) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L389)

```diff
-           }, sx, nx), (0, rx.h)(null, null, zx, {
+           }, me, Oe), (0, Be.j)(null, null, Pe, {
```

#### 33. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L391` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1023) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L391)

```diff
-             name: "_extensions",
+             name: "rotation",
```

#### 34. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L395-L396` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1027-L1028) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L395-L396)

```diff
-               has: xx => "_extensions" in xx,
-               get: xx => xx._extensions,
+               has: ee => "rotation" in ee,
+               get: ee => ee.rotation,
```

#### 35. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L398` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1030) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L398)

```diff
-                 xx._extensions = Hx
+                 ee.rotation = Me
```

#### 36. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L402` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1034) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L402)

```diff
-           }, lx, ex), (0, rx.h)(null, null, Wx, {
+           }, Re, ue), (0, Be.j)(null, null, ge, {
```

#### 37. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L404` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1036) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L404)

```diff
-             name: "_textureMatrix",
+             name: "speed",
```

#### 38. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L408-L409` → after: `L1040-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1040-L1041) · [Before (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L408-L409)

```diff
-               has: xx => "_textureMatrix" in xx,
-               get: xx => xx._textureMatrix,
+               has: ee => "speed" in ee,
+               get: ee => ee.speed,
```

#### 39. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L411` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1043) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L411)

```diff
-                 xx._textureMatrix = Hx
+                 ee.speed = Me
```

#### 40. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L415` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1047) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L415)

```diff
-           }, px, Ex), (0, rx.h)(null, null, Yx, {
+           }, Ze, Se), (0, Be.j)(null, null, Ue, {
```

#### 41. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L417` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1049) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L417)

```diff
-             name: "_textureMatrixRefraction",
+             name: "lockedTarget",
```

#### 42. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L421-L422` → after: `L1053-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1053-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1053-L1054) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L421-L422)

```diff
-               has: xx => "_textureMatrixRefraction" in xx,
-               get: xx => xx._textureMatrixRefraction,
+               has: ee => "lockedTarget" in ee,
+               get: ee => ee.lockedTarget,
```

#### 43. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L424` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1056) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L424)

```diff
-                 xx._textureMatrixRefraction = Hx
+                 ee.lockedTarget = Me
```

#### 44. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L434` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1066) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L434)

```diff
-         })(), xx
+         })(), ee._RigCamTransformMatrix = new Ne.e, ee._TargetTransformMatrix = new Ne.e, ee._TargetFocalPoint = new Ne.v, ee
```

#### 45. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L438-L441` → after: `L1070-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1070-L1071) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L438-L441)

```diff
-     function Px(xx, Hx, Ox) {
-       let rx = "";
-       for (const Kx of xx) rx += Kx;
-       return new Tx(rx, Hx, null, Ox, xx)
+     function Re() {
+       Oe || (Oe = !0, ge.c.AddNodeConstructor("TargetCamera", ((ee, Me) => () => new me(ee, Ne.v.Zero(), Me))))
```

#### 46. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L444-L450` → after: `L1081-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1081-L1096) · [Before (L444-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L444-L450)

```diff
-     function zx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-         rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       const Kx = Hx.useDelayedTextureLoading;
-       Hx.useDelayedTextureLoading = !1;
-       const hx = new Tx(xx, Hx, null, !1, null, null, null, void 0, !0, Ox, rx);
-       return Hx.useDelayedTextureLoading = Kx, hx
+     function Ee() {
+       fe || (fe = !0, Be.b.prototype.getInputElement = function() {
+         return this._renderingCanvas
+       }, Be.b.prototype.getRenderingCanvasClientRect = function() {
+         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
+       }, Be.b.prototype.getInputElementClientRect = function() {
+         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
+       }, Be.b.prototype.getAspectRatio = function(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Pe = ee.viewport;
+         return this.getRenderWidth(Me) * Pe.width / (this.getRenderHeight(Me) * Pe.height)
+       }, Be.b.prototype.getScreenAspectRatio = function() {
+         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
+       }, Be.b.prototype._verifyPointerLock = function() {
+         this._onPointerLockChange?.()
+       })
```

#### 47. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L453-L462` → after: `L1123-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1123-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1123-L1141) · [Before (L453-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L453-L462)

```diff
-     function Wx(xx, Hx, Ox) {
-       const rx = ox.c.Parse((() => {
-         let rx = !1;
-         return xx.prefiltered && (rx = xx.prefiltered), new Tx(Ox + (xx.url ?? xx.name), Hx, xx.extensions, !1, xx.files || null, null, null, void 0, rx, xx.forcedExtension)
-       }), xx, Hx);
-       if (xx.boundingBoxPosition && (rx.boundingBoxPosition = cx.n.FromArray(xx.boundingBoxPosition)), xx.boundingBoxSize && (rx.boundingBoxSize = cx.n.FromArray(xx.boundingBoxSize)), xx.animations)
-         for (let Kx = 0; Kx < xx.animations.length; Kx++) {
-           const Hx = xx.animations[Kx],
-             Ox = (0, Sx.d)("BABYLON.Animation");
-           Ox && rx.animations.push(Ox.Parse(Hx))
+     function Ee() {
+       fe || (fe = !0, Be.b.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, Be.b.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, Be.b.prototype.createRenderPassId = function(ee) {
+         const Me = ++Be.b._RenderPassIdCounter;
+         return this._renderPassNames[Me] = ee ?? "NONAME", Me
+       }, Be.b.prototype.releaseRenderPassId = function(ee) {
+         this._renderPassNames[ee] = void 0;
+         for (let Me = 0; Me < this.scenes.length; ++Me) {
+           const Pe = this.scenes[Me];
+           for (let Me = 0; Me < Pe.meshes.length; ++Me) {
+             const Be = Pe.meshes[Me];
+             if (Be._releaseRenderPassId(ee), Be.aJ)
+               for (let Me = 0; Me < Be.aJ.length; ++Me) {
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L464` → after: `L1143-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1143-L1144) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L464)

```diff
-       return rx
+         this._onReleaseRenderPassObservable?.notifyObservers(ee)
+       })
```

#### 49. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L468` → after: `L1147-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1147-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1147-L1153) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L468)

```diff
-   43772: (xx, Hx, Ox) => {
+   43085: (ee, Me, Pe) => {
+     var Be = Pe(43094),
+       fe = Pe(42912);
+     let Ee = !1;
+     Ee || (Ee = !0, fe.b.GetCompatibleTextureLoader = Be.d)
+   },
+   42979: (ee, Me, Pe) => {
```

#### 50. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L470` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1155) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L470)

```diff
-       e: () => Sx
+       b: () => Ee
```

#### 51. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L472-L476` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1157) · [Before (L472-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L472-L476)

```diff
-     var rx = Ox(41066),
-       Kx = Ox(43225),
-       hx = Ox(42651),
-       cx = Ox(42556),
-       Jx = Ox(42540);
+     var Be = Pe(42864);
```

#### 52. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L478-L502` → after: `L1159-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1159-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1159-L1434) · [Before (L478-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L478-L502)

```diff
-     class Sx extends Kx.c {
-       constructor(xx, Hx, Ox) {
-         let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           Sx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           Dx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
-           ox = arguments.length > 6 ? arguments[6] : void 0;
-         const ix = !Ox || Ox._isScene;
-         super(null, ix ? Ox : Ox?.oN, ix ? !rx : Ox, ox, Sx, void 0, void 0, void 0, void 0, Dx), tx || (tx = !0, cx.ThinEngine.prototype.createDynamicTexture = function(xx, Hx, Ox, rx) {
-           const Kx = new Jx.c(this, 4);
-           return Kx.baseWidth = xx, Kx.baseHeight = Hx, Ox && (xx = this.needPOTTextures ? (0, hx.e)(xx, this._caps.maxTextureSize) : xx, Hx = this.needPOTTextures ? (0, hx.e)(Hx, this._caps.maxTextureSize) : Hx), Kx.width = xx, Kx.height = Hx, Kx.isReady = !1, Kx.generateMipMaps … [truncated]
-         }, cx.ThinEngine.prototype.updateDynamicTexture = function(xx, Hx, Ox) {
-           let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-             Kx = arguments.length > 4 ? arguments[4] : void 0,
-             hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-           if (!xx) return;
-           const cx = this._gl,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function Ee() {
+       fe || (fe = !0, Be.ThinEngine.prototype.setAlphaMode = function(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (this._alphaMode[Pe] === ee) {
+           if (!Me) {
+             const Me = 0 === ee;
+             this.depthCullingState.depthMask !== Me && (this.depthCullingState.depthMask = Me)
+           }
+           return
+         }
+         const Be = 0 === ee;
+         this._alphaState.setAlphaBlend(!Be, Pe), this._alphaState.setAlphaMode(ee, Pe), Me || (this.depthCullingState.depthMask = Be), this._alphaMode[Pe] = ee
+       })
+     }
+ ... (260 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L504` → after: `L1436-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1436-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1436-L1459) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L504)

```diff
-         if (Hx.getContext) this._canvas = Hx, this._ownCanvas = !1, this._texture = Xx.createDynamicTexture(this._canvas.width, this._canvas.height, rx, Sx);
+         const Qe = this._getRGBABufferInternalSizedFormat(Ee, Pe, Ne),
+           Fe = this._getInternalFormat(Pe),
+           ge = this._getWebGLTextureType(Ee);
+         this._bindTextureDirectly(this._gl.TEXTURE_2D, ee, !0), this._unpackFlipY(void 0 === Be || !!Be), this._doNotHandleContextLost || (ee._bufferView = Me, ee.format = Pe, ee.type = Ee, ee.invertY = Be, ee._compression = fe), ee.width % 4 !== 0 && this._gl.pixelStorei(this._g … [truncated]
+       }, fe.ThinEngine.prototype.createRawTexture = function(ee, Me, Pe, Be, fe, Ee, Qe) {
+         let Fe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+           ge = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
+           Ue = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
+         const Ke = new Ne.b(this, 3);
+         Ke.baseWidth = Me, Ke.baseHeight = Pe, Ke.width = Me, Ke.height = Pe, Ke.format = Be, Ke.generateMipMaps = fe, Ke.samplingMode = Qe, Ke.invertY = Ee, Ke._compression = Fe, Ke.type = ge, Ke._useSRGBBuffer = this._getUseSRGBBuffer(Ue, !fe), this._doNotHandleContextLost || ( … [truncated]
+         const ke = this._getSamplingParameters(Qe, fe);
+         return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, ke.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, ke.min), fe && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, nu … [truncated]
+       }, fe.ThinEngine.prototype.createRawCubeTexture = function(ee, Me, Pe, Be, fe, Ee, ge) {
+         let Ue = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
+         const Ke = this._gl,
+           ke = new Ne.b(this, 8);
+ ... (8 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L506` → after: `L1461-L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1461-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1461-L1960) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L506)

```diff
-           this._canvas = Xx.createCanvas(1, 1), this._ownCanvas = !0;
+           const ee = this._getRGBABufferInternalSizedFormat(Be),
+             Me = 0;
+           this._bindTextureDirectly(Ke.TEXTURE_CUBE_MAP, ke, !0);
+           for (let Pe = 0; Pe < 6; Pe++) Ue ? Ke.compressedTexImage2D(Ke.TEXTURE_CUBE_MAP_POSITIVE_X + Pe, Me, this.getCaps().s3tc[Ue], ke.width, ke.height, 0, void 0) : Ke.texImage2D(Ke.TEXTURE_CUBE_MAP_POSITIVE_X + Pe, Me, ee, ke.width, ke.height, 0, de, ie, null);
+           this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
+         }
+         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ke, !0), ee && fe && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
+         const Re = this._getSamplingParameters(ge, fe);
+         return Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_MAG_FILTER, Re.mag), Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_MIN_FILTER, Re.min), Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_WRAP_S, Ke.CLAMP_TO_EDGE), Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_ … [truncated]
+       }, fe.ThinEngine.prototype.updateRawCubeTexture = function(Me, Pe, Be, fe, Ee) {
+         let Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           Qe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         Me._bufferViewArray = Pe, Me.format = Be, Me.type = fe, Me.invertY = Ee, Me._compression = Ne;
+         const ge = this._gl,
+           Ue = this._getWebGLTextureType(fe);
+         let Ke = this._getInternalFormat(Be);
+ ... (484 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L508` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1962) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L508)

```diff
-           xx.width || 0 === xx.width ? this._texture = Xx.createDynamicTexture(xx.width, xx.height, rx, Sx) : this._texture = Xx.createDynamicTexture(Hx, Hx, rx, Sx)
+           "function" === typeof ee?.dispose && ee.dispose()
```

#### 56. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L510-L511` → after: `L1964-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1964-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1964-L1989) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L510-L511)

```diff
-         const Ix = this.getSize();
-         this._canvas.width !== Ix.width && (this._canvas.width = Ix.width), this._canvas.height !== Ix.height && (this._canvas.height = Ix.height), this._context = this._canvas.getContext("2d")
+       }(ee);
+       return Pe || function(ee) {
+         const Me = Math.max(1, function(ee) {
+             const Me = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(ee || ""));
+             return Me ? Number(Me[1]) : 16
+           }(ee)),
+           Pe = .8 * Me,
+           Be = .2 * Me;
+         return {
+           ascent: Pe,
+           height: Pe + Be,
+           descent: Be
+         }
+       }(ee)
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L513-L514` → after: `L1991-L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1991-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L1991-L1998) · [Before (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L513-L514)

```diff
-       getClassName() {
-         return "DynamicTexture"
+     }
+     var Re = Pe(42955),
+       ue = Pe(42909),
+       Ze = Pe(42962),
+       Se = Pe(42970);
+     class re extends Ee.ThinEngine {
+       static get NpmPackage() {
+         return ke.b.NpmPackage
```

#### 58. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L516-L517` → after: `L2000-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2000-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2000-L2001) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L516-L517)

```diff
-       get canRescale() {
-         return !0
+       static get Version() {
+         return ke.b.Version
```

#### 59. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L519-L520` → after: `L2003-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2003-L2004) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L519-L520)

```diff
-       _recreate(xx) {
-         this._canvas.width = xx.width, this._canvas.height = xx.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(xx.width, xx.height, this._generateMipMaps, this.samplingMode)
+       static get Instances() {
+         return fe.c.Instances
```

#### 60. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L522-L524` → after: `L2006-L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2006-L2007) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L522-L524)

```diff
-       scale(xx) {
-         const Hx = this.getSize();
-         Hx.width *= xx, Hx.height *= xx, this._recreate(Hx)
+       static get LastCreatedEngine() {
+         return fe.c.LastCreatedEngine
```

#### 61. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L526-L528` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2009-L2010) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L526-L528)

```diff
-       scaleTo(xx, Hx) {
-         const Ox = this.getSize();
-         Ox.width = xx, Ox.height = Hx, this._recreate(Ox)
+       static get LastCreatedScene() {
+         return fe.c.LastCreatedScene
```

#### 62. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L530-L531` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2012-L2013) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L530-L531)

```diff
-       getContext() {
-         return this._context
+       static DefaultLoadingScreenFactory(ee) {
+         return ke.b.DefaultLoadingScreenFactory(ee)
```

#### 63. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L533-L535` → after: `L2015-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2015-L2016) · [Before (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L533-L535)

```diff
-       clear(xx) {
-         const Hx = this.getSize();
-         xx && (this._context.fillStyle = xx), this._context.clearRect(0, 0, Hx.width, Hx.height)
+       get _supportsHardwareTextureRescaling() {
+         return !!re._RescalePostProcessFactory
```

#### 64. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L537-L540` → after: `L2018-L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2018-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2018-L2125) · [Before (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L537-L540)

```diff
-       update(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === xx || xx, Hx, this._format || void 0, void 0, Ox)
+       _measureFps() {
+         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
+       }
+       get performanceMonitor() {
+         return this._performanceMonitor
+       }
+       constructor(ee, Me, Pe) {
+         let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         (0, Ze.b)(), (0, Se.e)(), super(ee, Me, Pe, Be), this._performanceMonitor = new Qe, this._drawCalls = new Re.b, ee && (this._features.supportRenderPasses = !0)
+       }
+       _initGLContext() {
+         super._initGLContext(), this._rescalePostProcess = null
+       }
+       _sharedInit(ee) {
+         super._sharedInit(ee),
+           function(ee, Me, Pe) {
+ ... (92 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L542-L547` → after: `L2127-L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2127-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2127-L2164) · [Before (L542-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L542-L547)

```diff
-       drawText(xx, Hx, Ox, rx, Kx, hx, cx) {
-         let Jx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
-         const tx = this.getSize();
-         if (hx && (this._context.fillStyle = hx, this._context.fillRect(0, 0, tx.width, tx.height)), this._context.font = rx, null === Hx || void 0 === Hx) {
-           const Ox = this._context.measureText(xx);
-           Hx = (tx.width - Ox.width) / 2
+       enterPointerlock() {
+         this._renderingCanvas && Oe(this._renderingCanvas)
+       }
+       exitPointerlock() {
+         document.exitPointerLock && document.exitPointerLock()
+       }
+       mJ() {
+         this._measureFps(), super.mJ()
+       }
+       _deletePipelineContext(ee) {
+         const Me = ee;
+         Me && Me.program && Me.transformFeedback && (this.deleteTransformFeedback(Me.transformFeedback), Me.transformFeedback = null), super._deletePipelineContext(ee)
+       }
+       createShaderProgram(ee, Me, Pe, Be, fe) {
+         let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+         fe = fe || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
+ ... (22 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L549-L551` → after: `L2166-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2166-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2166-L2221) · [Before (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L549-L551)

```diff
-         if (null === Ox || void 0 === Ox) {
-           const xx = parseInt(rx.replace(/\D/g, ""));
-           Ox = tx.height / 2 + xx / 3.65
+       }
+       _rescaleTexture(ee, Me, Pe, Be, fe) {
+         this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDG … [truncated]
+         const Ee = this.createRenderTargetTexture({
+           width: Me.width,
+           height: Me.height
+         }, {
+           generateMipMaps: !1,
+           type: 0,
+           samplingMode: 2,
+           generateDepthBuffer: !1,
+           generateStencilBuffer: !1
+         });
+         if (!this._rescalePostProcess && re._RescalePostProcessFactory && (this._rescalePostProcess = re._RescalePostProcessFactory(this)), this._rescalePostProcess) {
+           this._rescalePostProcess.externalTextureSamplerBinding = !0;
+           const Ne = () => {
+ ... (40 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L553` → after: `L2223-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2223-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2223-L2268) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L553)

```diff
-         this._context.fillStyle = Kx || "", this._context.fillText(xx, Hx, Ox), Jx && this.update(cx)
+       }
+       _uploadImageToTexture(ee, Me) {
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         const fe = this._gl,
+           Ee = this._getWebGLTextureType(ee.type),
+           Ne = this._getInternalFormat(ee.format),
+           Qe = this._getRGBABufferInternalSizedFormat(ee.type, Ne),
+           Fe = ee.isCube ? fe.TEXTURE_CUBE_MAP : fe.TEXTURE_2D;
+         this._bindTextureDirectly(Fe, ee, !0), this._unpackFlipY(ee.invertY);
+         let ge = fe.TEXTURE_2D;
+         ee.isCube && (ge = fe.TEXTURE_CUBE_MAP_POSITIVE_X + Pe), fe.texImage2D(ge, Be, Qe, Ne, Ee, Me), this._bindTextureDirectly(Fe, null, !0)
+       }
+       updateTextureComparisonFunction(ee, Me) {
+         if (1 === this.Sm) return void Ue.d.Error("WebGL 1 does not support texture comparison.");
+         const Pe = this._gl;
+ ... (30 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L556` → after: `L2271-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2271-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2271-L2276) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L556)

```diff
-         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
+         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
+           function(ee, Me) {
+             1 === fe.c.Instances.length && ke.b.audioEngine && (ke.b.audioEngine.dispose(), ke.b.audioEngine = null);
+             const Pe = ee.getHostWindow();
+             Pe && "function" === typeof Pe.removeEventListener && (Pe.removeEventListener("blur", ee._onBlur), Pe.removeEventListener("focus", ee._onFocus)), Me && (Me.removeEventListener("focus", ee._onCanvasFocus), Me.removeEventListener("blur", ee._onCanvasBlur), Me.removeEven … [truncated]
+           }(this, this._renderingCanvas), super.dispose()
```

#### 69. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L558-L563` → after: `L2278-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2278-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2278-L2288) · [Before (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L558-L563)

```diff
-       clone() {
-         const xx = this.qL();
-         if (!xx) return this;
-         const Hx = this.getSize(),
-           Ox = new Sx(this.name, Hx, xx, this._generateMipMaps);
-         return Ox.hasAlpha = this.hasAlpha, Ox.level = this.level, Ox.wrapU = this.wrapU, Ox.wrapV = this.wrapV, Ox
+     }
+     re.ALPHA_DISABLE = 0, re.ALPHA_ADD = 1, re.ALPHA_COMBINE = 2, re.ALPHA_SUBTRACT = 3, re.ALPHA_MULTIPLY = 4, re.ALPHA_MAXIMIZED = 5, re.ALPHA_ONEONE = 6, re.ALPHA_PREMULTIPLIED = 7, re.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, re.ALPHA_INTERPOLATE = 9, re.ALPHA_SCREENMODE = 10, re.D … [truncated]
+   },
+   42993: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => fe
+     });
+     var Be = Pe(42952);
+     class fe {
+       get depthStencilTexture() {
+         return this._depthStencilTexture
```

#### 70. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L565-L569` → after: `L2290-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2290-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2290-L2297) · [Before (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L565-L569)

```diff
-       serialize() {
-         const xx = this.qL();
-         xx && !xx.isReady() && rx.d.Warn("The scene must be ready before serializing the dynamic texture");
-         const Hx = super.serialize();
-         return Sx._IsCanvasElement(this._canvas) && (Hx.base64String = this._canvas.toDataURL()), Hx.invertY = this._invertY, Hx.samplingMode = this.samplingMode, Hx
+       setDepthStencilTexture(ee) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ee, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, e … [truncated]
+       }
+       get depthStencilTextureWithStencil() {
+         return this._depthStencilTextureWithStencil
+       }
+       get isCube() {
+         return this._isCube
```

#### 71. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L571-L572` → after: `L2299-L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2299-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2299-L2473) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L571-L572)

```diff
-       static _IsCanvasElement(xx) {
-         return void 0 !== xx.toDataURL
+       get isMulti() {
+         return this._isMulti
+       }
+       get is2DArray() {
+         return this.layers > 0
+       }
+       get is3D() {
+         return this.depth > 0
+       }
+       get size() {
+         return this.width
+       }
+       get width() {
+         return this._size.width ?? this._size
+       }
+       get height() {
+ ... (159 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L575` → after: `L2476-L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2476-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2476-L2493) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L575)

```diff
-         this.update()
+         const ee = this._cloneRenderTargetWrapper();
+         if (ee) {
+           if (this._depthStencilTexture) {
+             const Me = this._depthStencilTexture.samplingMode,
+               Pe = this._depthStencilTexture.format,
+               Be = 2 === Me || 3 === Me || 11 === Me;
+             ee.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, Be, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Pe, this._depthStencilTextureLabel)
+           }
+           this.samples > 1 && ee.setSamples(this.samples), ee._swapRenderTargetWrapper(this), ee.dispose()
+         }
+       }
+       releaseTextures() {
+         if (this._textures)
+           for (let ee = 0; ee < this._textures.length; ++ee) this._textures[ee].dispose();
+         this._textures = null
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L579` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2497) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L579)

```diff
-   43747: (xx, Hx, Ox) => {
+   43435: (ee, Me, Pe) => {
```

#### 74. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L581` → after: `L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2499) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L581)

```diff
-       d: () => Kx
+       b: () => Be
```

#### 75. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L583-L586` → after: `L2501-L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2501-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2501-L2509) · [Before (L583-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L583-L586)

```diff
-     var rx = Ox(43225);
-     class Kx extends rx.c {
-       get depth() {
-         return this._depth
+     class Be {
+       static get ForceFullSceneLoadingForIncremental() {
+         return Be._ForceFullSceneLoadingForIncremental
+       }
+       static set ForceFullSceneLoadingForIncremental(ee) {
+         Be._ForceFullSceneLoadingForIncremental = ee
+       }
+       static get ShowLoadingScreen() {
+         return Be._ShowLoadingScreen
```

#### 76. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L588-L595` → after: `L2511-L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2511-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2511-L2512) · [Before (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L588-L595)

```diff
-       constructor(xx, Hx, Ox, Kx, hx, cx) {
-         let Jx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           tx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-           Sx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : rx.c.TRILINEAR_SAMPLINGMODE,
-           Dx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-           ox = arguments.length > 10 ? arguments[10] : void 0,
-           ix = arguments.length > 11 ? arguments[11] : void 0;
-         super(null, cx, !Jx, tx), this.format = hx, this._texture = cx.rj().createRawTexture2DArray(xx, Hx, Ox, Kx, hx, Jx, tx, Sx, null, Dx, ox ?? 0, ix), this._depth = Kx, this.is2DArray = !0
+       static set ShowLoadingScreen(ee) {
+         Be._ShowLoadingScreen = ee
```

#### 77. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L597-L598` → after: `L2514-L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2514-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2514-L2515) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L597-L598)

```diff
-       update(xx) {
-         this.updateMipLevel(xx, 0)
+       static get loggingLevel() {
+         return Be._LoggingLevel
```

#### 78. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L600-L601` → after: `L2517-L2518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2517-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2517-L2518) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L600-L601)

```diff
-       updateMipLevel(xx, Hx) {
-         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, xx, this._texture.format, this._texture.invertY, null, this._texture.type, Hx)
+       static set loggingLevel(ee) {
+         Be._LoggingLevel = ee
```

#### 79. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L603-L604` → after: `L2520-L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2520-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2520-L2524) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L603-L604)

```diff
-       static CreateRGBATexture(xx, Hx, Ox, rx, hx) {
-         return new Kx(xx, Hx, Ox, rx, 5, hx, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
+       static get CleanBoneMatrixWeights() {
+         return Be._CleanBoneMatrixWeights
+       }
+       static set CleanBoneMatrixWeights(ee) {
+         Be._CleanBoneMatrixWeights = ee
```

#### 80. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L608` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2529) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L608)

```diff
-   43742: (xx, Hx, Ox) => {
+   43094: (ee, Me, Pe) => {
```

#### 81. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L610` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2531) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L610)

```diff
-       b: () => rx.c
+       d: () => Ne
```

#### 82. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L612-L613` → after: `L2533-L2546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2533-L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2533-L2546) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L612-L613)

```diff
-     var rx = Ox(43108);
-     (0, rx.g)()
+     var Be = Pe(41287);
+     const fe = new Map;
+ 
+     function Ee(ee, Me) {
+       (function(ee) {
+         return fe.delete(ee)
+       })(ee) && Be.d.Warn(`Extension with the name '${ee}' already exists`), fe.set(ee, Me)
+     }
+ 
+     function Ne(ee, Me) {
+       "image/ktx" !== Me && "image/ktx2" !== Me || (ee = ".ktx"), fe.has(ee) || (ee.endsWith(".ies") && Ee(".ies", (async () => await Pe.e(643).then((() => Pe(55441))).then((ee => new ee._IESTextureLoader)))), ee.endsWith(".dds") && Ee(".dds", (async () => await Pe.e(641).then((( … [truncated]
+       const Be = fe.get(ee);
+       return Be ? Promise.resolve(Be(Me)) : null
+     }
```

#### 83. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L615` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2548) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L615)

```diff
-   42841: (xx, Hx, Ox) => {
+   43456: (ee, Me, Pe) => {
```

#### 84. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L617` → after: `L2550-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2550-L2551) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L617)

```diff
-       c: () => rx.i
+       c: () => Ne,
+       d: () => ge
```

#### 85. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L619-L620` → after: `L2553-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2553-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/299.js#L2553-L7749) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/299.js#L619-L620)

```diff
-     var rx = Ox(42849);
-     (0, rx.e)()
+     var Be = Pe(43297),
+       fe = Pe(43034),
+       Ee = Pe(39593);
+     class Ne extends Be.b {
+       get fPe() {
+         return this._subMaterials
+       }
+       set fPe(ee) {
+         this._subMaterials = ee, this._hookArray(ee)
+       }
+       getChildren() {
+         return this.fPe
+       }
+       constructor(ee, Me) {
+         super(ee, Me, !0), this._waitingSubMaterialsUniqueIds = [], this.oW().addMultiMaterial(this), this.fPe = [], this._storeEffectOnSubMeshes = !0
+       }
+ ... (5181 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L4-L369) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   42973: (xx, Hx, Ox) => {
+   43146: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Qe,
+       g: () => me,
+       i: () => ge,
+       k: () => Fe
+     });
+     var Be = Pe(42941),
+       fe = Pe(41287),
+       Ee = Pe(43080),
+       Ne = Pe(42988);
+     class Qe {
+       get mG() {
+         return this._isDisposed
+       }
+       constructor(ee, Me, Pe) {
+ ... (350 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8-L37` → after: `L373-L5737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L373-L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L373-L5737) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L8-L37)

```diff
-     var rx = Ox(42735),
-       Kx = Ox(42738),
-       hx = Ox(39428),
-       cx = Ox(42981),
-       Jx = Ox(43003),
-       tx = Ox(42949),
-       Sx = Ox(42853);
-     let Dx = (() => {
-       var xx;
-       let Hx, Ox, cx, Jx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax = [],
-         fx = [],
-         Tx = [],
-         ax = [],
-         Px = [],
-         zx = [],
-         Wx = [],
- ... (14 more removed lines; see GitHub link above)
+     var Be = Pe(39579),
+       fe = Pe(42867),
+       Ee = Pe(39574),
+       Ne = Pe(41287),
+       Qe = Pe(39567),
+       Fe = Pe(42920);
+     class ge {
+       constructor() {
+         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, ee && this.reset()
+       }
+       get isDirty() {
+         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
+       }
+       get zOffset() {
+         return this._zOffset
+ ... (5349 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L39-L51` → after: `L5739-L6189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5739-L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L5739-L6189) · [Before (L39-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L39-L51)

```diff
-       return xx = class {
-         constructor() {
-           this.keysUp = (0, rx.k)(this, Ax, [38]), this.keysUpward = ((0, rx.k)(this, fx), (0, rx.k)(this, Tx, [33])), this.keysDown = ((0, rx.k)(this, ax), (0, rx.k)(this, Px, [40])), this.keysDownward = ((0, rx.k)(this, zx), (0, rx.k)(this, Wx, [34])), this.keysLeft = ((0, rx.k … [truncated]
-         }
-         attachControl(xx) {
-           xx = Sx.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.qL(), this._engine = this._scene.rj(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Hx => {
-             const Ox = Hx.event;
-             if (!Ox.metaKey)
-               if (Hx.type === tx.c.KEYDOWN) {
-                 if (-1 !== this.keysUp.indexOf(Ox.keyCode) || -1 !== this.keysDown.indexOf(Ox.keyCode) || -1 !== this.keysLeft.indexOf(Ox.keyCode) || -1 !== this.keysRight.indexOf(Ox.keyCode) || -1 !== this.keysUpward.indexOf(Ox.keyCode) || -1 !== this.keysDownward.indexOf(Ox.key … [truncated]
-                   -1 === this._keys.indexOf(Ox.keyCode) && this._keys.push(Ox.keyCode), xx || Ox.preventDefault()
+       let Ke = Pe;
+       for (; Ke;) Ue.push(Ke), Ke = Object.getPrototypeOf(Ke);
+       for (const fe of Ue)
+         if (Ee(fe, Be)) {
+           const ee = fe[Be];
+           for (const Me in ee) ge[Me] = ee[Me]
+         } return fe.set(Pe, ge), ge
+     }
+   },
+   43017: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       A: () => Qe,
+       D: () => Ue,
+       H: () => Ke,
+       L: () => Ne,
+       e: () => Ze,
+ ... (435 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L53-L55` → after: `L6191-L6194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6191-L6194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L6191-L6194) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L53-L55)

```diff
-               } else if (-1 !== this.keysUp.indexOf(Ox.keyCode) || -1 !== this.keysDown.indexOf(Ox.keyCode) || -1 !== this.keysLeft.indexOf(Ox.keyCode) || -1 !== this.keysRight.indexOf(Ox.keyCode) || -1 !== this.keysUpward.indexOf(Ox.keyCode) || -1 !== this.keysDownward.indexOf(O … [truncated]
-               const Hx = this._keys.indexOf(Ox.keyCode);
-               Hx >= 0 && this._keys.splice(Hx, 1), xx || Ox.preventDefault()
+               }
+             if (Pe || "true" === ee) {
+               Pe = !0;
+               break
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L57` → after: `L6196-L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6196-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L6196-L6434) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L57)

```diff
-           })))
+             Pe = "true" !== ee && "false" !== ee ? "!" === ee[0] ? !Me(ee.substring(1)) : Me(ee) : "true" === ee
+           } return Pe ? "true" : "false"
+       }
+       static _SimplifyNegation(ee) {
+         return "!true" === (ee = (ee = ee.replace(/^[\s!]+/, (ee => (ee = ee.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? ee = "false" : "!false" === ee && (ee = "true"), ee
+       }
+     }
+     class fe {
+       static EnableFor(ee) {
+         ee._tags = ee._tags || {}, ee.hasTags = () => fe.HasTags(ee), ee.addTags = Me => fe.AddTagsTo(ee, Me), ee.removeTags = Me => fe.RemoveTagsFrom(ee, Me), ee.matchesTagsQuery = Me => fe.MatchesQuery(ee, Me)
+       }
+       static DisableFor(ee) {
+         delete ee._tags, delete ee.hasTags, delete ee.addTags, delete ee.removeTags, delete ee.matchesTagsQuery
+       }
+       static HasTags(ee) {
+         if (!ee._tags) return !1;
+ ... (223 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L59-L75` → after: `L6436-L6454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6436-L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L6436-L6454) · [Before (L59-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L59-L75)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
-         }
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const xx = this.camera,
-               Hx = xx.movement.input,
-               Ox = Hx.getEntry("keyboard", "translate"),
-               rx = Hx.getEntry("keyboard", "rotate"),
-               Kx = rx?.sensitivity ?? 1,
-               cx = xx._localDirection.BHx(0, 0, 0);
-             for (let hx = 0; hx < this._keys.length; hx++) {
-               const Hx = this._keys[hx]; - 1 !== this.keysLeft.indexOf(Hx) ? cx.x -= 1 : -1 !== this.keysUp.indexOf(Hx) ? cx.z += 1 : -1 !== this.keysRight.indexOf(Hx) ? cx.x += 1 : -1 !== this.keysDown.indexOf(Hx) ? cx.z -= 1 : -1 !== this.keysUpward.indexOf(Hx) ? cx.y += 1 : -1 … [truncated]
-             }
-             if (Ox && (0 !== cx.x || 0 !== cx.y || 0 !== cx.z)) {
-               const Hx = xx._computeLocalCameraSpeed() * (Ox.sensitivity ?? 1);
- ... (1 more removed lines; see GitHub link above)
+         if (!(Me <= 16)) {
+           Fe(Ee, Me);
+           try {
+             let Be = ee,
+               fe = Ee;
+             for (let ee = 16; ee < Me; ee *= 2) {
+               for (let Ne = 0; Ne < Me; Ne += 2 * ee) {
+                 const Ee = Math.min(Ne + ee, Me),
+                   Qe = Math.min(Ne + 2 * ee, Me);
+                 let Fe = Ne,
+                   ge = Ee,
+                   Ue = Ne;
+                 if (Ee < Qe && Pe(Be[Ee], Be[Ee - 1]) < 0)
+                   for (; Fe < Ee && ge < Qe;) fe[Ue++] = Pe(Be[ge], Be[Fe]) < 0 ? Be[ge++] : Be[Fe++];
+                 for (; Fe < Ee;) fe[Ue++] = Be[Fe++];
+                 for (; ge < Qe;) fe[Ue++] = Be[ge++]
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L79-L80` → after: `L6462-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6462-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L6462-L6503) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L79-L80)

```diff
-         getClassName() {
-           return "FreeCameraKeyboardMoveInput"
+       }
+       static defaultTransparentSortCompare(ee, Me) {
+         return ee._alphaIndex > Me._alphaIndex ? 1 : ee._alphaIndex < Me._alphaIndex ? -1 : ge.backToFrontSortCompare(ee, Me)
+       }
+       static backToFrontSortCompare(ee, Me) {
+         return ee._distanceToCamera < Me._distanceToCamera ? 1 : ee._distanceToCamera > Me._distanceToCamera ? -1 : 0
+       }
+       static frontToBackSortCompare(ee, Me) {
+         return ee._distanceToCamera < Me._distanceToCamera ? -1 : ee._distanceToCamera > Me._distanceToCamera ? 1 : 0
+       }
+       static PainterSortCompare(ee, Me) {
+         const Pe = ee.getMesh(),
+           Be = Me.getMesh();
+         return Pe.material && Be.material ? Pe.material.uniqueId - Be.material.uniqueId : Pe.uniqueId - Be.uniqueId
+       }
+       prepare() {
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L82-L83` → after: `L6505-L6513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6505-L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L6505-L6513) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L82-L83)

```diff
-         _onLostFocus() {
-           this._keys.length = 0
+         this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
+       }
+       _renderSprites() {
+         if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
+         const ee = this._scene.activeCamera;
+         this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
+         for (let Me = 0; Me < this._spriteManagers.length; Me++) {
+           const Pe = this._spriteManagers.data[Me];
+           0 !== (ee && ee.layerMask & Pe.layerMask) && Pe.render()
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L85-L86` → after: `L6515-L6553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6515-L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L6515-L6553) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L85-L86)

```diff
-         getSimpleName() {
-           return "keyboard"
+         this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
+       }
+     }
+     ge._ZeroVector = fe.v.Zero()
+   },
+   43163: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ee
+     });
+     var Be = Pe(43172);
+     class fe {}
+     class Ee {
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(ee) {
+ ... (23 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L88-L90` → after: `L6555-L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6555-L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L6555-L6599) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L88-L90)

```diff
-         _getLocalRotation() {
-           const xx = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * xx
+       }
+       get renderingGroups() {
+         return this._renderingGroups
+       }
+       getRenderingGroup(ee) {
+         const Me = ee || 0;
+         return this._prepareRenderingGroup(Me), this._renderingGroups[Me]
+       }
+       _clearDepthStencilBuffer() {
+         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._depthStencilBufferAlreadyCleaned || (this._scene.xd().clear(null, !1, ee, Me), this._depthStencilBufferAlreadyCleaned = !0)
+       }
+       render(ee, Me, Pe, Be) {
+         let fe = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+ ... (29 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L92-L241` → after: `L6601-L7035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6601-L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L6601-L7035) · [Before (L92-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L92-L241)

```diff
-       }, (() => {
-         const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], cx = [(0, Kx.L)()], Jx = [(0, Kx.L)()], Dx = [(0, Kx.L)()], ox = [(0, Kx.L)()], ix = [(0, Kx.L)()], Xx = [(0, Kx.L)()], Ix = [(0, Kx.L)()], jx = [(0, Kx.L)()], Nx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
-           kind: "field",
-           name: "keysUp",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "keysUp" in xx,
-             get: xx => xx.keysUp,
-             set: (xx, Hx) => {
-               xx.keysUp = Hx
-             }
-           },
-           metadata: hx
-         }, Ax, fx), (0, rx.h)(null, null, Ox, {
- ... (134 more removed lines; see GitHub link above)
+       }
+       reset() {
+         if (!this.maintainStateBetweenFrames)
+           for (let ee = Ee.MIN_RENDERINGGROUPS; ee < Ee.MAX_RENDERINGGROUPS; ee++) {
+             const Me = this._renderingGroups[ee];
+             Me && Me.prepare()
+           }
+       }
+       resetSprites() {
+         if (!this.maintainStateBetweenFrames)
+           for (let ee = Ee.MIN_RENDERINGGROUPS; ee < Ee.MAX_RENDERINGGROUPS; ee++) {
+             const Me = this._renderingGroups[ee];
+             Me && Me.prepareSprites()
+           }
+       }
+       dispose() {
+ ... (419 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L243-L261` → after: `L7037-L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7037-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7037-L7063) · [Before (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L243-L261)

```diff
-       })(), xx
-     })();
-     Jx.d.FreeCameraKeyboardMoveInput = Dx;
-     var ox = Ox(39463),
-       ix = Ox(42946);
-     let Xx = (() => {
-       var xx;
-       let Hx, Ox, hx = [],
-         cx = [],
-         Jx = [],
-         tx = [];
-       return xx = class {
-         _applyPointerRotation(xx, Hx) {
-           this._pointerConditions.button = this._currentActiveButton;
-           const Ox = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
-           if (!Ox || "rotate" !== Ox.interaction) return;
- ... (3 more removed lines; see GitHub link above)
+       }
+       pollInput(ee, Me, Pe) {
+         const fe = this._inputs[ee][Me];
+         if (!fe) throw `Unable to find device ${be[ee]}`;
+         ee >= be.DualShock && ee <= be.DualSense && this._updateDevice(ee, Me, Pe);
+         const Ee = fe[Pe];
+         if (void 0 === Ee) throw `Unable to find input ${Pe} for device ${be[ee]} in slot ${Me}`;
+         return Pe === ve.Move && Be.f.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Ee
+       }
+       isDeviceAvailable(ee) {
+         return void 0 !== this._inputs[ee]
+       }
+       dispose() {
+         this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
+       }
+       _enableEvents() {
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L263-L289` → after: `L7065-L7165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7065-L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7065-L7165) · [Before (L263-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L263-L289)

```diff
-         constructor() {
-           let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-           this.touchEnabled = xx, this.buttons = (0, rx.k)(this, hx, [0, 1, 2]), this.angularSensibility = ((0, rx.k)(this, cx), (0, rx.k)(this, Jx, 2e3)), this._pointerInput = (0, rx.k)(this, tx), this._previousPosition = null, this.onPointerMovedObservable = new ox.c, this._all … [truncated]
-         }
-         attachControl(xx) {
-           xx = Sx.h.BackCompatCameraNoPreventDefault(arguments);
-           const Hx = this.camera.rj(),
-             Ox = Hx.getInputElement();
-           this._pointerInput || (this._pointerInput = rx => {
-             const Kx = rx.event,
-               hx = "touch" === Kx.pointerType;
-             if (!this.touchEnabled && hx) return;
-             if (rx.type !== ix.d.POINTERMOVE && -1 === this.buttons.indexOf(Kx.button)) return;
-             const cx = Kx.target;
-             if (rx.type === ix.d.POINTERDOWN) {
-               if (hx && -1 !== this._activePointerId || !hx && -1 !== this._currentActiveButton) return;
- ... (11 more removed lines; see GitHub link above)
+       }
+       _disableEvents() {
+         this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._el … [truncated]
+       }
+       _checkForConnectedDevices() {
+         if (navigator.getGamepads) {
+           const ee = navigator.getGamepads();
+           for (const Me of ee) Me && this._addGamePad(Me)
+         }
+         "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(be.Mouse, 0, 0, 0)
+       }
+       _addGamePad(ee) {
+         const Me = this._getGamepadDeviceType(ee.id),
+           Pe = ee.index;
+         this._gamepads = this._gamepads || new Array(ee.index + 1), this._registerDevice(Me, Pe, ee.buttons.length + ee.axes.length), this._gamepads[Pe] = Me
+       }
+ ... (85 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L291-L304` → after: `L7167-L7216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7167-L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7167-L7216) · [Before (L291-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L291-L304)

```diff
-               this._currentActiveButton = -1, this._previousPosition = null, xx || Kx.preventDefault(), this._activePointerId = -1
-             } else if (rx.type === ix.d.POINTERMOVE && (this._activePointerId === Kx.pointerId || !hx))
-               if (Hx.isPointerLock && this._onMouseMove) this._onMouseMove(rx.event);
-               else if (this._previousPosition) {
-               const Hx = this.camera._calculateHandednessMultiplier(),
-                 Ox = (Kx.clientX - this._previousPosition.x) * Hx,
-                 rx = (Kx.clientY - this._previousPosition.y) * Hx;
-               this._allowCameraRotation && this._applyPointerRotation(Ox, rx), this.onPointerMovedObservable.notifyObservers({
-                 offsetX: Ox,
-                 offsetY: rx
-               }), this._previousPosition = {
-                 x: Kx.clientX,
-                 y: Kx.clientY
-               }, xx || Kx.preventDefault()
+             } else if (ee.pointerId && !document.pointerLockElement) try {
+               this._elementToAttachTo.setPointerCapture(ee.pointerId)
+             } catch (Ee) {}
+             fe[ve.Horizontal] = ee.clientX, fe[ve.Vertical] = ee.clientY, fe[ee.button + 2] = 1;
+             const Qe = ee;
+             Qe.inputIndex = ee.button + 2, this._onInputChanged(Me, Pe, Qe), Be === ee.clientX && Ne === ee.clientY || (Qe.inputIndex = ve.Move, this._onInputChanged(Me, Pe, Qe))
+           }
+         }, this._pointerUpEvent = ee => {
+           const Me = this._getPointerType(ee),
+             Pe = Me === be.Mouse ? 0 : this._activeTouchIds.indexOf(ee.pointerId);
+           if (Me === be.Touch) {
+             if (-1 === Pe) return;
+             this._activeTouchIds[Pe] = -1
+           }
+           const Be = this._inputs[Me]?.[Pe];
+           let fe = ee.button,
+ ... (34 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L306-L319` → after: `L7218-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7218-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7218-L7240) · [Before (L306-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L306-L319)

```diff
-           }), this._onMouseMove = Ox => {
-             if (!Hx.isPointerLock) return;
-             const rx = this.camera._calculateHandednessMultiplier();
-             this._applyPointerRotation(Ox.movementX * rx, Ox.movementY * rx), this._previousPosition = null, xx || Ox.preventDefault()
-           }, this._observer = this.camera.qL()._inputManager._addCameraPointerObserver(this._pointerInput, ix.d.POINTERDOWN | ix.d.POINTERUP | ix.d.POINTERMOVE), Ox && (this._contextMenuBind = xx => this.onContextMenu(xx), Ox.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
-         }
-         onContextMenu(xx) {
-           xx.preventDefault()
-         }
-         detachControl() {
-           if (this._observer) {
-             if (this.camera.qL()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
-               const xx = this.camera.rj().getInputElement();
-               xx && xx.removeEventListener("contextmenu", this._contextMenuBind)
+           });
+           this._elementToAttachTo.addEventListener("test", Me, Pe), this._elementToAttachTo.removeEventListener("test", Me, Pe)
+         } catch (Pe) {}
+         this._pointerBlurEvent = () => {
+           if (this.isDeviceAvailable(be.Mouse)) {
+             const ee = this._inputs[be.Mouse][0];
+             this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
+             for (let Me = ve.LeftClick; Me <= ve.BrowserForward; Me++)
+               if (1 === ee[Me]) {
+                 ee[Me] = 0;
+                 const Pe = le.CreateDeviceEvent(be.Mouse, 0, Me, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(be.Mouse, 0, Pe)
+               }
+           }
+           if (this.isDeviceAvailable(be.Touch)) {
+             const ee = this._inputs[be.Touch];
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L323-L329` → after: `L7243-L7278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7243-L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7243-L7278) · [Before (L323-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L323-L329)

```diff
-           this._activePointerId = -1, this._currentActiveButton = -1
-         }
-         getClassName() {
-           return "FreeCameraMouseInput"
-         }
-         getSimpleName() {
-           return "mouse"
+         }, this._pointerWheelEvent = ee => {
+           const Me = be.Mouse;
+           this._inputs[Me] || (this._inputs[Me] = []), this._inputs[Me][0] || (this._pointerActive = !0, this._registerDevice(Me, 0, Ve));
+           const Pe = this._inputs[Me][0];
+           if (Pe) {
+             Pe[ve.MouseWheelX] = ee.deltaX || 0, Pe[ve.MouseWheelY] = ee.deltaY || ee.wheelDelta || 0, Pe[ve.MouseWheelZ] = ee.deltaZ || 0;
+             const Be = ee;
+             void 0 === ee.pointerId && (ee.pointerId = this._mouseId), 0 !== Pe[ve.MouseWheelX] && (Be.inputIndex = ve.MouseWheelX, this._onInputChanged(Me, 0, Be)), 0 !== Pe[ve.MouseWheelY] && (Be.inputIndex = ve.MouseWheelY, this._onInputChanged(Me, 0, Be)), 0 !== Pe[ve.MouseWh … [truncated]
+           }
+         }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = ee => {
+           ee.buttons > 1 && this._pointerCancelEvent(ee)
+         }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._p … [truncated]
+           passive: !1
+         }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
+           if (this.isDeviceAvailable(be.Mouse)) {
+             const ee = this._inputs[be.Mouse][0];
+ ... (20 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L331-L342` → after: `L7280-L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7280-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7280-L7305) · [Before (L331-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L331-L342)

```diff
-       }, (() => {
-         const Sx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
-           kind: "field",
-           name: "buttons",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "buttons" in xx,
-             get: xx => xx.buttons,
-             set: (xx, Hx) => {
-               xx.buttons = Hx
+       }
+       _getGamepadDeviceType(ee) {
+         return -1 !== ee.indexOf("054c") ? -1 !== ee.indexOf("0ce6") ? be.DualSense : be.DualShock : -1 !== ee.indexOf("Xbox One") || -1 !== ee.search("Xbox 360") || -1 !== ee.search("xinput") || -1 !== ee.indexOf("045e") && -1 === ee.indexOf("Surface Dock") ? be.Xbox : -1 !== ee … [truncated]
+       }
+       _getPointerType(ee) {
+         let Me = be.Mouse;
+         return ("touch" === ee.pointerType || "pen" === ee.pointerType || ee.touches) && (Me = be.Touch), Me
+       }
+     }
+     class Le {
+       constructor(ee, Me) {
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.deviceType = Me, this.deviceSlot = Pe, this.onInputChangedObservable = new Ne.d, this._deviceInputSystem = ee
+       }
+       getInput(ee) {
+         return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, ee)
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L344-L355` → after: `L7307-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7307-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7307-L7319) · [Before (L344-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L344-L355)

```diff
-           },
-           metadata: Sx
-         }, hx, cx), (0, rx.h)(null, null, Ox, {
-           kind: "field",
-           name: "angularSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "angularSensibility" in xx,
-             get: xx => xx.angularSensibility,
-             set: (xx, Hx) => {
-               xx.angularSensibility = Hx
+           }
+           this._registeredManagers.push(ee)
+         }, this.unregisterManager = ee => {
+           const Me = this._registeredManagers.indexOf(ee);
+           Me > -1 && this._registeredManagers.splice(Me, 1)
+         };
+         const Me = Object.keys(be).length / 2;
+         this._devices = new Array(Me);
+         const Pe = (ee, Me) => {
+             this._devices[ee] || (this._devices[ee] = new Array), this._devices[ee][Me] || (this._devices[ee][Me] = Me);
+             for (const Pe of this._registeredManagers) {
+               const Be = new Le(this._deviceInputSystem, ee, Me);
+               Pe._addDevice(Be)
```

#### 19. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L358-L397` → after: `L7322-L7340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7322-L7340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7322-L7340) · [Before (L358-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L358-L397)

```diff
-           metadata: Sx
-         }, Jx, tx), Sx && Object.defineProperty(xx, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Sx
-         })
-       })(), xx
-     })();
-     Jx.d.FreeCameraMouseInput = Xx;
-     var Ix = Ox(42954);
-     let jx = (() => {
-       var xx;
-       let Hx, Ox, hx, cx = [],
-         Jx = [],
-         tx = [],
- ... (24 more removed lines; see GitHub link above)
+           Be = (ee, Me) => {
+             this._devices[ee]?.[Me] && delete this._devices[ee][Me];
+             for (const Pe of this._registeredManagers) Pe._removeDevice(ee, Me)
+           },
+           fe = (ee, Me, Pe) => {
+             if (Pe)
+               for (const Be of this._registeredManagers) Be._onInputChanged(ee, Me, Pe)
+           };
+         "undefined" !== typeof _native ? this._deviceInputSystem = new Ge(Pe, Be, fe) : this._deviceInputSystem = new ye(ee, Pe, Be, fe)
+       }
+       dispose() {
+         this._deviceInputSystem.dispose()
+       }
+     }
+     class We {
+       getDeviceSource(ee, Me) {
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L399-L400` → after: `L7342-L7390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7342-L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7342-L7390) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L399-L400)

```diff
-         getClassName() {
-           return "BaseCameraMouseWheelInput"
+         return this._devices[ee] && void 0 !== this._devices[ee][Me] ? this._devices[ee][Me] : null
+       }
+       getDeviceSources(ee) {
+         return this._devices[ee] ? this._devices[ee].filter((ee => !!ee)) : []
+       }
+       constructor(ee) {
+         const Me = Object.keys(be).length / 2;
+         this._devices = new Array(Me), this._firstDevice = new Array(Me), this._engine = ee, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new Ce(ee)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Ne.d((ee => {
+           for (const Me of this._devices)
+             if (Me)
+               for (const Pe of Me) Pe && this.onDeviceConnectedObservable.notifyObserver(ee, Pe)
+         })), this.onDeviceDisconnectedObservable = new Ne.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = ee.zW.add((() => {
+           this.dispose()
+         }))
+       }
+       dispose() {
+ ... (33 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L402-L403` → after: `L7392-L7461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7392-L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7392-L7461) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L402-L403)

```diff
-         getSimpleName() {
-           return "mousewheel"
+       }
+     }
+     var Ye = Pe(43192);
+     class Te {
+       constructor() {
+         this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
+       }
+       get singleClick() {
+         return this._singleClick
+       }
+       get RQ() {
+         return this._doubleClick
+       }
+       get hasSwiped() {
+         return this._hasSwiped
+       }
+ ... (54 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L405-L416` → after: `L7463-L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7463-L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7463-L7536) · [Before (L405-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L405-L416)

```diff
-       }, (() => {
-         const Sx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], hx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
-           kind: "field",
-           name: "wheelPrecisionX",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelPrecisionX" in xx,
-             get: xx => xx.wheelPrecisionX,
-             set: (xx, Hx) => {
-               xx.wheelPrecisionX = Hx
+         const Ee = Me.inputIndex >= ve.MouseWheelX && Me.inputIndex <= ve.MouseWheelZ ? Ie.c.POINTERWHEEL : Ie.c.POINTERMOVE;
+         let Ne;
+         Pe.onPointerMove && (ee = ee || this._pickMove(Me), Pe.onPointerMove(Me, ee, Ee)), ee ? (Ne = new Ie.e(Ee, Me, ee), this._setRayOnPointerInfo(ee, Me)) : (Ne = new Ie.e(Ee, Me, null, this), this._movePointerInfo = Ne), Pe.onPointerObservable.hasObservers() && Pe.onPointerO … [truncated]
+       }
+       _setRayOnPointerInfo(ee, Me) {
+         const Pe = this._scene;
+         ee && Ye.c._IsPickingAvailable && (ee.ray || (ee.ray = Pe.createPickingRay(Me.offsetX, Me.offsetY, Ue.e.Identity(), Pe.activeCamera)))
+       }
+       _addCameraPointerObserver(ee, Me) {
+         return this._cameraObserverCount++, this._scene.onPointerObservable.add(ee, Me)
+       }
+       _removeCameraPointerObserver(ee) {
+         return this._cameraObserverCount--, this._scene.onPointerObservable.remove(ee)
+       }
+       _checkForPicking() {
+         return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
+ ... (58 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L418-L429` → after: `L7538-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7538-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7538-L7584) · [Before (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L418-L429)

```diff
-           },
-           metadata: Sx
-         }, cx, Jx), (0, rx.h)(null, null, Ox, {
-           kind: "field",
-           name: "wheelPrecisionY",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelPrecisionY" in xx,
-             get: xx => xx.wheelPrecisionY,
-             set: (xx, Hx) => {
-               xx.wheelPrecisionY = Hx
+             Be.hasSpecificTrigger(8) && window.setTimeout((() => {
+               const ee = Pe.ki(this._unTranslatedPointerX, this._unTranslatedPointerY, (ee => ee.fO && ee.isVisible && ee.isReady() && ee.actionManager && ee.actionManager.hasSpecificTrigger(8) && ee === this._pickedDownMesh), !1, Pe.cameraToUseForPointers);
+               ee?.pickedMesh && Be && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > xe.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, Be.processTrigger(8, de.CreateNew(ee.pickedMesh, Me)))
+             }), xe.LongPressDelay)
+           }
+         } else
+           for (const Ee of Pe._pointerDownStage) ee = Ee.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ee, Me, !1);
+         let Be;
+         const fe = Ie.c.POINTERDOWN;
+         ee ? (Pe.onPointerDown && Pe.onPointerDown(Me, ee, fe), Be = new Ie.e(fe, Me, ee), this._setRayOnPointerInfo(ee, Me)) : Be = new Ie.e(fe, Me, null, this), Pe.onPointerObservable.hasObservers() && Pe.onPointerObservable.notifyObservers(Be, fe)
+       }
+       _isPointerSwiping() {
+         return this._isSwiping
+       }
+       simulatePointerUp(ee, Me, Pe) {
+         const Be = new PointerEvent("pointerup", Me);
+ ... (31 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L431-L442` → after: `L7586-L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7586-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7586-L7634) · [Before (L431-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L431-L442)

```diff
-           },
-           metadata: Sx
-         }, tx, Dx), (0, rx.h)(null, null, hx, {
-           kind: "field",
-           name: "wheelPrecisionZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelPrecisionZ" in xx,
-             get: xx => xx.wheelPrecisionZ,
-             set: (xx, Hx) => {
-               xx.wheelPrecisionZ = Hx
+           }
+         }
+       }
+       isPointerCaptured() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._pointerCaptures[ee]
+       }
+       attachControl() {
+         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const fe = this._scene,
+           Ee = fe.xd();
+         Be || (Be = Ee.getInputElement()), this._alreadyAttached && this.detachControl(), Be && (this._alreadyAttachedTo = Be), this._deviceSourceManager = new We(Ee), this._initActionManager = ee => {
+           if (!this._meshPickProceed) {
+ ... (33 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L444-L450` → after: `L7636-L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7636-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7636-L7725) · [Before (L444-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L444-L450)

```diff
-           },
-           metadata: Sx
-         }, Xx, jx), Sx && Object.defineProperty(xx, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Sx
+           }
+           Qe || Be(fe, this._currentPickResult)
+         }, this._onPointerMove = ee => {
+           if (this._updatePointerPosition(ee), this._latestPointerMoveEvents.set(ee.pointerId, {
+               event: ee,
+               pointerX: this._pointerX,
+               pointerY: this._pointerY,
+               unTranslatedPointerX: this._unTranslatedPointerX,
+               unTranslatedPointerY: this._unTranslatedPointerY
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > xe.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > xe.DragMovementThreshold), Ee.isPointerLo … [truncated]
+           if (!fe.cameraToUseForPointers && !fe.activeCamera) return;
+           if (fe.skipPointerMovePicking) return void this._processPointerMove(new ie.e, ee);
+           this._ensurePointerMovePredicate();
+           const Me = fe._registeredActions > 0 || fe.constantlyUpdateMeshUnderPointer ? this._pickMove(ee) : null;
+           this._processPointerMove(Me, ee)
+         }, this._onPointerDown = ee => {
+ ... (74 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L452-L453` → after: `L7727-L7758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7727-L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7727-L7758) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L452-L453)

```diff
-       })(), xx
-     })();
+       }
+       getPointerOverMesh() {
+         return this.meshUnderPointer
+       }
+       _invalidateMesh(ee) {
+         this._pointerOverMesh === ee && (this._pointerOverMesh = null), this._pickedDownMesh === ee && (this._pickedDownMesh = null), this._pickedUpMesh === ee && (this._pickedUpMesh = null);
+         for (const Me in this._meshUnderPointerId) this._meshUnderPointerId[Me] === ee && delete this._meshUnderPointerId[Me]
+       }
+     }
+     xe.DragMovementThreshold = 10, xe.LongPressDelay = 500, xe.DoubleClickDelay = 300, xe.ExclusiveDoubleClickMode = !1;
+     var He = Pe(42955),
+       qe = Pe(39674),
+       ze = Pe(40247);
+     class pe {
+       static get UniqueId() {
+         const ee = this._UniqueIdCounter;
+ ... (16 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L456` → after: `L7761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7761) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L456)

```diff
-       xx[xx.MoveRelative = 0] = "MoveRelative", xx[xx.RotateRelative = 1] = "RotateRelative", xx[xx.MoveScene = 2] = "MoveScene"
+       ee[ee.BackwardCompatible = 0] = "BackwardCompatible", ee[ee.Intermediate = 1] = "Intermediate", ee[ee.Aggressive = 2] = "Aggressive"
```

#### 28. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L458-L500` → after: `L7763-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7763-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7763-L7794) · [Before (L458-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L458-L500)

```diff
-     let Ax = (() => {
-       var xx;
-       let Hx, Ox, cx, Jx, tx, Sx, Dx, ox, ix, Xx = jx,
-         Ix = [];
-       return xx = class extends Xx {
-         constructor() {
-           super(...arguments), this.camera = (0, rx.k)(this, Ix), this._moveRelative = hx.n.Zero(), this._rotateRelative = hx.n.Zero(), this._moveScene = hx.n.Zero(), this._wheelXAction = Nx.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Nx.MoveRelative, thi … [truncated]
-         }
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
-         }
-         set wheelXMoveRelative(xx) {
-           null === xx && this._wheelXAction !== Nx.MoveRelative || (this._wheelXAction = Nx.MoveRelative, this._wheelXActionCoordinate = xx)
-         }
-         get wheelXMoveRelative() {
-           return this._wheelXAction !== Nx.MoveRelative ? null : this._wheelXActionCoordinate
- ... (27 more removed lines; see GitHub link above)
+     class EP {
+       static DefaultMaterialFactory(ee) {
+         throw (0, re.j)("StandardMaterial")
+       }
+       static CollisionCoordinatorFactory() {
+         throw (0, re.j)("DefaultCollisionCoordinator")
+       }
+       get clearColor() {
+         return this._clearColor
+       }
+       set clearColor(ee) {
+         ee !== this._clearColor && (this._clearColor = ee, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
+       }
+       get imageProcessingConfiguration() {
+         return this._imageProcessingConfiguration
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L502-L503` → after: `L7796-L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7796-L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L7796-L8044) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L502-L503)

```diff
-         get wheelZRotateRelative() {
-           return this._wheelZAction !== Nx.RotateRelative ? null : this._wheelZActionCoordinate
+       }
+       set forceWireframe(ee) {
+         this._forceWireframe !== ee && (this._forceWireframe = ee, this.markAllMaterialsAsDirty(16))
+       }
+       get forceWireframe() {
+         return this._forceWireframe
+       }
+       set skipFrustumClipping(ee) {
+         this._skipFrustumClipping !== ee && (this._skipFrustumClipping = ee)
+       }
+       get skipFrustumClipping() {
+         return this._skipFrustumClipping
+       }
+       set forcePointsCloud(ee) {
+         this._forcePointsCloud !== ee && (this._forcePointsCloud = ee, this.markAllMaterialsAsDirty(16))
+       }
+ ... (233 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L505-L506` → after: `L8046-L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8046-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8046-L8211) · [Before (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L505-L506)

```diff
-         set wheelXMoveScene(xx) {
-           null === xx && this._wheelXAction !== Nx.MoveScene || (this._wheelXAction = Nx.MoveScene, this._wheelXActionCoordinate = xx)
+       }
+       kEe(ee) {
+         this._components.push(ee), this._transientComponents.push(ee);
+         const Me = ee;
+         Me.addFromContainer && Me.serialize && this._serializableComponents.push(Me)
+       }
+       _getComponent(ee) {
+         for (const Me of this._components)
+           if (Me.name === ee) return Me;
+         return null
+       }
+       get uniqueId() {
+         return this._uniqueId
+       }
+       constructor(ee, Me) {
+         this._inputManager = new xe(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new qe.c(.2, .2, .3, 1), this.onClearColorChangedObservable = new Ne.d, … [truncated]
+ ... (150 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L508-L509` → after: `L8213-L8219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8213-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8213-L8219) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L508-L509)

```diff
-         get wheelXMoveScene() {
-           return this._wheelXAction !== Nx.MoveScene ? null : this._wheelXActionCoordinate
+         if (Me) {
+           for (ee = 0; ee < this._materialsRenderTargets.length; ++ee) {
+             this._materialsRenderTargets.data[ee].isReadyForRendering() || (fe = !1)
+           }
+           for (ee = 0; ee < this.customRenderTargets.length; ++ee) {
+             this.customRenderTargets[ee].isReadyForRendering() || (fe = !1)
+           }
```

#### 32. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L511-L512` → after: `L8221-L8222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8221-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8221-L8222) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L511-L512)

```diff
-         set wheelYMoveScene(xx) {
-           null === xx && this._wheelYAction !== Nx.MoveScene || (this._wheelYAction = Nx.MoveScene, this._wheelYActionCoordinate = xx)
+         for (ee = 0; ee < this.geometries.length; ee++) {
+           2 === this.geometries[ee].delayLoadState && (fe = !1)
```

#### 33. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L514-L515` → after: `L8224-L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8224-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8224-L8355) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L514-L515)

```diff
-         get wheelYMoveScene() {
-           return this._wheelYAction !== Nx.MoveScene ? null : this._wheelYActionCoordinate
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const Ee of this.activeCameras) Ee.isReady(!0) || (fe = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (fe = !1));
+         for (const Ee of this.GJ) Ee.isReady() || (fe = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const Ee of this.proceduralTextures) Ee.isReady() || (fe = !1);
+         if (this.layers)
+           for (const Ee of this.layers) Ee.isReady() || (fe = !1);
+         if (this.effectLayers)
+           for (const Ee of this.effectLayers) Ee.isLayerReady() || (fe = !1);
+         for (const Ee of this._isReadyChecks) Ee.isReady() || (fe = !1);
+         return Pe.areAllEffectsReady() || (fe = !1), Pe.currentRenderPassId = Be, fe
+       }
+       resetCachedMaterial() {
+         this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
+       }
+ ... (116 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L517-L518` → after: `L8357-L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8357-L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8357-L8363) · [Before (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L517-L518)

```diff
-         set wheelZMoveScene(xx) {
-           null === xx && this._wheelZAction !== Nx.MoveScene || (this._wheelZAction = Nx.MoveScene, this._wheelZActionCoordinate = xx)
+       }
+       FY(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Pe = this.meshes.indexOf(ee);
+         if (-1 !== Pe && (this.meshes.splice(Pe, 1), ee.parent || ee._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(ee), this.onMeshRemovedObservable.notifyObservers(ee), Me) {
+           const Me = ee.getChildMeshes();
+           for (const ee of Me) this.FY(ee)
```

#### 35. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L520-L521` → after: `L8365-L8377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8365-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8365-L8377) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L520-L521)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== Nx.MoveScene ? null : this._wheelZActionCoordinate
+         return Pe
+       }
+       addTransformNode(ee) {
+         this._blockEntityCollection || ee.oW() === this && -1 !== ee._indexInSceneTransformNodesArray || (ee._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(ee), ee.parent || ee._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+       }
+       removeTransformNode(ee) {
+         const Me = ee._indexInSceneTransformNodesArray;
+         if (-1 !== Me) {
+           if (Me !== this.transformNodes.length - 1) {
+             const ee = this.transformNodes[this.transformNodes.length - 1];
+             this.transformNodes[Me] = ee, ee._indexInSceneTransformNodesArray = Me
+           }
+           ee._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), ee.parent || ee._removeFromSceneRootNodes()
```

#### 36. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L523-L529` → after: `L8379-L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8379-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8379-L8393) · [Before (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L523-L529)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.NHx(0), this._rotateRelative.NHx(0), this._moveScene.NHx(0), this._updateCamera(), this.camera.qL().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const xx = hx.b.Zero();
-           this.camera.getViewMatrix().invertToRef(xx);
-           const Hx = hx.n.Zero();
-           hx.n.TransformNormalToRef(this._moveRelative, xx, Hx), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Hx), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+         return this.onTransformNodeRemovedObservable.notifyObservers(ee), Me
+       }
+       removeSkeleton(ee) {
+         const Me = this.skeletons.indexOf(ee);
+         return -1 !== Me && (this.skeletons.splice(Me, 1), this.onSkeletonRemovedObservable.notifyObservers(ee), this._executeActiveContainerCleanup(this._activeSkeletons)), Me
+       }
+       removeMorphTargetManager(ee) {
+         const Me = this.morphTargetManagers.indexOf(ee);
+         return -1 !== Me && this.morphTargetManagers.splice(Me, 1), Me
+       }
+       removeLight(ee) {
+         const Me = this.lights.indexOf(ee);
+         if (-1 !== Me) {
+           for (const Me of this.meshes) Me._removeLightSource(ee, !1);
+           this.lights.splice(Me, 1), this.sortLightsByPriority(), ee.parent || ee._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(ee)
```

#### 37. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L531-L532` → after: `L8395-L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8395-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8395-L8400) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L531-L532)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+         return Me
+       }
+       removeCamera(ee) {
+         const Me = this.cameras.indexOf(ee);
+         if (-1 !== Me && (this.cameras.splice(Me, 1), ee.parent || ee._removeFromSceneRootNodes()), this.activeCameras) {
+           const Me = this.activeCameras.indexOf(ee); - 1 !== Me && this.activeCameras.splice(Me, 1)
```

#### 38. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L534-L556` → after: `L8402-L8426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8402-L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8402-L8426) · [Before (L534-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L534-L556)

```diff
-         _updateCameraProperty(xx, Hx, Ox) {
-           if (0 === xx) return;
-           if (null === Hx || null === Ox) return;
-           let rx = null;
-           switch (Hx) {
-             case Nx.MoveRelative:
-               rx = this._moveRelative;
-               break;
-             case Nx.RotateRelative:
-               rx = this._rotateRelative;
-               break;
-             case Nx.MoveScene:
-               rx = this._moveScene
-           }
-           switch (Ox) {
-             case 0:
- ... (7 more removed lines; see GitHub link above)
+         return this.activeCamera === ee && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(ee), Me
+       }
+       removeParticleSystem(ee) {
+         const Me = this.GJ.indexOf(ee);
+         return -1 !== Me && (this.GJ.splice(Me, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(ee), Me
+       }
+       removeAnimation(ee) {
+         const Me = this.animations.indexOf(ee);
+         return -1 !== Me && this.animations.splice(Me, 1), Me
+       }
+       stopAnimation(ee, Me, Pe) {}
+       removeAnimationGroup(ee) {
+         const Me = this.animationGroups.indexOf(ee);
+         return -1 !== Me && this.animationGroups.splice(Me, 1), this.onAnimationGroupRemovedObservable.notifyObservers(ee), Me
+       }
+       removeMultiMaterial(ee) {
+ ... (9 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L559-L718` → after: `L8430-L8462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8430-L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8430-L8462) · [Before (L559-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L559-L718)

```diff
-       }, (() => {
-         const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xx[Symbol.metadata] ?? null) : void 0;
-         Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], cx = [(0, Kx.L)()], Jx = [(0, Kx.L)()], tx = [(0, Kx.L)()], Sx = [(0, Kx.L)()], Dx = [(0, Kx.L)()], ox = [(0, Kx.L)()], ix = [(0, Kx.L)()], (0, rx.h)(xx, null, Hx, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "wheelXMoveRelative" in xx,
-             set: (xx, Hx) => {
-               xx.wheelXMoveRelative = Hx
-             }
-           },
-           metadata: hx
-         }, null, Ix), (0, rx.h)(xx, null, Ox, {
-           kind: "setter",
- ... (144 more removed lines; see GitHub link above)
+         return this.onMaterialRemovedObservable.notifyObservers(ee), Me
+       }
+       removeActionManager(ee) {
+         const Me = this.actionManagers.indexOf(ee);
+         return -1 !== Me && this.actionManagers.splice(Me, 1), Me
+       }
+       removeTexture(ee) {
+         const Me = this.textures.indexOf(ee);
+         return -1 !== Me && this.textures.splice(Me, 1), this.onTextureRemovedObservable.notifyObservers(ee), Me
+       }
+       removeFrameGraph(ee) {
+         const Me = this.frameGraphs.indexOf(ee);
+         return -1 !== Me && this.frameGraphs.splice(Me, 1), this.onFrameGraphRemovedObservable.notifyObservers(ee), Me
+       }
+       removeObjectRenderer(ee) {
+         const Me = this.objectRenderers.indexOf(ee);
+ ... (17 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L720-L747` → after: `L8464-L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8464-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8464-L8553) · [Before (L720-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L720-L747)

```diff
-         detachControl() {
-           if (this._pointerInput) {
-             if (this._observer && (this.camera.qL()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
-               const xx = this.camera.rj().getInputElement();
-               xx && xx.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
-             }
-             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
-           }
-         }
-         checkInputs() {
-           if (null === this._offsetX || null === this._offsetY) return;
-           if (0 === this._offsetX && 0 === this._offsetY) return;
-           const xx = this.camera,
-             Hx = xx.movement.input,
-             Ox = Hx.getEntry("touch", "rotate"),
-             rx = Hx.getEntry("touch", "translate"),
- ... (12 more removed lines; see GitHub link above)
+       }
+       sortLightsByPriority() {
+         this.requireLightSorting && this.lights.sort(je.e.CompareLightsPriority)
+       }
+       addCamera(ee) {
+         this._blockEntityCollection || (this.cameras.push(ee), fe.e.SetImmediate((() => {
+           this.onNewCameraAddedObservable.notifyObservers(ee)
+         })), ee.parent || ee._addToSceneRootNodes())
+       }
+       addSkeleton(ee) {
+         this._blockEntityCollection || (this.skeletons.push(ee), fe.e.SetImmediate((() => {
+           this.onNewSkeletonAddedObservable.notifyObservers(ee)
+         })))
+       }
+       addParticleSystem(ee) {
+         this._blockEntityCollection || (this.GJ.push(ee), fe.e.SetImmediate((() => {
+ ... (74 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L749-L750` → after: `L8555-L8616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8555-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8555-L8616) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L749-L750)

```diff
-         getClassName() {
-           return "FreeCameraTouchInput"
+         if (ee)
+           for (let Pe = 0; Pe < this.multiMaterials.length; Pe++) {
+             const ee = this.multiMaterials[Pe];
+             if (Me(ee)) return ee
+           }
+         return null
+       }
+       getMaterialByUniqueID(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.getMaterialByUniqueId(ee, Me)
+       }
+       getMaterialByUniqueId(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(Me, (Me => Me.uniqueId === ee))
+       }
+       getMaterialById(ee) {
+ ... (46 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L752-L753` → after: `L8618-L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8618-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8618-L8624) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L752-L753)

```diff
-         getSimpleName() {
-           return "touch"
+         return null
+       }
+       getBoneByName(ee) {
+         for (let Me = 0; Me < this.skeletons.length; Me++) {
+           const Pe = this.skeletons[Me];
+           for (let Me = 0; Me < Pe.bones.length; Me++)
+             if (Pe.bones[Me].name === ee) return Pe.bones[Me]
```

#### 43. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L755-L795` → after: `L8626-L8641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8626-L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8626-L8641) · [Before (L755-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L755-L795)

```diff
-       }, (() => {
-         const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
-           kind: "field",
-           name: "touchAngularSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "touchAngularSensibility" in xx,
-             get: xx => xx.touchAngularSensibility,
-             set: (xx, Hx) => {
-               xx.touchAngularSensibility = Hx
-             }
-           },
-           metadata: hx
-         }, cx, Jx), (0, rx.h)(null, null, Ox, {
- ... (25 more removed lines; see GitHub link above)
+         return null
+       }
+       getLightByName(ee) {
+         for (let Me = 0; Me < this.lights.length; Me++)
+           if (this.lights[Me].name === ee) return this.lights[Me];
+         return null
+       }
+       getLightById(ee) {
+         for (let Me = 0; Me < this.lights.length; Me++)
+           if (this.lights[Me].id === ee) return this.lights[Me];
+         return null
+       }
+       getLightByUniqueId(ee) {
+         for (let Me = 0; Me < this.lights.length; Me++)
+           if (this.lights[Me].uniqueId === ee) return this.lights[Me];
+         return null
```

#### 44. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L797-L798` → after: `L8643-L8646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8643-L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8643-L8646) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L797-L798)

```diff
-       addKeyboard() {
-         return this.add(new Dx), this
+       getParticleSystemById(ee) {
+         for (let Me = 0; Me < this.GJ.length; Me++)
+           if (this.GJ[Me].id === ee) return this.GJ[Me];
+         return null
```

#### 45. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L800-L802` → after: `L8648-L8651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8648-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8648-L8651) · [Before (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L800-L802)

```diff
-       addMouse() {
-         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new Xx(xx), this.add(this._mouseInput)), this
+       getGeometryById(ee) {
+         for (let Me = 0; Me < this.geometries.length; Me++)
+           if (this.geometries[Me].id === ee) return this.geometries[Me];
+         return null
```

#### 46. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L804-L805` → after: `L8653-L8660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8653-L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8653-L8660) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L804-L805)

```diff
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
+       _getGeometryByUniqueId(ee) {
+         if (this._geometriesByUniqueId) {
+           const Me = this._geometriesByUniqueId[ee];
+           if (void 0 !== Me) return this.geometries[Me]
+         } else
+           for (let Me = 0; Me < this.geometries.length; Me++)
+             if (this.geometries[Me].uniqueId === ee) return this.geometries[Me];
+         return null
```

#### 47. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L807-L808` → after: `L8662-L8665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8662-L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8662-L8665) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L807-L808)

```diff
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new Ax, this.add(this._mouseWheelInput)), this
+       getFrameGraphByName(ee) {
+         for (let Me = 0; Me < this.frameGraphs.length; Me++)
+           if (this.frameGraphs[Me].name === ee) return this.frameGraphs[Me];
+         return null
```

#### 48. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L810-L811` → after: `L8667-L8670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8667-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8667-L8670) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L810-L811)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       pushGeometry(ee, Me) {
+         return !(!Me && this._getGeometryByUniqueId(ee.uniqueId)) && (this.addGeometry(ee), fe.e.SetImmediate((() => {
+           this.onNewGeometryAddedObservable.notifyObservers(ee)
+         })), !0)
```

#### 49. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L813-L814` → after: `L8672-L8681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8672-L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8672-L8681) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new fx), this
+       removeGeometry(ee) {
+         let Me;
+         if (this._geometriesByUniqueId) {
+           if (Me = this._geometriesByUniqueId[ee.uniqueId], void 0 === Me) return !1
+         } else if (Me = this.geometries.indexOf(ee), Me < 0) return !1;
+         if (Me !== this.geometries.length - 1) {
+           const ee = this.geometries[this.geometries.length - 1];
+           ee && (this.geometries[Me] = ee, this._geometriesByUniqueId && (this._geometriesByUniqueId[ee.uniqueId] = Me))
+         }
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[ee.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(ee), !0
```

#### 50. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L816-L817` → after: `L8683-L8684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8683-L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8683-L8684) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+       getGeometries() {
+         return this.geometries
```

#### 51. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L819-L892` → after: `L8686-L8807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8686-L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8686-L8807) · [Before (L819-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L819-L892)

```diff
-     }(Tx = Wx.prototype).addDeviceOrientation ?? (Tx.addDeviceOrientation = (0, zx.j)("FreeCameraInputsManager", "addDeviceOrientation")), (ax = Wx.prototype).addVirtualJoystick ?? (ax.addVirtualJoystick = (0, zx.j)("FreeCameraInputsManager", "addVirtualJoystick")), (Px = Wx.prot … [truncated]
-     var Yx = Ox(42617),
-       Fx = Ox(39478);
-     let ux = (() => {
-         var xx;
-         let Hx, Ox, Jx, tx, Dx = cx.d,
-           ox = [],
-           ix = [],
-           Xx = [],
-           Ix = [],
-           jx = [],
-           Nx = [],
-           Ax = [],
-           fx = [];
-         return xx = class extends Dx {
-           get angularSensibility() {
- ... (58 more removed lines; see GitHub link above)
+       getMeshById(ee) {
+         for (let Me = 0; Me < this.meshes.length; Me++)
+           if (this.meshes[Me].id === ee) return this.meshes[Me];
+         return null
+       }
+       getMeshesById(ee) {
+         return this.meshes.filter((function(Me) {
+           return Me.id === ee
+         }))
+       }
+       getTransformNodeById(ee) {
+         for (let Me = 0; Me < this.transformNodes.length; Me++)
+           if (this.transformNodes[Me].id === ee) return this.transformNodes[Me];
+         return null
+       }
+       getTransformNodeByUniqueId(ee) {
+ ... (106 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L894-L896` → after: `L8809-L8817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8809-L8817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8809-L8817) · [Before (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L894-L896)

```diff
-           set keysRotateLeft(xx) {
-             const Hx = this.inputs.attached.keyboard;
-             Hx && (Hx.keysRotateLeft = xx)
+         }
+         return null
+       }
+       getMorphTargetByName(ee) {
+         for (let Me = 0; Me < this.morphTargetManagers.length; ++Me) {
+           const Pe = this.morphTargetManagers[Me];
+           for (let Me = 0; Me < Pe.numTargets; ++Me) {
+             const Be = Pe.getTarget(Me);
+             if (Be.name === ee) return Be
```

#### 53. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L898-L900` → after: `L8819-L8850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8819-L8850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8819-L8850) · [Before (L898-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L898-L900)

```diff
-           get keysRotateRight() {
-             const xx = this.inputs.attached.keyboard;
-             return xx ? xx.keysRotateRight : []
+         }
+         return null
+       }
+       getPostProcessByName(ee) {
+         for (let Me = 0; Me < this.postProcesses.length; ++Me) {
+           const Pe = this.postProcesses[Me];
+           if (Pe.name === ee) return Pe
+         }
+         return null
+       }
+       isActiveMesh(ee) {
+         return -1 !== this._activeMeshes.indexOf(ee)
+       }
+       get uid() {
+         return this._uid || (this._uid = Be.f.RandomId()), this._uid
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L902-L904` → after: `L8852-L8869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8852-L8869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8852-L8869) · [Before (L902-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L902-L904)

```diff
-           set keysRotateRight(xx) {
-             const Hx = this.inputs.attached.keyboard;
-             Hx && (Hx.keysRotateRight = xx)
+           const Pe = ee.jd();
+           null !== Pe && void 0 !== Pe && (Pe.hasRenderTargetTextures && null != Pe.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Pe) && (this._processedMaterials.push(Pe), this._materialsRenderTargets.concatWithNoDuplicate(Pe.getRenderTargetTextures())), thi … [truncated]
+         }
+       }
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
+       }
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
+       }
+       set blockfreeActiveMeshesAndRenderingGroups(ee) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== ee && (ee && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = ee)
+       }
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let ee = 0; ee < this.activeCameras.length; ee++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L906-L908` → after: `L8871-L8876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8871-L8876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8871-L8876) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L906-L908)

```diff
-           get keysRotateUp() {
-             const xx = this.inputs.attached.keyboard;
-             return xx ? xx.keysRotateUp : []
+       }
+       freeRenderingGroups() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
+           for (let ee = 0; ee < this.textures.length; ee++) {
+             const Me = this.textures[ee];
+             Me && Me.renderList && Me.freeRenderingGroups()
```

#### 56. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L910-L912` → after: `L8878-L8944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8878-L8944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8878-L8944) · [Before (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L910-L912)

```diff
-           set keysRotateUp(xx) {
-             const Hx = this.inputs.attached.keyboard;
-             Hx && (Hx.keysRotateUp = xx)
+       }
+       _isInIntermediateRendering() {
+         return this._intermediateRendering
+       }
+       _isInRenderingMeshEvaluation() {
+         return this._renderingMeshEvaluationDepth > 0
+       }
+       freezeActiveMeshes() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           Me = arguments.length > 1 ? arguments[1] : void 0,
+           Pe = arguments.length > 2 ? arguments[2] : void 0,
+           Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+           Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (this.frameGraph) {
+           this._renderWithFrameGraph(!0, !1, !0);
+           const Ne = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
+ ... (51 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L914-L916` → after: `L8946-L8948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8946-L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8946-L8948) · [Before (L914-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L914-L916)

```diff
-           get keysRotateDown() {
-             const xx = this.inputs.attached.keyboard;
-             return xx ? xx.keysRotateDown : []
+           if (this._activeParticleSystems) {
+             const ee = this._activeParticleSystems.length;
+             for (let Me = 0; Me < ee; Me++) this._activeParticleSystems.data[Me].animate()
```

#### 58. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L918-L920` → after: `L8950-L8974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8950-L8974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8950-L8974) · [Before (L918-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L918-L920)

```diff
-           set keysRotateDown(xx) {
-             const Hx = this.inputs.attached.keyboard;
-             Hx && (Hx.keysRotateDown = xx)
+           return void this._renderingManager.resetSprites()
+         }
+         if (!this.activeCamera) return;
+         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
+         for (let fe = 0, Ee = this._beforeEvaluateActiveMeshStage; fe < Ee.length; fe++) {
+           Ee[fe].action()
+         }
+         const ee = this.getActiveMeshCandidates(),
+           Me = ee.length,
+           Pe = He.b.Enabled,
+           Be = this.customLODSelector;
+         for (let fe = 0; fe < Me; fe++) {
+           const Me = ee.data[fe],
+             Ee = !Be && !Me.pW && !Me._internalMeshDataInfo?._LODLevels.length;
+           let Ne, Qe;
+           if ((Ee || (Ne = Me._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Ne ? Ne[1] = -1 : (Ne = [Me, -1], Me._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Ne))), !Me.isBlocked) && (Pe && this._totalVertices.addCount(Me.getTotalVertices() … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L922-L927` → after: `L8976-L8983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8976-L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8976-L8983) · [Before (L922-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L922-L927)

```diff
-           constructor(xx, Hx, Ox) {
-             var Kx;
-             super(xx, Hx, Ox, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Kx = this, this.ellipsoid = (0, rx.k)(this, ox, new hx.n(.5, 1, .5)), this.ellipsoidOffset = ((0, rx.k)(this, ix), (0, rx.k)(this, Xx, new hx.n(0, 0, 0))), this.checkCollisions = (( … [truncated]
-               let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-               Kx._newPosition.xR(Hx), Kx._newPosition.subtractToRef(Kx._oldPosition, Kx._diffPosition), Kx._diffPosition.length() > Yx.d.CollisionsEpsilon && (Kx.position.addToRef(Kx._diffPosition, Kx._deferredPositionUpdate), Kx._deferOnly ? Kx._deferredUpdated = !0 : Kx.positio … [truncated]
-             }, this.inputs = new Wx(this), this.inputs.addKeyboard().addMouse()
+         }
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let ee = 0; ee < this.GJ.length; ee++) {
+             const Me = this.GJ[ee];
+             if (!Me.isStarted() || !Me.emitter) continue;
+             const Pe = Me.emitter;
+             Pe.position && !Pe.isEnabled() || (this._activeParticleSystems.push(Me), Me.animate(), this._renderingManager.dispatchParticles(Me))
```

#### 60. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L929-L930` → after: `L8985-L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8985-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L8985-L9000) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L929-L930)

```diff
-           attachControl(xx, Hx) {
-             Hx = Sx.h.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Hx)
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
+       }
+       _prepareSkeleton(ee) {
+         this._skeletonsEnabled && ee.skeleton && (this._activeSkeletons.pushNoDuplicate(ee.skeleton) && (ee.skeleton.prepare(), this._activeBones.addCount(ee.skeleton.bones.length, !1)), ee.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(ee) && this.frameG … [truncated]
+       }
+       _activeMesh(ee, Me) {
+         this._prepareSkeleton(Me);
+         let Pe = ee.Pge || ee.pW || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Me.Hd;
+         if (Me && Me.aJ && Me.aJ.length > 0) {
+           const Be = this.getActiveSubMeshCandidates(Me),
+             fe = Be.length;
+           Pe = Pe || 1 === fe;
+           for (let Ee = 0; Ee < fe; Ee++) {
+             const fe = Be.data[Ee];
+             this._evaluateSubMesh(fe, Me, ee, Pe)
```

#### 61. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L932-L933` → after: `L9002-L9056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9002-L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L9002-L9056) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L932-L933)

```diff
-           detachControl() {
-             this.inputs.detachElement(), this.cameraDirection = new hx.n(0, 0, 0), this.cameraRotation = new hx.m(0, 0)
+         }
+       }
+       updateTransformMatrix(ee) {
+         const Me = this.activeCamera;
+         if (Me)
+           if (Me._renderingMultiview) {
+             const Pe = Me._rigCameras[0],
+               Be = Me._rigCameras[1];
+             this.setTransformMatrix(Pe.getViewMatrix(), Pe.getProjectionMatrix(ee), Be.getViewMatrix(), Be.getProjectionMatrix(ee))
+           } else this.setTransformMatrix(Me.getViewMatrix(), Me.getProjectionMatrix(ee))
+       }
+       _bindFrameBuffer(ee) {
+         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (ee && ee._multiviewTexture ? ee._multiviewTexture._bindFrameBuffer() : ee && ee.outputRenderTarget ? ee.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
+       }
+       _clearFrameBuffer(ee) {
+ ... (39 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L935-L936` → after: `L9058-L9064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9058-L9064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L9058-L9064) · [Before (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L935-L936)

```diff
-           get collisionMask() {
-             return this._collisionMask
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const Me = this.getBoundingBoxRenderer?.();
+             Me && !ee && (ee = Me.renderList.length > 0 ? Me.renderList.data.slice() : [], ee.length = Me.renderList.length);
+             for (let ee = 0, Pe = this._cameraDrawRenderTargetStage; ee < Pe.length; ee++) {
+               Ee = Pe[ee].action(this.activeCamera) || Ee
+             }
+             Me && ee && (Me.renderList.data = ee, Me.renderList.length = ee.length)
```

#### 63. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L938-L939` → after: `L9066-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9066-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L9066-L9140) · [Before (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L938-L939)

```diff
-           set collisionMask(xx) {
-             this._collisionMask = isNaN(xx) ? -1 : xx
+           this._intermediateRendering = !1
+         }
+         Ee && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || ee._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let Be = 0, Qe = this._beforeCameraDrawStage; Be < Qe.length; Be++) {
+           Qe[Be].action(this.activeCamera)
+         }
+         this.onBeforeDrawPhaseObservable.notifyObservers(this);
+         const Ne = fe.snapshotRendering && 1 === fe.snapshotRenderingMode;
+         Ne && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Ne), this.onAfterDrawPhaseObservable.notifyObservers(this);
+         for (let Be = 0, Qe = this._afterCameraDrawStage; Be < Qe.length; Be++) {
+           Qe[Be].action(this.activeCamera)
+         }
+         if (this.postProcessManager && !ee._multiviewTexture) {
+           const Me = ee.outputRenderTarget ? ee.outputRenderTarget.renderTarget : void 0;
+           this.postProcessManager._finalizeFrame(ee.isIntermediate, Me)
+         }
+ ... (59 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L941-L947` → after: `L9142-L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9142-L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L9142-L9169) · [Before (L941-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L941-L947)

```diff
-           _collideWithWorld(xx) {
-             let Hx;
-             Hx = this.parent ? hx.n.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Hx.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
-             const Ox = this.qL().collisionCoordinator;
-             this._collider || (this._collider = Ox.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
-             let rx = xx;
-             this.applyGravity && (rx = xx.add(this.qL().gravity)), Ox.getNewPosition(this._oldPosition, rx, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
+       }
+       resetDrawCache(ee) {
+         if (this.meshes)
+           for (const Me of this.meshes) Me.resetDrawCache(ee)
+       }
+       _renderWithFrameGraph() {
+         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.activeCamera = null, this.activeCameras = null, ee)
+           for (const Pe of this.cameras)
+             if (Pe.update(), 0 !== Pe.cameraRigMode)
+               for (let ee = 0; ee < Pe._rigCameras.length; ee++) Pe._rigCameras[ee].update();
+         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
+         try {
+           this._renderWithFrameGraphAfterBeforeRender(Me)
+         } finally {
+ ... (12 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L949-L950` → after: `L9171-L9203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9171-L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L9171-L9203) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L949-L950)

```diff
-           _checkInputs() {
-             this._localDirection || (this._localDirection = hx.n.Zero(), this._transformedDirection = hx.n.Zero()), this.inputs.checkInputs(), super._checkInputs()
+           Be.f.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+         }
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let Pe = 0, Be = this._beforeClearStage; Pe < Be.length; Pe++) {
+           Be[Pe].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const Me = this.getActiveMeshCandidates(),
+             Pe = Me.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let ee = 0; ee < Pe; ee++) {
+                 const Pe = Me.data[ee];
+                 Pe._internalAbstractMeshDataInfo._wasActiveLastFrame && Pe.computeWorldMatrix()
+               }
+ ... (17 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L952-L953` → after: `L9205-L9254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9205-L9254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L9205-L9254) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L952-L953)

```diff
-           set needMoveForGravity(xx) {
-             this._needMoveForGravity = xx
+         }
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(ee, Me) {
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, ee._shouldRender()) {
+           if (this._renderId++, this.activeCamera = Me, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), ee.render(Pe, Be)
+         }
+         this._intermediateRendering = !1
+       }
+       render() {
+         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.mG) return;
+ ... (34 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L955-L956` → after: `L9256-L9258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9256-L9258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L9256-L9258) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L955-L956)

```diff
-           get needMoveForGravity() {
-             return this._needMoveForGravity
+           this._engine.currentRenderPassId = ee?.renderPassId ?? 0, this.activeCamera = ee, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
+           for (let Me = 0, Pe = this._beforeClearStage; Me < Pe.length; Me++) {
+             Pe[Me].action()
```

#### 68. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L958-L959` → after: `L9260-L9262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9260-L9262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L9260-L9262) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L958-L959)

```diff
-           _decideIfNeedsToMove() {
-             return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
+           this._clearFrameBuffer(this.activeCamera);
+           for (let Me = 0, Pe = this._gatherRenderTargetsStage; Me < Pe.length; Me++) {
+             Pe[Me].action(this._renderTargets)
```

#### 69. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L961-L962` → after: `L9264-L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9264-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L9264-L9268) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L961-L962)

```diff
-           _updatePosition() {
-             this.checkCollisions && this.qL().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let Me = 0; Me < this.activeCameras.length; Me++) this._processSubCameras(this.activeCameras[Me], Me > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
```

#### 70. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L964-L965` → after: `L9270-L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9270-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L9270-L9278) · [Before (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L964-L965)

```diff
-           dispose() {
-             this.inputs.clear(), super.dispose()
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+         for (let Pe = 0, Be = this._afterRenderStage; Pe < Be.length; Pe++) {
+           Be[Pe].action()
+         }
+         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
+           for (let ee = 0; ee < this._toBeDisposed.length; ee++) {
+             const Me = this._toBeDisposed[ee];
+             Me && Me.dispose()
```

#### 71. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L967-L968` → after: `L9280-L9322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9280-L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L9280-L9322) · [Before (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L967-L968)

```diff
-           getClassName() {
-             return "FreeCamera"
+           this._toBeDisposed.length = 0
+         }
+         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
+       }
+       freezeMaterials() {
+         for (let ee = 0; ee < this.materials.length; ee++) this.materials[ee].freeze()
+       }
+       unfreezeMaterials() {
+         for (let ee = 0; ee < this.materials.length; ee++) this.materials[ee].unfreeze()
+       }
+       dispose() {
+         if (this.mG) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const ee of this._activeAnimatables) ee.onAnimationEndObservable.clear(), ee.onAnimationEnd = null;
+           this.stopAllAnimations()
+         }
+ ... (27 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L970-L1033` → after: `L9324-L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R9324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L9324-L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/300.js#L9324-L9692) · [Before (L970-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/300.js#L970-L1033)

```diff
-         }, (() => {
-           const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Dx[Symbol.metadata] ?? null) : void 0;
-           Hx = [(0, Kx.J)()], Ox = [(0, Kx.J)()], Jx = [(0, Kx.L)()], tx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
-             kind: "field",
-             name: "ellipsoid",
-             static: !1,
-             private: !1,
-             access: {
-               has: xx => "ellipsoid" in xx,
-               get: xx => xx.ellipsoid,
-               set: (xx, Hx) => {
-                 xx.ellipsoid = Hx
-               }
-             },
-             metadata: hx
-           }, ox, ix), (0, rx.h)(null, null, Ox, {
- ... (48 more removed lines; see GitHub link above)
+         }
+         Be = this._engine._virtualScenes.indexOf(this), Be > -1 && this._engine._virtualScenes.splice(Be, 1), this._engine.wipeCaches(!0), this.zW.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
+       }
+       _disposeList(ee, Me) {
+         const Pe = ee.slice(0);
+         Me = Me ?? (ee => ee.dispose());
+         for (const Be of Pe) Me(Be);
+         ee.length = 0
+       }
+       get mG() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let ee = 0; ee < this.meshes.length; ee++) {
+           const Me = this.meshes[ee].geometry;
+           Me && Me.clearCachedData()
+ ... (353 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/301.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/301.js#L2)

```diff
- export const ids = [301];
+ export const ids = [301, 687];
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/301.js#L4)

```diff
-   43013: (xx, Hx, Ox) => {
+   42872: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/301.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/301.js#L6)

```diff
-       e: () => ix
+       d: () => Be
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L490-L491` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/301.js#L9-L16) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/301.js#L490-L491)

```diff
-       constructor() {
-         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new cx.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersRepository : Be.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersStore : Be.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.IncludesShadersStore : Be.IncludesShadersStoreWGSL
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L494-L880` → after: `L19-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L19-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/301.js#L19-L32) · [Before (L494-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/301.js#L494-L880)

```diff
-     let ox = (() => {
-       var xx;
-       let Hx, Ox, ox, ix, Xx, Ix = [],
-         jx = [],
-         Nx = [],
-         Ax = [],
-         fx = [],
-         Tx = [],
-         ax = [],
-         Px = [],
-         zx = [],
-         Wx = [];
-       return xx = class {
-         static AddNodeConstructor(xx, Hx) {
-           this._NodeConstructors[xx] = Hx
-         }
- ... (371 more removed lines; see GitHub link above)
+     Be.ShadersRepository = "src/Shaders/", Be.ShadersStore = {}, Be.IncludesShadersStore = {}, Be.ShadersRepositoryWGSL = "src/ShadersWGSL/", Be.ShadersStoreWGSL = {}, Be.IncludesShadersStoreWGSL = {}
+   },
+   66012: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       postprocessVertexShader: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "postprocessVertexShader",
+       Ee = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     Be.d.ShadersStore[fe] || (Be.d.ShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L4)

```diff
-   43685: (xx, Hx, Ox) => {
+   43080: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L6)

```diff
-       d: () => Rx
+       d: () => ke,
+       f: () => Ke,
+       j: () => Fe,
+       k: () => ie,
+       l: () => ge,
+       o: () => Qe,
+       r: () => Ue
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8-L20` → after: `L14-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L14-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L14-L44) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L8-L20)

```diff
-     var rx = Ox(42735),
-       Kx = Ox(42738),
-       hx = Ox(39463),
-       cx = Ox(39428),
-       Jx = Ox(39472),
-       tx = Ox(42989),
-       Sx = Ox(43156),
-       Dx = Ox(42946),
-       ox = Ox(42624),
-       ix = Ox(39437);
-     class Xx {
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
+     var Be = Pe(41287),
+       fe = Pe(43083);
+ 
+     function Ee(ee, Me, Pe, Be) {
+       switch (Me) {
+         case 5120: {
+           let Me = ee.getInt8(Pe);
+           return Be && (Me = Math.max(Me / 127, -1)), Me
+         }
+         case 5121: {
+           let Me = ee.getUint8(Pe);
+           return Be && (Me /= 255), Me
+         }
+         case 5122: {
+           let Me = ee.getInt16(Pe, !0);
+           return Be && (Me = Math.max(Me / 32767, -1)), Me
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L22-L23` → after: `L46-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L46-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L46-L75) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L22-L23)

```diff
-       get name() {
-         return "AutoRotation"
+     }
+ 
+     function Ne(ee, Me, Pe, Be, Ee) {
+       switch (Me) {
+         case 5120:
+           Be && (Ee = Math.round(127 * Ee)), ee.setInt8(Pe, Ee);
+           break;
+         case 5121:
+           Be && (Ee = Math.round(255 * Ee)), ee.setUint8(Pe, Ee);
+           break;
+         case 5122:
+           Be && (Ee = Math.round(32767 * Ee)), ee.setInt16(Pe, Ee, !0);
+           break;
+         case 5123:
+           Be && (Ee = Math.round(65535 * Ee)), ee.setUint16(Pe, Ee, !0);
+           break;
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L25-L26` → after: `L77-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L77-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L77-L93) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L25-L26)

```diff
-       set zoomStopsAnimation(xx) {
-         this._zoomStopsAnimation = xx
+     }
+ 
+     function Qe(ee) {
+       switch (ee) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L28-L29` → after: `L95-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L95-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L95-L117) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L28-L29)

```diff
-       get zoomStopsAnimation() {
-         return this._zoomStopsAnimation
+     }
+ 
+     function Fe(ee, Me, Pe, Be, fe, Fe, ge, Ue) {
+       const Ke = new Array(Be),
+         ke = new Array(Be);
+       if (ee instanceof Array) {
+         let fe = Me / 4;
+         const Ee = Pe / 4;
+         for (let Me = 0; Me < Fe; Me += Be) {
+           for (let Me = 0; Me < Be; Me++) Ke[Me] = ke[Me] = ee[fe + Me];
+           Ue(ke, Me);
+           for (let Me = 0; Me < Be; Me++) Ke[Me] !== ke[Me] && (ee[fe + Me] = ke[Me]);
+           fe += Ee
+         }
+       } else {
+         const ie = ArrayBuffer.isView(ee) ? new DataView(ee.buffer, ee.byteOffset, ee.byteLength) : new DataView(ee),
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L31-L32` → after: `L119-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L119-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L119-L139) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L31-L32)

```diff
-       set idleRotationSpeed(xx) {
-         this._idleRotationSpeed = xx
+     }
+ 
+     function ge(ee, Me, Pe, fe, Ee, Ne, ge, Ue) {
+       const Ke = Me * Qe(Pe),
+         ke = ge * Me;
+       if (5126 !== Pe || Ee !== Ke) {
+         const Be = new Float32Array(ke);
+         return Fe(ee, fe, Ee, Me, Pe, ke, Ne, ((ee, Pe) => {
+           for (let fe = 0; fe < Me; fe++) Be[Pe + fe] = ee[fe]
+         })), Be
+       }
+       if (!(ee instanceof Array || ee instanceof Float32Array) || 0 !== fe || ee.length !== ke) {
+         if (ee instanceof Array) {
+           const Me = fe / 4;
+           return ee.slice(Me, Me + ke)
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L34-L35` → after: `L141-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L141-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L141-L274) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L34-L35)

```diff
-       get idleRotationSpeed() {
-         return this._idleRotationSpeed
+       return Ue ? ee.slice() : ee
+     }
+ 
+     function Ue(ee, Me, Pe, fe, Ee, Ne, ge) {
+       const Ue = Qe(Pe),
+         Ke = function(ee) {
+           switch (ee) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+ ... (118 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L37-L38` → after: `L276-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L276-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L276-L311) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L37-L38)

```diff
-       set idleRotationWaitTime(xx) {
-         this._idleRotationWaitTime = xx
+     }
+     class fe {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(ee) {
+         this._lines.length = 0;
+         for (const Me of ee) {
+           if (!Me || "\r" === Me) continue;
+           if ("#" === Me[0]) {
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L40-L41` → after: `L313-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L313-L320) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L40-L41)

```diff
-       get idleRotationWaitTime() {
-         return this._idleRotationWaitTime
+     }
+     class Ee extends Be {
+       process(ee, Me, Pe) {
+         for (let Be = 0; Be < this.children.length; Be++) {
+           const fe = this.children[Be];
+           if (fe.isValid(ee)) return fe.process(ee, Me, Pe)
+         }
+         return ""
```

#### 11. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L43-L44` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L322-L325) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L43-L44)

```diff
-       set idleRotationSpinupTime(xx) {
-         this._idleRotationSpinupTime = xx
+     }
+     class Ne extends Be {
+       isValid(ee) {
+         return this.testExpression.isTrue(ee)
```

#### 12. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L46-L47` → after: `L327-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L327-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L327-L375) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L46-L47)

```diff
-       get idleRotationSpinupTime() {
-         return this._idleRotationSpinupTime
+     }
+     class Qe {
+       isTrue(ee) {
+         return !0
+       }
+       static postfixToInfix(ee) {
+         const Me = [];
+         for (const Pe of ee)
+           if (void 0 === Qe._OperatorPriority[Pe]) Me.push(Pe);
+           else {
+             const ee = Me[Me.length - 1],
+               Be = Me[Me.length - 2];
+             Me.length -= 2, Me.push(`(${Be}${Pe}${ee})`)
+           } return Me[Me.length - 1]
+       }
+       static infixToPostfix(ee) {
+ ... (33 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L49-L50` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L377-L379) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L49-L50)

```diff
-       get rotationInProgress() {
-         return Math.abs(this._cameraRotationSpeed) > 0
+       static ClearCache() {
+         const ee = Array.from(Qe._InfixToPostfixCache.entries()).sort(((ee, Me) => ee[1].accessTime - Me[1].accessTime));
+         for (let Me = 0; Me < Qe.InfixToPostfixCacheCleanupSize; Me++) Qe._InfixToPostfixCache.delete(ee[Me][0])
```

#### 14. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L52-L53` → after: `L381-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L381-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L381-L391) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L52-L53)

```diff
-       get attachedNode() {
-         return this._attachedCamera
+     }
+     Qe.InfixToPostfixCacheLimitSize = 5e4, Qe.InfixToPostfixCacheCleanupSize = 25e3, Qe._InfixToPostfixCache = new Map, Qe._OperatorPriority = {
+       ")": 0,
+       "(": 1,
+       "||": 2,
+       "&&": 3
+     }, Qe._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
+     class Fe extends Qe {
+       constructor(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         super(), this.define = ee, this.not = Me
```

#### 15. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L55-L69` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L393-L395) · [Before (L55-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L55-L69)

```diff
-       init() {}
-       attach(xx) {
-         this._attachedCamera = xx;
-         const Hx = this._attachedCamera.qL();
-         this._onPrePointerObservableObserver = Hx.onPrePointerObservable.add((xx => {
-           xx.type !== Dx.d.POINTERDOWN ? xx.type === Dx.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
-         })), this._onAfterCheckInputsObserver = xx.onAfterCheckInputsObservable.add((() => {
-           if (this._reachTargetAlpha()) return;
-           const xx = ox.e.Now;
-           let Hx = 0;
-           null != this._lastFrameTime && (Hx = xx - this._lastFrameTime), this._lastFrameTime = xx, this._applyUserInteraction();
-           const Ox = xx - this._lastInteractionTime - this._idleRotationWaitTime,
-             rx = Math.max(Math.min(Ox / this._idleRotationSpinupTime, 1), 0);
-           this._cameraRotationSpeed = this._idleRotationSpeed * rx, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Hx / 1e3))
-         }))
+       isTrue(ee) {
+         let Me = void 0 !== ee[this.define];
+         return this.not && (Me = !Me), Me
```

#### 16. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L71-L74` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L397-L400) · [Before (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L71-L74)

```diff
-       detach() {
-         if (!this._attachedCamera) return;
-         const xx = this._attachedCamera.qL();
-         this._onPrePointerObservableObserver && xx.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
+     }
+     class ge extends Qe {
+       isTrue(ee) {
+         return this.leftOperand.isTrue(ee) || this.rightOperand.isTrue(ee)
```

#### 17. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L76-L77` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L402-L405) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L76-L77)

```diff
-       resetLastInteractionTime(xx) {
-         this._lastInteractionTime = xx ?? ox.e.Now
+     }
+     class Ue extends Qe {
+       isTrue(ee) {
+         return this.leftOperand.isTrue(ee) && this.rightOperand.isTrue(ee)
```

#### 18. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L79-L80` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L407-L410) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L79-L80)

```diff
-       _reachTargetAlpha() {
-         return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < ix.c
+     }
+     class Ke extends Qe {
+       constructor(ee, Me, Pe) {
+         super(), this.define = ee, this.operand = Me, this.testValue = Pe
```

#### 19. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L82-L83` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L412-L413) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L82-L83)

```diff
-       _userIsZooming() {
-         return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
+       toString() {
+         return `${this.define} ${this.operand} ${this.testValue}`
```

#### 20. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L85-L86` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L415) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L85-L86)

```diff
-       _shouldAnimationStopForInteraction() {
-         if (!this._attachedCamera) return !1;
+       isTrue(ee) {
```

#### 21. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L88-L94` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L417-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L417-L439) · [Before (L88-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L88-L94)

```diff
-         return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (xx = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? xx : this._userIsZooming()
-       }
-       _applyUserInteraction() {
-         this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = ox.e.Now)
-       }
-       _userIsMoving() {
-         return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPannin … [truncated]
+         const Pe = parseInt(void 0 != ee[this.define] ? ee[this.define] : this.define),
+           Be = parseInt(void 0 != ee[this.testValue] ? ee[this.testValue] : this.testValue);
+         if (isNaN(Pe) || isNaN(Be)) return !1;
+         switch (this.operand) {
+           case ">":
+             Me = Pe > Be;
+             break;
+           case "<":
+             Me = Pe < Be;
+             break;
+           case "<=":
+             Me = Pe <= Be;
+             break;
+           case ">=":
+             Me = Pe >= Be;
+             break;
+ ... (7 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L97-L100` → after: `L442-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L442-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L442-L485) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L97-L100)

```diff
-     Ox(43690);
-     class Ix {
-       constructor() {
-         this._easingMode = Ix.EASINGMODE_EASEIN
+     var ke = Pe(42895),
+       ie = Pe(42889);
+     const de = /defined\s*?\((.+?)\)/g,
+       me = /defined\s*?\[(.+?)\]/g,
+       Oe = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       Re = /__decl__/,
+       ue = /light\{X\}.(\w*)/g,
+       Ze = /\{X\}/g,
+       Se = [],
+       re = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+ 
+     function Ie(ee) {
+       ee.processor && ee.processor.initializeShaders && ee.processor.initializeShaders(ee.processingContext)
+     }
+ 
+     function De(ee, Me, Pe, Be) {
+ ... (28 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L102-L104` → after: `L487-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L487-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L487-L537) · [Before (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L102-L104)

```diff
-       setEasingMode(xx) {
-         const Hx = Math.min(Math.max(xx, 0), 2);
-         this._easingMode = Hx
+     }
+ 
+     function ve(ee) {
+       const Me = /defined\((.+)\)/.exec(ee);
+       if (Me && Me.length) return new Fe(Me[1].trim(), "!" === ee[0]);
+       const Pe = ["==", "!=", ">=", "<=", "<", ">"];
+       let Be = "",
+         fe = 0;
+       for (Be of Pe)
+         if (fe = ee.indexOf(Be), fe > -1) break;
+       if (-1 === fe) return new Fe(ee);
+       const Ee = ee.substring(0, fe).trim(),
+         Ne = ee.substring(fe + Be.length).trim();
+       return new Ke(Ee, Be, Ne)
+     }
+ 
+ ... (35 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L106-L107` → after: `L539-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L539-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L539-L582) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L106-L107)

```diff
-       getEasingMode() {
-         return this._easingMode
+     }
+ 
+     function ae(ee, Me, Pe) {
+       for (; ee.canRead;) {
+         ee.lineIndex++;
+         const fe = ee.currentLine;
+         if (fe.indexOf("#") >= 0) {
+           const Be = re.exec(fe);
+           if (Be && Be.length) {
+             switch (Be[0]) {
+               case "#ifdef": {
+                 const Be = new Ee;
+                 Me.children.push(Be);
+                 const Ne = ne(fe, 6);
+                 Be.children.push(Ne), Ae(ee, Be, Ne, Pe);
+                 break
+ ... (28 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L109-L110` → after: `L584-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L584-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L584-L598) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L109-L110)

```diff
-       easeInCore(xx) {
-         throw new Error("You must implement this method")
+       return !1
+     }
+ 
+     function oe(ee, Me, Pe, Ee) {
+       const Ne = new Be,
+         Qe = new fe;
+       return Qe.lineIndex = -1, Qe.lines = ee.split("\n"), ae(Qe, Ne, Ee), Ne.process(Me, Pe, Ee)
+     }
+ 
+     function we(ee, Me) {
+       const Pe = ee.defines,
+         Be = {};
+       for (const fe of Pe) {
+         const ee = fe.replace("#define", "").replace(";", "").trim().split(" ");
+         Be[ee[0]] = ee.length > 1 ? ee[1] : ""
```

#### 26. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L112-L117` → after: `L600-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L600-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L600-L642) · [Before (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L112-L117)

```diff
-       ease(xx) {
-         switch (this._easingMode) {
-           case Ix.EASINGMODE_EASEIN:
-             return this.easeInCore(xx);
-           case Ix.EASINGMODE_EASEOUT:
-             return 1 - this.easeInCore(1 - xx)
+       return 0 === ee.processor?.shaderLanguage && (Be.GL_ES = "true"), Be.__VERSION__ = ee.version, Be[ee.platformName] = "true", (0, ie.g)(Be, Me?.isNDCHalfZRange, Me?.XEe, Me?.useExactSrgbConversions), Be
+     }
+ 
+     function Je(ee, Me, Pe) {
+       let Be;
+       for (Se.length = 0; null !== (Be = Oe.exec(ee));) Se.push(Be);
+       let fe = [ee],
+         Ee = !1;
+       for (const Qe of Se) {
+         let ee = Qe[1];
+         if (-1 !== ee.indexOf("__decl__") && (ee = ee.replace(Re, ""), Me.supportsUniformBuffers && (ee = ee.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), ee += "Declaration"), !Me.includesShadersStore[ee]) {
+           const Be = Me.shadersRepository + "ShadersInclude/" + ee + ".fx";
+           return void Xe.loadFile(Be, (Be => {
+             Me.includesShadersStore[ee] = Be, Je(fe.join(""), Me, Pe)
+           }))
+         } {
+ ... (27 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L122-L143` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L649-L651) · [Before (L122-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L122-L143)

```diff
-     Ix.EASINGMODE_EASEIN = 0, Ix.EASINGMODE_EASEOUT = 1, Ix.EASINGMODE_EASEINOUT = 2;
-     var jx = Ox(43694);
-     class Nx {
-       constructor() {
-         this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
-       }
-       get name() {
-         return "Bouncing"
-       }
-       get autoTransitionRange() {
-         return this._autoTransitionRange
-       }
-       set autoTransitionRange(xx) {
-         if (this._autoTransitionRange === xx) return;
-         this._autoTransitionRange = xx;
-         const Hx = this._attachedCamera;
- ... (6 more removed lines; see GitHub link above)
+     const Xe = {
+       loadFile: (ee, Me, Pe, Be, fe, Ee) => {
+         throw (0, ke.j)("FileTools")
```

#### 28. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L145-L146` → after: `L653-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L653-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L653-L680) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L145-L146)

```diff
-       get attachedNode() {
-         return this._attachedCamera
+     }
+   },
+   42889: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => fe,
+       f: () => Ee,
+       g: () => Qe,
+       h: () => Ne,
+       i: () => Fe
+     });
+     var Be = Pe(42895);
+     const fe = {};
+ 
+     function Ee(ee, Me) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Me ? Me + "\n" : "") + ee
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L148-L152` → after: `L682-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L682-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L682-L724) · [Before (L148-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L148-L152)

```diff
-       init() {}
-       attach(xx) {
-         this._attachedCamera = xx, this._onAfterCheckInputsObserver = xx.onAfterCheckInputsObservable.add((() => {
-           this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTra … [truncated]
-         }))
+     }
+ 
+     function Fe(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Be = arguments.length > 3 ? arguments[3] : void 0;
+       switch (ee) {
+         case 3: {
+           const ee = new Int8Array(Me);
+           return Be && ee.set(new Int8Array(Be)), ee
+         }
+         case 0: {
+           const ee = new Uint8Array(Me);
+           return Be && ee.set(new Uint8Array(Be)), ee
+         }
+         case 4: {
+           const ee = "number" !== typeof Me ? new Int16Array(Me) : new Int16Array(Pe ? Me / 2 : Me);
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L154-L155` → after: `L726-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L726-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L726-L773) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L154-L155)

```diff
-       detach() {
-         this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChange … [truncated]
+       const fe = new Uint8Array(Me);
+       return Be && fe.set(new Uint8Array(Be)), fe
+     }
+   },
+   42895: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => ge,
+       f: () => Ue,
+       g: () => Fe,
+       j: () => fe
+     });
+     const Be = {};
+ 
+     function fe(ee) {
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Be[ee]) return Be[ee] = !0, `${ee} needs to be imported before as it contains a side-effect required by your code.`
+     }
+ ... (32 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L157-L158` → after: `L775-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L775-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L775-L822) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L157-L158)

```diff
-       _isRadiusAtLimit(xx) {
-         return !!this._attachedCamera && (this._attachedCamera.radius === xx && !this._radiusIsAnimating)
+     }
+   },
+   42879: (ee, Me, Pe) => {
+     function Be() {
+       return "undefined" !== typeof window
+     }
+ 
+     function fe() {
+       return "undefined" !== typeof navigator
+     }
+ 
+     function Ee() {
+       return "undefined" !== typeof document
+     }
+ 
+     function Ne(ee) {
+ ... (32 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L160-L164` → after: `L824-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L824-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L824-L855) · [Before (L160-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L160-L164)

```diff
-       _applyBoundRadiusAnimation(xx) {
-         if (!this._attachedCamera) return;
-         this._radiusBounceTransition || (Nx.EasingFunction.setEasingMode(Nx.EasingMode), this._radiusBounceTransition = jx.e.CreateAnimation("radius", jx.e.ANIMATIONTYPE_FLOAT, 60, Nx.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attach … [truncated]
-         const Hx = jx.e.TransitionTo("radius", this._attachedCamera.radius + xx, this._attachedCamera, this._attachedCamera.qL(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
-         Hx && this._animatables.push(Hx)
+     }
+   },
+   43056: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => we,
+       g: () => Ze,
+       i: () => ne,
+       j: () => ae,
+       m: () => be,
+       n: () => Ie,
+       p: () => De,
+       r: () => Ve,
+       u: () => ve,
+       x: () => Se
+     });
+     var Be = Pe(43062),
+ ... (16 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L166-L167` → after: `L857-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L857-L860) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L166-L167)

```diff
-       _clearAnimationLocks() {
-         this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
+     }
+     class Re extends Qe.j {
+       constructor(ee, Me) {
+         super(ee, Qe.h.RequestFileError), this.request = Me, this.name = "RequestFileError", Qe.d._setPrototypeOf(this, Re.prototype)
```

#### 34. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L169-L170` → after: `L862-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L862-L865) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L169-L170)

```diff
-       stopAllAnimations() {
-         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
+     }
+     class ue extends Qe.j {
+       constructor(ee, Me) {
+         super(ee, Qe.h.ReadFileError), this.file = Me, this.name = "ReadFileError", Qe.d._setPrototypeOf(this, ue.prototype)
```

#### 35. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L173-L176` → after: `L868-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L868-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L868-L1337) · [Before (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L173-L176)

```diff
-     Nx.EasingFunction = new class extends Ix {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         super(), this.amplitude = xx
+     const Ze = {
+         DefaultRetryStrategy: class {
+           static ExponentialBackoff() {
+             let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
+               Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
+             return (Pe, Be, fe) => 0 !== Be.status || fe >= ee || -1 !== Pe.indexOf("file:") ? -1 : Math.pow(2, fe) * Me
+           }
+         }.ExponentialBackoff(),
+         BaseUrl: "",
+         CorsBehavior: "anonymous",
+         PreprocessUrl: ee => ee,
+         ScriptBaseUrl: "",
+         ScriptPreprocessUrl: ee => ee,
+         CleanUrl: ee => ee = ee.replace(/#/gm, "%23")
+       },
+       Se = (ee, Me) => {
+ ... (454 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L178-L180` → after: `L1339-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1339-L1345) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L178-L180)

```diff
-       easeInCore(xx) {
-         const Hx = Math.max(0, this.amplitude);
-         return Math.pow(xx, 3) - xx * Hx * Math.sin(3.141592653589793 * xx)
+     }
+ 
+     function Ee(ee, Me, Pe) {
+       try {
+         if (ee()) return Me(), !0
+       } catch (Be) {
+         return Pe?.(Be), !0
```

#### 37. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L182` → after: `L1347-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1347-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1347-L1363) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L182)

```diff
-     }(.3), Nx.EasingMode = Ix.EASINGMODE_EASEOUT;
+       return !1
+     }
+     const Ne = function(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
+         fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
+         Ne = arguments.length > 6 ? arguments[6] : void 0;
+       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Ee(ee, Me, Pe)) return null;
+       const Qe = setInterval((() => {
+         Ee(ee, Me, Pe) ? clearInterval(Qe) : (fe -= Be, fe < 0 && (clearInterval(Qe), Pe?.(new Error("Operation timed out after maximum retries. " + (Ne || "")), !0)))
+       }), Be);
+       return () => clearInterval(Qe)
+     }
+   },
+   43062: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Be
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L185-L194` → after: `L1366-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1366-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1366-L1402) · [Before (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L185-L194)

```diff
-         this.onTargetFramingAnimationEndObservable = new hx.c, this._mode = Ax.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1,  … [truncated]
-       }
-       get name() {
-         return "Framing"
-       }
-       set mode(xx) {
-         this._mode = xx
-       }
-       get mode() {
-         return this._mode
+         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
+       }
+       static get IsCustomRequestAvailable() {
+         return Object.keys(Be.CustomRequestHeaders).length > 0 || Be.CustomRequestModifiers.length > 0
+       }
+       static _CleanUrl(ee) {
+         return ee = (ee = ee.replace("file:http:", "http:")).replace("file:https:", "https:")
+       }
+       static _ShouldSkipRequestModifications(ee) {
+         return Be.SkipRequestModificationForBabylonCDN && (ee.includes("preview.babylonjs.com") || ee.includes("cdn.babylonjs.com"))
+       }
+       static _CollectCustomizations(ee) {
+         const Me = {
+           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
+         };
+         if (Be._ShouldSkipRequestModifications(ee)) return {
+ ... (21 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L196-L197` → after: `L1404-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1404-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1404-L1440) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L196-L197)

```diff
-       set radiusScale(xx) {
-         this._radiusScale = xx
+       static async FetchAsync(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Pe = Me.method ?? "GET";
+         if ("undefined" !== typeof fetch) {
+           const {
+             url: fe,
+             headers: Ee
+           } = Be._CollectCustomizations(Be._CleanUrl(ee), Me.headers ?? {});
+           return await fetch(fe, {
+             method: Pe,
+             headers: Ee,
+             body: Me.body ?? void 0
+           })
+         }
+         return await new Promise(((fe, Ee) => {
+           const Ne = new Be;
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L199-L200` → after: `L1442-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1442-L1443) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L199-L200)

```diff
-       get radiusScale() {
-         return this._radiusScale
+       get requestURL() {
+         return this._requestURL
```

#### 41. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L202-L203` → after: `L1445-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1445-L1446) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L202-L203)

```diff
-       set positionScale(xx) {
-         this._positionScale = xx
+       get onprogress() {
+         return this._xhr.onprogress
```

#### 42. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L205-L206` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1448-L1449) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L205-L206)

```diff
-       get positionScale() {
-         return this._positionScale
+       set onprogress(ee) {
+         this._xhr.onprogress = ee
```

#### 43. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L208-L209` → after: `L1451-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1451-L1452) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L208-L209)

```diff
-       set defaultElevation(xx) {
-         this._defaultElevation = xx
+       get readyState() {
+         return this._xhr.readyState
```

#### 44. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L211-L212` → after: `L1454-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1454-L1455) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L211-L212)

```diff
-       get defaultElevation() {
-         return this._defaultElevation
+       get status() {
+         return this._xhr.status
```

#### 45. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L214-L215` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1457-L1458) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L214-L215)

```diff
-       set elevationReturnTime(xx) {
-         this._elevationReturnTime = xx
+       get statusText() {
+         return this._xhr.statusText
```

#### 46. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L217-L218` → after: `L1460-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1460-L1461) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L217-L218)

```diff
-       get elevationReturnTime() {
-         return this._elevationReturnTime
+       get response() {
+         return this._xhr.response
```

#### 47. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L220-L221` → after: `L1463-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1463-L1464) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L220-L221)

```diff
-       set elevationReturnWaitTime(xx) {
-         this._elevationReturnWaitTime = xx
+       get responseURL() {
+         return this._xhr.responseURL
```

#### 48. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L223-L224` → after: `L1466-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1466-L1467) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L223-L224)

```diff
-       get elevationReturnWaitTime() {
-         return this._elevationReturnWaitTime
+       get responseText() {
+         return this._xhr.responseText
```

#### 49. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L226-L227` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1469-L1470) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L226-L227)

```diff
-       set zoomStopsAnimation(xx) {
-         this._zoomStopsAnimation = xx
+       get responseType() {
+         return this._xhr.responseType
```

#### 50. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L229-L230` → after: `L1472-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1472-L1473) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L229-L230)

```diff
-       get zoomStopsAnimation() {
-         return this._zoomStopsAnimation
+       set responseType(ee) {
+         this._xhr.responseType = ee
```

#### 51. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L232-L233` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1475-L1476) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L232-L233)

```diff
-       set framingTime(xx) {
-         this._framingTime = xx
+       get timeout() {
+         return this._xhr.timeout
```

#### 52. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L235-L236` → after: `L1478-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1478-L1479) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L235-L236)

```diff
-       get framingTime() {
-         return this._framingTime
+       set timeout(ee) {
+         this._xhr.timeout = ee
```

#### 53. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L238-L239` → after: `L1481-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1481-L1482) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L238-L239)

```diff
-       get attachedNode() {
-         return this._attachedCamera
+       addEventListener(ee, Me, Pe) {
+         this._xhr.addEventListener(ee, Me, Pe)
```

#### 54. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L241-L253` → after: `L1484-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1484-L1485) · [Before (L241-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L241-L253)

```diff
-       init() {}
-       attach(xx) {
-         this._attachedCamera = xx;
-         const Hx = this._attachedCamera.qL();
-         Ax.EasingFunction.setEasingMode(Ax.EasingMode), this._onPrePointerObservableObserver = Hx.onPrePointerObservable.add((xx => {
-           xx.type !== Dx.d.POINTERDOWN ? xx.type === Dx.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
-         })), this._onMeshTargetChangedObserver = xx.onMeshTargetChangedObservable.add((xx => {
-           xx && xx.Kw && this.zoomOnMesh(xx, void 0, (() => {
-             this.onTargetFramingAnimationEndObservable.notifyObservers()
-           }))
-         })), this._onAfterCheckInputsObserver = xx.onAfterCheckInputsObservable.add((() => {
-           this._applyUserInteraction(), this._maintainCameraAboveGround()
-         }))
+       removeEventListener(ee, Me, Pe) {
+         this._xhr.removeEventListener(ee, Me, Pe)
```

#### 55. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L255-L331` → after: `L1487-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1487-L1488) · [Before (L255-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L255-L331)

```diff
-       detach() {
-         if (!this._attachedCamera) return;
-         const xx = this._attachedCamera.qL();
-         this._onPrePointerObservableObserver && xx.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserve … [truncated]
-       }
-       zoomOnMesh(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         xx.computeWorldMatrix(!0);
-         const rx = xx.Kw().boundingBox;
-         this.zoomOnBoundingInfo(rx.minimumWorld, rx.maximumWorld, Hx, Ox)
-       }
-       zoomOnMeshHierarchy(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         xx.computeWorldMatrix(!0);
- ... (61 more removed lines; see GitHub link above)
+       abort() {
+         this._xhr.abort()
```

#### 56. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L333-L334` → after: `L1490-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1490-L1491) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L333-L334)

```diff
-       _clearAnimationLocks() {
-         this._betaIsAnimating = !1
+       send(ee) {
+         this._xhr.send(ee)
```
