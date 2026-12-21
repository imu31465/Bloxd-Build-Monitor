# Changed — Bundle Modifications Report (Part 004 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `4 / 73` (**307** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16346-L16374` → after: `L364-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L364-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L364-L397) · [Before (L16346-L16374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16346-L16374)

```diff
-         required: ["path"]
-       },
-       annotations: Tk,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_world_code",
-       title: "Look at World Code",
-       description: "For a code block: shows every World Code file, so the answer can change World Code itself",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: Tk,
- ... (13 more removed lines; see GitHub link above)
+         volume: function() {
+           var EE, mE, XE, uE = this,
+             OE = arguments;
+           if (0 === OE.length) return uE._volume;
+           if (1 === OE.length || 2 === OE.length && "undefined" === typeof OE[1] ? uE._getSoundIds().indexOf(OE[0]) >= 0 ? mE = parseInt(OE[0], 10) : EE = parseFloat(OE[0]) : OE.length >= 2 && (EE = parseFloat(OE[0]), mE = parseInt(OE[1], 10)), !("undefined" !== typeof EE && EE > … [truncated]
+           if ("loaded" !== uE._state || uE._playLock) return uE._queue.push({
+             event: "volume",
+             action: function() {
+               uE.volume.apply(uE, OE)
+             }
+           }), uE;
+           "undefined" === typeof mE && (uE._volume = EE), mE = uE._getSoundIds(mE);
+           for (var lE = 0; lE < mE.length; lE++)(XE = uE._soundById(mE[lE])) && (XE._volume = EE, OE[2] || uE._stopFade(mE[lE]), uE._webAudio && XE._node && !XE._muted ? XE._node.gain.setValueAtTime(EE, pE.ctx.currentTime) : XE._node && !XE._muted && (XE._node.volume = EE * pE.vo … [truncated]
+           return uE
+         },
+         fade: function(EE, mE, XE, uE) {
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16377-L16405` → after: `L401-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L401-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L401-L486) · [Before (L16377-L16405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16377-L16405)

```diff
-         required: []
-       },
-       annotations: Tk,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_game_state",
-       title: "Look at the game",
-       description: "Shows what the creator sees in their world now: where they stand, their health, creative mode, what they hold and their inventory, and the players and mobs near them",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: Tk,
- ... (13 more removed lines; see GitHub link above)
+         _startFadeInterval: function(EE, mE, XE, uE, OE, pE) {
+           var lE = this,
+             UE = mE,
+             DE = XE - mE,
+             qE = Math.abs(DE / .01),
+             CE = Math.max(4, qE > 0 ? uE / qE : uE),
+             IE = Date.now();
+           EE._fadeTo = XE, EE._interval = setInterval((function() {
+             var OE = (Date.now() - IE) / uE;
+             IE = Date.now(), UE += DE * OE, UE = Math.round(100 * UE) / 100, UE = DE < 0 ? Math.max(XE, UE) : Math.min(XE, UE), lE._webAudio ? EE._volume = UE : lE.volume(UE, EE._id, !0), pE && (lE._volume = UE), (XE < mE && UE <= XE || XE > mE && UE >= XE) && (clearInterval(EE._ … [truncated]
+           }), CE)
+         },
+         _stopFade: function(EE) {
+           var mE = this,
+             XE = mE._soundById(EE);
+           return XE && XE._interval && (mE._webAudio && XE._node.gain.cancelScheduledValues(pE.ctx.currentTime), clearInterval(XE._interval), XE._interval = null, mE.volume(XE._fadeTo, EE), XE._fadeTo = null, mE._emit("fade", EE)), mE
+ ... (70 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16408-L16427` → after: `L490-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L490-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L490-L494) · [Before (L16408-L16427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16408-L16427)

```diff
-         required: ["url"]
-       },
-       annotations: Tk,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "get_docs",
-       title: "Read the docs",
-       description: "Lists every api method, callback or client option, a line each, or shows the full docs of one of them: its arguments, what it returns and an example",
-       inputSchema: {
-         type: "object",
-         properties: {
-           list: {
-             type: "string",
-             description: `${Qk}, to list every one of them`
- ... (4 more removed lines; see GitHub link above)
+         playing: function(EE) {
+           var mE = this;
+           if ("number" === typeof EE) {
+             var XE = mE._soundById(EE);
+             return !!XE && !XE.fI
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16430-L16445` → after: `L500-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L500-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L500-L561) · [Before (L16430-L16445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16430-L16445)

```diff
-         required: []
-       },
-       annotations: Tk,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "find_names",
-       title: "Look up block and item names",
-       description: "Finds the exact block, item and mob names that match some words",
-       inputSchema: {
-         type: "object",
-         properties: {
-           words: {
-             type: "string",
-             description: "A few words, e.g. gold sword"
+         duration: function(EE) {
+           var mE = this,
+             XE = mE._duration,
+             uE = mE._soundById(EE);
+           return uE && (XE = mE._sprite[uE._sprite][1] / 1e3), XE
+         },
+         state: function() {
+           return this._state
+         },
+         unload: function() {
+           for (var EE = this, mE = EE._sounds, XE = 0; XE < mE.length; XE++) mE[XE].fI || EE.stop(mE[XE]._id), EE._webAudio || (EE._clearSound(mE[XE]._node), mE[XE]._node.removeEventListener("error", mE[XE]._errorFn, !1), mE[XE]._node.removeEventListener(pE._canPlayEvent, mE[XE]. … [truncated]
+           var uE = pE._howls.indexOf(EE);
+           uE >= 0 && pE._howls.splice(uE, 1);
+           var OE = !0;
+           for (XE = 0; XE < pE._howls.length; XE++)
+             if (pE._howls[XE]._src === EE._src || EE._src.indexOf(pE._howls[XE]._src) >= 0) {
+ ... (46 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16448-L16463` → after: `L565-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L565-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L565-L585) · [Before (L16448-L16463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16448-L16463)

```diff
-         required: ["words"]
-       },
-       annotations: Tk,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
+         _ended: function(EE) {
+           var mE = this,
+             XE = EE._sprite;
+           if (!mE._webAudio && EE._node && !EE._node.paused && !EE._node.ended && EE._node.currentTime < EE._stop) return setTimeout(mE._ended.bind(mE, EE), 100), mE;
+           var uE = !(!EE._loop && !mE._sprite[XE][2]);
+           if (mE._emit("end", EE._id), !mE._webAudio && uE && mE.stop(EE._id, !0).play(EE._id), mE._webAudio && uE) {
+             mE._emit("play", EE._id), EE._seek = EE._start || 0, EE._rateSeek = 0, EE._playStart = pE.ctx.currentTime;
+             var OE = 1e3 * (EE._stop - EE._start) / Math.abs(EE._rate);
+             mE._endTimers[EE._id] = setTimeout(mE._ended.bind(mE, EE), OE)
+           }
+           return mE._webAudio && !uE && (EE.fI = !0, EE._ended = !0, EE._seek = EE._start || 0, EE._rateSeek = 0, mE._clearTimer(EE._id), mE._cleanBuffer(EE._node), pE._autoSuspend()), mE._webAudio || uE || mE.stop(EE._id, !0), mE
+         },
+         _clearTimer: function(EE) {
+           var mE = this;
+           if (mE._endTimers[EE]) {
+             if ("function" !== typeof mE._endTimers[EE]) clearTimeout(mE._endTimers[EE]);
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16466-L16481` → after: `L589-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L589-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L589-L611) · [Before (L16466-L16481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16466-L16481)

```diff
-         required: []
-       },
-       annotations: Tk,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
+         _soundById: function(EE) {
+           for (var mE = this, XE = 0; XE < mE._sounds.length; XE++)
+             if (EE === mE._sounds[XE]._id) return mE._sounds[XE];
+           return null
+         },
+         _inactiveSound: function() {
+           var EE = this;
+           EE._drain();
+           for (var mE = 0; mE < EE._sounds.length; mE++)
+             if (EE._sounds[mE]._ended) return EE._sounds[mE].reset();
+           return new UE(EE)
+         },
+         _drain: function() {
+           var EE = this,
+             mE = EE._pool,
+             XE = 0,
+ ... (7 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16484-L17045` → after: `L614-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L614-L617) · [Before (L16484-L17045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16484-L17045)

```diff
-         required: ["name"]
-       },
-       annotations: Tk,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: Tk,
- ... (546 more removed lines; see GitHub link above)
+         _getSoundIds: function(EE) {
+           if ("undefined" === typeof EE) {
+             for (var mE = [], XE = 0; XE < this._sounds.length; XE++) mE.push(this._sounds[XE]._id);
+             return mE
```

#### 22. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L17047-L17077` → after: `L619-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L619-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L619-L632) · [Before (L17047-L17077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L17047-L17077)

```diff
-           Ak ||= "content_filter" === (null === Ik || void 0 === Ik ? void 0 : Ik.finish_reason), Ck ||= "length" === (null === Ik || void 0 === Ik ? void 0 : Ik.finish_reason), null === (bk = jk.onProgress) || void 0 === bk || bk.call(jk, {
-             model: kk,
-             answer: yk,
-             isCalling: Ek.length > 0
-           })
-         })), (0, Qk.h)(kk, {
-           answer: yk,
-           reasoning: Uk,
-           Wjk: Ak,
-           isCutShort: Ck,
-           nativeCalls: Ek
-         }, jk.callFormat, jk.continueFrom)
-       }))
-     }
-     headers() {
-       return "" === this.key ? {
- ... (15 more removed lines; see GitHub link above)
+           return [EE]
+         },
+         _refreshBuffer: function(EE) {
+           return EE._node.bufferSource = pE.ctx.createBufferSource(), EE._node.bufferSource.buffer = DE[this._src], EE._panner ? EE._node.bufferSource.connect(EE._panner) : EE._node.bufferSource.connect(EE._node), EE._node.bufferSource.loop = EE._loop, EE._loop && (EE._node.buffe … [truncated]
+         },
+         _cleanBuffer: function(EE) {
+           var mE = pE._navigator && pE._navigator.vendor.indexOf("Apple") >= 0;
+           if (pE._scratchBuffer && EE.bufferSource && (EE.bufferSource.onended = null, EE.bufferSource.disconnect(0), mE)) try {
+             EE.bufferSource.buffer = pE._scratchBuffer
+           } catch (XE) {}
+           return EE.bufferSource = null, this
+         },
+         _clearSound: function(EE) {
+           /MSIE |Trident\//.test(pE._navigator && pE._navigator.userAgent) || (EE.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
```

#### 23. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L17079-L17099` → after: `L634-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L634-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L634-L669) · [Before (L17079-L17099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L17079-L17099)

```diff
-       }, kk))), this.chat.check(kk)
-     }
-     ask(kk, Rk, jk) {
-       return this.chat.ask(kk, Rk, jk)
-     }
-   }
-   class Uk {
-     constructor(kk) {
-       this.key = kk, this.baseUrl = wk.w.anthropic.baseUrl
-     }
-     async check(kk) {
-       return (0, Qk.B)(Qk.q, kk, (async kk => {
-         var Rk;
-         const jk = await (0, Qk.r)("anthropic", `${this.baseUrl}/models?limit=1000`, {
-           headers: this.headers()
-         }, kk);
- ... (5 more removed lines; see GitHub link above)
+       };
+       var UE = function(EE) {
+         this._parent = EE, this.init()
+       };
+       UE.prototype = {
+         init: function() {
+           var EE = this,
+             mE = EE._parent;
+           return EE._muted = mE._muted, EE._loop = mE._loop, EE._volume = mE._volume, EE._rate = mE._rate, EE._seek = 0, EE.fI = !0, EE._ended = !0, EE._sprite = "__default", EE._id = ++pE._counter, mE._sounds.push(EE), EE.create(), EE
+         },
+         create: function() {
+           var EE = this,
+             mE = EE._parent,
+             XE = pE._muted || EE._muted || EE._parent._muted ? 0 : EE._volume;
+           return mE._webAudio ? (EE._node = "undefined" === typeof pE.ctx.createGain ? pE.ctx.createGainNode() : pE.ctx.createGain(), EE._node.gain.setValueAtTime(XE, pE.ctx.currentTime), EE._node.paused = !0, EE._node.connect(pE.masterGain)) : pE.noAudio || (EE._node = pE._obtai … [truncated]
+         },
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L17101-L17146` → after: `L671-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L671-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L671-L695) · [Before (L17101-L17146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L17101-L17146)

```diff
-       }))
-     }
-     async ask(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const rk = Rk.filter((kk => "system" === kk.role)).map((kk => kk.content)).join("\n\n"),
-         wk = (0, Qk.l)(Rk).map((kk => ({
-           role: kk.role,
-           content: kk.content
-         })));
-       return (0, Qk.B)(Qk.o, jk.signal, (async Rk => {
-         var ck;
-         const yk = await (0, Qk.r)("anthropic", `${this.baseUrl}/messages`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: kk,
- ... (30 more removed lines; see GitHub link above)
+       };
+       var DE = {},
+         qE = function(EE) {
+           var mE = EE._src;
+           if (DE[mE]) return EE._duration = DE[mE].duration, void cE(EE);
+           if (/^data:[^;]+;base64,/.test(mE)) {
+             for (var XE = atob(mE.split(",")[1]), uE = new Uint8Array(XE.length), OE = 0; OE < XE.length; ++OE) uE[OE] = XE.charCodeAt(OE);
+             IE(uE.buffer, EE)
+           } else {
+             var pE = new XMLHttpRequest;
+             pE.open(EE._xhr.method, mE, !0), pE.withCredentials = EE._xhr.withCredentials, pE.responseType = "arraybuffer", EE._xhr.headers && Object.keys(EE._xhr.headers).forEach((function(mE) {
+               pE.setRequestHeader(mE, EE._xhr.headers[mE])
+             })), pE.onload = function() {
+               var mE = (pE.status + "")[0];
+               "0" === mE || "2" === mE || "3" === mE ? IE(pE.response, EE) : EE._emit("loaderror", null, "Failed loading audio file with status: " + pE.status + ".")
+             }, pE.onerror = function() {
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L17148-L17216` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L697-L700) · [Before (L17148-L17216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L17148-L17216)

```diff
-           null === (Yk = jk.onProgress) || void 0 === Yk || Yk.call(jk, {
-             model: kk,
-             answer: Uk,
-             isCalling: Gk.size > 0
-           })
-         }));
-         const Lk = [...Gk.values()];
-         return (0, Qk.h)(kk, {
-           answer: Uk,
-           reasoning: Ak,
-           Wjk: Ck,
-           isCutShort: Ek,
-           nativeCalls: Lk
-         }, jk.callFormat, jk.continueFrom)
-       }))
-     }
- ... (53 more removed lines; see GitHub link above)
+         },
+         IE = function(EE, mE) {
+           var XE = function() {
+               mE._emit("loaderror", null, "Decoding audio data failed.")
```

#### 26. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L17218-L17241` → after: `L702-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L702-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L702-L717) · [Before (L17218-L17241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L17218-L17241)

```diff
-             ...Tk("gemini", jk)
-           })
-         }, Rk);
-         let Uk = "",
-           Ak = "",
-           Ck = !1,
-           Ek = !1;
-         const Gk = [];
-         return await (0, Yk.j)(null !== (ck = yk.body) && void 0 !== ck ? ck : new ReadableStream, (Rk => {
-           var rk, Yk, Qk;
-           const wk = Rk,
-             Tk = null === (rk = wk.candidates) || void 0 === rk ? void 0 : rk[0];
-           for (const kk of null !== (ck = null === Tk || void 0 === Tk || null === (yk = Tk.content) || void 0 === yk ? void 0 : yk.parts) && void 0 !== ck ? ck : []) {
-             var ck, yk, Lk, Dk;
-             if (kk.functionCall) Gk.push({
-               name: null !== (Lk = kk.functionCall.name) && void 0 !== Lk ? Lk : "",
- ... (8 more removed lines; see GitHub link above)
+             uE = function(EE) {
+               EE && mE._sounds.length > 0 ? (DE[mE._src] = EE, cE(mE, EE)) : XE()
+             };
+           "undefined" !== typeof Promise && 1 === pE.ctx.decodeAudioData.length ? pE.ctx.decodeAudioData(EE).then(uE).catch(XE) : pE.ctx.decodeAudioData(EE, uE, XE)
+         },
+         cE = function(EE, mE) {
+           mE && !EE._duration && (EE._duration = mE.duration), 0 === Object.keys(EE._sprite).length && (EE._sprite = {
+             __default: [0, 1e3 * EE._duration]
+           }), "loaded" !== EE._state && (EE._state = "loaded", EE._emit("load"), EE._loadQueue())
+         },
+         LE = function() {
+           if (pE.usingWebAudio) {
+             try {
+               "undefined" !== typeof AudioContext ? pE.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? pE.ctx = new webkitAudioContext : pE.usingWebAudio = !1
+             } catch (OE) {
+               pE.usingWebAudio = !1
```

#### 27. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L17244-L17317` → after: `L729-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L729-L737) · [Before (L17244-L17317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L17244-L17317)

```diff
-           Ck ||= void 0 !== (null === (Yk = wk.promptFeedback) || void 0 === Yk ? void 0 : Yk.blockReason) || "SAFETY" === (null === Tk || void 0 === Tk ? void 0 : Tk.finishReason) || "PROHIBITED_CONTENT" === (null === Tk || void 0 === Tk ? void 0 : Tk.finishReason), Ek ||= "MAX_ … [truncated]
-             model: kk,
-             answer: Uk,
-             isCalling: Gk.length > 0
-           })
-         })), (0, Qk.h)(kk, {
-           answer: Uk,
-           reasoning: Ak,
-           Wjk: Ck,
-           isCutShort: Ek,
-           nativeCalls: Gk
-         }, jk.callFormat, jk.continueFrom)
-       }))
-     }
-     headers() {
-       return {
- ... (58 more removed lines; see GitHub link above)
+         };
+       void 0 === (uE = function() {
+         return {
+           Howler: pE,
+           Howl: lE
+         }
+       }.apply(mE, [])) || (EE.exports = uE), mE.Howler = pE, mE.Howl = lE, "undefined" !== typeof XE.g ? (XE.g.HowlerGlobal = OE, XE.g.Howler = pE, XE.g.Howl = lE, XE.g.Sound = UE) : "undefined" !== typeof window && (window.HowlerGlobal = OE, window.Howler = pE, window.Howl = lE, … [truncated]
+     }(),
+     function() {
```

#### 28. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L17319-L17382` → after: `L739-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L739-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L739-L788) · [Before (L17319-L17382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L17319-L17382)

```diff
-       this.session = kk, this.local = Rk, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = kk => (this.listeners.add(kk), () => {
-         this.listeners.delete(kk)
-       });
-       for (const Qk of [kk, Rk]) null !== Qk && void 0 !== Qk && Qk.getItem(Dk) && !this.read(Qk) && Qk.removeItem(Dk);
-       const rk = this.read(kk),
-         Yk = this.read(Rk);
-       this.state = null !== rk && void 0 !== rk && rk.remember ? null !== Yk && void 0 !== Yk && Yk.remember ? Yk : {
-         ...rk,
-         remember: !1
-       } : null !== (jk = null !== rk && void 0 !== rk ? rk : Yk) && void 0 !== jk ? jk : bk, this.ownsRemembered = this.state.remember && null !== Yk
-     }
-     nextUsedAt() {
-       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
-     }
-     activeKey() {
-       const kk = this.state.selected,
- ... (48 more removed lines; see GitHub link above)
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(EE) {
+         var mE = this;
+         if (!mE.ctx || !mE.ctx.listener) return mE;
+         for (var XE = mE._howls.length - 1; XE >= 0; XE--) mE._howls[XE].stereo(EE);
+         return mE
+       }, HowlerGlobal.prototype.pos = function(EE, mE, XE) {
+         var uE = this;
+         return uE.ctx && uE.ctx.listener ? (mE = "number" !== typeof mE ? uE._pos[1] : mE, XE = "number" !== typeof XE ? uE._pos[2] : XE, "number" !== typeof EE ? uE._pos : (uE._pos = [EE, mE, XE], "undefined" !== typeof uE.ctx.listener.positionX ? (uE.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(EE, mE, XE, uE, OE, pE) {
+         var lE = this;
+         if (!lE.ctx || !lE.ctx.listener) return lE;
+         var UE = lE._orientation;
+         return mE = "number" !== typeof mE ? UE[1] : mE, XE = "number" !== typeof XE ? UE[2] : XE, uE = "number" !== typeof uE ? UE[3] : uE, OE = "number" !== typeof OE ? UE[4] : OE, pE = "number" !== typeof pE ? UE[5] : pE, "number" !== typeof EE ? UE : (lE._orientation = [EE, m … [truncated]
+       }, Howl.prototype.init = (EE = Howl.prototype.init, function(mE) {
+         var XE = this;
+         return XE._orientation = mE.orientation || [1, 0, 0], XE._stereo = mE.stereo || null, XE._pos = mE.pos || null, XE._pannerAttr = {
+ ... (34 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L17384-L17411` → after: `L790-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L790-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L790-L809) · [Before (L17384-L17411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L17384-L17411)

```diff
-         }))
-       })
-     }
-     select(kk) {
-       const Rk = this.nextUsedAt(),
-         jk = null === kk ? this.state.keys : this.state.keys.map((jk => jk.id === kk.keyId ? {
-           ...jk,
-           usedAt: Rk,
-           usedModelId: kk.modelId
-         } : jk));
-       this.update({
-         keys: jk,
-         selected: kk
-       })
-     }
-     refreshModels(kk, Rk, jk) {
- ... (12 more removed lines; see GitHub link above)
+         }
+         return uE
+       }, Howl.prototype.pos = function(EE, XE, uE, OE) {
+         var pE = this;
+         if (!pE._webAudio) return pE;
+         if ("loaded" !== pE._state) return pE._queue.push({
+           event: "pos",
+           action: function() {
+             pE.pos(EE, XE, uE, OE)
+           }
+         }), pE;
+         if (XE = "number" !== typeof XE ? 0 : XE, uE = "number" !== typeof uE ? -.5 : uE, "undefined" === typeof OE) {
+           if ("number" !== typeof EE) return pE._pos;
+           pE._pos = [EE, XE, uE]
+         }
+         for (var lE = pE._getSoundIds(OE), UE = 0; UE < lE.length; UE++) {
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L17413-L17438` → after: `L811-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L811-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L811-L830) · [Before (L17413-L17438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L17413-L17438)

```diff
-         })), ...rk.models.filter((kk => kk.typed && !Rk.some((Rk => Rk.id === kk.id))))],
-         Qk = this.state.selected,
-         wk = (null === Qk || void 0 === Qk ? void 0 : Qk.keyId) === kk && !Yk.some((kk => kk.id === Qk.modelId)),
-         Tk = (0, Ek.b)(Yk);
-       return this.update({
-         keys: this.state.keys.map((Rk => Rk.id === kk ? {
-           ...Rk,
-           models: Yk
-         } : Rk)),
-         selected: wk ? Tk ? {
-           keyId: kk,
-           modelId: Tk.id
-         } : null : Qk
-       }), !0
-     }
-     stopNativeTools(kk, Rk) {
- ... (10 more removed lines; see GitHub link above)
+         }
+         return pE
+       }, Howl.prototype.orientation = function(EE, XE, uE, OE) {
+         var pE = this;
+         if (!pE._webAudio) return pE;
+         if ("loaded" !== pE._state) return pE._queue.push({
+           event: "orientation",
+           action: function() {
+             pE.orientation(EE, XE, uE, OE)
+           }
+         }), pE;
+         if (XE = "number" !== typeof XE ? pE._orientation[1] : XE, uE = "number" !== typeof uE ? pE._orientation[2] : uE, "undefined" === typeof OE) {
+           if ("number" !== typeof EE) return pE._orientation;
+           pE._orientation = [EE, XE, uE]
+         }
+         for (var lE = pE._getSoundIds(OE), UE = 0; UE < lE.length; UE++) {
+ ... (4 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L17440-L17687` → after: `L832-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L832-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L832-L858) · [Before (L17440-L17687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L17440-L17687)

```diff
-         }))
-       })
-     }
-     removeKey(kk) {
-       var Rk;
-       const jk = this.state,
-         rk = jk.keys.findIndex((Rk => Rk.id === kk)),
-         Yk = jk.keys[rk];
-       if (!Yk) return () => {};
-       const Qk = jk.keys.filter((Rk => Rk.id !== kk)),
-         wk = (null === (Rk = jk.selected) || void 0 === Rk ? void 0 : Rk.keyId) === kk ? null : jk.selected;
-       return this.update({
-         keys: Qk,
-         selected: wk,
-         remember: Qk.length > 0 && jk.remember
-       }), () => {
- ... (232 more removed lines; see GitHub link above)
+         }
+         return pE
+       }, Howl.prototype.pannerAttr = function() {
+         var EE, XE, uE, OE = this,
+           pE = arguments;
+         if (!OE._webAudio) return OE;
+         if (0 === pE.length) return OE._pannerAttr;
+         if (1 === pE.length) {
+           if ("object" !== typeof pE[0]) return (uE = OE._soundById(parseInt(pE[0], 10))) ? uE._pannerAttr : OE._pannerAttr;
+           EE = pE[0], "undefined" === typeof XE && (EE.pannerAttr || (EE.pannerAttr = {
+             coneInnerAngle: EE.coneInnerAngle,
+             coneOuterAngle: EE.coneOuterAngle,
+             coneOuterGain: EE.coneOuterGain,
+             distanceModel: EE.distanceModel,
+             maxDistance: EE.maxDistance,
+             refDistance: EE.refDistance,
+ ... (11 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L17689-L17780` → after: `L860-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L860-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L860-L893) · [Before (L17689-L17780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L17689-L17780)

```diff
-         }, Rk);
-       case "table":
-         return (0, Qk.jsxs)("table", {
-           children: [(0, Qk.jsx)("thead", {
-             children: (0, Qk.jsx)("tr", {
-               children: kk.header.map(((kk, Rk) => (0, Qk.jsx)("th", {
-                 children: ck(kk)
-               }, Rk)))
-             })
-           }), (0, Qk.jsx)("tbody", {
-             children: kk.rows.map(((kk, Rk) => (0, Qk.jsx)("tr", {
-               children: kk.map(((kk, Rk) => (0, Qk.jsx)("td", {
-                 children: ck(kk)
-               }, Rk)))
-             }, Rk)))
-           })]
- ... (76 more removed lines; see GitHub link above)
+         } else 2 === pE.length && (EE = pE[0], XE = parseInt(pE[1], 10));
+         for (var lE = OE._getSoundIds(XE), UE = 0; UE < lE.length; UE++)
+           if (uE = OE._soundById(lE[UE])) {
+             var DE = uE._pannerAttr;
+             DE = {
+               coneInnerAngle: "undefined" !== typeof EE.coneInnerAngle ? EE.coneInnerAngle : DE.coneInnerAngle,
+               coneOuterAngle: "undefined" !== typeof EE.coneOuterAngle ? EE.coneOuterAngle : DE.coneOuterAngle,
+               coneOuterGain: "undefined" !== typeof EE.coneOuterGain ? EE.coneOuterGain : DE.coneOuterGain,
+               distanceModel: "undefined" !== typeof EE.distanceModel ? EE.distanceModel : DE.distanceModel,
+               maxDistance: "undefined" !== typeof EE.maxDistance ? EE.maxDistance : DE.maxDistance,
+               refDistance: "undefined" !== typeof EE.refDistance ? EE.refDistance : DE.refDistance,
+               rolloffFactor: "undefined" !== typeof EE.rolloffFactor ? EE.rolloffFactor : DE.rolloffFactor,
+               panningModel: "undefined" !== typeof EE.panningModel ? EE.panningModel : DE.panningModel
+             };
+             var qE = uE._panner;
+             qE ? (qE.coneInnerAngle = DE.coneInnerAngle, qE.coneOuterAngle = DE.coneOuterAngle, qE.coneOuterGain = DE.coneOuterGain, qE.distanceModel = DE.distanceModel, qE.maxDistance = DE.maxDistance, qE.refDistance = DE.refDistance, qE.rolloffFactor = DE.rolloffFactor, qE.pann … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [132, 303, 321];
+ export const ids = [132];
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L33` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4) · [Before (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L4-L33)

```diff
-   41544: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Tk,
-       h: () => wk
-     });
-     var rk = jk(6312);
-     let Yk = null,
-       Qk = null;
- 
-     function wk() {
-       return Qk ??= jk.e(316).then((() => jk(41367))).then((kk => {
-         let {
-           ITEM_SPRITES: Rk,
-           ITEM_SPRITES_WITHOUT_FILE: jk,
-           ITEM_FILES_WITHOUT_SPRITE: Qk
-         } = kk;
- ... (14 more removed lines; see GitHub link above)
+   54084: EE => {
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L35-L36` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L6-L7) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L35-L36)

```diff
-       var Rk, jk;
-       return null !== (Rk = null === (jk = Yk) || void 0 === jk ? void 0 : jk.has(kk)) && void 0 !== Rk && Rk
+       var mE = new Error("Cannot find module '" + EE + "'");
+       throw mE.code = "MODULE_NOT_FOUND", mE
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L39` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L11) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L39)

```diff
-   41449: (kk, Rk, jk) => {
+   54151: (EE, mE, XE) => {
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L42-L130` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L14) · [Before (L42-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L42-L130)

```diff
-       d: () => pk,
-       g: () => zk,
-       i: () => Fk
-     });
-     var rk = jk(41457),
-       Yk = jk(10500),
-       Qk = jk(10591),
-       wk = jk(41465),
-       Tk = jk(41470),
-       ck = jk(41478),
-       yk = jk(10928),
-       Uk = jk(11073),
-       Ak = jk(41487),
-       Ck = jk(11295),
-       Ek = jk(10343),
-       Gk = jk(11519),
- ... (73 more removed lines; see GitHub link above)
+       f: () => OE
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L132-L142` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L16-L19) · [Before (L132-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L132-L142)

```diff
-     var rk = jk(11636),
-       Yk = jk(9663),
-       Qk = jk(41436),
-       wk = jk(1884);
- 
-     function Tk(kk) {
-       const [Rk, jk, , , rk] = kk.icon;
-       return {
-         width: Rk,
-         height: jk,
-         path: "string" === typeof rk ? rk : rk.join(" ")
+     const uE = "Sends one question to the AI",
+       OE = {
+         title: uE,
+         "data-asks-ai": !0
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L168` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L22) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L168)

```diff
-   41528: (kk, Rk, jk) => {
+   54054: (EE, mE, XE) => {
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L170-L173` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L24) · [Before (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L170-L173)

```diff
-       b: () => Uk,
-       e: () => ck,
-       h: () => Tk,
-       k: () => yk
+       e: () => uE
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L175-L182` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L26-L35) · [Before (L175-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L175-L182)

```diff
-     var rk = jk(2617);
-     let Yk = null,
-       Qk = 0;
-     const wk = new Set;
- 
-     function Tk() {
-       return Yk
-     }
+     const uE = String.raw`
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

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L184-L186` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L37-L41) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L184-L186)

```diff
-     function ck() {
-       return Qk
-     }
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L188-L191` → after: `L43-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L43-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L43-L1864) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L188-L191)

```diff
-     function yk(kk) {
-       Yk = kk, Qk++, (0, rk.d)();
-       for (const Rk of wk) Rk()
-     }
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
+ ... (1806 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L193-L204` → after: `L1866-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L1866-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L1866-L2308) · [Before (L193-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L193-L204)

```diff
-     function Uk(kk) {
-       wk.add(kk)
-     }
-   },
-   41537: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => wk,
-       g: () => Tk
-     });
-     var rk = jk(41544);
-     let Yk = null,
-       Qk = null;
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
+ ... (427 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L206-L210` → after: `L2310-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2310-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L2310-L2352) · [Before (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L206-L210)

```diff
-     function wk() {
-       return Yk ??= jk.e(89).then((() => jk(45700))).catch((kk => {
-         throw Yk = null, kk
-       })), Yk
-     }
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

#### 14. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L212-L249` → after: `L2354-L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2354-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L2354-L2357) · [Before (L212-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L212-L249)

```diff
-     function Tk() {
-       return Qk ??= Promise.all([wk(), (0, rk.h)()]).then((kk => {
-         let [Rk] = kk;
-         return Rk
-       }), (kk => {
-         throw Qk = null, kk
-       })), Qk
-     }
-   },
-   41444: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Kk
-     });
-     var rk = jk(7841),
-       Yk = jk(1593),
-       Qk = jk(757),
- ... (22 more removed lines; see GitHub link above)
+ 	// Armour
+ 	| "Protection"
+ 	| "Health"
+ 	| "Health Regen"
```

#### 15. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L251-L254` → after: `L2359-L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2359-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L2359-L2361) · [Before (L251-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L251-L254)

```diff
-     function Ik(kk) {
-       return "object" !== typeof kk || null === kk || Array.isArray(kk) ? void 0 : kk
-     }
-     const dk = new Set(rk.b);
+ 	// Special Armour
+ 	| "Stomp Damage"
+ 	| "Knockback Resist"
```

#### 16. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L256-L258` → after: `L2363-L2366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2363-L2366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L2363-L2366) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L256-L258)

```diff
-     function lk(kk, Rk) {
-       return "string" === typeof kk ? (0, Lk.t)(kk, Rk) : Rk
-     }
+ 	// Bows & Crossbows
+ 	| "Arrow Speed"
+ 	| "Arrow Damage"
+ 	| "Quick Charge"
```

#### 17. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L260-L262` → after: `L2368-L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2368-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L2368-L2376) · [Before (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L260-L262)

```diff
-     function Sk(kk) {
-       return lk(kk.width, Ak)
-     }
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

#### 18. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L264-L268` → after: `L2378-L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2378-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L2378-L2380) · [Before (L264-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L264-L268)

```diff
-     function qk(kk, Rk) {
-       var jk;
-       const rk = null !== (jk = kk.applyTo) && void 0 !== jk ? jk : "both";
-       return "both" === rk || rk === Rk
-     }
+ 	// Sticks
+ 	| "Horizontal Knockback"
+ 	| "Vertical Knockback"
```

#### 19. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L270-L273` → after: `L2382-L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2382-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L2382-L2676) · [Before (L270-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L270-L273)

```diff
-     function nk(kk) {
-       const Rk = Sk(kk);
-       return "glow" === kk.style ? Rk * Ck : Math.ceil(Rk / 2) + 1
-     }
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
+ ... (279 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L275-L457` → after: `L2678-L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2678-L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L2678-L3084) · [Before (L275-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L275-L457)

```diff
-     function Kk(kk, Rk, jk) {
-       var rk, Ak;
-       const Kk = null !== (rk = Ik(kk.info)) && void 0 !== rk ? rk : {},
-         ak = "string" === typeof kk.name ? kk.name : "",
-         pk = Kk.subtitle;
-       if (Array.isArray(Kk.content) && 0 === Kk.content.length && !(Array.isArray(pk) && pk.length > 0)) return null;
-       const zk = "number" === typeof kk.hideNameSeed ? kk.hideNameSeed : null,
-         Fk = "" === ak || !0 === kk.mesh ? ak : (0, Yk.d)(ak, !jk.canSeeRealPlayerNames, zk);
-       if (!Fk && !Kk.content) return null;
-       const Hk = "string" === typeof kk.colour ? kk.colour : "default",
-         Zk = Object.hasOwn(Qk.t, Hk) ? Qk.t[Hk] : void 0,
-         tk = Kk.content ? (0, Lk.j)(Kk.content, Lk.d.DEFAULT_FONT_SIZE, jk, Zk) : [{
-           kind: "text",
-           text: Fk,
-           size: Lk.d.DEFAULT_FONT_SIZE,
-           colour: Zk
- ... (167 more removed lines; see GitHub link above)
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
+ 	bedwars?: BedwarsShopItemMeta // Set by classic and Lucky Bedwars only, for their shop skin
+ ... (391 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L459-L461` → after: `L3086-L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L3086-L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L3086-L3087) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L459-L461)

```diff
-     function Uk(kk) {
-       return (0, Qk.m)(kk.size, kk.face)
-     }
+ 	msPerRound?: number // computed from fireRate
+ 	msPerRoundTouchScreen?: number // computed from fireRateWithHeldTouch
```

#### 22. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L463-L465` → after: `L3089-L3090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L3089-L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L3089-L3090) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L463-L465)

```diff
-     function Ak(kk) {
-       return "object" === typeof kk && null !== kk
-     }
+ 	altYVelocityInaccuracy?: number
+ 	altInaccuracyFromJump?: number
```

#### 23. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L467-L470` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L3092) · [Before (L467-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L467-L470)

```diff
-     function Ck(kk, Rk) {
-       const jk = "number" === typeof kk ? kk : "string" === typeof kk ? Number(kk.replace("px", "")) : NaN;
-       return Number.isFinite(jk) && jk > 0 ? jk : Rk
-     }
+ 	hasVerticalInaccuracy?: boolean
```

#### 24. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L472-L474` → after: `L3094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L3094) · [Before (L472-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L472-L474)

```diff
-     function Ek(kk) {
-       return Ak(kk) ? kk : void 0
-     }
+ 	keepScopeOnShot?: boolean
```

#### 25. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L476-L479` → after: `L3096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR3096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L3096) · [Before (L476-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L476-L479)

```diff
-     function Gk(kk) {
-       const Rk = "number" === typeof kk ? rk.u[kk] : kk;
-       return "string" === typeof Rk && Object.hasOwn(rk.l, Rk) ? rk.l[Rk] : void 0
-     }
+ 	aimZoomFactor?: number
```

#### 26. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L481-L483` → after: `L3098-L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L3098-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L3098-L3107) · [Before (L481-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L481-L483)

```diff
-     function Lk(kk, Rk) {
-       return "string" === typeof kk ? kk : Ak(kk) ? "string" === typeof kk.translationKey ? Rk.translate(kk.translationKey, kk.params).map((kk => "string" === typeof kk ? kk : kk.icon)).join("") : "string" === typeof kk.entityName ? Rk.shownPlayerName(kk.entityName) : "" : void 0 … [truncated]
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

#### 27. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L485-L557` → after: `L3109-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L3109-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L3109-L3231) · [Before (L485-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L485-L557)

```diff
-     function Dk(kk, Rk, jk, rk) {
-       if (!Array.isArray(kk)) return [];
-       const wk = [];
-       for (const bk of kk) {
-         var Tk, yk, Uk, Gk, Dk;
-         if (Ak(bk) && "chatTag" in bk) {
-           wk.push({
-             kind: "rank",
-             rank: bk
-           });
-           continue
-         }
-         if (Ak(bk) && "icon" in bk && !("mainRGB" in bk)) {
-           const kk = Ek(bk.style);
-           wk.push({
-             kind: "icon",
- ... (57 more removed lines; see GitHub link above)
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

#### 28. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L559-L561` → after: `L3233-L3235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L3233-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L3233-L3235) · [Before (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L559-L561)

```diff
-     function bk(kk) {
-       return void 0 !== kk && "rank" !== kk.kind
-     }
+ 	// If a mob drops an item, then we choose a random amount within these bounds.
+ 	dropMinAmount?: number
+ 	dropMaxAmount?: number
```

#### 29. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L563-L567` → after: `L3237-L4178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR3237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L3237-L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L3237-L4178) · [Before (L563-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L563-L567)

```diff
-     function Bk(kk, Rk) {
-       const jk = bk(kk),
-         rk = bk(Rk);
-       return void 0 === kk && !rk || !jk && void 0 === Rk ? 0 : jk !== rk ? .5 * ck.HORIZONTAL_PADDING : 0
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
+ ... (926 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L598-L600` → after: `L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4439) · [Before (L598-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L598-L600)

```diff
-         width: Qk,
-         height: rk + ck.VERTICAL_PADDING,
-         sizes: Yk
+         notAfter: EE
```

#### 31. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L711-L718` → after: `L4446-L4451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4446-L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4446-L4451) · [Before (L711-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L711-L718)

```diff
-       g: () => cR,
-       j: () => Wk,
-       k: () => Mk,
-       n: () => kR,
-       r: () => RR,
-       t: () => AR,
-       x: () => Ok,
-       z: () => gk
+       e: () => qE,
+       i: () => UE,
+       l: () => uE,
+       p: () => OE,
+       s: () => pE,
+       w: () => lE
```

#### 32. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L720-L735` → after: `L4453-L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4453-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4453-L4454) · [Before (L720-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L720-L735)

```diff
-     var rk = jk(7841),
-       Yk = jk(9668),
-       Qk = jk(39112),
-       wk = jk(6308),
-       Tk = jk(6304),
-       ck = jk(1884),
-       yk = jk(41422),
-       Uk = jk(117),
-       Ak = jk(1591),
-       Ck = jk(41449),
-       Ek = jk(41528),
-       Gk = jk(472),
-       Lk = jk(41530);
-     const Dk = "Jetbrains Mono",
-       bk = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
-       Bk = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
+     const OE = uE("\\w$."),
+       pE = uE("\\w.,");
```

#### 33. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L738-L741` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4457) · [Before (L738-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L738-L741)

```diff
-       return kk.split(",").map((kk => {
-         const [Rk, jk = Rk] = kk.slice(2).split("-");
-         return [parseInt(Rk, 16), parseInt(jk, 16)]
-       }))
+       return mE => DE(mE, EE)
```

#### 34. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L750-L797` → after: `L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4461) · [Before (L750-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L750-L797)

```diff
-       return Rk => {
-         console.warn(`[bloxd-wasm-client] the text font's ${kk} file did not load`, Rk)
-       }
-     }
-     const qk = ["latin", "rest"];
-     const nk = new Set,
-       Kk = new Set;
-     let ak = !1;
-     var pk = jk(41537),
-       zk = jk(11939),
-       Fk = jk(11371),
-       Hk = jk(11532),
-       Zk = jk(11659),
-       tk = jk(11773),
-       Xk = jk(11786),
-       xk = jk(11803),
- ... (32 more removed lines; see GitHub link above)
+       return mE => !EE.test(mE.input.slice(0, mE.index))
```

#### 35. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L801-L804` → after: `L4464-L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4464-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4464-L4465) · [Before (L801-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L801-L804)

```diff
-     function Wk(kk) {
-       return ek.add(kk), () => {
-         ek.delete(kk)
-       }
+     function DE(EE, mE) {
+       return EE.index > 0 && new RegExp(`[${mE}]`).test(EE.input[EE.index - 1])
```

#### 36. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L807-L835` → after: `L4468-L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4468-L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4468-L4482) · [Before (L807-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L807-L835)

```diff
-     function Ok() {
-       mk++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (nk.clear(), Kk.clear(), ak = !1, hk = "all") : "none" === hk && (hk = "notBoards");
-       for (const kk of ek) kk()
-     }(0, Ck.i)((() => {
-       Ok(!1)
-     })), (0, ck.r)((() => {
-       (function() {
-         const kk = fk;
-         return fk = !1, kk
-       })() && Ok(!1)
-     }));
-     const Mk = new class {
-       constructor(kk) {
-         this.loaded = kk, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
-       }
-       load() {
- ... (13 more removed lines; see GitHub link above)
+     function qE(EE, mE, XE) {
+       return function(EE) {
+         return void 0 !== EE && "function" !== typeof EE
+       }(XE) ? function(EE, mE, XE) {
+         const uE = mE.flags.replace(/[gy]/g, ""),
+           OE = new RegExp(`[^${XE}](?:${mE.source})`, `${uE}g`),
+           pE = [],
+           lE = XE => {
+             const uE = XE.index + XE[0].length;
+             return ("" === XE[0] ? cE(EE, mE, uE) : uE) - 1
+           },
+           UE = new RegExp(`(?:${mE.source})`, `${uE}y`).exec(EE);
+         if (UE) {
+           if (pE.push(UE), !mE.global) return pE;
+           OE.lastIndex = lE(UE)
```

#### 37. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L837-L864` → after: `L4484-L4499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4484-L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4484-L4499) · [Before (L837-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L837-L864)

```diff
-         return this.latin
-       }
-       land(kk) {
-         this.landed.add(kk), this.loaded(kk)
-       }
-       drawsWithout(kk, Rk) {
-         return !this.landed.has(kk) && ("latin" === kk || lk.test(Rk) || Rk.includes("\\u"))
-       }
-       loadRest() {
-         var kk;
-         this.restWanted || (this.restWanted = !0, null === (kk = this.rest) || void 0 === kk || kk.load())
-       }
-       async untilLoadedFor(kk) {
-         await this.load(), this.loadFor(kk), await document.fonts.load(`16px '${Dk}'`, kk).catch((Rk => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", kk, Rk)
-         }))
- ... (12 more removed lines; see GitHub link above)
+         for (let DE = OE.exec(EE); DE; DE = OE.exec(EE)) {
+           const XE = cE(EE, mE, DE.index) - DE.index;
+           if (DE[0] = DE[0].slice(XE), DE.index += XE, pE.push(DE), !mE.global) break;
+           OE.lastIndex = lE(DE)
+         }
+         return pE
+       }(EE, mE, XE.notAfter) : function(EE, mE, XE) {
+         const uE = new RegExp(mE.source, `${mE.flags.replace(/[gy]/g,"")}g`),
+           OE = [];
+         for (let pE = uE.exec(EE); pE; pE = uE.exec(EE))
+           if (!XE || XE(pE)) {
+             if (OE.push(pE), !mE.global) break;
+             "" === pE[0] && (uE.lastIndex = cE(EE, mE, uE.lastIndex))
+           } else uE.lastIndex = cE(EE, mE, pE.index);
+         return OE
+       }(EE, mE, XE)
```

#### 38. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L867-L878` → after: `L4502-L4506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4502-L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4502-L4506) · [Before (L867-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L867-L878)

```diff
-     function RR(kk) {
-       if (kk === Pk) return;
-       const Rk = Pk;
-       Pk = kk,
-         function(kk) {
-           if (ak) return !0;
-           const Rk = kk.flatMap((kk => null === kk ? [] : [(0, Gk.wc)(kk)]));
-           for (const jk of Kk)
-             for (const kk of Rk)
-               if (jk.includes(kk)) return !0;
-           return !1
-         }([Rk, kk]) && Ok()
+     function CE(EE, mE, XE, uE) {
+       let OE = "",
+         pE = 0;
+       for (const lE of qE(EE, mE, XE)) OE += EE.slice(pE, lE.index) + uE(lE), pE = lE.index + lE[0].length;
+       return OE + EE.slice(pE)
```

#### 39. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L881-L883` → after: `L4509-L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4509-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4509-L4513) · [Before (L881-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L881-L883)

```diff
-     function jR(kk) {
-       if ("none" === hk || null === kk) return;
-       kk(Vk, "all" === hk ? 0 : sk, new Uint8Array(0)) && (hk = "none")
+     function IE(EE, mE, XE) {
+       const uE = [];
+       let OE = 0;
+       for (const pE of qE(EE, mE, XE)) uE.push(EE.slice(OE, pE.index)), OE = pE.index + pE[0].length;
+       return [...uE, EE.slice(OE)]
```

#### 40. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L890-L1008` → after: `L4518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4518) · [Before (L890-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L890-L1008)

```diff
-       const Yk = jk ? `${kk}#${jk.join(",")}` : kk,
-         Qk = rR.get(Yk);
-       if (Qk) return Qk.image;
-       const wk = {
-         image: null !== (rk = YR.get(Yk)) && void 0 !== rk ? rk : null
-       };
-       return rR.set(Yk, wk), Rk().then((async kk => {
-         if (null === kk) return null;
-         const Rk = new Image;
-         Rk.crossOrigin = "anonymous", Rk.src = kk, await Rk.decode();
-         const rk = await createImageBitmap(Rk);
-         if (!jk) return rk;
-         try {
-           return function(kk, Rk) {
-             let [jk, rk, Yk] = Rk;
-             const Qk = (0, yk.e)(kk.width, kk.height),
- ... (103 more removed lines; see GitHub link above)
+       return XE + (mE.unicode && (null !== (uE = EE.codePointAt(XE)) && void 0 !== uE ? uE : 0) > 65535 ? 2 : 1)
```

#### 41. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1057-L1116` → after: `L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4521) · [Before (L1057-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L1057-L1116)

```diff
-   41436: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Yk,
-       f: () => Lk,
-       j: () => Gk,
-       k: () => Ak
-     });
-     var rk = jk(39237);
-     const Yk = !1,
-       Qk = 12e3,
-       wk = 101,
-       Tk = rk.e,
-       ck = (() => {
-         const kk = (Qk / 1e3) ** (1 / (wk - 2)),
-           Rk = 1e3 / Tk,
-           jk = [0, 0];
- ... (44 more removed lines; see GitHub link above)
+   54129: EE => {
```

#### 42. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1118-L1124` → after: `L4523-L4524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4523-L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4523-L4524) · [Before (L1118-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L1118-L1124)

```diff
-       return Ek[function(kk) {
-         var Rk;
-         return (null !== (Rk = Ck.findLast((Rk => {
-           let [, jk] = Rk;
-           return kk >= jk
-         }))) && void 0 !== Rk ? Rk : Ck[0])[0]
-       }(kk)]
+       var mE = new Error("Cannot find module '" + EE + "'");
+       throw mE.code = "MODULE_NOT_FOUND", mE
```

#### 43. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1126-L1149` → after: `L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4526) · [Before (L1126-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L1126-L1149)

```diff
-     const Lk = "trophy"
-   },
-   9663: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => rk,
-       f: () => Yk
-     });
-     const rk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       Yk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
-   },
-   39237: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => rk
-     });
-     const rk = 10
-   },
- ... (8 more removed lines; see GitHub link above)
+     mE.keys = () => [], mE.resolve = mE, mE.id = 54129, EE.exports = mE
```

#### 44. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1151-L1153` → after: `L4528-L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4528-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/132.js#L4528-L4535) · [Before (L1151-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/132.js#L1151-L1153)

```diff
-   41534: (kk, Rk, jk) => {
-     kk.exports = jk.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
-   }
+   54081: () => {},
+   54118: () => {},
+   54103: () => {},
+   54136: () => {},
+   54114: () => {},
+   54107: () => {},
+   54094: () => {},
+   54123: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L4)

```diff
-   7853: (kk, Rk, jk) => {
+   10056: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L6-L7)

```diff
-       d: () => Xk,
-       e: () => tk
+       e: () => cE,
+       h: () => LE,
+       j: () => IE,
+       m: () => ME
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L9-L34` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L11-L18) · [Before (L9-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L9-L34)

```diff
-     var rk = jk(7862),
-       Yk = jk(460);
-     const Qk = 120,
-       wk = 260,
-       Tk = 1.15,
-       ck = 1.2,
-       yk = 2,
-       Uk = 1.08,
-       Ak = .8,
-       Ck = .95,
-       Ek = 8,
-       Gk = "[\"')\\]\u300d\u300f\uff09]*",
-       Lk = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Gk}$`),
-       Dk = new RegExp(`[?\uff1f]${Gk}$`),
-       bk = new RegExp(`[!\uff01]${Gk}$`),
-       Bk = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (10 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(7934),
+       pE = XE(2032),
+       lE = XE(7930),
+       UE = XE(10063),
+       DE = XE(1441);
+     const qE = "shaderPackListingView",
+       CE = "shaderPackListingFilterOpen";
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L36` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L20) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L36)

```diff
-     function nk(kk) {
+     function IE() {
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L38-L50` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L22-L23) · [Before (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L38-L50)

```diff
-       if (dk.test(kk)) return 1;
-       const jk = kk.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         rk = jk.replace(/[^0-9]/g, "");
-       if (rk.length > 0 && !/\p{L}/u.test(jk)) return Math.min(rk.length, 4);
-       const Yk = null !== (Rk = jk.match(Sk)) && void 0 !== Rk ? Rk : [];
-       if (0 === Yk.length) {
-         var Qk, wk;
-         const kk = null !== (Qk = null === (wk = jk.match(/\p{L}/gu)) || void 0 === wk ? void 0 : wk.length) && void 0 !== Qk ? Qk : 0;
-         return 0 === kk ? 0 : Math.min(Math.max(1, Math.round(kk / 2.5)), Ek)
-       }
-       const Tk = jk.replace(/[^\p{L}]/gu, ""),
-         ck = Yk.length > 1 && "e" === Yk.at(-1) && Tk.endsWith("e") && !Tk.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(kk.replace(/[^\p{L}]/gu, ""));
-       return Math.min(Yk.length - (ck ? 1 : 0), Ek)
+       const [mE, XE] = (0, UE.b)(qE, OE.E[0]);
+       return [null !== (EE = OE.E.find((EE => EE === mE))) && void 0 !== EE ? EE : OE.E[0], XE]
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L53-L54` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L26-L29) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L53-L54)

```diff
-     function Kk(kk) {
-       return kk.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+     function cE() {
+       (0, uE.useEffect)((() => () => {
+         window.location.pathname.startsWith(lE.X) || (0, lE.p)()
+       }), [])
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L57-L59` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L32-L33) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L57-L59)

```diff
-     function ak(kk) {
-       const Rk = kk.replace(/[^\p{L}]/gu, "");
-       return Rk.length >= 2 && Rk === Rk.toUpperCase() && Rk !== Rk.toLowerCase()
+     function LE() {
+       return (0, UE.b)(CE, !1)
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L62-L141` → after: `L36-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L36-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L36-L68) · [Before (L62-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L62-L141)

```diff
-     function pk(kk, Rk) {
-       var jk;
-       const Ek = Rk && (0, rk.j)(Rk),
-         Gk = null !== (jk = null === Ek || void 0 === Ek ? void 0 : Ek.syllableMs) && void 0 !== jk ? jk : rk.b,
-         Ik = function(kk) {
-           const Rk = [];
-           for (const rk of (0, Yk.sc)(kk))
-             if ("string" === typeof rk)
-               for (const kk of rk.split(/(\s+)/)) {
-                 if ("" === kk) continue;
-                 if (/^\s+$/.test(kk)) {
-                   Rk.push({
-                     kind: "space",
-                     text: kk
-                   });
-                   continue
- ... (64 more removed lines; see GitHub link above)
+     function ME() {
+       const {
+         userContext: EE,
+         isUserContextUpdating: mE
+       } = (0, DE.d)(), [XE, OE] = (0, uE.useState)(null), lE = (0, uE.useRef)(new Set);
+ 
+       function UE(EE, mE) {
+         OE((XE => {
+           const uE = new Set(XE);
+           return mE ? uE.add(EE) : uE.delete(EE), uE
+         }))
+       }
+       return (0, uE.useEffect)((() => {
+         if (mE) return;
+         let XE = !1;
+         return pE.b.getFavouriteShaderPacks(EE).then((EE => {
+ ... (17 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L157-L159` → after: `L72-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L72-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L72-L107) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L157-L159)

```diff
-     var zk = jk(1528),
-       Fk = jk(1583),
-       Hk = jk(2613);
+   },
+   7930: (EE, mE, XE) => {
+     XE.d(mE, {
+       $: () => xE,
+       B: () => FE,
+       F: () => eE,
+       G: () => oE,
+       K: () => SE,
+       M: () => IE,
+       Q: () => sE,
+       T: () => AE,
+       V: () => NE,
+       W: () => WE,
+       X: () => lE,
+       ab: () => qE,
+       cb: () => UE,
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L162-L164` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L110) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L162-L164)

```diff
-       if ("string" === typeof kk) return kk;
-       const Rk = Fk.i.get().getCurrentLanguageCode();
-       return (0, zk.r)(Rk, kk.translationKey, (0, zk.o)(kk.params, Hk.e.shown))
+       return `${lE}/${encodeURIComponent(EE)}`
```

#### 11. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L168-L172` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L115-L117) · [Before (L168-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L168-L172)

```diff
-       const Rk = void 0 === kk.voice ? null : (0, rk.l)(kk.voice),
-         jk = Rk && (0, rk.j)(Rk);
-       return {
-         plan: pk(Zk(kk.line), jk),
-         synth: jk
+       CE = {
+         path: EE,
+         onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
```

#### 12. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L176-L183` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L121-L122) · [Before (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L176-L183)

```diff
-     function Xk(kk) {
-       const Rk = [];
-       let jk = [];
-       for (const [Yk, Qk] of kk.entries()) {
-         var rk;
-         "space" === Qk.kind && (" " !== Qk.text || "icon" !== (null === (rk = kk[Yk + 1]) || void 0 === rk ? void 0 : rk.kind)) ? (jk.length > 0 && Rk.push(jk), Rk.push([Qk]), jk = []) : jk.push(Qk)
-       }
-       return jk.length > 0 && Rk.push(jk), Rk
+     function cE() {
+       return CE
```

#### 13. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L185-L237` → after: `L124-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L124-L126) · [Before (L185-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L185-L237)

```diff
-   },
-   66156: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => UR
-     });
-     var rk = jk(975),
-       Yk = jk(117),
-       Qk = jk(3992),
-       wk = jk(45382),
-       Tk = jk(66154),
-       ck = jk(46387);
-     class yk {
-       constructor() {
-         this.bounds = new Int32Array(6 * ck.f), this.next = new Float64Array(4 * ck.f), this.sent = new Float64Array(4 * ck.f), this.pM = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       HA(kk, Rk, jk, rk, Yk) {
- ... (37 more removed lines; see GitHub link above)
+ 
+     function LE() {
+       CE = null
```

#### 14. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L239-L259` → after: `L128-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L128-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L128-L132) · [Before (L239-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L239-L259)

```diff
-     var Uk = jk(9674),
-       Ak = jk(45397);
-     const Ck = 16,
-       Ek = Math.sqrt(16 / 24),
-       Gk = .05,
-       Lk = {
-         colours: [
-           [255, 130, 35],
-           [255, 95, 20]
-         ],
-         alpha: 1,
-         size: [.08, .09],
-         life: [2, 2],
-         power: [0, 0],
-         lift: 0,
-         spread: 0,
- ... (5 more removed lines; see GitHub link above)
+ 
+     function ME(EE) {
+       return EE.playerHasRank("developer") || EE.playerHasRank("admin")
+     }
+     const eE = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
```

#### 15. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L261-L264` → after: `L134-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L134-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L134-L139) · [Before (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L261-L264)

```diff
-         ...Lk,
-         life: [Ek, Ek],
-         lift: -24,
-         hold: .7
+         terrain: "shaderPackListing:filterTerrain",
+         water: "shaderPackListing:filterWater",
+         models: "shaderPackListing:filterModels",
+         sky: "shaderPackListing:filterSky",
+         sunShadows: "shaderPackListing:filterShadows",
+         strict: "shaderPackListing:filterAllGames"
```

#### 16. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L268` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L147) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L268)

```diff
-       return Math.sqrt(2 * (kk / 4 - Gk) / 24)
+       return null === EE ? "with" : "with" === EE ? "without" : null
```

#### 17. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L272-L273` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L151) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L272-L273)

```diff
-       const Rk = Uk.h[kk];
-       return 0 !== kk && !Rk.model && !Rk.yC && !Rk.transTex
+       return "with" === EE ? "only" : null === EE ? "include" : void 0
```

#### 18. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L290` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L154-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L154-L156) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L290)

```diff
-     function Sk() {
+     function TE(EE, mE) {
+       const XE = PE(EE, mE),
+         uE = EE => EE.filter((EE => EE !== mE));
```

#### 19. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L292-L418` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L158-L159) · [Before (L292-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L292-L418)

```diff
-         xs: new Int32Array(Ck),
-         ys: new Int32Array(Ck),
-         zs: new Int32Array(Ck),
-         ceilings: new Uint16Array(Ck)
-       }
-     }
-     class qk {
-       constructor(kk, Rk) {
-         this.lava = kk, this.fluidColumn = Rk, this.hang = new Tk.h(Lk, 4, dk), this.land = new Tk.h(Ik, 4, dk), this.falls = Array.from({
-           length: 33
-         }, ((kk, Rk) => new Tk.h(function(kk) {
-           if (0 === kk) return Dk;
-           const Rk = bk(kk) + .05;
-           return {
-             ...Dk,
-             life: [Rk, Rk],
- ... (111 more removed lines; see GitHub link above)
+         withFeatures: null === XE ? [...EE.withFeatures, mE] : uE(EE.withFeatures),
+         withoutFeatures: "with" === XE ? [...EE.withoutFeatures, mE] : uE(EE.withoutFeatures)
```

#### 20. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L421-L555` → after: `L162-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L162-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L162-L182) · [Before (L421-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L421-L555)

```diff
-     class Kk {
-       constructor() {
-         this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
-       }
-       get isIn() {
-         return this.held
-       }
-       get busy() {
-         return this.held || this.inSinceMs !== 1 / 0
-       }
-       update(kk, Rk, jk) {
-         return kk ? (this.outSinceMs = -1 / 0, this.redip && jk - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = jk), jk - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = … [truncated]
-       }
-       lift(kk) {
-         this.reset(), this.redip = !0, this.dryFromMs = kk
-       }
- ... (119 more removed lines; see GitHub link above)
+     const yE = "section",
+       bE = "sort",
+       HE = "filters",
+       hE = "q",
+       jE = "banned",
+       zE = "popular",
+       QE = "strict";
+ 
+     function SE(EE) {
+       var mE, XE, OE;
+       const lE = EE.get(yE),
+         UE = (null !== (mE = EE.get(HE)) && void 0 !== mE ? mE : QE).split(","),
+         DE = EE.get(jE);
+       return {
+         section: "favourites" === lE || "mine" === lE ? lE : "explore",
+         sort: null !== (XE = uE.w.find((mE => mE === EE.get(bE)))) && void 0 !== XE ? XE : zE,
+ ... (5 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L563-L564` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L186-L189) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L563-L564)

```diff
-     function Jk() {
-       return !0
+     function iE(EE, mE) {
+       var XE;
+       const uE = fE(mE);
+       (0, pE.f)(EE, yE, "explore" === mE.section ? null : mE.section), (0, pE.f)(EE, bE, mE.sort === zE ? null : mE.sort), (0, pE.f)(EE, HE, uE === QE ? null : uE), (0, pE.f)(EE, hE, mE.searchQuery), (0, pE.f)(EE, jE, null !== (XE = JE(mE.banned)) && void 0 !== XE ? XE : null), ( … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L567-L568` → after: `L192-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L192-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L192-L202) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L567-L568)

```diff
-     function Nk(kk, Rk, jk, rk) {
-       return (kk - rk[0]) ** 2 + (Rk - rk[1]) ** 2 + (jk - rk[2]) ** 2
+     function sE(EE) {
+       const mE = new URLSearchParams;
+       return iE(mE, {
+         section: "explore",
+         sort: zE,
+         withFeatures: "strict" === EE ? [EE] : [EE, "strict"],
+         withoutFeatures: [],
+         searchQuery: null,
+         pageNumber: 1,
+         banned: "without"
+       }), `${lE}?${mE.toString()}`
```

#### 23. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L571-L572` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L205-L206) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L571-L572)

```diff
-     function vk(kk, Rk) {
-       kk[0] = Rk[0], kk[1] = Rk[1], kk[2] = Rk[2]
+     function RE(EE) {
+       return fE(EE) === QE
```

#### 24. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L575-L576` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L209-L210) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L575-L576)

```diff
-     function fk(kk, Rk, jk, rk) {
-       kk[0] = Rk, kk[1] = jk, kk[2] = rk
+     function BE(EE) {
+       return null !== EE.searchQuery || "with" === EE.banned || fE(EE) !== QE
```

#### 25. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L580-L581` → after: `L214-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L214-L217) · [Before (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L580-L581)

```diff
-       let [Rk, jk] = kk;
-       return Rk + Math.random() * (jk - Rk)
+       return eE.flatMap((mE => {
+         const XE = PE(EE, mE);
+         return "with" === XE ? [mE] : "without" === XE ? [`-${mE}`] : []
+       })).join(",")
```

#### 26. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L583-L631` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L219-L222) · [Before (L583-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L583-L631)

```diff
-     const Vk = 17,
-       sk = Math.ceil(4.25),
-       uk = 64,
-       Pk = 6 - .3 * Math.SQRT2,
-       mk = {
-         colours: [
-           [255, 205, 95],
-           [255, 120, 35]
-         ],
-         alpha: 1,
-         size: [.05, .09],
-         life: [1.2, 2.2],
-         power: [.5, 1],
-         lift: -.1,
-         spread: .3,
-         count: 1,
- ... (33 more removed lines; see GitHub link above)
+     const KE = {
+         popular: "shaderPackListing:sortPopular",
+         updated: "shaderPackListing:sortUpdated",
+         newest: "shaderPackListing:sortNewest"
```

#### 27. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L634-L652` → after: `L225-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L225-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L225-L230) · [Before (L634-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L634-L652)

```diff
-         ...gk,
-         size: [.165, .3],
-         life: [2.2, 3.4],
-         power: [.3, .5],
-         lift: .08,
-         spread: .12
-       },
-       Wk = [.45, 0, .45],
-       Ok = [.04, 0, .04],
-       Mk = [.08, 0, .08],
-       kR = [.35, 0, .35];
- 
-     function RR(kk, Rk) {
-       return Math.ceil((Rk * kk.life[1] + 1) * kk.count)
-     }
-     const jR = RR(mk, 4),
- ... (3 more removed lines; see GitHub link above)
+         forest: "shaderPackListing:viewForest",
+         desert: "shaderPackListing:viewDesert",
+         water: "shaderPackListing:viewWater",
+         night: "shaderPackListing:viewNight",
+         cave: "shaderPackListing:viewCave"
+       };
```

#### 28. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L654-L655` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L232-L233) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L654-L655)

```diff
-     function wR(kk, Rk, jk, rk, Yk, Qk, wk) {
-       kk.xs[Rk] = jk, kk.ys[Rk] = rk, kk.zs[Rk] = Yk, kk.blockIds[Rk] = Qk, kk.surfaceYs[Rk] = wk
+     function WE(EE) {
+       return Math.round(100 * Math.max(0, 1 - 1 / EE))
```

#### 29. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L658-L761` → after: `L236-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L236-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L236-L271) · [Before (L658-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L658-L761)

```diff
-     function TR() {
-       return {
-         xs: new Int32Array(uk),
-         ys: new Int32Array(uk),
-         zs: new Int32Array(uk),
-         blockIds: new Uint16Array(uk),
-         surfaceYs: new Float32Array(uk)
-       }
-     }
-     class cR {
-       constructor(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = kk, this.sounds = Rk, this.lava = new Uint8Array(65536), this.fluidColumn = (0, wk.m)(), this.embers = new Tk.h(mk, jR, Wk), this.pops = new Tk.h(hk, rR, Ok), this.popSmoke = new Tk.h(gk, YR, Mk), this.smoke = new Tk.h(ek, QR, kR), this.drips = new qk … [truncated]
-         for (const jk of (0, wk.e)("lava")) this.lava[jk] = 1;
-         this.eye = Rk ? new ak(kk, this.lava) : null
-       }
- ... (88 more removed lines; see GitHub link above)
+     function xE(EE, mE, XE, OE) {
+       const pE = [];
+       EE.isBanned && pE.push({
+         tone: "warning",
+         text: OE("shaderPackListing:ownerBanned"),
+         detail: null
+       });
+       const {
+         pending: lE
+       } = EE;
+       if (null === EE.brokenError || lE && !lE.error || pE.push({
+           tone: "warning",
+           text: OE("shaderPackListing:ownerBroken"),
+           detail: EE.brokenError
+         }), null !== lE && void 0 !== lE && lE.error) pE.push({
+         tone: "warning",
+ ... (20 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L764-L765` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L274-L275) · [Before (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L764-L765)

```diff
-     function yR(kk, Rk, jk, rk, Yk) {
-       return Math.min(kk + Math.min(Rk / jk, rk) * Yk, 2)
+     function NE(EE) {
+       return Math.max(1, Math.round(EE / 1024))
```

#### 31. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L768-L785` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L278-L279) · [Before (L768-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L768-L785)

```diff
-     function UR(kk, Rk) {
-       let jk;
-       const Qk = new cR(kk, new Xk(kk, Rk));
-       return {
-         onCreate(kk) {
-           jk = kk,
-             function() {
-               return "undefined" !== typeof window && (kk = (0, Yk.isMobile)(), Rk = (0, rk.e)(), kk && null !== Rk && AR.has(Rk));
-               var kk, Rk
-             }() && Qk.drawNoParticles()
-         },
-         onAfterRender(kk) {
-           Qk.onAfterRender(jk, kk)
-         },
-         onClose() {
-           Qk.dispose(jk)
- ... (2 more removed lines; see GitHub link above)
+     function FE(EE, mE, XE) {
+       return EE instanceof OE.d && EE.errorMessageForUser ? EE.errorMessageForUser : mE(XE)
```

#### 32. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L789` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L282) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L789)

```diff
-   66154: (kk, Rk, jk) => {
+   10063: (EE, mE, XE) => {
```

#### 33. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L791-L792` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L284) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L791-L792)

```diff
-       d: () => rk,
-       h: () => Qk
+       b: () => pE
```

#### 34. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L794-L860` → after: `L286-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L286-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L286-L294) · [Before (L794-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L794-L860)

```diff
-     const rk = 1 / .6,
-       Yk = {
-         kind: "smokePuff"
-       };
-     class Qk {
-       constructor(kk, Rk, jk) {
-         this.style = kk, this.capacity = Rk, this.half = jk, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
-       }
-       emit(kk, Rk, jk) {
-         var rk;
-         let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (jk === this.lastFrame) return !1;
-         if (this.lastFrame = jk, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const Qk = null !== (rk = this.particles) && void 0 !== rk ? rk : this.make(kk, Rk, jk);
-         return Qk && (Qk.moveTo(Rk, this.half), Qk.emit(Yk)), !0
- ... (51 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(51);
+ 
+     function pE(EE, mE) {
+       var XE;
+       const [pE, lE] = (0, uE.useState)(null !== (XE = OE.f.getItem(EE)) && void 0 !== XE ? XE : mE);
+       return [pE, mE => {
+         OE.f.setItem(EE, mE), lE(mE)
+       }]
```

#### 35. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L863` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L297) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L863)

```diff
-   7862: (kk, Rk, jk) => {
+   7934: (EE, mE, XE) => {
```

#### 36. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L865` → after: `L299-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L299-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L299-L307) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L865)

```diff
-       b: () => Yk,
+       B: () => lE,
+       E: () => uE,
+       H: () => cE,
+       J: () => CE,
+       N: () => yE,
+       Q: () => IE,
+       R: () => qE,
+       c: () => eE,
+       e: () => PE,
```

#### 37. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L869` → after: `L312-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L312-L317) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L869)

```diff
-       l: () => wk
+       l: () => HE,
+       n: () => DE,
+       r: () => OE,
+       u: () => bE,
+       w: () => pE,
+       z: () => UE
```

#### 38. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L871-L974` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L319-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L319-L323) · [Before (L871-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L871-L974)

```diff
-     const rk = ["sine", "triangle", "square", "sawtooth"],
-       Yk = 55,
-       Qk = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (88 more removed lines; see GitHub link above)
+     const uE = ["forest", "desert", "water", "night", "cave"];
+     const OE = {
+         full: {
+           width: 3840,
+           height: 2160
```

#### 39. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L976-L991` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L325-L327) · [Before (L976-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L976-L991)

```diff
-         posh: {
-           waveform: "triangle",
-           pitchHz: 175,
-           glideSemitones: 1.2,
-           durationMs: 90,
-           attackMs: 6,
-           releaseMs: 20,
-           lowpassHz: 2e3,
-           volume: 1,
-           intonation: {
-             variationSemitones: 2,
-             declineSemitones: 4,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 2.5
-           },
-           syllableMs: 60
+         large: {
+           width: 1920,
+           height: 1080
```

#### 40. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L993-L1008` → after: `L329-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L329-L331) · [Before (L993-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L993-L1008)

```diff
-         mechanical: {
-           waveform: "square",
-           pitchHz: 140,
-           glideSemitones: 0,
-           durationMs: 60,
-           attackMs: 0,
-           releaseMs: 4,
-           lowpassHz: 1400,
-           volume: .55,
-           intonation: {
-             variationSemitones: 0,
-             declineSemitones: 0,
-             questionRiseSemitones: 0,
-             exclaimLiftSemitones: 0
-           },
-           syllableMs: 62
+         thumb: {
+           width: 640,
+           height: 360
```

#### 41. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1010` → after: `L333-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L333-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L333-L337) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L1010)

```diff
-       };
+       },
+       pE = ["popular", "updated", "newest"],
+       lE = 3,
+       UE = 32,
+       DE = 300;
```

#### 42. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1012-L1013` → after: `L339-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L339-L340) · [Before (L1012-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L1012-L1013)

```diff
-     function wk(kk) {
-       return "string" !== typeof kk ? kk : Object.hasOwn(Qk, kk) ? Qk[kk] : null
+     function qE(EE, mE) {
+       return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
```

#### 43. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1016-L1017` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L346-L349) · [Before (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L1016-L1017)

```diff
-     function Tk(kk, Rk, jk) {
-       return Math.min(jk, Math.max(Rk, kk))
+     function LE(EE) {
+       const mE = EE,
+         XE = null === mE || void 0 === mE ? void 0 : mE.files;
+       return "number" === typeof(null === mE || void 0 === mE ? void 0 : mE.apiVersion) && "string" === typeof mE.name && (null === mE.author || "string" === typeof mE.author) && (void 0 === mE.keepCircleShadows || "boolean" === typeof mE.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 44. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1020-L1025` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L352) · [Before (L1020-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L1020-L1025)

```diff
-     function ck(kk) {
-       const Rk = Tk(kk.durationMs, 10, 500),
-         jk = Tk(kk.attackMs, 0, Rk),
-         {
-           intonation: Yk
-         } = kk;
+     function ME(EE, mE) {
```

#### 45. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1027-L1041` → after: `L354-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/133.js#L354-L358) · [Before (L1027-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/133.js#L1027-L1041)

```diff
-         waveform: rk.includes(kk.waveform) ? kk.waveform : "sine",
-         pitchHz: Tk(kk.pitchHz, 20, 4e3),
-         glideSemitones: Tk(kk.glideSemitones, -24, 24),
-         durationMs: Rk,
-         attackMs: jk,
-         releaseMs: Tk(kk.releaseMs, 0, Rk - jk),
-         lowpassHz: null === kk.lowpassHz ? null : Tk(kk.lowpassHz, 20, 2e4),
-         volume: Tk(kk.volume, 0, 2),
-         intonation: {
-           variationSemitones: Tk(Yk.variationSemitones, 0, 6),
-           declineSemitones: Tk(Yk.declineSemitones, 0, 12),
-           questionRiseSemitones: Tk(Yk.questionRiseSemitones, 0, 12),
-           exclaimLiftSemitones: Tk(Yk.exclaimLiftSemitones, 0, 12)
-         },
-         syllableMs: Tk(kk.syllableMs, 25, 200)
+         apiVersion: mE.apiVersion,
+         name: EE.name,
+         author: EE.ownerName,
+         description: EE.description || null,
+         keepCircleShadows: !0 === mE.keepCircleShadows
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/134.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/134.js#L4)

```diff
-   7872: (kk, Rk, jk) => {
+   44109: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L6-L13` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/134.js#L6) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/134.js#L6-L13)

```diff
-       Howl: () => Yk.Howl,
-       Howler: () => Yk.Howler,
-       howlerOutput: () => ck,
-       howlerResumed: () => qk,
-       musicOutput: () => dk,
-       readyAudioContext: () => Kk,
-       resumeHowler: () => Sk,
-       whenAudioOutput: () => Dk
+       ShaderPackCategory: () => Cm
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L15-L19` → after: `L8-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L8-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/134.js#L8-L118) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/134.js#L15-L19)

```diff
-     var rk, Yk = jk(7877),
-       Qk = jk(2177),
-       wk = jk(7252);
-     const Tk = Yk.Howler,
-       ck = Tk;
+     var uE = XE(86),
+       OE = XE(1991),
+       pE = XE(1530),
+       lE = XE(129),
+       UE = XE(10098),
+       DE = XE(1048),
+       qE = XE(5758),
+       CE = XE(10127),
+       IE = XE(10115),
+       cE = XE(5777),
+       LE = XE(10120),
+       ME = XE(5782),
+       eE = XE(5801),
+       AE = XE(7930),
+       PE = XE(10135),
+       oE = XE(10156),
+ ... (95 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L23-L26` → after: `L223-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L223-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/134.js#L223-L1038) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/134.js#L23-L26)

```diff
-       if (Tk.ctx || !Tk.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.m)()) return;
-       const jk = navigator.audioSession;
-       let rk;
-       "auto" === (null === jk || void 0 === jk ? void 0 : jk.type) && (jk.type = "ambient");
+       let {
+         stored: uE,
+         checking: OE,
+         webGpuUsable: pE,
+         changePending: lE,
+         compiler: UE,
+         t: DE
+       } = EE;
+       const qE = function(EE, mE, XE, uE, OE) {
+           const pE = (0, CE.storedPackOutcome)(EE, OE);
+           return "none" === pE.kind ? "noCompiler" === pE.reason ? mE ? "checking" : "noCompiler" : "presetOff" === pE.reason ? (0, CE.shaderPackNeedsCheck)(EE, OE) ? zE(mE, XE) : "failedRecheck" : "otherApiVersion" === pE.reason ? "wrongApiVersion" : "failed" : (0, yE.t)() ? "ha … [truncated]
+         }(uE, OE, pE, lE, UE),
+         cE = "failed" === qE || "failedRecheck" === qE,
+         LE = cE || "wrongApiVersion" === qE || "noCompiler" === qE,
+         ME = "ready" === qE || "readyAfterReload" === qE,
+         eE = ME ? uE.validation.offInStrict : [],
+ ... (800 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L28-L66` → after: `L1040-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1040-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/134.js#L1040-L1077) · [Before (L28-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/134.js#L28-L66)

```diff
-         rk = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const Yk = rk.createGain();
-       Yk.gain.setValueAtTime(Tk._muted ? 0 : null !== (kk = Tk._volume) && void 0 !== kk ? kk : 1, rk.currentTime), Yk.connect(rk.destination), Tk.ctx = rk, Tk.masterGain = Yk, null === (Rk = Tk._setup) || void 0 === Rk || Rk.call(Tk)
-     }
-     Tk._mobileUnloaded = !0;
-     const Uk = Tk.volume.bind(Yk.Howler);
-     Tk.volume = function() {
-       return yk(), Uk(...arguments)
-     };
-     const Ak = Tk.mute.bind(Yk.Howler);
-     Tk.mute = kk => (yk(), Ak(kk));
- ... (23 more removed lines; see GitHub link above)
+         const XE = await Promise.all(mE.validationModules.map((mE => async function(EE, mE, XE) {
+           mE.pushErrorScope("validation");
+           const uE = mE.createShaderModule({
+               code: XE.code
+             }),
+             OE = mE.popErrorScope(),
+             {
+               messages: pE
+             } = await uE.getCompilationInfo(),
+             lE = pE.filter((EE => "error" === EE.type)).map((mE => EE.mapValidationMessage(XE, mE))),
+             UE = await OE;
+           UE && 0 === lE.length && lE.push({
+             file: null,
+             line: 0,
+             message: UE.message,
+             variants: [XE.key]
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L68-L76` → after: `L1079-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1079-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/134.js#L1079-L1128) · [Before (L68-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/134.js#L68-L76)

```diff
-     }
-     Tk._setup = function() {
-       if (null === Lk || void 0 === Lk || Lk.call(this), Tk.ctx && Tk.masterGain && Gk.length > 0) {
-         const Rk = Gk;
-         Gk = [];
-         for (const jk of Rk) try {
-           jk()
-         } catch (kk) {
-           console.error("Audio output waiter failed", kk)
+         };
+       return await (0, pE.replaceShaderPack)(EE, IE, mE) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IE
+     }
+ 
+     function ME(EE, mE, XE) {
+       return {
+         headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
+         ok: 0 === mE.length,
+         errors: mE.slice(0, DE),
+         moreErrors: Math.max(0, mE.length - DE),
+         offInStrict: XE.offInStrict,
+         warnings: XE.warnings
+       }
+     }
+   },
+   7934: (EE, mE, XE) => {
+ ... (34 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L78-L166` → after: `L1130-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1130-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/134.js#L1130-L1167) · [Before (L78-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/134.js#L78-L166)

```diff
-       }
-     }, (0, wk.m)() && (Tk._unlockAudio = () => {
-       const kk = Tk.ctx;
-       if (Tk._audioUnlocked || !kk) return;
-       Tk.autoUnlock = !1;
-       const Rk = kk.createBuffer(1, 1, 22050);
-       Tk._scratchBuffer = Rk;
-       const jk = new AbortController;
-       let rk = "afterPaint";
-       const Yk = () => {
-           var rk;
-           if (Tk._audioUnlocked) return;
-           null === (rk = Tk._autoResume) || void 0 === rk || rk.call(Tk);
-           const Yk = kk.createBufferSource();
-           Yk.buffer = Rk, Yk.connect(kk.destination), Yk.start(0), kk.resume().catch((() => {})), Yk.onended = () => {
-             Yk.disconnect(0), Tk._audioUnlocked = !0, jk.abort();
- ... (73 more removed lines; see GitHub link above)
+       },
+       pE = ["popular", "updated", "newest"],
+       lE = 3,
+       UE = 32,
+       DE = 300;
+ 
+     function qE(EE, mE) {
+       return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const CE = 64,
+       IE = 512,
+       cE = 18e5;
+ 
+     function LE(EE) {
+       const mE = EE,
+         XE = null === mE || void 0 === mE ? void 0 : mE.files;
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L168-L179` → after: `L1169-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1169-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/134.js#L1169-L1182) · [Before (L168-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/134.js#L168-L179)

```diff
-       Tk.state = "running";
-       for (const Rk of Tk._howls) Rk._emit("resume");
-       null === (kk = Tk._autoSuspend) || void 0 === kk || kk.call(Tk)
-     }
- 
-     function Kk() {
-       var kk;
-       (Tk.volume(), Tk.ctx && Tk.autoUnlock) && (null === (kk = Tk._unlockAudio) || void 0 === kk || kk.call(Tk))
-     }
-     Ik && (Tk._autoSuspend = () => Bk > 0 ? Yk.Howler : Ik()), Promise.all([jk.e(260), jk.e(259)]).then((() => jk(13230))).catch((kk => {
-       console.error("Button click sound failed to load", kk)
-     }))
+       return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
+     }
+ 
+     function yE(EE, mE) {
+       return `shaderPacks/${EE}/${mE}.json`
+     }
+ 
+     function bE(EE, mE, XE, uE) {
+       return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
+     }
+ 
+     function HE(EE, mE, XE, uE) {
+       return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [134, 135, 259];
+ export const ids = [135];
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L13` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/135.js#L4-L6) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/135.js#L4-L13)

```diff
-   7872: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       Howl: () => Yk.Howl,
-       Howler: () => Yk.Howler,
-       howlerOutput: () => ck,
-       howlerResumed: () => qk,
-       musicOutput: () => dk,
-       readyAudioContext: () => Kk,
-       resumeHowler: () => Sk,
-       whenAudioOutput: () => Dk
+   38499: (EE, mE, XE) => {
+     XE.d(mE, {
+       startHarnessShaderPack: () => IE
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L15-L21` → after: `L8-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L8-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/135.js#L8-L170) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/135.js#L15-L21)

```diff
-     var rk, Yk = jk(7877),
-       Qk = jk(2177),
-       wk = jk(7252);
-     const Tk = Yk.Howler,
-       ck = Tk;
- 
-     function yk() {
+     var uE = XE(7934),
+       OE = XE(5769),
+       pE = XE(5755),
+       lE = XE(10098),
+       UE = XE(5766),
+       DE = XE(5726),
+       qE = XE(5810),
+       CE = XE(10115);
+     async function IE(EE, mE) {
+       const {
+         stored: XE,
+         info: IE
+       } = await async function(EE, mE) {
+         const XE = await async function(EE) {
+           const mE = await fetch(EE);
+           if (!mE.ok) throw new Error(`Couldn't fetch the shader pack at ${EE}: HTTP ${mE.status}`);
+ ... (147 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L23-L66` → after: `L172-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L172-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/135.js#L172-L181) · [Before (L23-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/135.js#L23-L66)

```diff
-       if (Tk.ctx || !Tk.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.m)()) return;
-       const jk = navigator.audioSession;
-       let rk;
-       "auto" === (null === jk || void 0 === jk ? void 0 : jk.type) && (jk.type = "ambient");
-       try {
-         rk = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const Yk = rk.createGain();
-       Yk.gain.setValueAtTime(Tk._muted ? 0 : null !== (kk = Tk._volume) && void 0 !== kk ? kk : 1, rk.currentTime), Yk.connect(rk.destination), Tk.ctx = rk, Tk.masterGain = Yk, null === (Rk = Tk._setup) || void 0 === Rk || Rk.call(Tk)
-     }
-     Tk._mobileUnloaded = !0;
-     const Uk = Tk.volume.bind(Yk.Howler);
- ... (28 more removed lines; see GitHub link above)
+       let DE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mE.WG((0, pE.storedShaderPackFiles)(EE), (0, lE.shaderPackTextures)());
+       if (!(0, pE.shaderPackNeedsCheck)(EE, mE) || (0, pE.isOtherApiVersion)(EE) || null !== (XE = EE.validation) && void 0 !== XE && XE.failedInGame) return EE;
+       const qE = await cE(mE, DE(), (0, OE.shippedPresetOf)(EE), (0, UE.w)());
+       if (!qE) return EE;
+       const CE = !1 === (null === (uE = EE.validation) || void 0 === uE ? void 0 : uE.ok) && !EE.validation.fromRecheck,
+         IE = {
+           ...EE,
+           validation: CE ? qE : {
+             ...qE,
+             fromRecheck: !0
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L68-L95` → after: `L183-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L183-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/135.js#L183-L224) · [Before (L68-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/135.js#L68-L95)

```diff
-     }
-     Tk._setup = function() {
-       if (null === Lk || void 0 === Lk || Lk.call(this), Tk.ctx && Tk.masterGain && Gk.length > 0) {
-         const Rk = Gk;
-         Gk = [];
-         for (const jk of Rk) try {
-           jk()
-         } catch (kk) {
-           console.error("Audio output waiter failed", kk)
-         }
-       }
-     }, (0, wk.m)() && (Tk._unlockAudio = () => {
-       const kk = Tk.ctx;
-       if (Tk._audioUnlocked || !kk) return;
-       Tk.autoUnlock = !1;
-       const Rk = kk.createBuffer(1, 1, 22050);
- ... (12 more removed lines; see GitHub link above)
+         };
+       return await (0, pE.replaceShaderPack)(EE, IE, mE) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IE
+     }
+ 
+     function ME(EE, mE, XE) {
+       return {
+         headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
+         ok: 0 === mE.length,
+         errors: mE.slice(0, DE),
+         moreErrors: Math.max(0, mE.length - DE),
+         offInStrict: XE.offInStrict,
+         warnings: XE.warnings
+       }
+     }
+   },
+   7934: (EE, mE, XE) => {
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L97-L98` → after: `L226-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/135.js#L226-L228) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/135.js#L97-L98)

```diff
-         ck = () => {
-           bk(), Yk()
+         large: {
+           width: 1920,
+           height: 1080
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L100-L166` → after: `L230-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L230-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/135.js#L230-L271) · [Before (L100-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/135.js#L100-L166)

```diff
-         yk = Rk => {
-           if (bk(), "inTap" === rk) {
-             if ("running" === kk.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Yk()
-           } else "afterPaint" === rk && (rk = "queued", (0, Qk.e)(Rk.timeStamp, (() => {
-             rk = "inTap", Yk()
-           })))
-         };
-       for (const Qk of ["touchstart", "touchend"]) document.addEventListener(Qk, ck, {
-         capture: !0,
-         signal: jk.signal
-       });
-       for (const Qk of wk.c) document.addEventListener(Qk, yk, {
-         capture: !0,
-         signal: jk.signal
-       })
- ... (51 more removed lines; see GitHub link above)
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       pE = ["popular", "updated", "newest"],
+       lE = 3,
+       UE = 32,
+       DE = 300;
+ 
+     function qE(EE, mE) {
+       return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const CE = 64,
+       IE = 512,
+       cE = 18e5;
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L168-L194` → after: `L273-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L273-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/135.js#L273-L286) · [Before (L168-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/135.js#L168-L194)

```diff
-       Tk.state = "running";
-       for (const Rk of Tk._howls) Rk._emit("resume");
-       null === (kk = Tk._autoSuspend) || void 0 === kk || kk.call(Tk)
-     }
- 
-     function Kk() {
-       var kk;
-       (Tk.volume(), Tk.ctx && Tk.autoUnlock) && (null === (kk = Tk._unlockAudio) || void 0 === kk || kk.call(Tk))
-     }
-     Ik && (Tk._autoSuspend = () => Bk > 0 ? Yk.Howler : Ik()), Promise.all([jk.e(260), jk.e(259)]).then((() => jk(13230))).catch((kk => {
-       console.error("Button click sound failed to load", kk)
-     }))
-   },
-   13230: (kk, Rk, jk) => {
-     jk.r(Rk);
-     var rk = jk(7872),
- ... (11 more removed lines; see GitHub link above)
+       return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
+     }
+ 
+     function yE(EE, mE) {
+       return `shaderPacks/${EE}/${mE}.json`
+     }
+ 
+     function bE(EE, mE, XE, uE) {
+       return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
+     }
+ 
+     function HE(EE, mE, XE, uE) {
+       return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [134, 136];
+ export const ids = [136, 192];
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/136.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/136.js#L4-L7)

```diff
-   38692: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       countDecodesAs: () => Ak,
-       decodedAudio: () => Ck
+   43482: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => LE,
+       installListedShaderPack: () => cE
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L9-L13` → after: `L9-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/136.js#L9-L315) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/136.js#L9-L13)

```diff
-     var rk = jk(6012),
-       Yk = jk(7872);
-     const Qk = Yk.Howler,
-       wk = new Map;
-     let Tk = 0;
+     var uE = XE(7934),
+       OE = XE(5769),
+       pE = XE(1547),
+       lE = XE(10098),
+       UE = XE(5766),
+       DE = XE(5758),
+       qE = XE(5801),
+       CE = XE(10127),
+       IE = XE(10115);
+     async function cE(EE) {
+       const mE = await (0, lE.loadPageShaderPackCompiler)();
+       if (null === mE) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const XE = await LE(EE, mE);
+ ... (291 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L15-L16` → after: `L317-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L317-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/136.js#L317-L328) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/136.js#L15-L16)

```diff
-         song: 0,
-         sound: 0
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L18-L19` → after: `L330-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L330-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/136.js#L330-L333) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/136.js#L18-L19)

```diff
-       yk = new WeakMap,
-       Uk = new WeakSet;
+       pE = ["popular", "updated", "newest"],
+       lE = 3,
+       UE = 32,
+       DE = 300;
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L22-L25` → after: `L336-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L336-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/136.js#L336-L348) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/136.js#L22-L25)

```diff
-       return yk.set(kk, Rk), kk
-     }
- 
-     function Ck() {
+       return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const CE = 64,
+       IE = 512,
+       cE = 18e5;
+ 
+     function LE(EE) {
+       const mE = EE,
+         XE = null === mE || void 0 === mE ? void 0 : mE.files;
+       return "number" === typeof(null === mE || void 0 === mE ? void 0 : mE.apiVersion) && "string" === typeof mE.name && (null === mE.author || "string" === typeof mE.author) && (void 0 === mE.keepCircleShadows || "boolean" === typeof mE.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function ME(EE, mE) {
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L27-L31` → after: `L350-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L350-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/136.js#L350-L358) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/136.js#L27-L31)

```diff
-         bytes: Tk,
-         songsDecoded: ck.song,
-         soundsDecoded: ck.sound
-       }
-     }
+         apiVersion: mE.apiVersion,
+         name: EE.name,
+         author: EE.ownerName,
+         description: EE.description || null,
+         keepCircleShadows: !0 === mE.keepCircleShadows
+       }
+     }
+     const eE = "Bloxdhub",
+       AE = "https://bloxdhub.com/shaders";
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L34-L123` → after: `L361-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/136.js#L361-L364) · [Before (L34-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/136.js#L34-L123)

```diff
-       if (Uk.has(kk)) return;
-       Uk.add(kk);
-       const Rk = 1 === kk.decodeAudioData.length,
-         jk = kk.decodeAudioData.bind(kk);
-       kk.decodeAudioData = (kk, rk, Yk) => {
-         const Uk = kk => {
-           const Rk = Qk._howls.filter((kk => "loaded" !== kk._state));
-           try {
-             null === rk || void 0 === rk || rk(kk)
-           } finally {
-             const jk = Rk.find((kk => "loaded" === kk._state));
-             void 0 !== jk && "string" === typeof jk._src && function(kk, Rk, jk) {
-               var rk;
-               Tk += jk - (null !== (rk = wk.get(Rk)) && void 0 !== rk ? rk : 0), wk.set(Rk, jk);
-               const Yk = yk.get(kk);
-               void 0 !== Yk && ck[Yk]++
- ... (74 more removed lines; see GitHub link above)
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(EE)}`
+     }
+     const oE = "Screenshot generation failed.",
+       JE = "Its screenshots couldn't be generated:";
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L241-L252` → after: `L368-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L368-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/136.js#L368-L381) · [Before (L241-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/136.js#L241-L252)

```diff
-       Tk.state = "running";
-       for (const Rk of Tk._howls) Rk._emit("resume");
-       null === (kk = Tk._autoSuspend) || void 0 === kk || kk.call(Tk)
-     }
- 
-     function Kk() {
-       var kk;
-       (Tk.volume(), Tk.ctx && Tk.autoUnlock) && (null === (kk = Tk._unlockAudio) || void 0 === kk || kk.call(Tk))
-     }
-     Ik && (Tk._autoSuspend = () => Bk > 0 ? Yk.Howler : Ik()), Promise.all([jk.e(260), jk.e(259)]).then((() => jk(13230))).catch((kk => {
-       console.error("Button click sound failed to load", kk)
-     }))
+       return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
+     }
+ 
+     function yE(EE, mE) {
+       return `shaderPacks/${EE}/${mE}.json`
+     }
+ 
+     function bE(EE, mE, XE, uE) {
+       return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
+     }
+ 
+     function HE(EE, mE, XE, uE) {
+       return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [134, 136, 137];
+ export const ids = [137];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L297` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/137.js#L4) · [Before (L4-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/137.js#L4-L297)

```diff
-   38692: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       countDecodesAs: () => Ak,
-       decodedAudio: () => Ck
-     });
-     var rk = jk(6012),
-       Yk = jk(7872);
-     const Qk = Yk.Howler,
-       wk = new Map;
-     let Tk = 0;
-     const ck = {
-         song: 0,
-         sound: 0
-       },
-       yk = new WeakMap,
-       Uk = new WeakSet;
- ... (278 more removed lines; see GitHub link above)
+   7944: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L300-L301` → after: `L7-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/137.js#L7-L11) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/137.js#L300-L301)

```diff
-       f: () => Ek,
-       i: () => Gk
+       d: () => cE,
+       h: () => qE,
+       l: () => LE,
+       o: () => CE,
+       s: () => IE
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L303-L313` → after: `L13-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L13-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/137.js#L13-L176) · [Before (L303-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/137.js#L303-L313)

```diff
-     var rk = jk(21),
-       Yk = jk(1267),
-       Qk = jk(5853),
-       wk = jk(29),
-       Tk = jk(961);
- 
-     function ck(kk, Rk, jk) {
-       const rk = jk => {
-           (0, Yk.e)(Rk(), (() => {
-             "inGame" === Rk() ? kk.whenSettled(jk) : jk()
-           }))
+     var uE = XE(86),
+       OE = XE(2032),
+       pE = XE(4778),
+       lE = XE(1441);
+     const UE = {
+         kind: "loading"
+       },
+       DE = "own";
+     const qE = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
+       }
+       getState() {
+         return this.states
+       }
+       subscribe(EE) {
+ ... (148 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L315-L340` → after: `L178-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L178-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/137.js#L178-L243) · [Before (L315-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/137.js#L315-L340)

```diff
-         Qk = wk.l.subscribe("appManagerUpdated|gameState", (Rk => {
-           if ("inGame" !== Rk)
-             for (const jk of kk.left()) rk(jk);
-           else kk.entered()
-         }));
-       return {
-         wait: {
-           afterJoin: rk,
-           joining: () => {
-             const jk = Rk();
-             return (0, Yk.f)(jk) || "inGame" === jk && !kk.settled
-           },
-           idle: jk
-         },
-         settledIdle: (kk, Rk) => {
-           let Yk = null,
- ... (10 more removed lines; see GitHub link above)
+         children: [(0, PE.jsx)(AE.d, {
+           name: XE
+         }), lE]
+       })
+     }
+     var JE = XE(1392),
+       TE = XE.n(JE),
+       yE = XE(7944);
+ 
+     function bE(EE) {
+       var mE;
+       let {
+         active: XE,
+         isPortrait: uE
+       } = EE;
+       const {
+ ... (50 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L342-L729` → after: `L245-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L245-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/137.js#L245-L295) · [Before (L342-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/137.js#L342-L729)

```diff
-       }
-     }
-     const yk = () => rk.c.get("gameState"),
-       Uk = ck(Qk.h, yk, Tk.d),
-       Ak = ck(Qk.i, yk, Tk.d),
-       Ck = Uk.wait,
-       Ek = Ak.wait,
-       Gk = Ak.settledIdle
-   },
-   38745: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Qk,
-       d: () => Tk,
-       h: () => wk
-     });
-     const rk = 4;
- ... (372 more removed lines; see GitHub link above)
+       }(XE.pathname);
+       return (0, OE.useEffect)((() => {
+         cE.f.close({
+           gameState: "studio"
+         })
+       }), []), (0, PE.jsxs)("div", {
+         className: "StudioLayout AnimFadeIn",
+         children: [JE && (0, PE.jsx)("aside", {
+           className: "StudioLayoutLeft",
+           children: (0, PE.jsx)(ME.d, {})
+         }), (0, PE.jsxs)("div", {
+           className: "StudioLayoutRight",
+           children: [(0, PE.jsxs)("div", {
+             className: "StudioTop",
+             children: [(0, PE.jsx)(IE.d, {
+               show: !0,
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [134, 138];
+ export const ids = [138];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/138.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/138.js#L4)

```diff
-   41953: (kk, Rk, jk) => {
+   9649: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/138.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/138.js#L6)

```diff
-       recoverAudio: () => Tk
+       default: () => rE
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8-L59` → after: `L8-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/138.js#L8-L85) · [Before (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/138.js#L8-L59)

```diff
-     var rk = jk(2177),
-       Yk = jk(7872),
-       Qk = jk(7252);
-     let wk = null;
- 
-     function Tk(kk) {
-       var Rk;
-       const jk = Yk.howlerOutput.ctx;
-       if (!jk) return;
-       if (null === (Rk = wk) || void 0 === Rk || Rk.abort(), wk = null, "hidden" !== document.visibilityState && ("running" === jk.state ? (0, Yk.howlerResumed)() : (0, Yk.resumeHowler)(), kk()), "running" === jk.state) return;
-       const Tk = new AbortController;
-       wk = Tk;
-       const ck = kk => {
-         "running" !== jk.state ? (0, rk.e)(kk.timeStamp, Yk.resumeHowler) : Tk.abort()
-       };
-       for (const rk of Qk.g) document.addEventListener(rk, ck, {
- ... (36 more removed lines; see GitHub link above)
+     XE(7955);
+     var uE = XE(86),
+       OE = XE(2059),
+       pE = XE(1530),
+       lE = XE(2001),
+       UE = XE(1441),
+       DE = XE(9657),
+       qE = XE(7944),
+       CE = XE(9664),
+       IE = (XE(9659), XE(9674)),
+       cE = XE(1897),
+       LE = XE(2050),
+       ME = XE(1607),
+       eE = XE(2071),
+       AE = XE(9678),
+       PE = XE(9668),
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L61-L106` → after: `L87-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L87-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/138.js#L87-L185) · [Before (L61-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/138.js#L61-L106)

```diff
-       } catch {
-         return
-       }
-       const Yk = rk.createGain();
-       Yk.gain.setValueAtTime(Tk._muted ? 0 : null !== (kk = Tk._volume) && void 0 !== kk ? kk : 1, rk.currentTime), Yk.connect(rk.destination), Tk.ctx = rk, Tk.masterGain = Yk, null === (Rk = Tk._setup) || void 0 === Rk || Rk.call(Tk)
-     }
-     Tk._mobileUnloaded = !0;
-     const Uk = Tk.volume.bind(Yk.Howler);
-     Tk.volume = function() {
-       return yk(), Uk(...arguments)
-     };
-     const Ak = Tk.mute.bind(Yk.Howler);
-     Tk.mute = kk => (yk(), Ak(kk));
-     const Ck = Yk.Howl.prototype,
-       Ek = Ck.init;
-     Ck.init = function(kk) {
- ... (30 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function HE(EE) {
+       let {
+         owner: mE,
+         justAccepted: XE,
+         state: uE
+       } = EE;
+       const {
+         t: OE
+       } = (0, pE.F)(), UE = null === mE, DE = "loaded" === uE.status ? uE.data : null, CE = null === DE ? 0 : (0, PE.d)(DE);
+       return (0, JE.jsxs)(JE.Fragment, {
+         children: [(0, JE.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, JE.jsx)("h1", {
+ ... (83 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L108-L124` → after: `L187-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L187-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/138.js#L187-L209) · [Before (L108-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/138.js#L108-L124)

```diff
-       }
-     }, (0, wk.m)() && (Tk._unlockAudio = () => {
-       const kk = Tk.ctx;
-       if (Tk._audioUnlocked || !kk) return;
-       Tk.autoUnlock = !1;
-       const Rk = kk.createBuffer(1, 1, 22050);
-       Tk._scratchBuffer = Rk;
-       const jk = new AbortController;
-       let rk = "afterPaint";
-       const Yk = () => {
-           var rk;
-           if (Tk._audioUnlocked) return;
-           null === (rk = Tk._autoResume) || void 0 === rk || rk.call(Tk);
-           const Yk = kk.createBufferSource();
-           Yk.buffer = Rk, Yk.connect(kk.destination), Yk.start(0), kk.resume().catch((() => {})), Yk.onended = () => {
-             Yk.disconnect(0), Tk._audioUnlocked = !0, jk.abort();
- ... (1 more removed lines; see GitHub link above)
+       }), [DE, cE]);
+       return (0, JE.jsxs)(BE.i, {
+         close: mE,
+         className: "CreatorAgreementPopup",
+         title: "creatorMonetise:agreementTitle",
+         padStartsOn: "content",
+         confirm: {
+           text: bE ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
+           disabled: !bE || AE,
+           loading: AE,
+           onClick: () => {
+             "ok" === (null === CE || void 0 === CE ? void 0 : CE.outcome) && (PE(!0), TE(null), (0, qE.c)(DE, CE.agreement.version).then((EE => {
+               "accepted" === EE.outcome ? (XE(), mE()) : "refused" === EE.outcome ? (TE({
+                 kind: "refused",
+                 version: CE.agreement.version
+               }), PE(!1), hE()) : (TE({
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L127-L128` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/138.js#L212-L214) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/138.js#L127-L128)

```diff
-         ck = () => {
-           bk(), Yk()
+         cancel: {
+           text: "general:cancel",
+           onClick: mE
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L130-L136` → after: `L216-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L216-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/138.js#L216-L719) · [Before (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/138.js#L130-L136)

```diff
-         yk = Rk => {
-           if (bk(), "inTap" === rk) {
-             if ("running" === kk.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Yk()
-           } else "afterPaint" === rk && (rk = "queued", (0, Qk.e)(Rk.timeStamp, (() => {
-             rk = "inTap", Yk()
-           })))
+         footer: jE && (0, JE.jsx)("div", {
+           className: "CreatorAgreementError",
+           children: OE(jE)
+         }),
+         children: ["ok" === (null === CE || void 0 === CE ? void 0 : CE.outcome) && (0, JE.jsx)(fE.d, {
+           className: "CreatorAgreementText",
+           padDefaultFocus: !0,
+           onScrolledToEnd: HE,
+           children: CE.agreement.sections.map((EE => {
+             let {
+               title: mE,
+               paragraphs: XE
+             } = EE;
+             return (0, JE.jsxs)("section", {
+               children: [(0, JE.jsx)("h3", {
+                 children: mE
+ ... (488 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L138-L140` → after: `L721-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L721-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/138.js#L721-L770) · [Before (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/138.js#L138-L140)

```diff
-       for (const Qk of ["touchstart", "touchend"]) document.addEventListener(Qk, ck, {
-         capture: !0,
-         signal: jk.signal
+         this.prefetched = mE;
+         const XE = () => {
+           this.prefetched === mE && (this.prefetched = null)
+         };
+         return mE.response.then((EE => {
+           "ok" !== EE.outcome && XE()
+         }), XE), XE
+       }
+       load(EE) {
+         const mE = this.prefetched;
+         return this.prefetched = null, (null === mE || void 0 === mE ? void 0 : mE.userContext) === EE ? mE.response : this.fetch(EE)
+       }
+       fetch(EE) {
+         const mE = OE.b.makeSocialApiRequest("/social/creator-monetisation/agreement", EE, {}, {
+           retries: 2
+         });
+ ... (34 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L142-L145` → after: `L772-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L772-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/138.js#L772-L809) · [Before (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/138.js#L142-L145)

```diff
-       for (const Qk of wk.c) document.addEventListener(Qk, yk, {
-         capture: !0,
-         signal: jk.signal
-       })
+       (0, uE.useEffect)((() => {
+         if (!XE) return;
+         let mE = !1;
+         return UE((EE => "loaded" === EE.status && !0 === (null === pE || void 0 === pE ? void 0 : pE(EE.data)) ? EE : {
+           status: "loading"
+         })), EE().then((EE => {
+           mE || UE({
+             status: "loaded",
+             data: EE
+           })
+         })).catch((EE => {
+           console.error(OE, EE), mE || UE({
+             status: "error"
+           })
+         })), () => {
+           mE = !0
+ ... (22 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L147-L154` → after: `L811-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L811-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/138.js#L811-L822) · [Before (L147-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/138.js#L147-L154)

```diff
-     let Bk = 0;
-     const Ik = null === (rk = Tk._autoSuspend) || void 0 === rk ? void 0 : rk.bind(Yk.Howler);
- 
-     function dk() {
-       Kk();
-       const {
-         ctx: kk,
-         masterGain: Rk
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(7071),
+       UE = XE(1412);
+ 
+     function DE(EE) {
+       let {
+         children: mE,
+         className: XE,
+         padDefaultFocus: OE = !1,
+         onScrolledToEnd: DE
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L156-L210` → after: `L824-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L824-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/138.js#L824-L842) · [Before (L156-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/138.js#L156-L210)

```diff
-       return kk && Rk ? {
-         ctx: kk,
-         destination: Rk,
-         holdAwake: kk => {
-           var Rk, jk;
-           (Bk += kk ? 1 : -1, kk) ? null === (Rk = Tk._autoResume) || void 0 === Rk || Rk.call(Tk): null === (jk = Tk._autoSuspend) || void 0 === jk || jk.call(Tk)
-         },
-         sleep: () => {
-           var Rk;
-           if (Bk > 0 || "suspending" === Tk.state || "running" !== kk.state) return;
-           lk(), null === (Rk = Tk._autoSuspend) || void 0 === Rk || Rk.call(Tk);
-           const jk = Tk._suspendTimer;
-           if (null === jk || void 0 === jk) return;
-           clearTimeout(jk), Tk._suspendTimer = null, Tk.state = "suspending";
-           const rk = () => {
-             var kk, Rk;
- ... (39 more removed lines; see GitHub link above)
+       const qE = (0, uE.useRef)(null),
+         {
+           after: CE
+         } = (0, lE.g)(qE, "y");
+       return (0, uE.useEffect)((() => {
+         CE || null === DE || void 0 === DE || DE()
+       }), [CE, DE]), (0, UE.jsx)("div", {
+         ref: qE,
+         className: pE()("ScrollToEndText", XE, {
+           ScrollToEndTextMoreBelow: CE
+         }),
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         "data-pad-default-focus": OE || void 0,
+         children: mE
+       })
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L5-L819` → after: `L4-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/139.js#L4-L116) · [Before (L5-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/139.js#L5-L819)

```diff
-   7877: (kk, Rk, jk) => {
-     var rk;
-     ! function() {
-       var Yk = function() {
-         this.init()
-       };
-       Yk.prototype = {
-         init: function() {
-           var kk = this || Qk;
-           return kk._counter = 1e3, kk._html5AudioPool = [], kk.html5PoolSize = 10, kk._codecs = {}, kk._howls = [], kk._muted = !1, kk._volume = 1, kk._canPlayEvent = "canplaythrough", kk._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, k … [truncated]
-         },
-         volume: function(kk) {
-           var Rk = this || Qk;
-           if (kk = parseFloat(kk), Rk.ctx || Ek(), "undefined" !== typeof kk && kk >= 0 && kk <= 1) {
-             if (Rk._volume = kk, Rk._muted) return Rk;
-             Rk.usingWebAudio && Rk.masterGain.gain.setValueAtTime(kk, Qk.ctx.currentTime);
- ... (799 more removed lines; see GitHub link above)
+   7961: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => cE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1897),
+       lE = XE(2001),
+       UE = XE(5207),
+       DE = XE(848),
+       qE = XE(5154),
+       CE = XE(6553),
+       IE = XE(1412);
+ 
+     function cE(EE) {
+       let {
+ ... (97 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L821-L830` → after: `L118-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L118-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/139.js#L118-L229) · [Before (L821-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/139.js#L821-L830)

```diff
-         }), Qk;
-         if (jk = "number" !== typeof jk ? Qk._orientation[1] : jk, rk = "number" !== typeof rk ? Qk._orientation[2] : rk, "undefined" === typeof Yk) {
-           if ("number" !== typeof kk) return Qk._orientation;
-           Qk._orientation = [kk, jk, rk]
-         }
-         for (var wk = Qk._getSoundIds(Yk), Tk = 0; Tk < wk.length; Tk++) {
-           var ck = Qk._soundById(wk[Tk]);
-           if (ck) {
-             if ("number" !== typeof kk) return ck._orientation;
-             ck._orientation = [kk, jk, rk], ck._node && (ck._panner || (ck._pos || (ck._pos = Qk._pos || [0, 0, -.5]), Rk(ck, "spatial")), "undefined" !== typeof ck._panner.orientationX ? (ck._panner.orientationX.setValueAtTime(kk, Howler.ctx.currentTime), ck._panner.orientationY … [truncated]
+         })]
+       })
+     }
+ 
+     function jE() {
+       const {
+         t: EE
+       } = (0, qE.F)(), mE = (0, AE.useNavigatePreserveSearch)(), {
+         userContext: XE,
+         isUserContextUpdating: OE
+       } = (0, CE.d)(), {
+         isCreating: JE,
+         create: TE
+       } = (0, PE.i)(), [jE, zE] = (0, uE.useState)(null), [QE, SE] = (0, uE.useState)(null), [iE, sE] = (0, uE.useState)(!1);
+       (0, uE.useEffect)((() => {
+         OE || (sE(!1), IE.b.getPublishedGamePreviews(XE, {
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L832-L858` → after: `L231-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L231-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/139.js#L231-L294) · [Before (L832-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/139.js#L832-L858)

```diff
-         }
-         return Qk
-       }, Howl.prototype.pannerAttr = function() {
-         var kk, jk, rk, Yk = this,
-           Qk = arguments;
-         if (!Yk._webAudio) return Yk;
-         if (0 === Qk.length) return Yk._pannerAttr;
-         if (1 === Qk.length) {
-           if ("object" !== typeof Qk[0]) return (rk = Yk._soundById(parseInt(Qk[0], 10))) ? rk._pannerAttr : Yk._pannerAttr;
-           kk = Qk[0], "undefined" === typeof jk && (kk.pannerAttr || (kk.pannerAttr = {
-             coneInnerAngle: kk.coneInnerAngle,
-             coneOuterAngle: kk.coneOuterAngle,
-             coneOuterGain: kk.coneOuterGain,
-             distanceModel: kk.distanceModel,
-             maxDistance: kk.maxDistance,
-             refDistance: kk.refDistance,
- ... (11 more removed lines; see GitHub link above)
+         }), KE && (0, HE.jsx)(hE, {})]
+       })
+     }
+   },
+   7977: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE,
+       e: () => pE
+     });
+     var uE = XE(2071),
+       OE = XE(1412);
+ 
+     function pE(EE) {
+       let {
+         thumbnail: mE,
+         name: XE
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L860-L894` → after: `L296-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/139.js#L296-L304) · [Before (L860-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/139.js#L860-L894)

```diff
-         } else 2 === Qk.length && (kk = Qk[0], jk = parseInt(Qk[1], 10));
-         for (var wk = Yk._getSoundIds(jk), Tk = 0; Tk < wk.length; Tk++)
-           if (rk = Yk._soundById(wk[Tk])) {
-             var ck = rk._pannerAttr;
-             ck = {
-               coneInnerAngle: "undefined" !== typeof kk.coneInnerAngle ? kk.coneInnerAngle : ck.coneInnerAngle,
-               coneOuterAngle: "undefined" !== typeof kk.coneOuterAngle ? kk.coneOuterAngle : ck.coneOuterAngle,
-               coneOuterGain: "undefined" !== typeof kk.coneOuterGain ? kk.coneOuterGain : ck.coneOuterGain,
-               distanceModel: "undefined" !== typeof kk.distanceModel ? kk.distanceModel : ck.distanceModel,
-               maxDistance: "undefined" !== typeof kk.maxDistance ? kk.maxDistance : ck.maxDistance,
-               refDistance: "undefined" !== typeof kk.refDistance ? kk.refDistance : ck.refDistance,
-               rolloffFactor: "undefined" !== typeof kk.rolloffFactor ? kk.rolloffFactor : ck.rolloffFactor,
-               panningModel: "undefined" !== typeof kk.panningModel ? kk.panningModel : ck.panningModel
-             };
-             var yk = rk._panner;
-             yk ? (yk.coneInnerAngle = ck.coneInnerAngle, yk.coneOuterAngle = ck.coneOuterAngle, yk.coneOuterGain = ck.coneOuterGain, yk.distanceModel = ck.distanceModel, yk.maxDistance = ck.maxDistance, yk.refDistance = ck.refDistance, yk.rolloffFactor = ck.rolloffFactor, yk.pann … [truncated]
- ... (19 more removed lines; see GitHub link above)
+         }), (0, lE.jsx)("tbody", {
+           children: XE.map(((EE, mE) => (0, lE.jsx)(uE.Fragment, {
+             children: UE(EE, mE)
+           }, OE(EE))))
+         })]
+       })
+     }
+   },
+   7955: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   55394: kk => {
+   7961: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => cE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1897),
+       lE = XE(2001),
+       UE = XE(5207),
+       DE = XE(848),
+       qE = XE(5154),
+       CE = XE(6553),
+       IE = XE(1412);
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L6-L7` → after: `L19-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L19-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L19-L44) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L6-L7)

```diff
-       var Rk = new Error("Cannot find module '" + kk + "'");
-       throw Rk.code = "MODULE_NOT_FOUND", Rk
+       let {
+         game: mE
+       } = EE;
+       const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         uE = (0, qE.e)(mE, XE),
+         cE = (0, UE.g)(uE),
+         LE = void 0 !== cE.blurhash;
+       return (0, IE.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
+           loaderType: "Secondary"
+         }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
+           className: OE()("SchematicImage", CE.k, {
+             SchematicImageFadeIn: cE.fadeIn && !LE
+           }),
+           style: (0, CE.g)(cE),
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L11-L14` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L47-L49) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L11-L14)

```diff
-   55460: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => rk,
-       d: () => Yk
+   9645: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => xE
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L16` → after: `L51-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L51-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L51-L90) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L16)

```diff
-     const rk = "Sends one question to the AI",
+     XE(7955);
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(452),
+       UE = XE(1362),
+       DE = XE(441),
+       qE = XE(1353),
+       CE = XE(1530),
+       IE = XE(2032),
+       cE = XE(6577),
+       LE = XE(1441),
+       ME = XE(7961),
+       eE = XE(4915),
+       AE = XE(1991),
+       PE = XE(7062),
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L18-L3231` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L92-L95) · [Before (L18-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L18-L3231)

```diff
-         title: rk,
-         "data-asks-ai": !0
-       }
-   },
-   55367: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => rk
-     });
-     const rk = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- ... (3198 more removed lines; see GitHub link above)
+         playsPerDay: null,
+         avgPlaytimeMinutes: null,
+         retention: null
+       };
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4438-L4440` → after: `L98-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L98-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L98-L112) · [Before (L4438-L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4438-L4440)

```diff
-       return {
-         notAfter: kk
-       }
+       let {
+         position: mE
+       } = EE;
+       const XE = hE.c[mE];
+       return (0, zE.jsxs)("td", {
+         className: pE()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== XE,
+           [`StudioLeaderboardTopPosition${mE}`]: void 0 !== XE
+         }),
+         children: [void 0 !== XE && (0, zE.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: XE,
+           alt: ""
+         }), mE]
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4457` → after: `L116-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L116-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L116-L132) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4457)

```diff
-       return Rk => ck(Rk, kk)
+       let {
+         discoverability: mE
+       } = EE;
+       const {
+         playsPerDay: XE,
+         avgPlaytimeMinutes: OE,
+         retention: pE
+       } = null === mE ? fE : (0, cE.h)(mE);
+       return (0, zE.jsxs)(uE.Fragment, {
+         children: [(0, zE.jsx)("td", {
+           children: null !== XE ? (0, cE.b)(XE) : "-"
+         }), (0, zE.jsx)("td", {
+           children: null !== OE ? (0, cE.e)(OE) : "-"
+         }), (0, zE.jsx)("td", {
+           children: null !== pE ? (0, cE.f)(pE) : "-"
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4461` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L136-L142) · [Before (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4461)

```diff
-       return Rk => !kk.test(Rk.input.slice(0, Rk.index))
+       let {
+         discoverability: mE
+       } = EE;
+       return (0, zE.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === mE || void 0 === mE ? void 0 : mE.engagementScore) ? (0, DE.F)(Math.round(mE.engagementScore)) : "-"
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4464-L4466` → after: `L145-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L145-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L145-L159) · [Before (L4464-L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4464-L4466)

```diff
-     function ck(kk, Rk) {
-       return kk.index > 0 && new RegExp(`[${Rk}]`).test(kk.input[kk.index - 1])
-     }
+     function xE() {
+       var EE, mE;
+       const {
+         t: XE
+       } = (0, CE.F)(), OE = (0, TE.useNavigatePreserveSearch)(), {
+         userContext: pE,
+         isUserContextUpdating: hE
+       } = (0, LE.d)(), fE = (0, bE.r)(), [xE, NE] = (0, yE.l)(), FE = (wE = xE.get(iE), QE.some((EE => EE.scope === wE)) ? wE : RE);
+       var wE;
+       const GE = function(EE) {
+           return lE.kb.includes(EE) ? EE : null
+         }(xE.get(sE)),
+         vE = (0, yE.e)(xE.get(yE.b)),
+         [nE, VE] = (0, uE.useState)(null),
+         [YE, kE] = (0, uE.useState)(!1);
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4468-L4487` → after: `L161-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L161-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L161-L191) · [Before (L4468-L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4468-L4487)

```diff
-     function yk(kk, Rk, jk) {
-       return function(kk) {
-         return void 0 !== kk && "function" !== typeof kk
-       }(jk) ? function(kk, Rk, jk) {
-         const rk = Rk.flags.replace(/[gy]/g, ""),
-           Yk = new RegExp(`[^${jk}](?:${Rk.source})`, `${rk}g`),
-           Qk = [],
-           wk = jk => {
-             const rk = jk.index + jk[0].length;
-             return ("" === jk[0] ? Ck(kk, Rk, rk) : rk) - 1
-           },
-           Tk = new RegExp(`(?:${Rk.source})`, `${rk}y`).exec(kk);
-         if (Tk) {
-           if (Qk.push(Tk), !Rk.global) return Qk;
-           Yk.lastIndex = wk(Tk)
-         }
- ... (4 more removed lines; see GitHub link above)
+       function rE(EE) {
+         NE((mE => {
+           (0, yE.f)(mE, iE, EE.scope === RE ? null : EE.scope), (0, yE.f)(mE, sE, EE.category), (0, yE.i)(mE, EE.page)
+         }))
+       }
+       const ZE = !hE && pE.playerHasRank("developer"),
+         dE = ZE && "allGames" === FE,
+         aE = ZE && "dormantGames" === FE;
+       (0, uE.useEffect)((() => {
+         if (hE) return;
+         let EE = !1;
+         return VE(null), kE(!1), IE.b.getPublishedGamePreviews(pE, {
+           searchQuery: null,
+           pageNumber: vE,
+           pageSize: SE,
+           onlyFavouriteGames: !1,
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4489-L4499` → after: `L193-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L193-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L193-L395) · [Before (L4489-L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4489-L4499)

```diff
-         return Qk
-       }(kk, Rk, jk.notAfter) : function(kk, Rk, jk) {
-         const rk = new RegExp(Rk.source, `${Rk.flags.replace(/[gy]/g,"")}g`),
-           Yk = [];
-         for (let Qk = rk.exec(kk); Qk; Qk = rk.exec(kk))
-           if (!jk || jk(Qk)) {
-             if (Yk.push(Qk), !Rk.global) break;
-             "" === Qk[0] && (rk.lastIndex = Ck(kk, Rk, rk.lastIndex))
-           } else rk.lastIndex = Ck(kk, Rk, Qk.index);
-         return Yk
-       }(kk, Rk, jk)
+       }), [hE, dE, aE, GE, vE, pE]);
+       const tE = null !== (EE = null === nE || void 0 === nE ? void 0 : nE.results) && void 0 !== EE ? EE : null,
+         Em = function(EE, mE, XE) {
+           const [OE, pE] = (0, uE.useState)({}), lE = XE ? (null !== EE && void 0 !== EE ? EE : []).flatMap((EE => "firstPartyGame" === EE.type ? [(0, UE.g)(EE.gameNameWithVariation, !0)] : [])).join(",") : "", DE = (0, uE.useMemo)((() => "" === lE ? [] : lE.split(",")), [lE]);
+           return (0, uE.useEffect)((() => {
+             if (0 === DE.length) return void pE({});
+             let EE = !1;
+             return IE.b.getGamesByAnalyticsIds(mE, DE).then((mE => {
+               EE || pE(mE)
+             })).catch((EE => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", EE)
+             })), () => {
+               EE = !0
+             }
+           }), [DE, mE]), OE
+         }(tE, pE, ZE),
+ ... (187 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4502-L4506` → after: `L406-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L406-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L406-L420) · [Before (L4502-L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4502-L4506)

```diff
-     function Uk(kk, Rk, jk, rk) {
-       let Yk = "",
-         Qk = 0;
-       for (const wk of yk(kk, Rk, jk)) Yk += kk.slice(Qk, wk.index) + rk(wk), Qk = wk.index + wk[0].length;
-       return Yk + kk.slice(Qk)
+     function pE(EE) {
+       let {
+         thumbnail: mE,
+         name: XE
+       } = EE;
+       return (0, OE.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, OE.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: mE
+         }), (0, OE.jsx)("span", {
+           className: "StudioTableGameName",
+           children: XE
+         })]
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4509-L4513` → after: `L423-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L423-L431) · [Before (L4509-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4509-L4513)

```diff
-     function Ak(kk, Rk, jk) {
-       const rk = [];
-       let Yk = 0;
-       for (const Qk of yk(kk, Rk, jk)) rk.push(kk.slice(Yk, Qk.index)), Yk = Qk.index + Qk[0].length;
-       return [...rk, kk.slice(Yk)]
+     function lE(EE) {
+       let {
+         game: mE
+       } = EE;
+       return (0, OE.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, uE.o)(mE),
+         alt: ""
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4515-L4518` → after: `L433-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L433-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L433-L441) · [Before (L4515-L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4515-L4518)

```diff
- 
-     function Ck(kk, Rk, jk) {
-       var rk;
-       return jk + (Rk.unicode && (null !== (rk = kk.codePointAt(jk)) && void 0 !== rk ? rk : 0) > 65535 ? 2 : 1)
+   },
+   9493: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => uE
+     });
+     const uE = {
+       1: XE(9496),
+       2: XE(9499),
+       3: XE(9503)
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4521` → after: `L444-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L444-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L444-L452) · [Before (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4521)

```diff
-   55439: kk => {
+   7970: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => UE
+     });
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(1412);
+ 
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4523-L4524` → after: `L454-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L454-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L454-L474) · [Before (L4523-L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4523-L4524)

```diff
-       var Rk = new Error("Cannot find module '" + kk + "'");
-       throw Rk.code = "MODULE_NOT_FOUND", Rk
+       let {
+         columns: mE,
+         rows: XE,
+         getRowKey: OE,
+         renderRow: UE,
+         className: DE
+       } = EE;
+       return (0, lE.jsxs)("table", {
+         className: pE()("Table", DE),
+         children: [(0, lE.jsx)("thead", {
+           children: (0, lE.jsx)("tr", {
+             children: mE.map((EE => (0, lE.jsx)("th", {
+               children: EE.header
+             }, EE.key)))
+           })
+         }), (0, lE.jsx)("tbody", {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4528-L4535` → after: `L477-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/140.js#L477-L486) · [Before (L4528-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/140.js#L4528-L4535)

```diff
-   55390: () => {},
-   55429: () => {},
-   55413: () => {},
-   55446: () => {},
-   55421: () => {},
-   55417: () => {},
-   55406: () => {},
-   55437: () => {}
+   7955: () => {},
+   9496: EE => {
+     EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   9499: EE => {
+     EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   9503: EE => {
+     EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L18` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L4-L5) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L4-L18)

```diff
-   10068: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Ck,
-       i: () => Ek,
-       k: () => Ak,
-       n: () => Gk
-     });
-     var rk = jk(76),
-       Yk = jk(7891),
-       Qk = jk(2015),
-       wk = jk(7887),
-       Tk = jk(10076),
-       ck = jk(1454);
-     const yk = "shaderPackListingView",
-       Uk = "shaderPackListingFilterOpen";
+   8052: (EE, mE, XE) => {
+     var uE = XE(8061);
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L20-L24` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L7) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L20-L24)

```diff
-     function Ak() {
-       var kk;
-       const [Rk, jk] = (0, Tk.c)(yk, Yk.L[0]);
-       return [null !== (kk = Yk.L.find((kk => kk === Rk))) && void 0 !== kk ? kk : Yk.L[0], jk]
-     }
+     function OE() {}
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L26-L30` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L9-L16) · [Before (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L26-L30)

```diff
-     function Ck() {
-       (0, rk.useEffect)((() => () => {
-         window.location.pathname.startsWith(wk.X) || (0, wk.q)()
-       }), [])
-     }
+     function pE() {}
+     pE.resetWarningCache = OE, EE.exports = function() {
+       function EE(EE, mE, XE, OE, pE, lE) {
+         if (lE !== uE) {
+           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw UE.name = "Invariant Violation", UE
+         }
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L32-L33` → after: `L18-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L18-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L18-L45) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L32-L33)

```diff
-     function Ek() {
-       return (0, Tk.c)(Uk, !1)
+       function mE() {
+         return EE
+       }
+       EE.isRequired = EE;
+       var XE = {
+         array: EE,
+         bigint: EE,
+         bool: EE,
+         func: EE,
+         number: EE,
+         object: EE,
+         string: EE,
+         symbol: EE,
+         any: EE,
+         arrayOf: mE,
+         element: EE,
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L36` → after: `L87-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L87-L93) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L36)

```diff
-     function Gk() {
+     function RE(EE) {
+       var mE, XE, UE, RE;
+       let {
+         gameNameWithVariation: BE,
+         close: fE,
+         initialDefaultGamemode: KE
+       } = EE;
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L38-L40` → after: `L95-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L95-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L95-L133) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L38-L40)

```diff
-         userContext: kk,
-         isUserContextUpdating: Rk
-       } = (0, ck.d)(), [jk, Yk] = (0, rk.useState)(null), wk = (0, rk.useRef)(new Set);
+         t: gE
+       } = (0, eE.F)(), WE = (0, PE.useNavigatePreserveSearch)(), [xE, NE] = (0, pE.useState)("Enter"), [FE, wE] = (0, pE.useState)(""), GE = pE.useRef(null), vE = null === (mE = bE.c[BE]) || void 0 === mE ? void 0 : mE.showWorldsInsteadOfCustomLobbies, nE = vE ? 1 : null === (XE  … [truncated]
+       KE || (KE = "classic_creative" === BE || "classic_creativeFlat" === BE ? "creative" : "classic" === BE ? "peaceful" : "survival");
+       const kE = {
+         baseOptions: {
+           gameNameWithVariation: vE ? "classic" : BE,
+           name: "",
+           visibility: "unlisted"
+         },
+         listedOptions: {
+           description: "",
+           color: "",
+           emojis: ""
+         },
+         mapOptions: {
+           mapType: "classic_creativeFlat" === BE ? "flat" : "default",
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L43-L46` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L136-L142) · [Before (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L43-L46)

```diff
-         Yk((jk => {
-           const rk = new Set(jk);
-           return Rk ? rk.add(kk) : rk.delete(kk), rk
-         }))
+         ZE({
+           ...rE,
+           baseOptions: {
+             ...rE.baseOptions,
+             [EE]: mE
+           }
+         })
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L48-L69` → after: `L144-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L144-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L144-L162) · [Before (L48-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L48-L69)

```diff
-       return (0, rk.useEffect)((() => {
-         if (Rk) return;
-         let jk = !1;
-         return Qk.d.getFavouriteShaderPacks(kk).then((kk => {
-           jk || Yk(new Set(kk))
-         })).catch((kk => {
-           console.error("Failed to get favourite shader packs", kk), jk || Yk(new Set)
-         })), () => {
-           jk = !0
-         }
-       }), [kk, Rk]), {
-         isFavourite: kk => null === jk ? null : jk.has(kk),
-         toggle: function(Rk) {
-           if (null === jk || wk.current.has(Rk)) return;
-           wk.current.add(Rk);
-           const rk = !jk.has(Rk);
- ... (6 more removed lines; see GitHub link above)
+ 
+       function Em(EE, mE) {
+         ZE({
+           ...rE,
+           listedOptions: {
+             ...rE.listedOptions,
+             [EE]: mE
+           }
+         })
+       }
+ 
+       function mm(EE, mE) {
+         ZE({
+           ...rE,
+           worldOptions: {
+             ...rE.worldOptions,
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L73` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L541) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L73)

```diff
-   7887: (kk, Rk, jk) => {
+   38320: (EE, mE, XE) => {
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L75-L100` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L543) · [Before (L75-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L75-L100)

```diff
-       $: () => yk,
-       A: () => Gk,
-       C: () => tk,
-       D: () => ik,
-       E: () => Lk,
-       F: () => Bk,
-       H: () => zk,
-       K: () => Ak,
-       N: () => Hk,
-       R: () => Dk,
-       U: () => fk,
-       W: () => Nk,
-       X: () => wk,
-       _: () => vk,
-       ab: () => Tk,
-       cb: () => xk,
- ... (10 more removed lines; see GitHub link above)
+       c: () => DE
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L102-L107` → after: `L545-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L545-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L545-L549) · [Before (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L102-L107)

```diff
-     var rk = jk(7891),
-       Yk = jk(761),
-       Qk = jk(7029);
-     const wk = "/shader-packs",
-       Tk = `${wk}/publish`,
-       ck = "/docs/shaders";
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(86),
+       lE = XE(7071),
+       UE = XE(1412);
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L110` → after: `L552-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L552-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L552-L566) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L110)

```diff
-       return `${wk}/${encodeURIComponent(kk)}`
+       let {
+         locked: mE,
+         children: XE
+       } = EE;
+       const uE = (0, pE.useRef)(null),
+         DE = (0, lE.g)(uE, "y");
+       return (0, UE.jsx)("div", {
+         ref: uE,
+         className: OE()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: DE.before,
+           CreateCustomLobbyBodyMoreBelow: DE.after
+         }),
+         "data-pad-ignore": mE || void 0,
+         children: XE
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L112` → after: `L568-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L568-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L568-L582) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L112)

```diff
-     let Uk = null;
+   },
+   38306: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => cE,
+       d: () => ME
+     });
+     var uE = XE(86),
+       OE = XE(1850),
+       pE = XE(1530),
+       lE = XE(2001),
+       UE = XE(6525),
+       DE = XE(7992),
+       qE = XE(1607),
+       CE = XE(1640),
+       IE = XE(1412);
```

#### 14. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L115-L123` → after: `L585-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L585-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L585-L618) · [Before (L115-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L115-L123)

```diff
-       Uk = kk
-     }
- 
-     function Ck() {
-       return Uk
-     }
- 
-     function Ek() {
-       Uk = null
+       let {
+         loading: mE,
+         schematics: XE,
+         onSchematicPicked: uE,
+         selectedSchematicIdList: OE = [],
+         disableAutoExport: DE
+       } = EE;
+       const {
+         t: qE
+       } = (0, pE.F)();
+       return (0, IE.jsxs)("div", {
+         className: "SchematicList",
+         children: [mE && (0, IE.jsx)(lE.b, {}), !mE && 0 === XE.length && (0, IE.jsx)("div", {
+           className: "NoSchematicsText",
+           children: qE("worldBuilder:noSavedSchematic")
+         }), !mE && XE.map((EE => (0, IE.jsx)(UE.f, {
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L127` → after: `L622-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L622-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L622-L665) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L127)

```diff
-       return kk.playerHasRank("developer") || kk.playerHasRank("admin")
+       let {
+         ownedSchematics: mE,
+         currentWorldSchematicId: XE,
+         onClose: OE
+       } = EE;
+       const {
+         t: lE
+       } = (0, pE.F)(), [UE, LE] = (0, uE.useState)(null);
+       return (0, IE.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === UE && (0, IE.jsxs)(IE.Fragment, {
+           children: [(0, IE.jsx)(CE.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: lE("worldBuilder:schematicList")
+           }), (0, IE.jsxs)("div", {
+ ... (28 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L139-L140` → after: `L668-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L668-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L668-L683) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L139-L140)

```diff
-     function bk(kk, Rk) {
-       return kk.withFeatures.includes(Rk) ? "with" : kk.withoutFeatures.includes(Rk) ? "without" : null
+     function ME(EE) {
+       let {
+         ownedSchematics: mE,
+         currentWorldSchematicId: XE,
+         onClose: uE
+       } = EE;
+       OE.NotificationProvider.showCustomPopup({
+         body: EE => (0, IE.jsx)(LE, {
+           ownedSchematics: mE,
+           currentWorldSchematicId: XE,
+           onClose: EE
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: uE,
+         unlockPointerKey: "schematicListPopup"
+       })
```

#### 17. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L144` → after: `L701-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L701-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L701-L726) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L144)

```diff
-       return null === kk ? "with" : "with" === kk ? "without" : null
+       let {
+         game: mE
+       } = EE;
+       const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         uE = (0, qE.e)(mE, XE),
+         cE = (0, UE.g)(uE),
+         LE = void 0 !== cE.blurhash;
+       return (0, IE.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
+           loaderType: "Secondary"
+         }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
+           className: OE()("SchematicImage", CE.k, {
+             SchematicImageFadeIn: cE.fadeIn && !LE
+           }),
+           style: (0, CE.g)(cE),
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L148` → after: `L748-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L748-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L748-L866) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L148)

```diff
-       return "with" === kk ? "only" : null === kk ? "include" : void 0
+       let {
+         folderName: mE,
+         onTexturePackUpdated: OE,
+         disabled: AE = !1,
+         maxFileSizeMb: PE,
+         packOwner: oE
+       } = EE;
+       const {
+         t: JE
+       } = (0, DE.F)(), [TE, yE] = (0, uE.useState)(!1), [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(null), zE = (0, uE.useRef)(null);
+       async function QE(EE) {
+         yE(!0);
+         try {
+           const mE = await (0, qE.m)(EE);
+           if ("customGame" === oE && (0, CE.i)(mE)) return void HE(JE(CE.b));
+           if (void 0 !== PE) {
+ ... (103 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L151-L157` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L881-L882) · [Before (L151-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L151-L157)

```diff
-     function dk(kk, Rk) {
-       const jk = bk(kk, Rk),
-         rk = kk => kk.filter((kk => kk !== Rk));
-       return {
-         withFeatures: null === jk ? [...kk.withFeatures, Rk] : rk(kk.withFeatures),
-         withoutFeatures: "with" === jk ? [...kk.withoutFeatures, Rk] : rk(kk.withoutFeatures)
-       }
+     function qE() {
+       return !(0, lE.isMobile)()
```

#### 20. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L168-L180` → after: `L886-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L886-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L886-L917) · [Before (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L168-L180)

```diff
-       var Rk, jk, Yk;
-       const wk = kk.get(lk),
-         Tk = (null !== (Rk = kk.get(qk)) && void 0 !== Rk ? Rk : pk).split(","),
-         ck = kk.get(Kk);
-       return {
-         section: "favourites" === wk || "mine" === wk ? wk : "explore",
-         sort: null !== (jk = rk.E.find((Rk => Rk === kk.get(Sk)))) && void 0 !== jk ? jk : ak,
-         withFeatures: Lk.filter((kk => Tk.includes(kk) && !Tk.includes(`-${kk}`))),
-         withoutFeatures: Lk.filter((kk => Tk.includes(`-${kk}`))),
-         searchQuery: (null === (Yk = kk.get(nk)) || void 0 === Yk ? void 0 : Yk.slice(0, rk.T)) || null,
-         pageNumber: (0, Qk.f)(kk.get(Qk.c)),
-         banned: "only" === ck ? "with" : "include" === ck ? null : "without"
-       }
+       let {
+         disabled: mE,
+         openFolderPicker: XE,
+         onFiles: lE
+       } = EE;
+       const {
+         t: CE
+       } = (0, pE.F)(), IE = (0, uE.useRef)(null);
+       return (0, DE.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, DE.jsx)("input", {
+           ref: IE,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (16 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L183` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L938) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L183)

```diff
-     function Fk(kk, Rk) {
+     function eE() {
```

#### 22. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L185-L187` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L940) · [Before (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L185-L187)

```diff
-       const rk = Xk(Rk);
-       (0, Qk.j)(kk, lk, "explore" === Rk.section ? null : Rk.section), (0, Qk.j)(kk, Sk, Rk.sort === ak ? null : Rk.sort), (0, Qk.j)(kk, qk, rk === pk ? null : rk), (0, Qk.j)(kk, nk, Rk.searchQuery), (0, Qk.j)(kk, Kk, null !== (jk = Ik(Rk.banned)) && void 0 !== jk ? jk : null), ( … [truncated]
-     }
+       const [, mE] = (0, pE.useReducer)((EE => EE + 1), 0);
```

#### 23. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L189-L199` → after: `L942-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L942-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L942-L987) · [Before (L189-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L189-L199)

```diff
-     function Hk(kk) {
-       const Rk = new URLSearchParams;
-       return Fk(Rk, {
-         section: "explore",
-         sort: ak,
-         withFeatures: "strict" === kk ? [kk] : [kk, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${wk}?${Rk.toString()}`
+       function XE(EE) {
+         CE.c.setFromJson(EE, "player");
+         const XE = CE.c.saveTexturePack(),
+           uE = CE.c.toJson();
+         XE.then((EE => {
+           EE && (0, LE.e)(uE)
+         })), mE()
+       }
+       async function lE(EE) {
+         if (CE.c.getId() !== EE.metaData.id) {
+           if (CE.c.getId() === OE.q.CUSTOM && CE.c.getFromFolderName()) {
+             const EE = IE.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+               subtitle: "settingsMenu:loseChangesSubtitle",
+               confirmText: "general:continue",
+               tone: "destructive",
+ ... (30 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L203` → after: `L991-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L991-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L991-L1032) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L203)

```diff
-       return Xk(kk) === pk
+       let {
+         id: mE,
+         isSelected: XE,
+         setSelected: lE,
+         disabled: CE = !1
+       } = EE;
+       const [IE, cE] = (0, pE.useState)(!0), [LE, eE] = (0, pE.useState)(""), [AE, PE] = (0, pE.useState)(""), [oE, JE] = (0, pE.useState)(""), TE = (0, pE.useRef)({});
+       return (0, pE.useEffect)((() => {
+         (0, uE.k)(mE).then((EE => {
+           var mE;
+           EE && (TE.current = EE, cE(!1), eE(TE.current.metaData.name), PE(TE.current.metaData.author), JE(null !== (mE = TE.current.metaData.previewImage) && void 0 !== mE ? mE : ""))
+         })).catch((EE => {
+           console.warn(`Failed to fetch texture pack ${mE}`, EE)
+         }))
+       }), [mE]), (0, ME.jsxs)(DE.e, {
+         level: 3,
+ ... (26 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L206-L207` → after: `L1044-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1044-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1044-L1048) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L206-L207)

```diff
-     function tk(kk) {
-       return null !== kk.searchQuery || "with" === kk.banned || Xk(kk) !== pk
+     function pE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const uE = {};
+       for (const OE in XE) uE[OE] = `\0${OE}\0`;
+       return EE(mE, uE).replace(/\0(\w+)\0/g, ((EE, mE) => XE[mE]))
```

#### 26. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L211-L214` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1052) · [Before (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L211-L214)

```diff
-       return Lk.flatMap((Rk => {
-         const jk = bk(kk, Rk);
-         return "with" === jk ? [Rk] : "without" === jk ? [`-${Rk}`] : []
-       })).join(",")
+       return null === EE.file ? null : EE.line > 0 ? `${EE.file}:${EE.line}` : EE.file
```

#### 27. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L230-L268` → after: `L1056-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1056-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1056-L1059) · [Before (L230-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L230-L268)

```diff
-       return Math.round(100 * Math.max(0, 1 - 1 / kk))
-     }
- 
-     function vk(kk, Rk, jk, Yk) {
-       const Qk = [];
-       kk.isBanned && Qk.push({
-         tone: "warning",
-         text: Yk("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: wk
-       } = kk;
-       if (null === kk.brokenError || wk && !wk.error || Qk.push({
-           tone: "warning",
-           text: Yk("shaderPackListing:ownerBroken"),
- ... (23 more removed lines; see GitHub link above)
+       const mE = new Map(EE.map((EE => [DE(EE).join("."), EE])));
+       if (0 === mE.size) return [];
+       const XE = CE([...mE.values()]);
+       return 0 === XE[0].length ? [] : XE
```

#### 28. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L272` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1063) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L272)

```diff
-       return Math.max(1, Math.round(kk / 1024))
+       return OE.map((mE => mE(EE)))
```

#### 29. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L275-L276` → after: `L1067-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1067-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1067-L1078) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L275-L276)

```diff
-     function ik(kk, Rk, jk) {
-       return kk instanceof Yk.d && kk.errorMessageForUser ? kk.errorMessageForUser : Rk(jk)
+     function CE(EE) {
+       const mE = OE.map((mE => new Set(EE.map(mE)))),
+         XE = mE.reduce(((EE, mE) => EE * mE.size), 1),
+         uE = mE.every(((EE, mE) => 1 === EE.size || EE.size === qE[mE]));
+       if (XE === EE.length && uE) return [OE.filter(((EE, XE) => 1 === mE[XE].size)).map((mE => mE(EE[0])))];
+       let pE = null;
+       for (let lE = 0; lE < OE.length; lE++) {
+         if (1 === mE[lE].size) continue;
+         const XE = IE(EE, OE[lE]).flatMap(CE);
+         (null === pE || XE.length < pE.length) && (pE = XE)
+       }
+       return pE
```

#### 30. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L287-L291` → after: `L1082-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1082-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1082-L1088) · [Before (L287-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L287-L291)

```diff
-       var jk;
-       const [Qk, wk] = (0, rk.useState)(null !== (jk = Yk.k.getItem(kk)) && void 0 !== jk ? jk : Rk);
-       return [Qk, Rk => {
-         Yk.k.setItem(kk, Rk), wk(Rk)
-       }]
+       const XE = new Map;
+       for (const OE of EE) {
+         var uE;
+         const EE = mE(OE);
+         XE.set(EE, [...null !== (uE = XE.get(EE)) && void 0 !== uE ? uE : [], OE])
+       }
+       return [...XE.values()]
```

#### 31. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L294` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1091) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L294)

```diff
-   7891: (kk, Rk, jk) => {
+   38315: (EE, mE, XE) => {
```

#### 32. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L307-L314` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1094) · [Before (L307-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L307-L314)

```diff
-       g: () => bk,
-       i: () => Dk,
-       m: () => Ek,
-       n: () => dk,
-       q: () => Gk,
-       t: () => qk,
-       x: () => ck,
-       y: () => Yk
+       e: () => IE
```

#### 33. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L316-L334` → after: `L1096-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1096-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1096-L1102) · [Before (L316-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L316-L334)

```diff
-     const rk = ["forest", "desert", "water", "night", "cave"];
-     const Yk = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       Qk = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     var uE = XE(1607),
+       OE = (XE(86), XE(1392)),
+       pE = XE.n(OE),
+       lE = XE(7094),
+       UE = XE(452),
+       DE = XE(1530),
+       qE = XE(1412);
```

#### 34. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L336-L337` → after: `L1104-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1104-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1104-L1139) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L336-L337)

```diff
-     function yk(kk, Rk) {
-       return kk.slice(0, Rk).replace(/[\uD800-\uDBFF]$/, "")
+     function CE(EE) {
+       let {
+         value: mE,
+         onChange: XE,
+         showAll: OE,
+         disabled: CE = !1
+       } = EE;
+       const {
+         t: IE
+       } = (0, DE.F)();
+       return (0, qE.jsxs)("div", {
+         className: pE()("BloxdForm GamemodeForm", {
+           BasicOptions: !OE
+         }),
+         children: [(0, qE.jsx)("div", {
+           className: "SectionTitle",
+ ... (20 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L344-L346` → after: `L1143-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1143-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1143-L1179) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L344-L346)

```diff
-       const Rk = kk,
-         jk = null === Rk || void 0 === Rk ? void 0 : Rk.files;
-       return "number" === typeof(null === Rk || void 0 === Rk ? void 0 : Rk.apiVersion) && "string" === typeof Rk.name && (null === Rk.author || "string" === typeof Rk.author) && (void 0 === Rk.keepCircleShadows || "boolean" === typeof Rk.keepCircleShadows) && "object" === typeof … [truncated]
+       let {
+         mapTypes: mE,
+         value: XE,
+         onChange: OE,
+         showAll: CE,
+         disabled: IE = !1,
+         children: cE
+       } = EE;
+       const {
+         t: LE
+       } = (0, DE.F)();
+       return (0, qE.jsxs)("div", {
+         className: pE()("BloxdForm MapTypeForm", {
+           BasicOptions: !CE
+         }),
+         children: [(0, qE.jsx)("div", {
+ ... (21 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L348` → after: `L1181-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1181-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1181-L1182) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L348)

```diff
- 
+   },
+   8105: (EE, mE, XE) => {
```

#### 37. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L350-L356` → after: `L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1184) · [Before (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L350-L356)

```diff
-       return {
-         apiVersion: Rk.apiVersion,
-         name: kk.name,
-         author: kk.ownerName,
-         description: kk.description || null,
-         keepCircleShadows: !0 === Rk.keepCircleShadows
-       }
+       return lE(EE, mE)
```

#### 38. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L361-L362` → after: `L1187-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1187-L1188) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L361-L362)

```diff
-     function bk(kk) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
+     function OE(EE, mE) {
+       return lE(pE(EE), pE(mE))
```

#### 39. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L368-L369` → after: `L1192-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1192-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1192-L1202) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L368-L369)

```diff
-       var Rk;
-       return kk === Bk || null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.startsWith(Ik)) && void 0 !== Rk && Rk
+       var mE, XE, uE, OE, pE;
+       return {
+         textureOverrides: null !== (mE = EE.textureOverrides) && void 0 !== mE ? mE : {},
+         modelOverrides: null !== (XE = EE.modelOverrides) && void 0 !== XE ? XE : {},
+         skyBoxes: null !== (uE = EE.skyBoxes) && void 0 !== uE ? uE : {},
+         customCss: null !== (OE = EE.customCss) && void 0 !== OE ? OE : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (pE = EE.animations) && void 0 !== pE ? pE : {}
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L373` → after: `L1206-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1206-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1206-L1211) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L373)

```diff
-       return `shaderPacks/${kk}/${Rk}.json`
+       if (EE === mE) return !0;
+       if ("object" !== typeof EE || "object" !== typeof mE || null === EE || null === mE || Array.isArray(EE) !== Array.isArray(mE)) return !1;
+       const XE = EE,
+         uE = mE,
+         OE = Object.keys(XE);
+       return OE.length === Object.keys(uE).length && OE.every((EE => Object.prototype.hasOwnProperty.call(uE, EE) && lE(XE[EE], uE[EE])))
```

#### 41. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L376-L377` → after: `L1227-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1227-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1227-L1230) · [Before (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L376-L377)

```diff
-     function Sk(kk, Rk, jk, rk) {
-       return null === Rk.renderId ? qk(kk, Rk.baselineVersion, jk, rk) : `${kk}/${function(kk,Rk,jk,rk){return`shaderPacks/${kk}/${Rk}/${jk}-${rk}.webp`}(Rk.packId,Rk.renderId,jk,rk)}`
+     function lE(EE) {
+       pE = {
+         pack: EE.metaData.id === uE.e ? null : EE
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L380-L381` → after: `L1233-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1233-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1233-L1234) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L380-L381)

```diff
-     function qk(kk, Rk, jk, rk) {
-       return `${kk}/${function(kk,Rk,jk){return`shaderPacks/baseline/${kk}/${Rk}-${jk}.webp`}(Rk,jk,rk)}`
+     function UE(EE) {
+       return !(null === pE || !(0, OE.g)(pE.pack, EE)) && (pE = null, !0)
```

#### 43. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L383` → after: `L1236-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1236-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/141.js#L1236-L1237) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/141.js#L383)

```diff
-   }
+   },
+   38304: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L38` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L4-L5) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L4-L38)

```diff
-   44752: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       ShaderPackCategory: () => yR
-     });
-     var rk = jk(76),
-       Yk = jk(1970),
-       Qk = jk(1528),
-       wk = jk(117),
-       Tk = jk(10111),
-       ck = jk(1032),
-       yk = jk(5746),
-       Uk = jk(10144),
-       Ak = jk(10133),
-       Ck = jk(5775),
-       Ek = jk(10138),
-       Gk = jk(5784),
- ... (19 more removed lines; see GitHub link above)
+   8052: (EE, mE, XE) => {
+     var uE = XE(8061);
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L40-L42` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L7) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L40-L42)

```diff
-     function ak(kk, Rk) {
-       return kk ? "checking" : !1 === Rk ? "noWebGpu" : "unchecked"
-     }
+     function OE() {}
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L44-L98` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L9-L14) · [Before (L44-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L44-L98)

```diff
-     function pk(kk, Rk) {
-       const jk = (0, Uk.storedPackOutcome)(kk, Rk);
-       return "none" !== jk.kind || "noCompiler" === jk.reason || "presetOff" === jk.reason && null !== kk && null !== Rk && (0, Uk.shaderPackNeedsCheck)(kk, Rk)
-     }
-     var zk = jk(1413);
-     const Fk = {
-       none: {
-         title: "shaderPack:choiceNone",
-         subtitle: "shaderPack:noneSubtitle"
-       },
-       low: {
-         title: "shaderPack:choiceLow",
-         subtitle: "shaderPack:lowSubtitle"
-       },
-       high: {
-         title: "shaderPack:choiceHigh",
- ... (39 more removed lines; see GitHub link above)
+     function pE() {}
+     pE.resetWarningCache = OE, EE.exports = function() {
+       function EE(EE, mE, XE, OE, pE, lE) {
+         if (lE !== uE) {
+           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw UE.name = "Invariant Violation", UE
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L136-L149` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L18-L19) · [Before (L136-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L136-L149)

```diff
-     function sk(kk) {
-       const Rk = Vk(),
-         jk = (0, Xk.useNavigatePreserveSearch)(),
-         Yk = (0, rk.useRef)(!1);
-       return rk => {
-         if ("newTab" !== kk) return "inPlace" === kk ? (Rk(), void jk(rk)) : void(Yk.current || (Yk.current = !0, async function() {
-           const kk = "shaderPackListing:leaveGameToBrowse";
-           return Jk.gameBridge.latest("connectedGame").replay ? (0, fk.e)(kk) : (0, fk.h)(kk)
-         }().then((kk => {
-           kk && (Rk("/"), jk(rk))
-         })).finally((() => {
-           Yk.current = !1
-         }))));
-         window.open(vk.currentUrl.mergeSearchParamsInto(rk), "_blank", "noopener")
+       function mE() {
+         return EE
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L151-L205` → after: `L21-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L21-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L21-L43) · [Before (L151-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L151-L205)

```diff
-     }
- 
-     function uk(kk) {
-       let {
-         to: Rk,
-         className: jk,
-         children: rk
-       } = kk;
-       const Yk = ik(),
-         Qk = Vk(),
-         wk = sk(Yk);
-       return "leaveGame" === Yk ? (0, zk.jsx)("a", {
-         className: jk,
-         role: "link",
-         tabIndex: 0,
-         "data-pad-focusable": !0,
- ... (39 more removed lines; see GitHub link above)
+       EE.isRequired = EE;
+       var XE = {
+         array: EE,
+         bigint: EE,
+         bool: EE,
+         func: EE,
+         number: EE,
+         object: EE,
+         string: EE,
+         symbol: EE,
+         any: EE,
+         arrayOf: mE,
+         element: EE,
+         elementType: EE,
+         instanceOf: mE,
+         node: EE,
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L207-L210` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L45) · [Before (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L207-L210)

```diff
- 
-     function Mk(kk, Rk, jk) {
-       const rk = void 0 !== Rk.preset ? Ok[kk] : void 0;
-       return void 0 !== rk ? rk : "failed" === kk && jk ? "shaderPack:notThisBrowser" : "failedRecheck" === kk && Rk.listing ? "shaderPack:statusFailedRecheckListed" : Wk[kk]
+       return XE.PropTypes = XE, XE
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L216-L221` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L71-L75) · [Before (L216-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L216-L221)

```diff
-         stored: rk,
-         checking: Yk,
-         webGpuUsable: Qk,
-         changePending: wk,
-         compiler: Tk,
-         t: ck
+         loading: mE,
+         schematics: XE,
+         onSchematicPicked: uE,
+         selectedSchematicIdList: OE = [],
+         disableAutoExport: DE
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L223-L268` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L77) · [Before (L223-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L223-L268)

```diff
-       const yk = function(kk, Rk, jk, rk, Yk) {
-           const Qk = (0, Uk.storedPackOutcome)(kk, Yk);
-           return "none" === Qk.kind ? "noCompiler" === Qk.reason ? Rk ? "checking" : "noCompiler" : "presetOff" === Qk.reason ? (0, Uk.shaderPackNeedsCheck)(kk, Yk) ? ak(Rk, jk) : "failedRecheck" : "otherApiVersion" === Qk.reason ? "wrongApiVersion" : "failed" : (0, lk.z)() ? "ha … [truncated]
-         }(rk, Yk, Qk, wk, Tk),
-         Ck = "failed" === yk || "failedRecheck" === yk,
-         Ek = Ck || "wrongApiVersion" === yk || "noCompiler" === yk,
-         Gk = "ready" === yk || "readyAfterReload" === yk,
-         Lk = Gk ? rk.validation.offInStrict : [],
-         Dk = Ck ? (0, Ak.b)(rk.validation) : null,
-         bk = null !== (Rk = null === Dk || void 0 === Dk ? void 0 : Dk.warnings) && void 0 !== Rk ? Rk : Gk && null !== (jk = rk.validation.warnings) && void 0 !== jk ? jk : [];
-       return (0, zk.jsxs)(zk.Fragment, {
-         children: [(0, zk.jsxs)("div", {
-           className: mk()("ShaderPackStatus", {
-             Ready: "ready" === yk,
-             Failed: Ek
-           }),
- ... (30 more removed lines; see GitHub link above)
+       const {
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L270-L274` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L79) · [Before (L270-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L270-L274)

```diff
-       } = kk;
-       const Yk = function(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return !1 !== kk || Sk.e ? Rk ? "readyAfterReload" : "ready" : "offNoWebGpu"
-       }(Rk, jk);
+       } = (0, pE.F)();
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L276-L281` → after: `L81-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L81-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L81-L102) · [Before (L276-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L276-L281)

```diff
-         className: mk()("ShaderPackStatus", {
-           Ready: "ready" === Yk
-         }),
-         children: ["ready" === Yk && (0, zk.jsx)(gk.e, {
-           name: "circle-check"
-         }), rk(Wk[Yk])]
+         className: "SchematicList",
+         children: [mE && (0, IE.jsx)(lE.b, {}), !mE && 0 === XE.length && (0, IE.jsx)("div", {
+           className: "NoSchematicsText",
+           children: qE("worldBuilder:noSavedSchematic")
+         }), !mE && XE.map((EE => (0, IE.jsx)(UE.f, {
+           source: {
+             type: "schematic",
+             schematic: EE
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             uE(EE)
+           },
+           isSelected: OE.includes(EE.schematicId),
+           hideCcu: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L289-L295` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L108-L110) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L289-L295)

```diff
-         pack: Rk,
-         keptAside: jk,
-         removeDisabled: rk,
-         vx: Qk,
-         paused: wk,
-         t: Tk,
-         ...ck
+         ownedSchematics: mE,
+         currentWorldSchematicId: XE,
+         onClose: OE
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L298-L301` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L113-L114) · [Before (L298-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L298-L301)

```diff
-         name: yk,
-         author: Uk,
-         description: Ak
-       } = Rk.manifest;
+         t: lE
+       } = (0, pE.F)(), [UE, LE] = (0, uE.useState)(null);
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L303-L321` → after: `L116-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L116-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L116-L129) · [Before (L303-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L303-L321)

```diff
-         className: mk()("SettingBox ShaderPackSummary", {
-           KeptAside: jk
-         }),
-         children: [(0, zk.jsxs)("div", {
-           className: "ShaderPackSummaryHeader",
-           children: [(0, zk.jsxs)("div", {
-             children: [(0, zk.jsx)("div", {
-               className: "ShaderPackName",
-               children: yk
-             }), Uk && (0, zk.jsx)("div", {
-               className: "ShaderPackAuthor",
-               children: (0, dk.k)(Tk, "shaderPack:byAuthor", {
-                 author: Uk
-               })
-             }), Ak && (0, zk.jsx)("div", {
-               className: "ShaderPackDescription",
- ... (3 more removed lines; see GitHub link above)
+         className: "SchematicListWindow",
+         children: [null === UE && (0, IE.jsxs)(IE.Fragment, {
+           children: [(0, IE.jsx)(CE.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: lE("worldBuilder:schematicList")
+           }), (0, IE.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, IE.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: lE("worldBuilder:clickSchematicForOptions")
+             }), (0, IE.jsx)(qE.e, {
+               level: 2,
+               className: "SchematicPopupSchematicListContainer",
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L323-L325` → after: `L131-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L131-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L131-L136) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L323-L325)

```diff
-                 to: (0, Dk.$)(Rk.listing.packId),
-                 className: "ShaderPackListingLink",
-                 children: Tk("shaderPackListing:openPackPage")
+                 loading: !1,
+                 schematics: mE,
+                 onSchematicPicked: EE => {
+                   LE(EE)
+                 },
+                 disableAutoExport: !1
```

#### 15. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L333-L336` → after: `L140-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L140-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L140-L148) · [Before (L333-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L333-L336)

```diff
-         }), !jk && !wk && (0, zk.jsx)(kR, {
-           stored: Rk,
-           t: Tk,
-           ...ck
+         }), null !== UE && (0, IE.jsx)(DE.g, {
+           schematic: UE,
+           inSourceWorld: UE.schematicId === XE,
+           onSchematicUpdate: EE => {
+             LE(EE)
+           },
+           onClose: () => {
+             LE(null), OE()
+           }
```

#### 16. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L366` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L155-L157) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L366)

```diff
-         setApplySettingsCallback: jk
+         ownedSchematics: mE,
+         currentWorldSchematicId: XE,
+         onClose: uE
```

#### 17. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L368-L543` → after: `L159-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L159-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L159-L167) · [Before (L368-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L368-L543)

```diff
-       const {
-         t: Ik
-       } = (0, Qk.D)(), dk = sk(ik()), [lk, Sk] = (0, rk.useState)(null), qk = TR(Lk.shaderPackPresetV2ShowsLow) && null === lk, ak = TR(Lk.shaderPackPresetV2OffersLow), Fk = (0, rk.useRef)(!1);
-       (0, rk.useEffect)((() => {
-         qk && (Fk.current = !0)
-       }), [qk]);
-       const [tk, Xk] = (0, rk.useState)(null), [xk, Jk] = (0, rk.useState)(null), [Nk, vk] = (0, rk.useState)(null), [fk] = (0, rk.useState)(ck.m), [Vk, Pk] = (0, rk.useState)(!1), [mk, hk] = (0, rk.useState)(!0), [gk, ek] = (0, rk.useState)(!1), Wk = (0, rR.b)(), [Ok, Mk] = (0,  … [truncated]
-         loading: yR,
-         error: UR,
-         setError: AR,
-         onFiles: CR
-       } = (0, Zk.h)((async kk => {
-         const Rk = await (0, Tk.loadPageShaderPackCompiler)();
-         if (!Rk) return void AR(Ik("shaderPack:compilerUnavailable"));
-         Jk(Rk);
-         const jk = (0, Uk.toStoredShaderPack)(kk, await (0, Ak.j)(Rk, kk.files));
- ... (160 more removed lines; see GitHub link above)
+       OE.NotificationProvider.showCustomPopup({
+         body: EE => (0, IE.jsx)(LE, {
+           ownedSchematics: mE,
+           currentWorldSchematicId: XE,
+           onClose: EE
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: uE,
+         unlockPointerKey: "schematicListPopup"
```

#### 18. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L547` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L171) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L547)

```diff
-   10093: (kk, Rk, jk) => {
+   7961: (EE, mE, XE) => {
```

#### 19. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L549-L550` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L173) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L549-L550)

```diff
-       e: () => Tk,
-       i: () => ck
+       c: () => cE
```

#### 20. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L552-L562` → after: `L175-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L175-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L175-L183) · [Before (L552-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L552-L562)

```diff
-     var rk = jk(1867),
-       Yk = jk(8041),
-       Qk = jk(1413);
-     const wk = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1897),
+       lE = XE(2001),
+       UE = XE(5207),
+       DE = XE(848),
+       qE = XE(5154),
+       CE = XE(6553),
+       IE = XE(1412);
```

#### 21. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L566-L568` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L187) · [Before (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L566-L568)

```diff
-         diagnostics: Rk,
-         more: jk = 0,
-         t: rk
+         game: mE
```

#### 22. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L570-L592` → after: `L189-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L189-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L189-L208) · [Before (L570-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L570-L592)

```diff
-       return (0, Qk.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [Rk.map(((kk, Rk) => {
-           const jk = (0, Yk.h)(kk),
-             Tk = function(kk, Rk) {
-               const jk = (0, Yk.d)(null !== kk && void 0 !== kk ? kk : []);
-               if (0 === jk.length) return null;
-               return jk.map((kk => kk.map((kk => Rk(wk[kk]))).join(", "))).join("; ")
-             }(kk.variants, rk);
-           return (0, Qk.jsxs)("li", {
-             children: [jk && (0, Qk.jsx)("span", {
-               className: "ShaderPackDiagnosticLocation",
-               children: jk
-             }), kk.message, Tk && (0, Qk.jsx)("span", {
-               className: "ShaderPackDiagnosticVariants",
-               children: rk("shaderPack:onlyIn", {
- ... (7 more removed lines; see GitHub link above)
+       const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         uE = (0, qE.e)(mE, XE),
+         cE = (0, UE.g)(uE),
+         LE = void 0 !== cE.blurhash;
+       return (0, IE.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
+           loaderType: "Secondary"
+         }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
+           className: OE()("SchematicImage", CE.k, {
+             SchematicImageFadeIn: cE.fadeIn && !LE
+           }),
+           style: (0, CE.g)(cE),
+           children: (0, IE.jsx)(CE.d, {
+             image: cE
+           })
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L618` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L214) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L618)

```diff
-   10102: (kk, Rk, jk) => {
+   8082: (EE, mE, XE) => {
```

#### 24. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L620-L621` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L216) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L620-L621)

```diff
-       e: () => Lk,
-       h: () => Dk
+       e: () => AE
```

#### 25. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L623-L624` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L218-L219) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L623-L624)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
+     var uE = XE(86),
+       OE = XE(1392),
```

#### 26. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L626-L634` → after: `L221-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L221-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L221-L230) · [Before (L626-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L626-L634)

```diff
-       wk = jk(7986),
-       Tk = jk(1982),
-       ck = jk(1867),
-       yk = jk(1528),
-       Uk = jk(10109),
-       Ak = jk(6178),
-       Ck = jk(8041),
-       Ek = jk(8048),
-       Gk = jk(1413);
+       lE = XE(8038),
+       UE = XE(2001),
+       DE = XE(1530),
+       qE = XE(6188),
+       CE = XE(6346),
+       IE = XE(1897),
+       cE = XE(6197),
+       LE = XE(8089),
+       ME = XE(8091),
+       eE = XE(1412);
```

#### 27. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L638-L641` → after: `L234-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L234-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L234-L238) · [Before (L638-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L638-L641)

```diff
-         busy: Rk,
-         disabled: jk,
-         onFiles: rk,
-         footer: Yk
+         folderName: mE,
+         onTexturePackUpdated: OE,
+         disabled: AE = !1,
+         maxFileSizeMb: PE,
+         packOwner: oE
```

#### 28. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L645` → after: `L242-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L242-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L242-L281) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L645)

```diff
-       } = (0, yk.D)(), {
+       } = (0, DE.F)(), [TE, yE] = (0, uE.useState)(!1), [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(null), zE = (0, uE.useRef)(null);
+       async function QE(EE) {
+         yE(!0);
+         try {
+           const mE = await (0, qE.m)(EE);
+           if ("customGame" === oE && (0, CE.i)(mE)) return void HE(JE(CE.b));
+           if (void 0 !== PE) {
+             const EE = JSON.stringify(mE).length / 1048576;
+             if (EE > PE) return void HE(JE("customTexturePack:packTooBig", {
+               size: EE.toFixed(1),
+               max: PE
+             }))
+           }
+           HE(null), jE(null), OE(mE), zE.current = mE,
+             function(EE, mE) {
+               const uE = EE.modelOverrides;
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L650` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L286) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L650)

```diff
-       } = (0, wk.e)({
+       } = (0, lE.d)({
```

#### 30. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L658-L667` → after: `L294-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L294-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L294-L308) · [Before (L658-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L658-L667)

```diff
-         ...Ak({
-           className: Qk()("ShaderPackDropZone", {
-             ActiveDrag: Lk,
-             Disabled: jk
-           })
-         }),
-         children: [(0, Gk.jsx)("input", {
-           ...Ck({
-             webkitdirectory: "true"
-           })
+         className: "CustomTexturePackContainer",
+         children: [(0, eE.jsxs)("div", {
+           className: "CustomTextureWarning",
+           children: [JE("settingsMenu:customTextureWarning"), ".", (0, eE.jsx)("br", {}), JE("settingsMenu:viewDocumentation"), ":", " ", (0, eE.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
+           })]
+         }), bE && (0, eE.jsxs)("div", {
+           className: "CustomTextureError",
+           children: [JE("general:error"), ": ", bE]
+         }), hE && (0, eE.jsx)("div", {
+           className: "CustomTextureError",
+           children: hE
```

#### 31. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L669-L670` → after: `L310-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L310-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L310-L323) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L669-L670)

```diff
-           className: "ShaderPackDropZoneBody",
-           children: [Rk && (0, Gk.jsx)(Tk.c, {}), !Rk && (0, Gk.jsxs)(Gk.Fragment, {
+           ...SE({
+             className: pE()("CustomTextureFolderUpload", {
+               ActiveDrag: sE,
+               Disabled: AE
+             })
+           }),
+           children: [(0, eE.jsx)("input", {
+             ...iE({
+               webkitdirectory: "true"
+             })
+           }), TE && (0, eE.jsx)("div", {
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, eE.jsx)(UE.b, {})
+           }), !TE && !sE && mE && (0, eE.jsxs)(eE.Fragment, {
```

#### 32. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L672-L673` → after: `L325-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L325-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L325-L336) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L672-L673)

```diff
-               className: "ShaderPackDropZoneIcon",
-               children: (0, Gk.jsx)(ck.e, {
+               className: "CustomTextureFolderUploadIcon Active",
+               children: (0, eE.jsx)(IE.d, {
+                 name: "folder-image"
+               })
+             }), (0, eE.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+               children: mE
+             })]
+           }), !TE && (sE || !mE) && (0, eE.jsxs)(eE.Fragment, {
+             children: [(0, eE.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, eE.jsx)(IE.d, {
```

#### 33. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L677-L682` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L340-L341) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L677-L682)

```diff
-               className: "ShaderPackDropZoneInstructions",
-               children: Uk((0, Ek.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
-             }), (0, Gk.jsx)(Ek.c, {
-               disabled: jk,
-               openFolderPicker: Dk,
-               onFiles: rk
+               className: "CustomTextureFolderUploadInstructions",
+               children: JE((0, ME.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 34. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L718` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L354) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L718)

```diff
-   10150: (kk, Rk, jk) => {
+   8091: (EE, mE, XE) => {
```

#### 35. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L720` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L356-L357) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L720)

```diff
-       d: () => Ck
+       d: () => CE,
+       h: () => qE
```

#### 36. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L722-L729` → after: `L359-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L359-L364) · [Before (L722-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L722-L729)

```diff
-     var rk = jk(76),
-       Yk = jk(7891),
-       Qk = jk(1528),
-       wk = jk(7887),
-       Tk = jk(1413);
-     const ck = "\ue000",
-       yk = "\ue001",
-       Uk = new RegExp(`([${ck}${yk}])`);
+     var uE = XE(86),
+       OE = XE(1991),
+       pE = XE(1530),
+       lE = XE(129),
+       UE = XE(6125),
+       DE = XE(1412);
```

#### 37. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L731-L742` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L366-L367) · [Before (L731-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L731-L742)

```diff
-     function Ak(kk) {
-       let {
-         href: Rk,
-         text: jk
-       } = kk;
-       return (0, Tk.jsx)("a", {
-         className: "ShaderPackHelpLink",
-         href: Rk,
-         target: "_blank",
-         rel: "noopener noreferrer",
-         children: jk
-       })
+     function qE() {
+       return !(0, lE.isMobile)()
```

#### 38. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L747` → after: `L372-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L372-L374) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L747)

```diff
-         className: Rk
+         disabled: mE,
+         openFolderPicker: XE,
+         onFiles: lE
```

#### 39. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L751-L765` → after: `L378-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L378-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L378-L401) · [Before (L751-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L751-L765)

```diff
-       } = (0, Qk.D)(), Ck = jk("shaderPackListing:bloxdhubHelp", {
-         site: ck,
-         docs: yk
-       }).split(Uk);
-       return (0, Tk.jsx)("p", {
-         className: Rk,
-         children: Ck.map(((kk, Rk) => kk === ck ? (0, Tk.jsx)(Ak, {
-           href: Yk.i,
-           text: Yk.c
-         }, Rk) : kk === yk ? (0, Tk.jsx)(Ak, {
-           href: wk.e,
-           text: jk("shaderPackListing:docsLinkText")
-         }, Rk) : (0, Tk.jsx)(rk.Fragment, {
-           children: kk
-         }, Rk)))
+       } = (0, pE.F)(), IE = (0, uE.useRef)(null);
+       return (0, DE.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, DE.jsx)("input", {
+           ref: IE,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(EE) {
+             const mE = Array.from(EE.target.files);
+             EE.target.value = "", lE(mE)
+           }
+         }), qE() && (0, DE.jsx)(OE.f, {
+           disabled: mE,
+           onClick: XE,
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L769` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L405) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L769)

```diff
-   7887: (kk, Rk, jk) => {
+   8077: (EE, mE, XE) => {
```

#### 41. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L788-L796` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L408) · [Before (L788-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L788-L796)

```diff
-       eb: () => Jk,
-       fb: () => dk,
-       g: () => Ik,
-       jb: () => Fk,
-       k: () => ak,
-       m: () => bk,
-       q: () => Ek,
-       t: () => Ck,
-       x: () => Zk
+       f: () => AE
```

#### 42. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L798-L812` → after: `L410-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L410-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L410-L421) · [Before (L798-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L798-L812)

```diff
-     var rk = jk(7891),
-       Yk = jk(761),
-       Qk = jk(7029);
-     const wk = "/shader-packs",
-       Tk = `${wk}/publish`,
-       ck = "/docs/shaders";
- 
-     function yk(kk) {
-       return `${wk}/${encodeURIComponent(kk)}`
-     }
-     let Uk = null;
- 
-     function Ak(kk) {
-       Uk = kk
-     }
+     var uE = XE(6188),
+       OE = XE(3007),
+       pE = XE(86),
+       lE = XE(1392),
+       UE = XE.n(lE),
+       DE = XE(1607),
+       qE = XE(2001),
+       CE = XE(6181),
+       IE = XE(1850),
+       cE = XE(8082),
+       LE = XE(8100),
+       ME = XE(1412);
```

#### 43. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L815-L816` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L424-L425) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L815-L816)

```diff
-       return Uk
-     }
+       var EE;
+       const [, mE] = (0, pE.useReducer)((EE => EE + 1), 0);
```

#### 44. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L818-L819` → after: `L427-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L427-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L427-L472) · [Before (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L818-L819)

```diff
-     function Ek() {
-       Uk = null
+       function XE(EE) {
+         CE.c.setFromJson(EE, "player");
+         const XE = CE.c.saveTexturePack(),
+           uE = CE.c.toJson();
+         XE.then((EE => {
+           EE && (0, LE.e)(uE)
+         })), mE()
+       }
+       async function lE(EE) {
+         if (CE.c.getId() !== EE.metaData.id) {
+           if (CE.c.getId() === OE.q.CUSTOM && CE.c.getFromFolderName()) {
+             const EE = IE.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+               subtitle: "settingsMenu:loseChangesSubtitle",
+               confirmText: "general:continue",
+               tone: "destructive",
+ ... (30 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L823` → after: `L476-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L476-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L476-L517) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L823)

```diff
-       return kk.playerHasRank("developer") || kk.playerHasRank("admin")
+       let {
+         id: mE,
+         isSelected: XE,
+         setSelected: lE,
+         disabled: CE = !1
+       } = EE;
+       const [IE, cE] = (0, pE.useState)(!0), [LE, eE] = (0, pE.useState)(""), [AE, PE] = (0, pE.useState)(""), [oE, JE] = (0, pE.useState)(""), TE = (0, pE.useRef)({});
+       return (0, pE.useEffect)((() => {
+         (0, uE.k)(mE).then((EE => {
+           var mE;
+           EE && (TE.current = EE, cE(!1), eE(TE.current.metaData.name), PE(TE.current.metaData.author), JE(null !== (mE = TE.current.metaData.previewImage) && void 0 !== mE ? mE : ""))
+         })).catch((EE => {
+           console.warn(`Failed to fetch texture pack ${mE}`, EE)
+         }))
+       }), [mE]), (0, ME.jsxs)(DE.e, {
+         level: 3,
+ ... (26 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L825-L833` → after: `L519-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L519-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L519-L527) · [Before (L825-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L825-L833)

```diff
-     const Lk = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
-       Dk = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sky: "shaderPackListing:filterSky",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
-       };
+   },
+   8089: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => UE,
+       f: () => lE,
+       h: () => pE
+     });
+     var uE = XE(5766);
+     const OE = [EE => EE.strict ? "strict" : "nonStrict", EE => EE.program];
```

#### 47. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L836` → after: `L530-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L530-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L530-L533) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L836)

```diff
-       return kk.withFeatures.includes(Rk) ? "with" : kk.withoutFeatures.includes(Rk) ? "without" : null
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const uE = {};
+       for (const OE in XE) uE[OE] = `\0${OE}\0`;
+       return EE(mE, uE).replace(/\0(\w+)\0/g, ((EE, mE) => XE[mE]))
```

#### 48. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L840` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L537) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L840)

```diff
-       return null === kk ? "with" : "with" === kk ? "without" : null
+       return null === EE.file ? null : EE.line > 0 ? `${EE.file}:${EE.line}` : EE.file
```

#### 49. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L844` → after: `L541-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L541-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L541-L544) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L844)

```diff
-       return "with" === kk ? "only" : null === kk ? "include" : void 0
+       const mE = new Map(EE.map((EE => [DE(EE).join("."), EE])));
+       if (0 === mE.size) return [];
+       const XE = CE([...mE.values()]);
+       return 0 === XE[0].length ? [] : XE
```

#### 50. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L847-L853` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L547-L548) · [Before (L847-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L847-L853)

```diff
-     function dk(kk, Rk) {
-       const jk = bk(kk, Rk),
-         rk = kk => kk.filter((kk => kk !== Rk));
-       return {
-         withFeatures: null === jk ? [...kk.withFeatures, Rk] : rk(kk.withFeatures),
-         withoutFeatures: "with" === jk ? [...kk.withoutFeatures, Rk] : rk(kk.withoutFeatures)
-       }
+     function DE(EE) {
+       return OE.map((mE => mE(EE)))
```

#### 51. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L855-L861` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L550) · [Before (L855-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L855-L861)

```diff
-     const lk = "section",
-       Sk = "sort",
-       qk = "filters",
-       nk = "q",
-       Kk = "banned",
-       ak = "popular",
-       pk = "strict";
+     const qE = OE.map((EE => new Set(uE.e.map(EE)).size));
```

#### 52. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L864-L875` → after: `L553-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L553-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L553-L561) · [Before (L864-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L864-L875)

```diff
-       var Rk, jk, Yk;
-       const wk = kk.get(lk),
-         Tk = (null !== (Rk = kk.get(qk)) && void 0 !== Rk ? Rk : pk).split(","),
-         ck = kk.get(Kk);
-       return {
-         section: "favourites" === wk || "mine" === wk ? wk : "explore",
-         sort: null !== (jk = rk.E.find((Rk => Rk === kk.get(Sk)))) && void 0 !== jk ? jk : ak,
-         withFeatures: Lk.filter((kk => Tk.includes(kk) && !Tk.includes(`-${kk}`))),
-         withoutFeatures: Lk.filter((kk => Tk.includes(`-${kk}`))),
-         searchQuery: (null === (Yk = kk.get(nk)) || void 0 === Yk ? void 0 : Yk.slice(0, rk.T)) || null,
-         pageNumber: (0, Qk.f)(kk.get(Qk.c)),
-         banned: "only" === ck ? "with" : "include" === ck ? null : "without"
+       const mE = OE.map((mE => new Set(EE.map(mE)))),
+         XE = mE.reduce(((EE, mE) => EE * mE.size), 1),
+         uE = mE.every(((EE, mE) => 1 === EE.size || EE.size === qE[mE]));
+       if (XE === EE.length && uE) return [OE.filter(((EE, XE) => 1 === mE[XE].size)).map((mE => mE(EE[0])))];
+       let pE = null;
+       for (let lE = 0; lE < OE.length; lE++) {
+         if (1 === mE[lE].size) continue;
+         const XE = IE(EE, OE[lE]).flatMap(CE);
+         (null === pE || XE.length < pE.length) && (pE = XE)
```

#### 53. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L880-L882` → after: `L567-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L567-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L567-L573) · [Before (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L880-L882)

```diff
-       var jk;
-       const rk = Xk(Rk);
-       (0, Qk.j)(kk, lk, "explore" === Rk.section ? null : Rk.section), (0, Qk.j)(kk, Sk, Rk.sort === ak ? null : Rk.sort), (0, Qk.j)(kk, qk, rk === pk ? null : rk), (0, Qk.j)(kk, nk, Rk.searchQuery), (0, Qk.j)(kk, Kk, null !== (jk = Ik(Rk.banned)) && void 0 !== jk ? jk : null), ( … [truncated]
+       const XE = new Map;
+       for (const OE of EE) {
+         var uE;
+         const EE = mE(OE);
+         XE.set(EE, [...null !== (uE = XE.get(EE)) && void 0 !== uE ? uE : [], OE])
+       }
+       return [...XE.values()]
```

#### 54. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L886-L895` → after: `L599-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L599-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L599-L659) · [Before (L886-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L886-L895)

```diff
-       const Rk = new URLSearchParams;
-       return Fk(Rk, {
-         section: "explore",
-         sort: ak,
-         withFeatures: "strict" === kk ? [kk] : [kk, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${wk}?${Rk.toString()}`
+       let {
+         onFilePicked: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, eE.F)(), [uE, OE] = (0, IE.useState)(null), {
+         getRootProps: pE,
+         getInputProps: lE,
+         isDragActive: UE
+       } = (0, DE.d)({
+         onDrop: EE => {
+           EE.length > 0 && OE(EE[0])
+         },
+         useFsAccessApi: !1
+       }), qE = uE && uE.size > 1024 * ME.Hc;
+       return (0, JE.jsxs)("div", {
+ ... (45 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L899` → after: `L663-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L663-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L663-L708) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L899)

```diff
-       return Xk(kk) === pk
+       let {
+         ownedSchematics: mE,
+         onClose: XE,
+         onChosenPreset: uE,
+         onChosenFile: OE
+       } = EE;
+       const {
+         t: pE
+       } = (0, eE.F)();
+       return (0, JE.jsxs)(JE.Fragment, {
+         children: [(0, JE.jsx)(oE.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: pE("worldBuilder:loadSchematic")
+         }), (0, JE.jsxs)("div", {
+           className: "SchematicPopupBody",
+ ... (30 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L903` → after: `L716-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L716-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L716-L780) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L903)

```diff
-       return null !== kk.searchQuery || "with" === kk.banned || Xk(kk) !== pk
+       var mE;
+       let {
+         ownedSchematics: XE,
+         onClose: uE,
+         onChosenEdit: OE,
+         onChosenNew: pE,
+         onChosenDownload: lE
+       } = EE;
+       const {
+         t: DE
+       } = (0, eE.F)(), [qE, CE] = (0, IE.useState)("choose"), [cE, ME] = (0, IE.useState)(null), [AE, TE] = (0, IE.useState)(null);
+       return (0, JE.jsxs)(JE.Fragment, {
+         children: [(0, JE.jsx)(oE.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: DE("worldBuilder:saveSchematic")
+ ... (49 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L907-L922` → after: `L784-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L784-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L784-L797) · [Before (L907-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L907-L922)

```diff
-       return Lk.flatMap((Rk => {
-         const jk = bk(kk, Rk);
-         return "with" === jk ? [Rk] : "without" === jk ? [`-${Rk}`] : []
-       })).join(",")
-     }
-     const xk = {
-         popular: "shaderPackListing:sortPopular",
-         updated: "shaderPackListing:sortUpdated",
-         newest: "shaderPackListing:sortNewest"
-       },
-       Jk = {
-         forest: "shaderPackListing:viewForest",
-         desert: "shaderPackListing:viewDesert",
-         water: "shaderPackListing:viewWater",
-         night: "shaderPackListing:viewNight",
-         cave: "shaderPackListing:viewCave"
+       let {
+         type: mE,
+         prepopName: XE,
+         ownedSchematics: uE,
+         onSubmit: OE,
+         onBack: pE
+       } = EE;
+       const {
+         t: lE
+       } = (0, eE.F)(), [UE, DE] = (0, IE.useState)(""), [qE, cE] = (0, IE.useState)(""), [ME, AE] = (0, IE.useState)(null), [PE, oE] = (0, IE.useState)(!0), TE = EE => {
+         var OE;
+         EE = null !== (OE = EE) && void 0 !== OE ? OE : UE;
+         const pE = (0, jE.gb)(EE, "new" === mE || "existing" === mE && EE !== XE);
+         return pE ? (AE(lE(pE.translationKey, pE.params)), !1) : "new" === mE && uE.find((mE => mE.name === EE)) ? (AE(lE("worldBuilder:schematicAlreadyExists")), !1) : (AE(null), !0)
```

#### 58. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L924-L926` → after: `L799-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L799-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L799-L864) · [Before (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L924-L926)

```diff
- 
-     function Nk(kk) {
-       return Math.round(100 * Math.max(0, 1 - 1 / kk))
+       return (0, JE.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, JE.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: lE("general:name")
+         }), (0, JE.jsx)(HE.e, {
+           className: CE()("SaveSchematicName", {
+             Error: ME
+           }),
+           forcedText: XE,
+           onValueChange: EE => {
+             DE(EE), TE(EE)
+           },
+           placeholderText: lE("worldBuilder:schematicNamePlaceholder"),
+           maxLength: jE._
+         }), (0, JE.jsx)("h2", {
+ ... (50 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L928-L957` → after: `L866-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L866-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L866-L875) · [Before (L928-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L928-L957)

```diff
- 
-     function vk(kk, Rk, jk, Yk) {
-       const Qk = [];
-       kk.isBanned && Qk.push({
-         tone: "warning",
-         text: Yk("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: wk
-       } = kk;
-       if (null === kk.brokenError || wk && !wk.error || Qk.push({
-           tone: "warning",
-           text: Yk("shaderPackListing:ownerBroken"),
-           detail: kk.brokenError
-         }), null !== wk && void 0 !== wk && wk.error) Qk.push({
- ... (14 more removed lines; see GitHub link above)
+     var SE = XE(2032),
+       iE = XE(1580),
+       sE = XE(1448);
+     async function RE(EE) {
+       var mE;
+       let XE;
+       try {
+         const mE = await sE.userContextManager.getCurrentUserContext();
+         XE = await SE.b.makeSocialApiRequest("/social/get-custom-game-live-counts", mE, {
+           schematicId: EE
```

#### 60. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L960-L972` → after: `L880-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L880-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L880-L903) · [Before (L960-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L960-L972)

```diff
-       return kk.listed || Qk.push({
-         tone: "info",
-         text: Yk("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), Qk
-     }
- 
-     function fk(kk) {
-       return Math.max(1, Math.round(kk / 1024))
-     }
- 
-     function ik(kk, Rk, jk) {
-       return kk instanceof Yk.d && kk.errorMessageForUser ? kk.errorMessageForUser : Rk(jk)
+       if (!((null === (mE = XE) || void 0 === mE ? void 0 : mE.players) >= 1)) return !0;
+       const uE = function(EE) {
+           let {
+             lobbies: mE,
+             players: XE
+           } = EE;
+           return mE > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : XE > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
+         }(XE),
+         OE = (0, eE.q)(iE.c.get().getCurrentLanguageCode(), uE);
+       return !0 === await cE.NotificationProvider.showPromptPopup({
+         icon: "rocket-launch",
+         title: uE,
+         textOpts: {
+           title: {
+             lobbies: XE.lobbies.toLocaleString(OE),
+             players: XE.players.toLocaleString(OE)
+ ... (8 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L974-L987` → after: `L905-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L905-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L905-L909) · [Before (L974-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L974-L987)

```diff
-   },
-   10133: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Uk,
-       f: () => Ek,
-       j: () => Ak
-     });
-     var rk = jk(5727),
-       Yk = jk(10138),
-       Qk = jk(10144),
-       wk = jk(5810),
-       Tk = jk(798);
-     const ck = 100,
-       yk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var BE = XE(2630),
+       fE = XE(1547),
+       KE = XE(2391),
+       gE = XE(42084);
+     let WE = null;
```

#### 62. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L990-L1001` → after: `L912-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L912-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L912-L915) · [Before (L990-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L990-L1001)

```diff
-       var Rk;
-       const jk = null !== (Rk = kk.warnings) && void 0 !== Rk ? Rk : [],
-         rk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && yk.some((Rk => kk.message.includes(Rk))) && jk.some((Rk => Rk.file === kk.file && Rk.line === kk.line))));
-       return rk ? {
-         forWarnings: rk,
-         errors: jk,
-         warnings: []
-       } : {
-         forWarnings: rk,
-         errors: kk.errors,
-         warnings: jk
-       }
+       BE.gameBridge.send("sendChatMessage", {
+         iD: `//export ${EE}`,
+         channelName: null
+       })
```

#### 63. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1004-L1064` → after: `L918-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L918-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L918-L932) · [Before (L1004-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L1004-L1064)

```diff
-     function Ak(kk, Rk, jk) {
-       let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Tk.F)();
-       return Ck(kk, kk.lN(Rk, (0, wk.shaderPackTextures)()), jk, rk)
-     }
-     async function Ck(kk, Rk, jk, Yk) {
-       if (Rk.errors.length > 0) return Gk(kk, Rk.errors, Rk);
-       const Qk = await
-       function(kk) {
-         return (0, Tk.d)(kk, "validate the shader pack")
-       }(Yk);
-       if (!Qk) return null;
-       if (void 0 !== jk && (0, rk.r)(jk)) return Gk(kk, [], Rk);
-       const wk = await async function(kk) {
-         try {
-           return await kk.requestDevice()
-         } catch (Rk) {
- ... (45 more removed lines; see GitHub link above)
+     function NE(EE, mE) {
+       if ("devDownloadJson" !== EE) ! function(EE, mE) {
+         const XE = fE.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, lE.d)().websocketUrl);
+         let DE = !1;
+         const qE = async (EE, mE) => {
+           if (DE) return;
+           DE = !0;
+           const {
+             gameNameWithVariation: uE,
+             lobbyName: OE
+           } = (0, lE.d)(), UE = {
+             gameNameWithVariation: uE,
+             lobbyName: OE
+           };
+           return await (0, sE.postJsonWithMetricsCookiesAndJsonResponse)(`${XE}/schematic/${EE}`, pE.p[EE].toBuffer({
```

#### 64. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1066-L1067` → after: `L934-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L934-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L934-L937) · [Before (L1066-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L1066-L1067)

```diff
-             fromRecheck: !0
-           }
+             ...mE
+           }), {
+             retries: 1
+           })
```

#### 65. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1069-L1079` → after: `L939-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L939-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L939-L1085) · [Before (L1069-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L1069-L1079)

```diff
-       return await (0, Qk.replaceShaderPack)(kk, Ak, Rk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ak
-     }
- 
-     function Gk(kk, Rk, jk) {
-       return {
-         headerVersion: (0, Qk.pageShaderPackValidationVersion)(kk),
-         ok: 0 === Rk.length,
-         errors: Rk.slice(0, ck),
-         moreErrors: Math.max(0, Rk.length - ck),
-         offInStrict: jk.offInStrict,
-         warnings: jk.warnings
+         if ("Plugin|WorldBuilder|SaveSchematic" === EE) {
+           let EE = !1;
+           ! function(EE) {
+             let {
+               ownedSchematics: mE,
+               onChosenDownload: XE,
+               onChosenEdit: uE,
+               onChosenNew: OE,
+               onClose: pE
+             } = EE;
+             cE.NotificationProvider.showCustomPopup({
+               body: EE => (0, JE.jsx)(zE, {
+                 ownedSchematics: mE,
+                 onChosenDownload: XE,
+                 onChosenEdit: uE,
+                 onChosenNew: OE,
+ ... (131 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1083-L1124` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L1089) · [Before (L1083-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L1083-L1124)

```diff
-   7891: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       C: () => Sk,
-       E: () => Qk,
-       F: () => Tk,
-       I: () => wk,
-       L: () => rk,
-       P: () => Ck,
-       T: () => Uk,
-       X: () => lk,
-       Y: () => Ak,
-       ab: () => yk,
-       c: () => Lk,
-       g: () => bk,
-       i: () => Dk,
-       m: () => Ek,
- ... (26 more removed lines; see GitHub link above)
+   8105: (EE, mE, XE) => {
```

#### 67. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1126-L1135` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L1091) · [Before (L1126-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L1126-L1135)

```diff
-       return kk.slice(0, Rk).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const Uk = 64,
-       Ak = 512,
-       Ck = 18e5;
- 
-     function Ek(kk) {
-       const Rk = kk,
-         jk = null === Rk || void 0 === Rk ? void 0 : Rk.files;
-       return "number" === typeof(null === Rk || void 0 === Rk ? void 0 : Rk.apiVersion) && "string" === typeof Rk.name && (null === Rk.author || "string" === typeof Rk.author) && (void 0 === Rk.keepCircleShadows || "boolean" === typeof Rk.keepCircleShadows) && "object" === typeof … [truncated]
+       return lE(EE, mE)
```

#### 68. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1139-L1145` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L1095) · [Before (L1139-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L1139-L1145)

```diff
-       return {
-         apiVersion: Rk.apiVersion,
-         name: kk.name,
-         author: kk.ownerName,
-         description: kk.description || null,
-         keepCircleShadows: !0 === Rk.keepCircleShadows
-       }
+       return lE(pE(EE), pE(mE))
```

#### 69. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1151-L1158` → after: `L1099-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L1099-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L1099-L1109) · [Before (L1151-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L1151-L1158)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
-     }
-     const Bk = "Screenshot generation failed.",
-       Ik = "Its screenshots couldn't be generated:";
- 
-     function dk(kk) {
-       var Rk;
-       return kk === Bk || null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.startsWith(Ik)) && void 0 !== Rk && Rk
+       var mE, XE, uE, OE, pE;
+       return {
+         textureOverrides: null !== (mE = EE.textureOverrides) && void 0 !== mE ? mE : {},
+         modelOverrides: null !== (XE = EE.modelOverrides) && void 0 !== XE ? XE : {},
+         skyBoxes: null !== (uE = EE.skyBoxes) && void 0 !== uE ? uE : {},
+         customCss: null !== (OE = EE.customCss) && void 0 !== OE ? OE : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (pE = EE.animations) && void 0 !== pE ? pE : {}
+       }
```

#### 70. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1162` → after: `L1113-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L1113-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L1113-L1118) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L1162)

```diff
-       return `shaderPacks/${kk}/${Rk}.json`
+       if (EE === mE) return !0;
+       if ("object" !== typeof EE || "object" !== typeof mE || null === EE || null === mE || Array.isArray(EE) !== Array.isArray(mE)) return !1;
+       const XE = EE,
+         uE = mE,
+         OE = Object.keys(XE);
+       return OE.length === Object.keys(uE).length && OE.every((EE => Object.prototype.hasOwnProperty.call(uE, EE) && lE(XE[EE], uE[EE])))
```

#### 71. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1165-L1166` → after: `L1134-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L1134-L1137) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L1165-L1166)

```diff
-     function Sk(kk, Rk, jk, rk) {
-       return null === Rk.renderId ? qk(kk, Rk.baselineVersion, jk, rk) : `${kk}/${function(kk,Rk,jk,rk){return`shaderPacks/${kk}/${Rk}/${jk}-${rk}.webp`}(Rk.packId,Rk.renderId,jk,rk)}`
+     function lE(EE) {
+       pE = {
+         pack: EE.metaData.id === uE.e ? null : EE
+       }
```

#### 72. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1169-L1170` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/142.js#L1140-L1141) · [Before (L1169-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/142.js#L1169-L1170)

```diff
-     function qk(kk, Rk, jk, rk) {
-       return `${kk}/${function(kk,Rk,jk){return`shaderPacks/baseline/${kk}/${Rk}-${jk}.webp`}(Rk,jk,rk)}`
+     function UE(EE) {
+       return !(null === pE || !(0, OE.g)(pE.pack, EE)) && (pE = null, !0)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L4-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/143.js#L4-L497) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/143.js#L4)

```diff
-   38798: (kk, Rk, jk) => {
+   9938: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => GE
+     });
+     var uE = XE(86),
+       OE = XE(2714),
+       pE = XE(9945),
+       lE = XE(9950),
+       UE = XE(9956),
+       DE = XE(9958),
+       qE = XE(7593),
+       CE = XE(1530),
+       IE = XE(1897),
+       cE = XE(2001),
+       LE = XE(9963),
+       ME = XE(1991),
+ ... (478 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L6` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/143.js#L499) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/143.js#L6)

```diff
-       startHarnessShaderPack: () => Ak
+       c: () => cE
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L8-L78` → after: `L501-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L501-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/143.js#L501-L665) · [Before (L8-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/143.js#L8-L78)

```diff
-     var rk = jk(7891),
-       Yk = jk(5760),
-       Qk = jk(5744),
-       wk = jk(10111),
-       Tk = jk(5754),
-       ck = jk(5713),
-       yk = jk(5810),
-       Uk = jk(10133);
-     async function Ak(kk, Rk) {
-       const {
-         stored: jk,
-         info: Ak
-       } = await async function(kk, Rk) {
-         const jk = await async function(kk) {
-           const Rk = await fetch(kk);
-           if (!Rk.ok) throw new Error(`Couldn't fetch the shader pack at ${kk}: HTTP ${Rk.status}`);
- ... (55 more removed lines; see GitHub link above)
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1897),
+       lE = XE(2001),
+       UE = XE(5207),
+       DE = XE(848),
+       qE = XE(5154),
+       CE = XE(6553),
+       IE = XE(1412);
+ 
+     function cE(EE) {
+       let {
+         game: mE
+       } = EE;
+       const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         uE = (0, qE.e)(mE, XE),
+ ... (149 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/144.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/144.js#L2)

```diff
- export const ids = [144, 203];
+ export const ids = [144];
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/144.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/144.js#L4)

```diff
-   43802: (kk, Rk, jk) => {
+   39076: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L7-L187` → after: `L7-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L7-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/144.js#L7-L100) · [Before (L7-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/144.js#L7-L187)

```diff
-       installListedShaderPack: () => Ck
-     });
-     var rk = jk(7891),
-       Yk = jk(5760),
-       Qk = jk(1543),
-       wk = jk(10111),
-       Tk = jk(5754),
-       ck = jk(5746),
-       yk = jk(5802),
-       Uk = jk(10144),
-       Ak = jk(10133);
-     async function Ck(kk) {
-       const Rk = await (0, wk.loadPageShaderPackCompiler)();
-       if (null === Rk) return {
-         kind: "failed",
-         reason: "compiler"
- ... (165 more removed lines; see GitHub link above)
+       c: () => PE,
+       f: () => DE,
+       h: () => CE,
+       l: () => cE,
+       m: () => eE
+     });
+     var uE = XE(86),
+       OE = XE(1652),
+       pE = XE(25);
+     let lE = !1;
+     const UE = new OE.c;
+ 
+     function DE() {
+       const [EE, mE] = (0, uE.useState)(lE);
+       return (0, uE.useEffect)((() => (mE(lE), UE.add(mE))), []), EE
+     }
+ ... (78 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L191-L199` → after: `L104-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/144.js#L104-L108) · [Before (L191-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/144.js#L191-L199)

```diff
-     var rk = jk(5727),
-       Yk = jk(10138),
-       Qk = jk(10144),
-       wk = jk(5810),
-       Tk = jk(798);
-     const ck = 100,
-       yk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function Uk(kk) {
+     var uE = XE(1850),
+       OE = XE(12875);
+     const pE = "Failed to load recording";
+ 
+     function lE(EE, mE, XE) {
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L201-L211` → after: `L110-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L110-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/144.js#L110-L358) · [Before (L201-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/144.js#L201-L211)

```diff
-       const jk = null !== (Rk = kk.warnings) && void 0 !== Rk ? Rk : [],
-         rk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && yk.some((Rk => kk.message.includes(Rk))) && jk.some((Rk => Rk.file === kk.file && Rk.line === kk.line))));
-       return rk ? {
-         forWarnings: rk,
-         errors: jk,
-         warnings: []
-       } : {
-         forWarnings: rk,
-         errors: kk.errors,
-         warnings: jk
-       }
+       console.error(mE), uE.NotificationProvider.showAlertPopup({
+         title: EE,
+         subtitle: null !== (pE = (0, OE.l)(mE)) && void 0 !== pE ? pE : XE,
+         confirmText: "OK"
+       })
+     }
+ 
+     function UE(EE) {
+       lE(pE, EE, OE.c.cantOpen.text)
+     }
+   },
+   39044: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => cE,
+       g: () => IE,
+       j: () => LE
+ ... (233 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L215-L226` → after: `L362-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L362-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/144.js#L362-L434) · [Before (L215-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/144.js#L215-L226)

```diff
-       let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Tk.F)();
-       return Ck(kk, kk.lN(Rk, (0, wk.shaderPackTextures)()), jk, rk)
-     }
-     async function Ck(kk, Rk, jk, Yk) {
-       if (Rk.errors.length > 0) return Gk(kk, Rk.errors, Rk);
-       const Qk = await
-       function(kk) {
-         return (0, Tk.d)(kk, "validate the shader pack")
-       }(Yk);
-       if (!Qk) return null;
-       if (void 0 !== jk && (0, rk.r)(jk)) return Gk(kk, [], Rk);
-       const wk = await async function(kk) {
+       CE.noteCrop(EE, mE, XE)
+     }
+ 
+     function LE(EE) {
+       const [, mE] = (0, uE.useReducer)((EE => EE + 1), 0);
+       (0, uE.useEffect)((() => (mE(), CE.subscribe(mE))), []), (0, uE.useEffect)((() => {
+         CE.noteReplayId(EE)
+       }), [EE]);
+       const XE = CE.momentsFor(EE),
+         OE = CE.openedMarkFor(EE),
+         pE = CE.scopeFor(EE),
+         lE = null === XE || null === XE.me ? "all" : null !== pE && void 0 !== pE ? pE : XE.ownRecording ? "me" : "all",
+         qE = (0, uE.useMemo)((() => null === XE ? [] : function(EE, mE) {
+           const XE = new DE(EE, null === EE.me ? "all" : mE);
+           return EE.moments.filter((EE => XE.shows(EE))).map((EE => XE.marker(EE)))
+         }(XE, lE)), [XE, lE]),
+ ... (57 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L228-L276` → after: `L436-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L436-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/144.js#L436-L460) · [Before (L228-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/144.js#L228-L276)

```diff
-           return await kk.requestDevice()
-         } catch (Rk) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", Rk), null
-         }
-       }(Qk);
-       if (!wk) return null;
-       let ck = !1;
-       wk.lost.then((() => {
-         ck = !0
-       }));
-       try {
-         const jk = await Promise.all(Rk.validationModules.map((Rk => async function(kk, Rk, jk) {
-           Rk.pushErrorScope("validation");
-           const rk = Rk.createShaderModule({
-               code: jk.code
-             }),
- ... (33 more removed lines; see GitHub link above)
+           if (!await (0, qE.b)() || !PE(EE)) return;
+           const uE = await (0, pE.e)(EE).catch((mE => {
+             var XE;
+             mE instanceof Error && mE.message === lE.c.matchNotKept.text && (LE.add(EE), (null === (XE = OE.d.values.matchReplay) || void 0 === XE ? void 0 : XE.key) === EE && OE.d.apply({
+               matchReplay: null
+             }));
+             throw mE
+           }));
+           if (!PE(EE)) return;
+           (0, IE.k)();
+           const {
+             pathname: UE,
+             search: DE
+           } = window.location;
+           UE.startsWith("/play/") && (0, CE.j)(UE + DE);
+           try {
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L278-L293` → after: `L462-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L462-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/144.js#L462-L546) · [Before (L278-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/144.js#L278-L293)

```diff
-         };
-       return await (0, Qk.replaceShaderPack)(kk, Ak, Rk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ak
-     }
- 
-     function Gk(kk, Rk, jk) {
-       return {
-         headerVersion: (0, Qk.pageShaderPackValidationVersion)(kk),
-         ok: 0 === Rk.length,
-         errors: Rk.slice(0, ck),
-         moreErrors: Math.max(0, Rk.length - ck),
-         offInStrict: jk.offInStrict,
-         warnings: jk.warnings
-       }
-     }
-   },
-   7891: (kk, Rk, jk) => {
+         } finally {
+           cE = !1
+         }
+       }
+     }
+ 
+     function PE(EE) {
+       var mE;
+       return (null === (mE = OE.d.values.matchReplay) || void 0 === mE ? void 0 : mE.key) === EE && oE() && !(0, UE.d)()
+     }
+ 
+     function oE() {
+       const {
+         websocketUrl: EE,
+         replay: mE
+       } = uE.gameBridge.latest("connectedGame");
+ ... (69 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L299` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/144.js#L552) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/144.js#L299)

```diff
-       L: () => rk,
+       M: () => iE,
```

#### 10. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L308-L315` → after: `L719-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L719-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/144.js#L719-L721) · [Before (L308-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/144.js#L308-L315)

```diff
-       m: () => Ek,
-       n: () => dk,
-       q: () => Gk,
-       t: () => qk,
-       x: () => ck,
-       y: () => Yk
-     });
-     const rk = ["forest", "desert", "water", "night", "cave"];
+       l: () => LE,
+       p: () => cE
+     });
```

#### 11. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L317-L380` → after: `L723-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L723-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/144.js#L723-L848) · [Before (L317-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/144.js#L317-L380)

```diff
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       Qk = ["popular", "updated", "newest"],
-       wk = 3,
-       Tk = 32,
- ... (48 more removed lines; see GitHub link above)
+       reason: "matchNotKept"
+     };
+     const OE = "replays/m/",
+       pE = "A-Za-z0-9_",
+       lE = new RegExp(`^${OE.replace(/\//g,"\\/")}\\d{8}\\/[${pE}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var UE = XE(739),
+       DE = XE(2032),
+       qE = XE(140),
+       CE = XE(1448),
+       IE = XE(12875);
+ 
+     function cE() {
+       const EE = qE.currentUrl.getSearchParam(qE.MATCH_REPLAY_PARAM);
+       return null === EE ? null : (qE.currentUrl.removeSearchParam(qE.MATCH_REPLAY_PARAM), function(EE) {
+         return "string" === typeof EE && lE.test(EE)
+       }(EE) ? EE : null)
+ ... (110 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145];
+ export const ids = [145, 264];
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L4)

```diff
-   7901: (kk, Rk, jk) => {
+   42256: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L6-L8)

```diff
-       b: () => Gk,
-       e: () => Ck,
-       f: () => yk,
+       d: () => oE,
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L10-L11` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L8-L10) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L10-L11)

```diff
-       h: () => Uk,
-       i: () => Ak
+       k: () => bE,
+       l: () => PE,
+       p: () => yE
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L13-L31` → after: `L12-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L12-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L12-L43) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L13-L31)

```diff
-     var rk = jk(76),
-       Yk = jk(2015),
-       Qk = jk(4844),
-       wk = jk(1454);
-     const Tk = {
-         kind: "loading"
-       },
-       ck = "own";
-     const yk = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
-       }
-       subscribe(kk) {
- ... (3 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(105),
+       pE = XE(4019),
+       lE = XE(41795),
+       UE = XE(12680),
+       DE = XE(2630),
+       qE = XE(4950),
+       CE = XE(1726),
+       IE = XE(25),
+       cE = XE(452),
+       LE = XE(1401),
+       ME = XE(1979),
+       eE = XE(12689),
+       AE = (XE(41784), XE(1412));
+     const PE = Object.entries(pE.h),
+       oE = 3e4;
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L33-L42` → after: `L45-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L45-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L45-L79) · [Before (L33-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L33-L42)

```diff
-       load(kk, Rk, jk) {
-         kk !== this.userContext && (this.userContext = kk, this.states = new Map, this.fetching.clear(), this.generations.clear());
-         const rk = this.states.get(Rk);
-         if (this.fetching.has(Rk) || "loaded" === (null === rk || void 0 === rk ? void 0 : rk.kind) && !jk) return;
-         this.fetching.add(Rk), "loaded" !== (null === rk || void 0 === rk ? void 0 : rk.kind) && this.set(Rk, Tk);
-         const Qk = Rk === ck ? {} : {
-             dbId: Rk
-           },
-           wk = this.generations.get(Rk),
-           yk = jk => {
+       return PE.flatMap((EE => {
+         let [mE] = EE;
+         return XE.has(mE) ? [mE] : []
+       }))
+     }
+ 
+     function yE(EE) {
+       var mE;
+       const XE = JE(),
+         uE = TE(EE, XE).filter((EE => !(0, qE.m)((0, qE.e)(EE)))),
+         OE = null === XE ? void 0 : function(EE) {
+           var mE, XE, uE;
+           return null === EE.localId ? void 0 : null !== (mE = null === (XE = EE.byId[EE.localId]) || void 0 === XE || null === (uE = XE.cosmetics) || void 0 === uE ? void 0 : uE.profileEffect) && void 0 !== mE ? mE : void 0
+         }(XE),
+         pE = null !== (mE = uE.find((EE => EE === OE))) && void 0 !== mE ? mE : uE[0];
+       return void 0 === pE ? void 0 : PE.findIndex((EE => {
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L44` → after: `L81-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L81-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/145.js#L81-L126) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/145.js#L44)

```diff
-             kk === this.userContext && (this.fetching.delete(Rk), wk === this.generations.get(Rk) && ("loaded" !== jk.kind && "loaded" === (null === (rk = this.states.get(Rk)) || void 0 === rk ? void 0 : rk.kind) || this.set(Rk, jk)))
+             if (bE) return;
+             bE = !0;
+             const mE = HE ? pE : 0 === TE(uE).length ? "found no effect worn" : "drew in the join's waits";
+             (0, eE.y)("chat effect", mE, performance.now() - (null !== (EE = DE) && void 0 !== EE ? EE : performance.now()))
+           },
+           jE = () => {
+             JE = !1, hE()
+           },
+           zE = () => {
+             const EE = yE(uE);
+             if (void 0 !== EE) return {
+               index: EE,
+               why: "worn"
+             };
+             const mE = function() {
+               const EE = (0, LE.x)(IE.e.get("menuStack"));
+ ... (30 more added lines; see GitHub link above)
```
