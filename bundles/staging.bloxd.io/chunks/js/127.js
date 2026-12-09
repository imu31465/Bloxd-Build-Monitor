/*! For license information please see 8wx45.127.cb32dc47.chunk.js.LICENSE.txt */
export const id = 127;
export const ids = [127];
export const modules = {
  7203: (tt, pt, ht) => {
    var Lt;
    ! function() {
      var Rt = function() {
        this.init()
      };
      Rt.prototype = {
        init: function() {
          var tt = this || At;
          return tt._counter = 1e3, tt._html5AudioPool = [], tt.html5PoolSize = 10, tt._codecs = {}, tt._howls = [], tt._muted = !1, tt._volume = 1, tt._canPlayEvent = "canplaythrough", tt._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, tt.masterGain = null, tt.noAudio = !1, tt.usingWebAudio = !0, tt.autoSuspend = !0, tt.ctx = null, tt.autoUnlock = !0, tt._setup(), tt
        },
        volume: function(tt) {
          var pt = this || At;
          if (tt = parseFloat(tt), pt.ctx || Ot(), "undefined" !== typeof tt && tt >= 0 && tt <= 1) {
            if (pt._volume = tt, pt._muted) return pt;
            pt.usingWebAudio && pt.masterGain.gain.setValueAtTime(tt, At.ctx.currentTime);
            for (var ht = 0; ht < pt._howls.length; ht++)
              if (!pt._howls[ht]._webAudio)
                for (var Lt = pt._howls[ht]._getSoundIds(), Rt = 0; Rt < Lt.length; Rt++) {
                  var bt = pt._howls[ht]._soundById(Lt[Rt]);
                  bt && bt._node && (bt._node.volume = bt._volume * tt)
                }
            return pt
          }
          return pt._volume
        },
        mute: function(tt) {
          var pt = this || At;
          pt.ctx || Ot(), pt._muted = tt, pt.usingWebAudio && pt.masterGain.gain.setValueAtTime(tt ? 0 : pt._volume, At.ctx.currentTime);
          for (var ht = 0; ht < pt._howls.length; ht++)
            if (!pt._howls[ht]._webAudio)
              for (var Lt = pt._howls[ht]._getSoundIds(), Rt = 0; Rt < Lt.length; Rt++) {
                var bt = pt._howls[ht]._soundById(Lt[Rt]);
                bt && bt._node && (bt._node.muted = !!tt || bt._muted)
              }
          return pt
        },
        stop: function() {
          for (var tt = this || At, pt = 0; pt < tt._howls.length; pt++) tt._howls[pt].stop();
          return tt
        },
        unload: function() {
          for (var tt = this || At, pt = tt._howls.length - 1; pt >= 0; pt--) tt._howls[pt].unload();
          return tt.usingWebAudio && tt.ctx && "undefined" !== typeof tt.ctx.close && (tt.ctx.close(), tt.ctx = null, Ot()), tt
        },
        codecs: function(tt) {
          return (this || At)._codecs[tt.replace(/^x-/, "")]
        },
        _setup: function() {
          var tt = this || At;
          if (tt.state = tt.ctx && tt.ctx.state || "suspended", tt._autoSuspend(), !tt.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (tt._canPlayEvent = "canplay")
            } catch (pt) {
              tt.noAudio = !0
            } else tt.noAudio = !0;
          try {
            (new Audio).muted && (tt.noAudio = !0)
          } catch (pt) {}
          return tt.noAudio || tt._setupCodecs(), tt
        },
        _setupCodecs: function() {
          var tt = this || At,
            pt = null;
          try {
            pt = "undefined" !== typeof Audio ? new Audio : null
          } catch (kt) {
            return tt
          }
          if (!pt || "function" !== typeof pt.canPlayType) return tt;
          var ht = pt.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            Lt = tt._navigator ? tt._navigator.userAgent : "",
            Rt = Lt.match(/OPR\/([0-6].)/g),
            bt = Rt && parseInt(Rt[0].split("/")[1], 10) < 33,
            Ut = -1 !== Lt.indexOf("Safari") && -1 === Lt.indexOf("Chrome"),
            Gt = Lt.match(/Version\/(.*?) /),
            et = Ut && Gt && parseInt(Gt[1], 10) < 15;
          return tt._codecs = {
            mp3: !(bt || !ht && !pt.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!ht,
            opus: !!pt.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!pt.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!pt.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(pt.canPlayType('audio/wav; codecs="1"') || pt.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!pt.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!pt.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(pt.canPlayType("audio/x-m4a;") || pt.canPlayType("audio/m4a;") || pt.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(pt.canPlayType("audio/x-m4b;") || pt.canPlayType("audio/m4b;") || pt.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(pt.canPlayType("audio/x-mp4;") || pt.canPlayType("audio/mp4;") || pt.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(et || !pt.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(et || !pt.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!pt.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(pt.canPlayType("audio/x-flac;") || pt.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, tt
        },
        _unlockAudio: function() {
          var tt = this || At;
          if (!tt._audioUnlocked && tt.ctx) {
            tt._audioUnlocked = !1, tt.autoUnlock = !1, tt._mobileUnloaded || 44100 === tt.ctx.sampleRate || (tt._mobileUnloaded = !0, tt.unload()), tt._scratchBuffer = tt.ctx.createBuffer(1, 1, 22050);
            var pt = function(ht) {
              for (; tt._html5AudioPool.length < tt.html5PoolSize;) try {
                var Lt = new Audio;
                Lt._unlocked = !0, tt._releaseHtml5Audio(Lt)
              } catch (ht) {
                tt.noAudio = !0;
                break
              }
              for (var Rt = 0; Rt < tt._howls.length; Rt++)
                if (!tt._howls[Rt]._webAudio)
                  for (var At = tt._howls[Rt]._getSoundIds(), bt = 0; bt < At.length; bt++) {
                    var Ut = tt._howls[Rt]._soundById(At[bt]);
                    Ut && Ut._node && !Ut._node._unlocked && (Ut._node._unlocked = !0, Ut._node.load())
                  }
              tt._autoResume();
              var Gt = tt.ctx.createBufferSource();
              Gt.buffer = tt._scratchBuffer, Gt.connect(tt.ctx.destination), "undefined" === typeof Gt.start ? Gt.noteOn(0) : Gt.start(0), "function" === typeof tt.ctx.resume && tt.ctx.resume(), Gt.onended = function() {
                Gt.disconnect(0), tt._audioUnlocked = !0, document.removeEventListener("touchstart", pt, !0), document.removeEventListener("touchend", pt, !0), document.removeEventListener("click", pt, !0), document.removeEventListener("keydown", pt, !0);
                for (var ht = 0; ht < tt._howls.length; ht++) tt._howls[ht]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", pt, !0), document.addEventListener("touchend", pt, !0), document.addEventListener("click", pt, !0), document.addEventListener("keydown", pt, !0), tt
          }
        },
        _obtainHtml5Audio: function() {
          var tt = this || At;
          if (tt._html5AudioPool.length) return tt._html5AudioPool.pop();
          var pt = (new Audio).play();
          return pt && "undefined" !== typeof Promise && (pt instanceof Promise || "function" === typeof pt.then) && pt.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(tt) {
          var pt = this || At;
          return tt._unlocked && pt._html5AudioPool.push(tt), pt
        },
        _autoSuspend: function() {
          var tt = this;
          if (tt.autoSuspend && tt.ctx && "undefined" !== typeof tt.ctx.suspend && At.usingWebAudio) {
            for (var pt = 0; pt < tt._howls.length; pt++)
              if (tt._howls[pt]._webAudio)
                for (var ht = 0; ht < tt._howls[pt]._sounds.length; ht++)
                  if (!tt._howls[pt]._sounds[ht].um) return tt;
            return tt._suspendTimer && clearTimeout(tt._suspendTimer), tt._suspendTimer = setTimeout((function() {
              if (tt.autoSuspend) {
                tt._suspendTimer = null, tt.state = "suspending";
                var pt = function() {
                  tt.state = "suspended", tt._resumeAfterSuspend && (delete tt._resumeAfterSuspend, tt._autoResume())
                };
                tt.ctx.suspend().then(pt, pt)
              }
            }), 3e4), tt
          }
        },
        _autoResume: function() {
          var tt = this;
          if (tt.ctx && "undefined" !== typeof tt.ctx.resume && At.usingWebAudio) return "running" === tt.state && "interrupted" !== tt.ctx.state && tt._suspendTimer ? (clearTimeout(tt._suspendTimer), tt._suspendTimer = null) : "suspended" === tt.state || "running" === tt.state && "interrupted" === tt.ctx.state ? (tt.ctx.resume().then((function() {
            tt.state = "running";
            for (var pt = 0; pt < tt._howls.length; pt++) tt._howls[pt]._emit("resume")
          })), tt._suspendTimer && (clearTimeout(tt._suspendTimer), tt._suspendTimer = null)) : "suspending" === tt.state && (tt._resumeAfterSuspend = !0), tt
        }
      };
      var At = new Rt,
        bt = function(tt) {
          tt.src && 0 !== tt.src.length ? this.init(tt) : console.error("An array of source files must be passed with any new Howl.")
        };
      bt.prototype = {
        init: function(tt) {
          var pt = this;
          return At.ctx || Ot(), pt._autoplay = tt.autoplay || !1, pt._format = "string" !== typeof tt.format ? tt.format : [tt.format], pt._html5 = tt.html5 || !1, pt._muted = tt.mute || !1, pt._loop = tt.loop || !1, pt._pool = tt.pool || 5, pt._preload = "boolean" !== typeof tt.preload && "metadata" !== tt.preload || tt.preload, pt._rate = tt.rate || 1, pt._sprite = tt.sprite || {}, pt._src = "string" !== typeof tt.src ? tt.src : [tt.src], pt._volume = void 0 !== tt.volume ? tt.volume : 1, pt._xhr = {
            method: tt.xhr && tt.xhr.method ? tt.xhr.method : "GET",
            headers: tt.xhr && tt.xhr.headers ? tt.xhr.headers : null,
            withCredentials: !(!tt.xhr || !tt.xhr.withCredentials) && tt.xhr.withCredentials
          }, pt._duration = 0, pt._state = "unloaded", pt._sounds = [], pt._endTimers = {}, pt._queue = [], pt._playLock = !1, pt._onend = tt.onend ? [{
            fm: tt.onend
          }] : [], pt._onfade = tt.onfade ? [{
            fm: tt.onfade
          }] : [], pt._onload = tt.onload ? [{
            fm: tt.onload
          }] : [], pt._onloaderror = tt.onloaderror ? [{
            fm: tt.onloaderror
          }] : [], pt._onplayerror = tt.onplayerror ? [{
            fm: tt.onplayerror
          }] : [], pt._onpause = tt.onpause ? [{
            fm: tt.onpause
          }] : [], pt._onplay = tt.onplay ? [{
            fm: tt.onplay
          }] : [], pt._onstop = tt.onstop ? [{
            fm: tt.onstop
          }] : [], pt._onmute = tt.onmute ? [{
            fm: tt.onmute
          }] : [], pt._onvolume = tt.onvolume ? [{
            fm: tt.onvolume
          }] : [], pt._onrate = tt.onrate ? [{
            fm: tt.onrate
          }] : [], pt._onseek = tt.onseek ? [{
            fm: tt.onseek
          }] : [], pt._onunlock = tt.onunlock ? [{
            fm: tt.onunlock
          }] : [], pt._onresume = [], pt._webAudio = At.usingWebAudio && !pt._html5, "undefined" !== typeof At.ctx && At.ctx && At.autoUnlock && At._unlockAudio(), At._howls.push(pt), pt._autoplay && pt._queue.push({
            event: "play",
            action: function() {
              pt.play()
            }
          }), pt._preload && "none" !== pt._preload && pt.load(), pt
        },
        load: function() {
          var tt = this,
            pt = null;
          if (At.noAudio) tt._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof tt._src && (tt._src = [tt._src]);
            for (var ht = 0; ht < tt._src.length; ht++) {
              var Lt, Rt;
              if (tt._format && tt._format[ht]) Lt = tt._format[ht];
              else {
                if ("string" !== typeof(Rt = tt._src[ht])) {
                  tt._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(Lt = /^data:audio\/([^;,]+);/i.exec(Rt)) || (Lt = /\.([^.]+)$/.exec(Rt.split("?", 1)[0])), Lt && (Lt = Lt[1].toLowerCase())
              }
              if (Lt || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), Lt && At.codecs(Lt)) {
                pt = tt._src[ht];
                break
              }
            }
            if (pt) return tt._src = pt, tt._state = "loading", "https:" === window.location.protocol && "http:" === pt.slice(0, 5) && (tt._html5 = !0, tt._webAudio = !1), new Ut(tt), tt._webAudio && et(tt), tt;
            tt._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(tt, pt) {
          var ht = this,
            Lt = null;
          if ("number" === typeof tt) Lt = tt, tt = null;
          else {
            if ("string" === typeof tt && "loaded" === ht._state && !ht._sprite[tt]) return null;
            if ("undefined" === typeof tt && (tt = "__default", !ht._playLock)) {
              for (var Rt = 0, bt = 0; bt < ht._sounds.length; bt++) ht._sounds[bt].um && !ht._sounds[bt]._ended && (Rt++, Lt = ht._sounds[bt]._id);
              1 === Rt ? tt = null : Lt = null
            }
          }
          var Ut = Lt ? ht._soundById(Lt) : ht._inactiveSound();
          if (!Ut) return null;
          if (Lt && !tt && (tt = Ut._sprite || "__default"), "loaded" !== ht._state) {
            Ut._sprite = tt, Ut._ended = !1;
            var Gt = Ut._id;
            return ht._queue.push({
              event: "play",
              action: function() {
                ht.play(Gt)
              }
            }), Gt
          }
          if (Lt && !Ut.um) return pt || ht._loadQueue("play"), Ut._id;
          ht._webAudio && At._autoResume();
          var et = Math.max(0, Ut._seek > 0 ? Ut._seek : ht._sprite[tt][0] / 1e3),
            kt = Math.max(0, (ht._sprite[tt][0] + ht._sprite[tt][1]) / 1e3 - et),
            mt = 1e3 * kt / Math.abs(Ut._rate),
            Tt = ht._sprite[tt][0] / 1e3,
            Ot = (ht._sprite[tt][0] + ht._sprite[tt][1]) / 1e3;
          Ut._sprite = tt, Ut._ended = !1;
          var rt = function() {
            Ut.um = !1, Ut._seek = et, Ut._start = Tt, Ut._stop = Ot, Ut._loop = !(!Ut._loop && !ht._sprite[tt][2])
          };
          if (!(et >= Ot)) {
            var ft = Ut._node;
            if (ht._webAudio) {
              var Kt = function() {
                ht._playLock = !1, rt(), ht._refreshBuffer(Ut);
                var tt = Ut._muted || ht._muted ? 0 : Ut._volume;
                ft.gain.setValueAtTime(tt, At.ctx.currentTime), Ut._playStart = At.ctx.currentTime, "undefined" === typeof ft.bufferSource.start ? Ut._loop ? ft.bufferSource.noteGrainOn(0, et, 86400) : ft.bufferSource.noteGrainOn(0, et, kt) : Ut._loop ? ft.bufferSource.start(0, et, 86400) : ft.bufferSource.start(0, et, kt), mt !== 1 / 0 && (ht._endTimers[Ut._id] = setTimeout(ht._ended.bind(ht, Ut), mt)), pt || setTimeout((function() {
                  ht._emit("play", Ut._id), ht._loadQueue()
                }), 0)
              };
              "running" === At.state && "interrupted" !== At.ctx.state ? Kt() : (ht._playLock = !0, ht.once("resume", Kt), ht._clearTimer(Ut._id))
            } else {
              var it = function() {
                ft.currentTime = et, ft.muted = Ut._muted || ht._muted || At._muted || ft.muted, ft.volume = Ut._volume * At.volume(), ft.playbackRate = Ut._rate;
                try {
                  var Lt = ft.play();
                  if (Lt && "undefined" !== typeof Promise && (Lt instanceof Promise || "function" === typeof Lt.then) ? (ht._playLock = !0, rt(), Lt.then((function() {
                      ht._playLock = !1, ft._unlocked = !0, pt ? ht._loadQueue() : ht._emit("play", Ut._id)
                    })).catch((function() {
                      ht._playLock = !1, ht._emit("playerror", Ut._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Ut._ended = !0, Ut.um = !0
                    }))) : pt || (ht._playLock = !1, rt(), ht._emit("play", Ut._id)), ft.playbackRate = Ut._rate, ft.paused) return void ht._emit("playerror", Ut._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== tt || Ut._loop ? ht._endTimers[Ut._id] = setTimeout(ht._ended.bind(ht, Ut), mt) : (ht._endTimers[Ut._id] = function() {
                    ht._ended(Ut), ft.removeEventListener("ended", ht._endTimers[Ut._id], !1)
                  }, ft.addEventListener("ended", ht._endTimers[Ut._id], !1))
                } catch (Rt) {
                  ht._emit("playerror", Ut._id, Rt)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === ft.src && (ft.src = ht._src, ft.load());
              var qt = window && window.ejecta || !ft.readyState && At._navigator.isCocoonJS;
              if (ft.readyState >= 3 || qt) it();
              else {
                ht._playLock = !0, ht._state = "loading";
                var ot = function() {
                  ht._state = "loaded", it(), ft.removeEventListener(At._canPlayEvent, ot, !1)
                };
                ft.addEventListener(At._canPlayEvent, ot, !1), ht._clearTimer(Ut._id)
              }
            }
            return Ut._id
          }
          ht._ended(Ut)
        },
        pause: function(tt) {
          var pt = this;
          if ("loaded" !== pt._state || pt._playLock) return pt._queue.push({
            event: "pause",
            action: function() {
              pt.pause(tt)
            }
          }), pt;
          for (var ht = pt._getSoundIds(tt), Lt = 0; Lt < ht.length; Lt++) {
            pt._clearTimer(ht[Lt]);
            var Rt = pt._soundById(ht[Lt]);
            if (Rt && !Rt.um && (Rt._seek = pt.seek(ht[Lt]), Rt._rateSeek = 0, Rt.um = !0, pt._stopFade(ht[Lt]), Rt._node))
              if (pt._webAudio) {
                if (!Rt._node.bufferSource) continue;
                "undefined" === typeof Rt._node.bufferSource.stop ? Rt._node.bufferSource.noteOff(0) : Rt._node.bufferSource.stop(0), pt._cleanBuffer(Rt._node)
              } else isNaN(Rt._node.duration) && Rt._node.duration !== 1 / 0 || Rt._node.pause();
            arguments[1] || pt._emit("pause", Rt ? Rt._id : null)
          }
          return pt
        },
        stop: function(tt, pt) {
          var ht = this;
          if ("loaded" !== ht._state || ht._playLock) return ht._queue.push({
            event: "stop",
            action: function() {
              ht.stop(tt)
            }
          }), ht;
          for (var Lt = ht._getSoundIds(tt), Rt = 0; Rt < Lt.length; Rt++) {
            ht._clearTimer(Lt[Rt]);
            var At = ht._soundById(Lt[Rt]);
            At && (At._seek = At._start || 0, At._rateSeek = 0, At.um = !0, At._ended = !0, ht._stopFade(Lt[Rt]), At._node && (ht._webAudio ? At._node.bufferSource && ("undefined" === typeof At._node.bufferSource.stop ? At._node.bufferSource.noteOff(0) : At._node.bufferSource.stop(0), ht._cleanBuffer(At._node)) : isNaN(At._node.duration) && At._node.duration !== 1 / 0 || (At._node.currentTime = At._start || 0, At._node.pause(), At._node.duration === 1 / 0 && ht._clearSound(At._node))), pt || ht._emit("stop", At._id))
          }
          return ht
        },
        mute: function(tt, pt) {
          var ht = this;
          if ("loaded" !== ht._state || ht._playLock) return ht._queue.push({
            event: "mute",
            action: function() {
              ht.mute(tt, pt)
            }
          }), ht;
          if ("undefined" === typeof pt) {
            if ("boolean" !== typeof tt) return ht._muted;
            ht._muted = tt
          }
          for (var Lt = ht._getSoundIds(pt), Rt = 0; Rt < Lt.length; Rt++) {
            var bt = ht._soundById(Lt[Rt]);
            bt && (bt._muted = tt, bt._interval && ht._stopFade(bt._id), ht._webAudio && bt._node ? bt._node.gain.setValueAtTime(tt ? 0 : bt._volume, At.ctx.currentTime) : bt._node && (bt._node.muted = !!At._muted || tt), ht._emit("mute", bt._id))
          }
          return ht
        },
        volume: function() {
          var tt, pt, ht, Lt = this,
            Rt = arguments;
          if (0 === Rt.length) return Lt._volume;
          if (1 === Rt.length || 2 === Rt.length && "undefined" === typeof Rt[1] ? Lt._getSoundIds().indexOf(Rt[0]) >= 0 ? pt = parseInt(Rt[0], 10) : tt = parseFloat(Rt[0]) : Rt.length >= 2 && (tt = parseFloat(Rt[0]), pt = parseInt(Rt[1], 10)), !("undefined" !== typeof tt && tt >= 0 && tt <= 1)) return (ht = pt ? Lt._soundById(pt) : Lt._sounds[0]) ? ht._volume : 0;
          if ("loaded" !== Lt._state || Lt._playLock) return Lt._queue.push({
            event: "volume",
            action: function() {
              Lt.volume.apply(Lt, Rt)
            }
          }), Lt;
          "undefined" === typeof pt && (Lt._volume = tt), pt = Lt._getSoundIds(pt);
          for (var bt = 0; bt < pt.length; bt++)(ht = Lt._soundById(pt[bt])) && (ht._volume = tt, Rt[2] || Lt._stopFade(pt[bt]), Lt._webAudio && ht._node && !ht._muted ? ht._node.gain.setValueAtTime(tt, At.ctx.currentTime) : ht._node && !ht._muted && (ht._node.volume = tt * At.volume()), Lt._emit("volume", ht._id));
          return Lt
        },
        fade: function(tt, pt, ht, Lt) {
          var Rt = this;
          if ("loaded" !== Rt._state || Rt._playLock) return Rt._queue.push({
            event: "fade",
            action: function() {
              Rt.fade(tt, pt, ht, Lt)
            }
          }), Rt;
          tt = Math.min(Math.max(0, parseFloat(tt)), 1), pt = Math.min(Math.max(0, parseFloat(pt)), 1), ht = parseFloat(ht), Rt.volume(tt, Lt);
          for (var bt = Rt._getSoundIds(Lt), Ut = 0; Ut < bt.length; Ut++) {
            var Gt = Rt._soundById(bt[Ut]);
            if (Gt) {
              if (Lt || Rt._stopFade(bt[Ut]), Rt._webAudio && !Gt._muted) {
                var et = At.ctx.currentTime,
                  kt = et + ht / 1e3;
                Gt._volume = tt, Gt._node.gain.setValueAtTime(tt, et), Gt._node.gain.linearRampToValueAtTime(pt, kt)
              }
              Rt._startFadeInterval(Gt, tt, pt, ht, bt[Ut], "undefined" === typeof Lt)
            }
          }
          return Rt
        },
        _startFadeInterval: function(tt, pt, ht, Lt, Rt, At) {
          var bt = this,
            Ut = pt,
            Gt = ht - pt,
            et = Math.abs(Gt / .01),
            kt = Math.max(4, et > 0 ? Lt / et : Lt),
            mt = Date.now();
          tt._fadeTo = ht, tt._interval = setInterval((function() {
            var Rt = (Date.now() - mt) / Lt;
            mt = Date.now(), Ut += Gt * Rt, Ut = Math.round(100 * Ut) / 100, Ut = Gt < 0 ? Math.max(ht, Ut) : Math.min(ht, Ut), bt._webAudio ? tt._volume = Ut : bt.volume(Ut, tt._id, !0), At && (bt._volume = Ut), (ht < pt && Ut <= ht || ht > pt && Ut >= ht) && (clearInterval(tt._interval), tt._interval = null, tt._fadeTo = null, bt.volume(ht, tt._id), bt._emit("fade", tt._id))
          }), kt)
        },
        _stopFade: function(tt) {
          var pt = this,
            ht = pt._soundById(tt);
          return ht && ht._interval && (pt._webAudio && ht._node.gain.cancelScheduledValues(At.ctx.currentTime), clearInterval(ht._interval), ht._interval = null, pt.volume(ht._fadeTo, tt), ht._fadeTo = null, pt._emit("fade", tt)), pt
        },
        loop: function() {
          var tt, pt, ht, Lt = this,
            Rt = arguments;
          if (0 === Rt.length) return Lt._loop;
          if (1 === Rt.length) {
            if ("boolean" !== typeof Rt[0]) return !!(ht = Lt._soundById(parseInt(Rt[0], 10))) && ht._loop;
            tt = Rt[0], Lt._loop = tt
          } else 2 === Rt.length && (tt = Rt[0], pt = parseInt(Rt[1], 10));
          for (var At = Lt._getSoundIds(pt), bt = 0; bt < At.length; bt++)(ht = Lt._soundById(At[bt])) && (ht._loop = tt, Lt._webAudio && ht._node && ht._node.bufferSource && (ht._node.bufferSource.loop = tt, tt && (ht._node.bufferSource.loopStart = ht._start || 0, ht._node.bufferSource.loopEnd = ht._stop, Lt.playing(At[bt]) && (Lt.pause(At[bt], !0), Lt.play(At[bt], !0)))));
          return Lt
        },
        rate: function() {
          var tt, pt, ht, Lt = this,
            Rt = arguments;
          if (0 === Rt.length) pt = Lt._sounds[0]._id;
          else if (1 === Rt.length) {
            Lt._getSoundIds().indexOf(Rt[0]) >= 0 ? pt = parseInt(Rt[0], 10) : tt = parseFloat(Rt[0])
          } else 2 === Rt.length && (tt = parseFloat(Rt[0]), pt = parseInt(Rt[1], 10));
          if ("number" !== typeof tt) return (ht = Lt._soundById(pt)) ? ht._rate : Lt._rate;
          if ("loaded" !== Lt._state || Lt._playLock) return Lt._queue.push({
            event: "rate",
            action: function() {
              Lt.rate.apply(Lt, Rt)
            }
          }), Lt;
          "undefined" === typeof pt && (Lt._rate = tt), pt = Lt._getSoundIds(pt);
          for (var bt = 0; bt < pt.length; bt++)
            if (ht = Lt._soundById(pt[bt])) {
              Lt.playing(pt[bt]) && (ht._rateSeek = Lt.seek(pt[bt]), ht._playStart = Lt._webAudio ? At.ctx.currentTime : ht._playStart), ht._rate = tt, Lt._webAudio && ht._node && ht._node.bufferSource ? ht._node.bufferSource.playbackRate.setValueAtTime(tt, At.ctx.currentTime) : ht._node && (ht._node.playbackRate = tt);
              var Ut = Lt.seek(pt[bt]),
                Gt = 1e3 * ((Lt._sprite[ht._sprite][0] + Lt._sprite[ht._sprite][1]) / 1e3 - Ut) / Math.abs(ht._rate);
              !Lt._endTimers[pt[bt]] && ht.um || (Lt._clearTimer(pt[bt]), Lt._endTimers[pt[bt]] = setTimeout(Lt._ended.bind(Lt, ht), Gt)), Lt._emit("rate", ht._id)
            } return Lt
        },
        seek: function() {
          var tt, pt, ht = this,
            Lt = arguments;
          if (0 === Lt.length) ht._sounds.length && (pt = ht._sounds[0]._id);
          else if (1 === Lt.length) {
            ht._getSoundIds().indexOf(Lt[0]) >= 0 ? pt = parseInt(Lt[0], 10) : ht._sounds.length && (pt = ht._sounds[0]._id, tt = parseFloat(Lt[0]))
          } else 2 === Lt.length && (tt = parseFloat(Lt[0]), pt = parseInt(Lt[1], 10));
          if ("undefined" === typeof pt) return 0;
          if ("number" === typeof tt && ("loaded" !== ht._state || ht._playLock)) return ht._queue.push({
            event: "seek",
            action: function() {
              ht.seek.apply(ht, Lt)
            }
          }), ht;
          var Rt = ht._soundById(pt);
          if (Rt) {
            if (!("number" === typeof tt && tt >= 0)) {
              if (ht._webAudio) {
                var bt = ht.playing(pt) ? At.ctx.currentTime - Rt._playStart : 0,
                  Ut = Rt._rateSeek ? Rt._rateSeek - Rt._seek : 0;
                return Rt._seek + (Ut + bt * Math.abs(Rt._rate))
              }
              return Rt._node.currentTime
            }
            var Gt = ht.playing(pt);
            Gt && ht.pause(pt, !0), Rt._seek = tt, Rt._ended = !1, ht._clearTimer(pt), ht._webAudio || !Rt._node || isNaN(Rt._node.duration) || (Rt._node.currentTime = tt);
            var et = function() {
              Gt && ht.play(pt, !0), ht._emit("seek", pt)
            };
            if (Gt && !ht._webAudio) {
              var kt = function() {
                ht._playLock ? setTimeout(kt, 0) : et()
              };
              setTimeout(kt, 0)
            } else et()
          }
          return ht
        },
        playing: function(tt) {
          var pt = this;
          if ("number" === typeof tt) {
            var ht = pt._soundById(tt);
            return !!ht && !ht.um
          }
          for (var Lt = 0; Lt < pt._sounds.length; Lt++)
            if (!pt._sounds[Lt].um) return !0;
          return !1
        },
        duration: function(tt) {
          var pt = this,
            ht = pt._duration,
            Lt = pt._soundById(tt);
          return Lt && (ht = pt._sprite[Lt._sprite][1] / 1e3), ht
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var tt = this, pt = tt._sounds, ht = 0; ht < pt.length; ht++) pt[ht].um || tt.stop(pt[ht]._id), tt._webAudio || (tt._clearSound(pt[ht]._node), pt[ht]._node.removeEventListener("error", pt[ht]._errorFn, !1), pt[ht]._node.removeEventListener(At._canPlayEvent, pt[ht]._loadFn, !1), pt[ht]._node.removeEventListener("ended", pt[ht]._endFn, !1), At._releaseHtml5Audio(pt[ht]._node)), delete pt[ht]._node, tt._clearTimer(pt[ht]._id);
          var Lt = At._howls.indexOf(tt);
          Lt >= 0 && At._howls.splice(Lt, 1);
          var Rt = !0;
          for (ht = 0; ht < At._howls.length; ht++)
            if (At._howls[ht]._src === tt._src || tt._src.indexOf(At._howls[ht]._src) >= 0) {
              Rt = !1;
              break
            } return Gt && Rt && delete Gt[tt._src], At.noAudio = !1, tt._state = "unloaded", tt._sounds = [], tt = null, null
        },
        on: function(tt, pt, ht, Lt) {
          var Rt = this["_on" + tt];
          return "function" === typeof pt && Rt.push(Lt ? {
            id: ht,
            fm: pt,
            once: Lt
          } : {
            id: ht,
            fm: pt
          }), this
        },
        off: function(tt, pt, ht) {
          var Lt = this,
            Rt = Lt["_on" + tt],
            At = 0;
          if ("number" === typeof pt && (ht = pt, pt = null), pt || ht)
            for (At = 0; At < Rt.length; At++) {
              var bt = ht === Rt[At].id;
              if (pt === Rt[At].fm && bt || !pt && bt) {
                Rt.splice(At, 1);
                break
              }
            } else if (tt) Lt["_on" + tt] = [];
            else {
              var Ut = Object.keys(Lt);
              for (At = 0; At < Ut.length; At++) 0 === Ut[At].indexOf("_on") && Array.isArray(Lt[Ut[At]]) && (Lt[Ut[At]] = [])
            } return Lt
        },
        once: function(tt, pt, ht) {
          return this.on(tt, pt, ht, 1), this
        },
        _emit: function(tt, pt, ht) {
          for (var Lt = this, Rt = Lt["_on" + tt], At = Rt.length - 1; At >= 0; At--) Rt[At].id && Rt[At].id !== pt && "load" !== tt || (setTimeout(function(tt) {
            tt.call(this, pt, ht)
          }.bind(Lt, Rt[At].fm), 0), Rt[At].once && Lt.off(tt, Rt[At].fm, Rt[At].id));
          return Lt._loadQueue(tt), Lt
        },
        _loadQueue: function(tt) {
          var pt = this;
          if (pt._queue.length > 0) {
            var ht = pt._queue[0];
            ht.event === tt && (pt._queue.shift(), pt._loadQueue()), tt || ht.action()
          }
          return pt
        },
        _ended: function(tt) {
          var pt = this,
            ht = tt._sprite;
          if (!pt._webAudio && tt._node && !tt._node.paused && !tt._node.ended && tt._node.currentTime < tt._stop) return setTimeout(pt._ended.bind(pt, tt), 100), pt;
          var Lt = !(!tt._loop && !pt._sprite[ht][2]);
          if (pt._emit("end", tt._id), !pt._webAudio && Lt && pt.stop(tt._id, !0).play(tt._id), pt._webAudio && Lt) {
            pt._emit("play", tt._id), tt._seek = tt._start || 0, tt._rateSeek = 0, tt._playStart = At.ctx.currentTime;
            var Rt = 1e3 * (tt._stop - tt._start) / Math.abs(tt._rate);
            pt._endTimers[tt._id] = setTimeout(pt._ended.bind(pt, tt), Rt)
          }
          return pt._webAudio && !Lt && (tt.um = !0, tt._ended = !0, tt._seek = tt._start || 0, tt._rateSeek = 0, pt._clearTimer(tt._id), pt._cleanBuffer(tt._node), At._autoSuspend()), pt._webAudio || Lt || pt.stop(tt._id, !0), pt
        },
        _clearTimer: function(tt) {
          var pt = this;
          if (pt._endTimers[tt]) {
            if ("function" !== typeof pt._endTimers[tt]) clearTimeout(pt._endTimers[tt]);
            else {
              var ht = pt._soundById(tt);
              ht && ht._node && ht._node.removeEventListener("ended", pt._endTimers[tt], !1)
            }
            delete pt._endTimers[tt]
          }
          return pt
        },
        _soundById: function(tt) {
          for (var pt = this, ht = 0; ht < pt._sounds.length; ht++)
            if (tt === pt._sounds[ht]._id) return pt._sounds[ht];
          return null
        },
        _inactiveSound: function() {
          var tt = this;
          tt._drain();
          for (var pt = 0; pt < tt._sounds.length; pt++)
            if (tt._sounds[pt]._ended) return tt._sounds[pt].reset();
          return new Ut(tt)
        },
        _drain: function() {
          var tt = this,
            pt = tt._pool,
            ht = 0,
            Lt = 0;
          if (!(tt._sounds.length < pt)) {
            for (Lt = 0; Lt < tt._sounds.length; Lt++) tt._sounds[Lt]._ended && ht++;
            for (Lt = tt._sounds.length - 1; Lt >= 0; Lt--) {
              if (ht <= pt) return;
              tt._sounds[Lt]._ended && (tt._webAudio && tt._sounds[Lt]._node && tt._sounds[Lt]._node.disconnect(0), tt._sounds.splice(Lt, 1), ht--)
            }
          }
        },
        _getSoundIds: function(tt) {
          if ("undefined" === typeof tt) {
            for (var pt = [], ht = 0; ht < this._sounds.length; ht++) pt.push(this._sounds[ht]._id);
            return pt
          }
          return [tt]
        },
        _refreshBuffer: function(tt) {
          return tt._node.bufferSource = At.ctx.createBufferSource(), tt._node.bufferSource.buffer = Gt[this._src], tt._panner ? tt._node.bufferSource.connect(tt._panner) : tt._node.bufferSource.connect(tt._node), tt._node.bufferSource.loop = tt._loop, tt._loop && (tt._node.bufferSource.loopStart = tt._start || 0, tt._node.bufferSource.loopEnd = tt._stop || 0), tt._node.bufferSource.playbackRate.setValueAtTime(tt._rate, At.ctx.currentTime), this
        },
        _cleanBuffer: function(tt) {
          var pt = At._navigator && At._navigator.vendor.indexOf("Apple") >= 0;
          if (At._scratchBuffer && tt.bufferSource && (tt.bufferSource.onended = null, tt.bufferSource.disconnect(0), pt)) try {
            tt.bufferSource.buffer = At._scratchBuffer
          } catch (ht) {}
          return tt.bufferSource = null, this
        },
        _clearSound: function(tt) {
          /MSIE |Trident\//.test(At._navigator && At._navigator.userAgent) || (tt.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Ut = function(tt) {
        this._parent = tt, this.init()
      };
      Ut.prototype = {
        init: function() {
          var tt = this,
            pt = tt._parent;
          return tt._muted = pt._muted, tt._loop = pt._loop, tt._volume = pt._volume, tt._rate = pt._rate, tt._seek = 0, tt.um = !0, tt._ended = !0, tt._sprite = "__default", tt._id = ++At._counter, pt._sounds.push(tt), tt.create(), tt
        },
        create: function() {
          var tt = this,
            pt = tt._parent,
            ht = At._muted || tt._muted || tt._parent._muted ? 0 : tt._volume;
          return pt._webAudio ? (tt._node = "undefined" === typeof At.ctx.createGain ? At.ctx.createGainNode() : At.ctx.createGain(), tt._node.gain.setValueAtTime(ht, At.ctx.currentTime), tt._node.paused = !0, tt._node.connect(At.masterGain)) : At.noAudio || (tt._node = At._obtainHtml5Audio(), tt._errorFn = tt._errorListener.bind(tt), tt._node.addEventListener("error", tt._errorFn, !1), tt._loadFn = tt._loadListener.bind(tt), tt._node.addEventListener(At._canPlayEvent, tt._loadFn, !1), tt._endFn = tt._endListener.bind(tt), tt._node.addEventListener("ended", tt._endFn, !1), tt._node.src = pt._src, tt._node.preload = !0 === pt._preload ? "auto" : pt._preload, tt._node.volume = ht * At.volume(), tt._node.load()), tt
        },
        reset: function() {
          var tt = this,
            pt = tt._parent;
          return tt._muted = pt._muted, tt._loop = pt._loop, tt._volume = pt._volume, tt._rate = pt._rate, tt._seek = 0, tt._rateSeek = 0, tt.um = !0, tt._ended = !0, tt._sprite = "__default", tt._id = ++At._counter, tt
        },
        _errorListener: function() {
          var tt = this;
          tt._parent._emit("loaderror", tt._id, tt._node.error ? tt._node.error.code : 0), tt._node.removeEventListener("error", tt._errorFn, !1)
        },
        _loadListener: function() {
          var tt = this,
            pt = tt._parent;
          pt._duration = Math.ceil(10 * tt._node.duration) / 10, 0 === Object.keys(pt._sprite).length && (pt._sprite = {
            __default: [0, 1e3 * pt._duration]
          }), "loaded" !== pt._state && (pt._state = "loaded", pt._emit("load"), pt._loadQueue()), tt._node.removeEventListener(At._canPlayEvent, tt._loadFn, !1)
        },
        _endListener: function() {
          var tt = this,
            pt = tt._parent;
          pt._duration === 1 / 0 && (pt._duration = Math.ceil(10 * tt._node.duration) / 10, pt._sprite.__default[1] === 1 / 0 && (pt._sprite.__default[1] = 1e3 * pt._duration), pt._ended(tt)), tt._node.removeEventListener("ended", tt._endFn, !1)
        }
      };
      var Gt = {},
        et = function(tt) {
          var pt = tt._src;
          if (Gt[pt]) return tt._duration = Gt[pt].duration, void Tt(tt);
          if (/^data:[^;]+;base64,/.test(pt)) {
            for (var ht = atob(pt.split(",")[1]), Lt = new Uint8Array(ht.length), Rt = 0; Rt < ht.length; ++Rt) Lt[Rt] = ht.charCodeAt(Rt);
            mt(Lt.buffer, tt)
          } else {
            var At = new XMLHttpRequest;
            At.open(tt._xhr.method, pt, !0), At.withCredentials = tt._xhr.withCredentials, At.responseType = "arraybuffer", tt._xhr.headers && Object.keys(tt._xhr.headers).forEach((function(pt) {
              At.setRequestHeader(pt, tt._xhr.headers[pt])
            })), At.onload = function() {
              var pt = (At.status + "")[0];
              "0" === pt || "2" === pt || "3" === pt ? mt(At.response, tt) : tt._emit("loaderror", null, "Failed loading audio file with status: " + At.status + ".")
            }, At.onerror = function() {
              tt._webAudio && (tt._html5 = !0, tt._webAudio = !1, tt._sounds = [], delete Gt[pt], tt.load())
            }, kt(At)
          }
        },
        kt = function(tt) {
          try {
            tt.send()
          } catch (pt) {
            tt.onerror()
          }
        },
        mt = function(tt, pt) {
          var ht = function() {
              pt._emit("loaderror", null, "Decoding audio data failed.")
            },
            Lt = function(tt) {
              tt && pt._sounds.length > 0 ? (Gt[pt._src] = tt, Tt(pt, tt)) : ht()
            };
          "undefined" !== typeof Promise && 1 === At.ctx.decodeAudioData.length ? At.ctx.decodeAudioData(tt).then(Lt).catch(ht) : At.ctx.decodeAudioData(tt, Lt, ht)
        },
        Tt = function(tt, pt) {
          pt && !tt._duration && (tt._duration = pt.duration), 0 === Object.keys(tt._sprite).length && (tt._sprite = {
            __default: [0, 1e3 * tt._duration]
          }), "loaded" !== tt._state && (tt._state = "loaded", tt._emit("load"), tt._loadQueue())
        },
        Ot = function() {
          if (At.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? At.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? At.ctx = new webkitAudioContext : At.usingWebAudio = !1
            } catch (Rt) {
              At.usingWebAudio = !1
            }
            At.ctx || (At.usingWebAudio = !1);
            var tt = /iP(hone|od|ad)/.test(At._navigator && At._navigator.platform),
              pt = At._navigator && At._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              ht = pt ? parseInt(pt[1], 10) : null;
            if (tt && ht && ht < 9) {
              var Lt = /safari/.test(At._navigator && At._navigator.userAgent.toLowerCase());
              At._navigator && !Lt && (At.usingWebAudio = !1)
            }
            At.usingWebAudio && (At.masterGain = "undefined" === typeof At.ctx.createGain ? At.ctx.createGainNode() : At.ctx.createGain(), At.masterGain.gain.setValueAtTime(At._muted ? 0 : At._volume, At.ctx.currentTime), At.masterGain.connect(At.ctx.destination)), At._setup()
          }
        };
      void 0 === (Lt = function() {
        return {
          Howler: At,
          Howl: bt
        }
      }.apply(pt, [])) || (tt.exports = Lt), pt.Howler = At, pt.Howl = bt, "undefined" !== typeof ht.g ? (ht.g.HowlerGlobal = Rt, ht.g.Howler = At, ht.g.Howl = bt, ht.g.Sound = Ut) : "undefined" !== typeof window && (window.HowlerGlobal = Rt, window.Howler = At, window.Howl = bt, window.Sound = Ut)
    }(),
    function() {
      var tt;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(tt) {
        var pt = this;
        if (!pt.ctx || !pt.ctx.listener) return pt;
        for (var ht = pt._howls.length - 1; ht >= 0; ht--) pt._howls[ht].stereo(tt);
        return pt
      }, HowlerGlobal.prototype.pos = function(tt, pt, ht) {
        var Lt = this;
        return Lt.ctx && Lt.ctx.listener ? (pt = "number" !== typeof pt ? Lt._pos[1] : pt, ht = "number" !== typeof ht ? Lt._pos[2] : ht, "number" !== typeof tt ? Lt._pos : (Lt._pos = [tt, pt, ht], "undefined" !== typeof Lt.ctx.listener.positionX ? (Lt.ctx.listener.positionX.setTargetAtTime(Lt._pos[0], Howler.ctx.currentTime, .1), Lt.ctx.listener.positionY.setTargetAtTime(Lt._pos[1], Howler.ctx.currentTime, .1), Lt.ctx.listener.positionZ.setTargetAtTime(Lt._pos[2], Howler.ctx.currentTime, .1)) : Lt.ctx.listener.setPosition(Lt._pos[0], Lt._pos[1], Lt._pos[2]), Lt)) : Lt
      }, HowlerGlobal.prototype.orientation = function(tt, pt, ht, Lt, Rt, At) {
        var bt = this;
        if (!bt.ctx || !bt.ctx.listener) return bt;
        var Ut = bt._orientation;
        return pt = "number" !== typeof pt ? Ut[1] : pt, ht = "number" !== typeof ht ? Ut[2] : ht, Lt = "number" !== typeof Lt ? Ut[3] : Lt, Rt = "number" !== typeof Rt ? Ut[4] : Rt, At = "number" !== typeof At ? Ut[5] : At, "number" !== typeof tt ? Ut : (bt._orientation = [tt, pt, ht, Lt, Rt, At], "undefined" !== typeof bt.ctx.listener.forwardX ? (bt.ctx.listener.forwardX.setTargetAtTime(tt, Howler.ctx.currentTime, .1), bt.ctx.listener.forwardY.setTargetAtTime(pt, Howler.ctx.currentTime, .1), bt.ctx.listener.forwardZ.setTargetAtTime(ht, Howler.ctx.currentTime, .1), bt.ctx.listener.upX.setTargetAtTime(Lt, Howler.ctx.currentTime, .1), bt.ctx.listener.upY.setTargetAtTime(Rt, Howler.ctx.currentTime, .1), bt.ctx.listener.upZ.setTargetAtTime(At, Howler.ctx.currentTime, .1)) : bt.ctx.listener.setOrientation(tt, pt, ht, Lt, Rt, At), bt)
      }, Howl.prototype.init = (tt = Howl.prototype.init, function(pt) {
        var ht = this;
        return ht._orientation = pt.orientation || [1, 0, 0], ht._stereo = pt.stereo || null, ht._pos = pt.pos || null, ht._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof pt.coneInnerAngle ? pt.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof pt.coneOuterAngle ? pt.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof pt.coneOuterGain ? pt.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof pt.distanceModel ? pt.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof pt.maxDistance ? pt.maxDistance : 1e4,
          panningModel: "undefined" !== typeof pt.panningModel ? pt.panningModel : "HRTF",
          refDistance: "undefined" !== typeof pt.refDistance ? pt.refDistance : 1,
          rolloffFactor: "undefined" !== typeof pt.rolloffFactor ? pt.rolloffFactor : 1
        }, ht._onstereo = pt.onstereo ? [{
          fm: pt.onstereo
        }] : [], ht._onpos = pt.onpos ? [{
          fm: pt.onpos
        }] : [], ht._onorientation = pt.onorientation ? [{
          fm: pt.onorientation
        }] : [], tt.call(this, pt)
      }), Howl.prototype.stereo = function(tt, ht) {
        var Lt = this;
        if (!Lt._webAudio) return Lt;
        if ("loaded" !== Lt._state) return Lt._queue.push({
          event: "stereo",
          action: function() {
            Lt.stereo(tt, ht)
          }
        }), Lt;
        var Rt = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof ht) {
          if ("number" !== typeof tt) return Lt._stereo;
          Lt._stereo = tt, Lt._pos = [tt, 0, 0]
        }
        for (var At = Lt._getSoundIds(ht), bt = 0; bt < At.length; bt++) {
          var Ut = Lt._soundById(At[bt]);
          if (Ut) {
            if ("number" !== typeof tt) return Ut._stereo;
            Ut._stereo = tt, Ut._pos = [tt, 0, 0], Ut._node && (Ut._pannerAttr.panningModel = "equalpower", Ut._panner && Ut._panner.pan || pt(Ut, Rt), "spatial" === Rt ? "undefined" !== typeof Ut._panner.positionX ? (Ut._panner.positionX.setValueAtTime(tt, Howler.ctx.currentTime), Ut._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Ut._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Ut._panner.setPosition(tt, 0, 0) : Ut._panner.pan.setValueAtTime(tt, Howler.ctx.currentTime)), Lt._emit("stereo", Ut._id)
          }
        }
        return Lt
      }, Howl.prototype.pos = function(tt, ht, Lt, Rt) {
        var At = this;
        if (!At._webAudio) return At;
        if ("loaded" !== At._state) return At._queue.push({
          event: "pos",
          action: function() {
            At.pos(tt, ht, Lt, Rt)
          }
        }), At;
        if (ht = "number" !== typeof ht ? 0 : ht, Lt = "number" !== typeof Lt ? -.5 : Lt, "undefined" === typeof Rt) {
          if ("number" !== typeof tt) return At._pos;
          At._pos = [tt, ht, Lt]
        }
        for (var bt = At._getSoundIds(Rt), Ut = 0; Ut < bt.length; Ut++) {
          var Gt = At._soundById(bt[Ut]);
          if (Gt) {
            if ("number" !== typeof tt) return Gt._pos;
            Gt._pos = [tt, ht, Lt], Gt._node && (Gt._panner && !Gt._panner.pan || pt(Gt, "spatial"), "undefined" !== typeof Gt._panner.positionX ? (Gt._panner.positionX.setValueAtTime(tt, Howler.ctx.currentTime), Gt._panner.positionY.setValueAtTime(ht, Howler.ctx.currentTime), Gt._panner.positionZ.setValueAtTime(Lt, Howler.ctx.currentTime)) : Gt._panner.setPosition(tt, ht, Lt)), At._emit("pos", Gt._id)
          }
        }
        return At
      }, Howl.prototype.orientation = function(tt, ht, Lt, Rt) {
        var At = this;
        if (!At._webAudio) return At;
        if ("loaded" !== At._state) return At._queue.push({
          event: "orientation",
          action: function() {
            At.orientation(tt, ht, Lt, Rt)
          }
        }), At;
        if (ht = "number" !== typeof ht ? At._orientation[1] : ht, Lt = "number" !== typeof Lt ? At._orientation[2] : Lt, "undefined" === typeof Rt) {
          if ("number" !== typeof tt) return At._orientation;
          At._orientation = [tt, ht, Lt]
        }
        for (var bt = At._getSoundIds(Rt), Ut = 0; Ut < bt.length; Ut++) {
          var Gt = At._soundById(bt[Ut]);
          if (Gt) {
            if ("number" !== typeof tt) return Gt._orientation;
            Gt._orientation = [tt, ht, Lt], Gt._node && (Gt._panner || (Gt._pos || (Gt._pos = At._pos || [0, 0, -.5]), pt(Gt, "spatial")), "undefined" !== typeof Gt._panner.orientationX ? (Gt._panner.orientationX.setValueAtTime(tt, Howler.ctx.currentTime), Gt._panner.orientationY.setValueAtTime(ht, Howler.ctx.currentTime), Gt._panner.orientationZ.setValueAtTime(Lt, Howler.ctx.currentTime)) : Gt._panner.setOrientation(tt, ht, Lt)), At._emit("orientation", Gt._id)
          }
        }
        return At
      }, Howl.prototype.pannerAttr = function() {
        var tt, ht, Lt, Rt = this,
          At = arguments;
        if (!Rt._webAudio) return Rt;
        if (0 === At.length) return Rt._pannerAttr;
        if (1 === At.length) {
          if ("object" !== typeof At[0]) return (Lt = Rt._soundById(parseInt(At[0], 10))) ? Lt._pannerAttr : Rt._pannerAttr;
          tt = At[0], "undefined" === typeof ht && (tt.pannerAttr || (tt.pannerAttr = {
            coneInnerAngle: tt.coneInnerAngle,
            coneOuterAngle: tt.coneOuterAngle,
            coneOuterGain: tt.coneOuterGain,
            distanceModel: tt.distanceModel,
            maxDistance: tt.maxDistance,
            refDistance: tt.refDistance,
            rolloffFactor: tt.rolloffFactor,
            panningModel: tt.panningModel
          }), Rt._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof tt.pannerAttr.coneInnerAngle ? tt.pannerAttr.coneInnerAngle : Rt._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof tt.pannerAttr.coneOuterAngle ? tt.pannerAttr.coneOuterAngle : Rt._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof tt.pannerAttr.coneOuterGain ? tt.pannerAttr.coneOuterGain : Rt._coneOuterGain,
            distanceModel: "undefined" !== typeof tt.pannerAttr.distanceModel ? tt.pannerAttr.distanceModel : Rt._distanceModel,
            maxDistance: "undefined" !== typeof tt.pannerAttr.maxDistance ? tt.pannerAttr.maxDistance : Rt._maxDistance,
            refDistance: "undefined" !== typeof tt.pannerAttr.refDistance ? tt.pannerAttr.refDistance : Rt._refDistance,
            rolloffFactor: "undefined" !== typeof tt.pannerAttr.rolloffFactor ? tt.pannerAttr.rolloffFactor : Rt._rolloffFactor,
            panningModel: "undefined" !== typeof tt.pannerAttr.panningModel ? tt.pannerAttr.panningModel : Rt._panningModel
          })
        } else 2 === At.length && (tt = At[0], ht = parseInt(At[1], 10));
        for (var bt = Rt._getSoundIds(ht), Ut = 0; Ut < bt.length; Ut++)
          if (Lt = Rt._soundById(bt[Ut])) {
            var Gt = Lt._pannerAttr;
            Gt = {
              coneInnerAngle: "undefined" !== typeof tt.coneInnerAngle ? tt.coneInnerAngle : Gt.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof tt.coneOuterAngle ? tt.coneOuterAngle : Gt.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof tt.coneOuterGain ? tt.coneOuterGain : Gt.coneOuterGain,
              distanceModel: "undefined" !== typeof tt.distanceModel ? tt.distanceModel : Gt.distanceModel,
              maxDistance: "undefined" !== typeof tt.maxDistance ? tt.maxDistance : Gt.maxDistance,
              refDistance: "undefined" !== typeof tt.refDistance ? tt.refDistance : Gt.refDistance,
              rolloffFactor: "undefined" !== typeof tt.rolloffFactor ? tt.rolloffFactor : Gt.rolloffFactor,
              panningModel: "undefined" !== typeof tt.panningModel ? tt.panningModel : Gt.panningModel
            };
            var et = Lt._panner;
            et ? (et.coneInnerAngle = Gt.coneInnerAngle, et.coneOuterAngle = Gt.coneOuterAngle, et.coneOuterGain = Gt.coneOuterGain, et.distanceModel = Gt.distanceModel, et.maxDistance = Gt.maxDistance, et.refDistance = Gt.refDistance, et.rolloffFactor = Gt.rolloffFactor, et.panningModel = Gt.panningModel) : (Lt._pos || (Lt._pos = Rt._pos || [0, 0, -.5]), pt(Lt, "spatial"))
          } return Rt
      }, Sound.prototype.init = function(tt) {
        return function() {
          var pt = this,
            ht = pt._parent;
          pt._orientation = ht._orientation, pt._stereo = ht._stereo, pt._pos = ht._pos, pt._pannerAttr = ht._pannerAttr, tt.call(this), pt._stereo ? ht.stereo(pt._stereo) : pt._pos && ht.pos(pt._pos[0], pt._pos[1], pt._pos[2], pt._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(tt) {
        return function() {
          var pt = this,
            ht = pt._parent;
          return pt._orientation = ht._orientation, pt._stereo = ht._stereo, pt._pos = ht._pos, pt._pannerAttr = ht._pannerAttr, pt._stereo ? ht.stereo(pt._stereo) : pt._pos ? ht.pos(pt._pos[0], pt._pos[1], pt._pos[2], pt._id) : pt._panner && (pt._panner.disconnect(0), pt._panner = void 0, ht._refreshBuffer(pt)), tt.call(this)
        }
      }(Sound.prototype.reset);
      var pt = function(tt, pt) {
        "spatial" === (pt = pt || "spatial") ? (tt._panner = Howler.ctx.createPanner(), tt._panner.coneInnerAngle = tt._pannerAttr.coneInnerAngle, tt._panner.coneOuterAngle = tt._pannerAttr.coneOuterAngle, tt._panner.coneOuterGain = tt._pannerAttr.coneOuterGain, tt._panner.distanceModel = tt._pannerAttr.distanceModel, tt._panner.maxDistance = tt._pannerAttr.maxDistance, tt._panner.refDistance = tt._pannerAttr.refDistance, tt._panner.rolloffFactor = tt._pannerAttr.rolloffFactor, tt._panner.panningModel = tt._pannerAttr.panningModel, "undefined" !== typeof tt._panner.positionX ? (tt._panner.positionX.setValueAtTime(tt._pos[0], Howler.ctx.currentTime), tt._panner.positionY.setValueAtTime(tt._pos[1], Howler.ctx.currentTime), tt._panner.positionZ.setValueAtTime(tt._pos[2], Howler.ctx.currentTime)) : tt._panner.setPosition(tt._pos[0], tt._pos[1], tt._pos[2]), "undefined" !== typeof tt._panner.orientationX ? (tt._panner.orientationX.setValueAtTime(tt._orientation[0], Howler.ctx.currentTime), tt._panner.orientationY.setValueAtTime(tt._orientation[1], Howler.ctx.currentTime), tt._panner.orientationZ.setValueAtTime(tt._orientation[2], Howler.ctx.currentTime)) : tt._panner.setOrientation(tt._orientation[0], tt._orientation[1], tt._orientation[2])) : (tt._panner = Howler.ctx.createStereoPanner(), tt._panner.pan.setValueAtTime(tt._stereo, Howler.ctx.currentTime)), tt._panner.connect(tt._node), tt.um || tt._parent.pause(tt._id, !0).play(tt._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);