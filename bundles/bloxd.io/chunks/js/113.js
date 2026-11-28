/*! For license information please see 2ftl9.113.e3f14c05.chunk.js.LICENSE.txt */
export const id = 113;
export const ids = [113];
export const modules = {
  5648: (tt, jt, bt) => {
    var dt;
    ! function() {
      var qt = function() {
        this.init()
      };
      qt.prototype = {
        init: function() {
          var tt = this || Kt;
          return tt._counter = 1e3, tt._html5AudioPool = [], tt.html5PoolSize = 10, tt._codecs = {}, tt._howls = [], tt._muted = !1, tt._volume = 1, tt._canPlayEvent = "canplaythrough", tt._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, tt.masterGain = null, tt.noAudio = !1, tt.usingWebAudio = !0, tt.autoSuspend = !0, tt.ctx = null, tt.autoUnlock = !0, tt._setup(), tt
        },
        volume: function(tt) {
          var jt = this || Kt;
          if (tt = parseFloat(tt), jt.ctx || It(), "undefined" !== typeof tt && tt >= 0 && tt <= 1) {
            if (jt._volume = tt, jt._muted) return jt;
            jt.usingWebAudio && jt.masterGain.gain.setValueAtTime(tt, Kt.ctx.currentTime);
            for (var bt = 0; bt < jt._howls.length; bt++)
              if (!jt._howls[bt]._webAudio)
                for (var dt = jt._howls[bt]._getSoundIds(), qt = 0; qt < dt.length; qt++) {
                  var Wt = jt._howls[bt]._soundById(dt[qt]);
                  Wt && Wt._node && (Wt._node.volume = Wt._volume * tt)
                }
            return jt
          }
          return jt._volume
        },
        mute: function(tt) {
          var jt = this || Kt;
          jt.ctx || It(), jt._muted = tt, jt.usingWebAudio && jt.masterGain.gain.setValueAtTime(tt ? 0 : jt._volume, Kt.ctx.currentTime);
          for (var bt = 0; bt < jt._howls.length; bt++)
            if (!jt._howls[bt]._webAudio)
              for (var dt = jt._howls[bt]._getSoundIds(), qt = 0; qt < dt.length; qt++) {
                var Wt = jt._howls[bt]._soundById(dt[qt]);
                Wt && Wt._node && (Wt._node.muted = !!tt || Wt._muted)
              }
          return jt
        },
        stop: function() {
          for (var tt = this || Kt, jt = 0; jt < tt._howls.length; jt++) tt._howls[jt].stop();
          return tt
        },
        unload: function() {
          for (var tt = this || Kt, jt = tt._howls.length - 1; jt >= 0; jt--) tt._howls[jt].unload();
          return tt.usingWebAudio && tt.ctx && "undefined" !== typeof tt.ctx.close && (tt.ctx.close(), tt.ctx = null, It()), tt
        },
        codecs: function(tt) {
          return (this || Kt)._codecs[tt.replace(/^x-/, "")]
        },
        _setup: function() {
          var tt = this || Kt;
          if (tt.state = tt.ctx && tt.ctx.state || "suspended", tt._autoSuspend(), !tt.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (tt._canPlayEvent = "canplay")
            } catch (jt) {
              tt.noAudio = !0
            } else tt.noAudio = !0;
          try {
            (new Audio).muted && (tt.noAudio = !0)
          } catch (jt) {}
          return tt.noAudio || tt._setupCodecs(), tt
        },
        _setupCodecs: function() {
          var tt = this || Kt,
            jt = null;
          try {
            jt = "undefined" !== typeof Audio ? new Audio : null
          } catch (Jt) {
            return tt
          }
          if (!jt || "function" !== typeof jt.canPlayType) return tt;
          var bt = jt.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            dt = tt._navigator ? tt._navigator.userAgent : "",
            qt = dt.match(/OPR\/([0-6].)/g),
            Wt = qt && parseInt(qt[0].split("/")[1], 10) < 33,
            Dt = -1 !== dt.indexOf("Safari") && -1 === dt.indexOf("Chrome"),
            Qt = dt.match(/Version\/(.*?) /),
            Ct = Dt && Qt && parseInt(Qt[1], 10) < 15;
          return tt._codecs = {
            mp3: !(Wt || !bt && !jt.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!bt,
            opus: !!jt.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!jt.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!jt.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(jt.canPlayType('audio/wav; codecs="1"') || jt.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!jt.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!jt.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(jt.canPlayType("audio/x-m4a;") || jt.canPlayType("audio/m4a;") || jt.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(jt.canPlayType("audio/x-m4b;") || jt.canPlayType("audio/m4b;") || jt.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(jt.canPlayType("audio/x-mp4;") || jt.canPlayType("audio/mp4;") || jt.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Ct || !jt.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Ct || !jt.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!jt.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(jt.canPlayType("audio/x-flac;") || jt.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, tt
        },
        _unlockAudio: function() {
          var tt = this || Kt;
          if (!tt._audioUnlocked && tt.ctx) {
            tt._audioUnlocked = !1, tt.autoUnlock = !1, tt._mobileUnloaded || 44100 === tt.ctx.sampleRate || (tt._mobileUnloaded = !0, tt.unload()), tt._scratchBuffer = tt.ctx.createBuffer(1, 1, 22050);
            var jt = function(bt) {
              for (; tt._html5AudioPool.length < tt.html5PoolSize;) try {
                var dt = new Audio;
                dt._unlocked = !0, tt._releaseHtml5Audio(dt)
              } catch (bt) {
                tt.noAudio = !0;
                break
              }
              for (var qt = 0; qt < tt._howls.length; qt++)
                if (!tt._howls[qt]._webAudio)
                  for (var Kt = tt._howls[qt]._getSoundIds(), Wt = 0; Wt < Kt.length; Wt++) {
                    var Dt = tt._howls[qt]._soundById(Kt[Wt]);
                    Dt && Dt._node && !Dt._node._unlocked && (Dt._node._unlocked = !0, Dt._node.load())
                  }
              tt._autoResume();
              var Qt = tt.ctx.createBufferSource();
              Qt.buffer = tt._scratchBuffer, Qt.connect(tt.ctx.destination), "undefined" === typeof Qt.start ? Qt.noteOn(0) : Qt.start(0), "function" === typeof tt.ctx.resume && tt.ctx.resume(), Qt.onended = function() {
                Qt.disconnect(0), tt._audioUnlocked = !0, document.removeEventListener("touchstart", jt, !0), document.removeEventListener("touchend", jt, !0), document.removeEventListener("click", jt, !0), document.removeEventListener("keydown", jt, !0);
                for (var bt = 0; bt < tt._howls.length; bt++) tt._howls[bt]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", jt, !0), document.addEventListener("touchend", jt, !0), document.addEventListener("click", jt, !0), document.addEventListener("keydown", jt, !0), tt
          }
        },
        _obtainHtml5Audio: function() {
          var tt = this || Kt;
          if (tt._html5AudioPool.length) return tt._html5AudioPool.pop();
          var jt = (new Audio).play();
          return jt && "undefined" !== typeof Promise && (jt instanceof Promise || "function" === typeof jt.then) && jt.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(tt) {
          var jt = this || Kt;
          return tt._unlocked && jt._html5AudioPool.push(tt), jt
        },
        _autoSuspend: function() {
          var tt = this;
          if (tt.autoSuspend && tt.ctx && "undefined" !== typeof tt.ctx.suspend && Kt.usingWebAudio) {
            for (var jt = 0; jt < tt._howls.length; jt++)
              if (tt._howls[jt]._webAudio)
                for (var bt = 0; bt < tt._howls[jt]._sounds.length; bt++)
                  if (!tt._howls[jt]._sounds[bt].lJ) return tt;
            return tt._suspendTimer && clearTimeout(tt._suspendTimer), tt._suspendTimer = setTimeout((function() {
              if (tt.autoSuspend) {
                tt._suspendTimer = null, tt.state = "suspending";
                var jt = function() {
                  tt.state = "suspended", tt._resumeAfterSuspend && (delete tt._resumeAfterSuspend, tt._autoResume())
                };
                tt.ctx.suspend().then(jt, jt)
              }
            }), 3e4), tt
          }
        },
        _autoResume: function() {
          var tt = this;
          if (tt.ctx && "undefined" !== typeof tt.ctx.resume && Kt.usingWebAudio) return "running" === tt.state && "interrupted" !== tt.ctx.state && tt._suspendTimer ? (clearTimeout(tt._suspendTimer), tt._suspendTimer = null) : "suspended" === tt.state || "running" === tt.state && "interrupted" === tt.ctx.state ? (tt.ctx.resume().then((function() {
            tt.state = "running";
            for (var jt = 0; jt < tt._howls.length; jt++) tt._howls[jt]._emit("resume")
          })), tt._suspendTimer && (clearTimeout(tt._suspendTimer), tt._suspendTimer = null)) : "suspending" === tt.state && (tt._resumeAfterSuspend = !0), tt
        }
      };
      var Kt = new qt,
        Wt = function(tt) {
          tt.src && 0 !== tt.src.length ? this.init(tt) : console.error("An array of source files must be passed with any new Howl.")
        };
      Wt.prototype = {
        init: function(tt) {
          var jt = this;
          return Kt.ctx || It(), jt._autoplay = tt.autoplay || !1, jt._format = "string" !== typeof tt.format ? tt.format : [tt.format], jt._html5 = tt.html5 || !1, jt._muted = tt.mute || !1, jt._loop = tt.loop || !1, jt._pool = tt.pool || 5, jt._preload = "boolean" !== typeof tt.preload && "metadata" !== tt.preload || tt.preload, jt._rate = tt.rate || 1, jt._sprite = tt.sprite || {}, jt._src = "string" !== typeof tt.src ? tt.src : [tt.src], jt._volume = void 0 !== tt.volume ? tt.volume : 1, jt._xhr = {
            method: tt.xhr && tt.xhr.method ? tt.xhr.method : "GET",
            headers: tt.xhr && tt.xhr.headers ? tt.xhr.headers : null,
            withCredentials: !(!tt.xhr || !tt.xhr.withCredentials) && tt.xhr.withCredentials
          }, jt._duration = 0, jt._state = "unloaded", jt._sounds = [], jt._endTimers = {}, jt._queue = [], jt._playLock = !1, jt._onend = tt.onend ? [{
            qJ: tt.onend
          }] : [], jt._onfade = tt.onfade ? [{
            qJ: tt.onfade
          }] : [], jt._onload = tt.onload ? [{
            qJ: tt.onload
          }] : [], jt._onloaderror = tt.onloaderror ? [{
            qJ: tt.onloaderror
          }] : [], jt._onplayerror = tt.onplayerror ? [{
            qJ: tt.onplayerror
          }] : [], jt._onpause = tt.onpause ? [{
            qJ: tt.onpause
          }] : [], jt._onplay = tt.onplay ? [{
            qJ: tt.onplay
          }] : [], jt._onstop = tt.onstop ? [{
            qJ: tt.onstop
          }] : [], jt._onmute = tt.onmute ? [{
            qJ: tt.onmute
          }] : [], jt._onvolume = tt.onvolume ? [{
            qJ: tt.onvolume
          }] : [], jt._onrate = tt.onrate ? [{
            qJ: tt.onrate
          }] : [], jt._onseek = tt.onseek ? [{
            qJ: tt.onseek
          }] : [], jt._onunlock = tt.onunlock ? [{
            qJ: tt.onunlock
          }] : [], jt._onresume = [], jt._webAudio = Kt.usingWebAudio && !jt._html5, "undefined" !== typeof Kt.ctx && Kt.ctx && Kt.autoUnlock && Kt._unlockAudio(), Kt._howls.push(jt), jt._autoplay && jt._queue.push({
            event: "play",
            action: function() {
              jt.play()
            }
          }), jt._preload && "none" !== jt._preload && jt.load(), jt
        },
        load: function() {
          var tt = this,
            jt = null;
          if (Kt.noAudio) tt._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof tt._src && (tt._src = [tt._src]);
            for (var bt = 0; bt < tt._src.length; bt++) {
              var dt, qt;
              if (tt._format && tt._format[bt]) dt = tt._format[bt];
              else {
                if ("string" !== typeof(qt = tt._src[bt])) {
                  tt._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(dt = /^data:audio\/([^;,]+);/i.exec(qt)) || (dt = /\.([^.]+)$/.exec(qt.split("?", 1)[0])), dt && (dt = dt[1].toLowerCase())
              }
              if (dt || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), dt && Kt.codecs(dt)) {
                jt = tt._src[bt];
                break
              }
            }
            if (jt) return tt._src = jt, tt._state = "loading", "https:" === window.location.protocol && "http:" === jt.slice(0, 5) && (tt._html5 = !0, tt._webAudio = !1), new Dt(tt), tt._webAudio && Ct(tt), tt;
            tt._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(tt, jt) {
          var bt = this,
            dt = null;
          if ("number" === typeof tt) dt = tt, tt = null;
          else {
            if ("string" === typeof tt && "loaded" === bt._state && !bt._sprite[tt]) return null;
            if ("undefined" === typeof tt && (tt = "__default", !bt._playLock)) {
              for (var qt = 0, Wt = 0; Wt < bt._sounds.length; Wt++) bt._sounds[Wt].lJ && !bt._sounds[Wt]._ended && (qt++, dt = bt._sounds[Wt]._id);
              1 === qt ? tt = null : dt = null
            }
          }
          var Dt = dt ? bt._soundById(dt) : bt._inactiveSound();
          if (!Dt) return null;
          if (dt && !tt && (tt = Dt._sprite || "__default"), "loaded" !== bt._state) {
            Dt._sprite = tt, Dt._ended = !1;
            var Qt = Dt._id;
            return bt._queue.push({
              event: "play",
              action: function() {
                bt.play(Qt)
              }
            }), Qt
          }
          if (dt && !Dt.lJ) return jt || bt._loadQueue("play"), Dt._id;
          bt._webAudio && Kt._autoResume();
          var Ct = Math.max(0, Dt._seek > 0 ? Dt._seek : bt._sprite[tt][0] / 1e3),
            Jt = Math.max(0, (bt._sprite[tt][0] + bt._sprite[tt][1]) / 1e3 - Ct),
            Vt = 1e3 * Jt / Math.abs(Dt._rate),
            pt = bt._sprite[tt][0] / 1e3,
            It = (bt._sprite[tt][0] + bt._sprite[tt][1]) / 1e3;
          Dt._sprite = tt, Dt._ended = !1;
          var Tt = function() {
            Dt.lJ = !1, Dt._seek = Ct, Dt._start = pt, Dt._stop = It, Dt._loop = !(!Dt._loop && !bt._sprite[tt][2])
          };
          if (!(Ct >= It)) {
            var nt = Dt._node;
            if (bt._webAudio) {
              var ot = function() {
                bt._playLock = !1, Tt(), bt._refreshBuffer(Dt);
                var tt = Dt._muted || bt._muted ? 0 : Dt._volume;
                nt.gain.setValueAtTime(tt, Kt.ctx.currentTime), Dt._playStart = Kt.ctx.currentTime, "undefined" === typeof nt.bufferSource.start ? Dt._loop ? nt.bufferSource.noteGrainOn(0, Ct, 86400) : nt.bufferSource.noteGrainOn(0, Ct, Jt) : Dt._loop ? nt.bufferSource.start(0, Ct, 86400) : nt.bufferSource.start(0, Ct, Jt), Vt !== 1 / 0 && (bt._endTimers[Dt._id] = setTimeout(bt._ended.bind(bt, Dt), Vt)), jt || setTimeout((function() {
                  bt._emit("play", Dt._id), bt._loadQueue()
                }), 0)
              };
              "running" === Kt.state && "interrupted" !== Kt.ctx.state ? ot() : (bt._playLock = !0, bt.once("resume", ot), bt._clearTimer(Dt._id))
            } else {
              var rt = function() {
                nt.currentTime = Ct, nt.muted = Dt._muted || bt._muted || Kt._muted || nt.muted, nt.volume = Dt._volume * Kt.volume(), nt.playbackRate = Dt._rate;
                try {
                  var dt = nt.play();
                  if (dt && "undefined" !== typeof Promise && (dt instanceof Promise || "function" === typeof dt.then) ? (bt._playLock = !0, Tt(), dt.then((function() {
                      bt._playLock = !1, nt._unlocked = !0, jt ? bt._loadQueue() : bt._emit("play", Dt._id)
                    })).catch((function() {
                      bt._playLock = !1, bt._emit("playerror", Dt._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Dt._ended = !0, Dt.lJ = !0
                    }))) : jt || (bt._playLock = !1, Tt(), bt._emit("play", Dt._id)), nt.playbackRate = Dt._rate, nt.paused) return void bt._emit("playerror", Dt._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== tt || Dt._loop ? bt._endTimers[Dt._id] = setTimeout(bt._ended.bind(bt, Dt), Vt) : (bt._endTimers[Dt._id] = function() {
                    bt._ended(Dt), nt.removeEventListener("ended", bt._endTimers[Dt._id], !1)
                  }, nt.addEventListener("ended", bt._endTimers[Dt._id], !1))
                } catch (qt) {
                  bt._emit("playerror", Dt._id, qt)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === nt.src && (nt.src = bt._src, nt.load());
              var it = window && window.ejecta || !nt.readyState && Kt._navigator.isCocoonJS;
              if (nt.readyState >= 3 || it) rt();
              else {
                bt._playLock = !0, bt._state = "loading";
                var Rt = function() {
                  bt._state = "loaded", rt(), nt.removeEventListener(Kt._canPlayEvent, Rt, !1)
                };
                nt.addEventListener(Kt._canPlayEvent, Rt, !1), bt._clearTimer(Dt._id)
              }
            }
            return Dt._id
          }
          bt._ended(Dt)
        },
        pause: function(tt) {
          var jt = this;
          if ("loaded" !== jt._state || jt._playLock) return jt._queue.push({
            event: "pause",
            action: function() {
              jt.pause(tt)
            }
          }), jt;
          for (var bt = jt._getSoundIds(tt), dt = 0; dt < bt.length; dt++) {
            jt._clearTimer(bt[dt]);
            var qt = jt._soundById(bt[dt]);
            if (qt && !qt.lJ && (qt._seek = jt.seek(bt[dt]), qt._rateSeek = 0, qt.lJ = !0, jt._stopFade(bt[dt]), qt._node))
              if (jt._webAudio) {
                if (!qt._node.bufferSource) continue;
                "undefined" === typeof qt._node.bufferSource.stop ? qt._node.bufferSource.noteOff(0) : qt._node.bufferSource.stop(0), jt._cleanBuffer(qt._node)
              } else isNaN(qt._node.duration) && qt._node.duration !== 1 / 0 || qt._node.pause();
            arguments[1] || jt._emit("pause", qt ? qt._id : null)
          }
          return jt
        },
        stop: function(tt, jt) {
          var bt = this;
          if ("loaded" !== bt._state || bt._playLock) return bt._queue.push({
            event: "stop",
            action: function() {
              bt.stop(tt)
            }
          }), bt;
          for (var dt = bt._getSoundIds(tt), qt = 0; qt < dt.length; qt++) {
            bt._clearTimer(dt[qt]);
            var Kt = bt._soundById(dt[qt]);
            Kt && (Kt._seek = Kt._start || 0, Kt._rateSeek = 0, Kt.lJ = !0, Kt._ended = !0, bt._stopFade(dt[qt]), Kt._node && (bt._webAudio ? Kt._node.bufferSource && ("undefined" === typeof Kt._node.bufferSource.stop ? Kt._node.bufferSource.noteOff(0) : Kt._node.bufferSource.stop(0), bt._cleanBuffer(Kt._node)) : isNaN(Kt._node.duration) && Kt._node.duration !== 1 / 0 || (Kt._node.currentTime = Kt._start || 0, Kt._node.pause(), Kt._node.duration === 1 / 0 && bt._clearSound(Kt._node))), jt || bt._emit("stop", Kt._id))
          }
          return bt
        },
        mute: function(tt, jt) {
          var bt = this;
          if ("loaded" !== bt._state || bt._playLock) return bt._queue.push({
            event: "mute",
            action: function() {
              bt.mute(tt, jt)
            }
          }), bt;
          if ("undefined" === typeof jt) {
            if ("boolean" !== typeof tt) return bt._muted;
            bt._muted = tt
          }
          for (var dt = bt._getSoundIds(jt), qt = 0; qt < dt.length; qt++) {
            var Wt = bt._soundById(dt[qt]);
            Wt && (Wt._muted = tt, Wt._interval && bt._stopFade(Wt._id), bt._webAudio && Wt._node ? Wt._node.gain.setValueAtTime(tt ? 0 : Wt._volume, Kt.ctx.currentTime) : Wt._node && (Wt._node.muted = !!Kt._muted || tt), bt._emit("mute", Wt._id))
          }
          return bt
        },
        volume: function() {
          var tt, jt, bt, dt = this,
            qt = arguments;
          if (0 === qt.length) return dt._volume;
          if (1 === qt.length || 2 === qt.length && "undefined" === typeof qt[1] ? dt._getSoundIds().indexOf(qt[0]) >= 0 ? jt = parseInt(qt[0], 10) : tt = parseFloat(qt[0]) : qt.length >= 2 && (tt = parseFloat(qt[0]), jt = parseInt(qt[1], 10)), !("undefined" !== typeof tt && tt >= 0 && tt <= 1)) return (bt = jt ? dt._soundById(jt) : dt._sounds[0]) ? bt._volume : 0;
          if ("loaded" !== dt._state || dt._playLock) return dt._queue.push({
            event: "volume",
            action: function() {
              dt.volume.apply(dt, qt)
            }
          }), dt;
          "undefined" === typeof jt && (dt._volume = tt), jt = dt._getSoundIds(jt);
          for (var Wt = 0; Wt < jt.length; Wt++)(bt = dt._soundById(jt[Wt])) && (bt._volume = tt, qt[2] || dt._stopFade(jt[Wt]), dt._webAudio && bt._node && !bt._muted ? bt._node.gain.setValueAtTime(tt, Kt.ctx.currentTime) : bt._node && !bt._muted && (bt._node.volume = tt * Kt.volume()), dt._emit("volume", bt._id));
          return dt
        },
        fade: function(tt, jt, bt, dt) {
          var qt = this;
          if ("loaded" !== qt._state || qt._playLock) return qt._queue.push({
            event: "fade",
            action: function() {
              qt.fade(tt, jt, bt, dt)
            }
          }), qt;
          tt = Math.min(Math.max(0, parseFloat(tt)), 1), jt = Math.min(Math.max(0, parseFloat(jt)), 1), bt = parseFloat(bt), qt.volume(tt, dt);
          for (var Wt = qt._getSoundIds(dt), Dt = 0; Dt < Wt.length; Dt++) {
            var Qt = qt._soundById(Wt[Dt]);
            if (Qt) {
              if (dt || qt._stopFade(Wt[Dt]), qt._webAudio && !Qt._muted) {
                var Ct = Kt.ctx.currentTime,
                  Jt = Ct + bt / 1e3;
                Qt._volume = tt, Qt._node.gain.setValueAtTime(tt, Ct), Qt._node.gain.linearRampToValueAtTime(jt, Jt)
              }
              qt._startFadeInterval(Qt, tt, jt, bt, Wt[Dt], "undefined" === typeof dt)
            }
          }
          return qt
        },
        _startFadeInterval: function(tt, jt, bt, dt, qt, Kt) {
          var Wt = this,
            Dt = jt,
            Qt = bt - jt,
            Ct = Math.abs(Qt / .01),
            Jt = Math.max(4, Ct > 0 ? dt / Ct : dt),
            Vt = Date.now();
          tt._fadeTo = bt, tt._interval = setInterval((function() {
            var qt = (Date.now() - Vt) / dt;
            Vt = Date.now(), Dt += Qt * qt, Dt = Math.round(100 * Dt) / 100, Dt = Qt < 0 ? Math.max(bt, Dt) : Math.min(bt, Dt), Wt._webAudio ? tt._volume = Dt : Wt.volume(Dt, tt._id, !0), Kt && (Wt._volume = Dt), (bt < jt && Dt <= bt || bt > jt && Dt >= bt) && (clearInterval(tt._interval), tt._interval = null, tt._fadeTo = null, Wt.volume(bt, tt._id), Wt._emit("fade", tt._id))
          }), Jt)
        },
        _stopFade: function(tt) {
          var jt = this,
            bt = jt._soundById(tt);
          return bt && bt._interval && (jt._webAudio && bt._node.gain.cancelScheduledValues(Kt.ctx.currentTime), clearInterval(bt._interval), bt._interval = null, jt.volume(bt._fadeTo, tt), bt._fadeTo = null, jt._emit("fade", tt)), jt
        },
        loop: function() {
          var tt, jt, bt, dt = this,
            qt = arguments;
          if (0 === qt.length) return dt._loop;
          if (1 === qt.length) {
            if ("boolean" !== typeof qt[0]) return !!(bt = dt._soundById(parseInt(qt[0], 10))) && bt._loop;
            tt = qt[0], dt._loop = tt
          } else 2 === qt.length && (tt = qt[0], jt = parseInt(qt[1], 10));
          for (var Kt = dt._getSoundIds(jt), Wt = 0; Wt < Kt.length; Wt++)(bt = dt._soundById(Kt[Wt])) && (bt._loop = tt, dt._webAudio && bt._node && bt._node.bufferSource && (bt._node.bufferSource.loop = tt, tt && (bt._node.bufferSource.loopStart = bt._start || 0, bt._node.bufferSource.loopEnd = bt._stop, dt.playing(Kt[Wt]) && (dt.pause(Kt[Wt], !0), dt.play(Kt[Wt], !0)))));
          return dt
        },
        rate: function() {
          var tt, jt, bt, dt = this,
            qt = arguments;
          if (0 === qt.length) jt = dt._sounds[0]._id;
          else if (1 === qt.length) {
            dt._getSoundIds().indexOf(qt[0]) >= 0 ? jt = parseInt(qt[0], 10) : tt = parseFloat(qt[0])
          } else 2 === qt.length && (tt = parseFloat(qt[0]), jt = parseInt(qt[1], 10));
          if ("number" !== typeof tt) return (bt = dt._soundById(jt)) ? bt._rate : dt._rate;
          if ("loaded" !== dt._state || dt._playLock) return dt._queue.push({
            event: "rate",
            action: function() {
              dt.rate.apply(dt, qt)
            }
          }), dt;
          "undefined" === typeof jt && (dt._rate = tt), jt = dt._getSoundIds(jt);
          for (var Wt = 0; Wt < jt.length; Wt++)
            if (bt = dt._soundById(jt[Wt])) {
              dt.playing(jt[Wt]) && (bt._rateSeek = dt.seek(jt[Wt]), bt._playStart = dt._webAudio ? Kt.ctx.currentTime : bt._playStart), bt._rate = tt, dt._webAudio && bt._node && bt._node.bufferSource ? bt._node.bufferSource.playbackRate.setValueAtTime(tt, Kt.ctx.currentTime) : bt._node && (bt._node.playbackRate = tt);
              var Dt = dt.seek(jt[Wt]),
                Qt = 1e3 * ((dt._sprite[bt._sprite][0] + dt._sprite[bt._sprite][1]) / 1e3 - Dt) / Math.abs(bt._rate);
              !dt._endTimers[jt[Wt]] && bt.lJ || (dt._clearTimer(jt[Wt]), dt._endTimers[jt[Wt]] = setTimeout(dt._ended.bind(dt, bt), Qt)), dt._emit("rate", bt._id)
            } return dt
        },
        seek: function() {
          var tt, jt, bt = this,
            dt = arguments;
          if (0 === dt.length) bt._sounds.length && (jt = bt._sounds[0]._id);
          else if (1 === dt.length) {
            bt._getSoundIds().indexOf(dt[0]) >= 0 ? jt = parseInt(dt[0], 10) : bt._sounds.length && (jt = bt._sounds[0]._id, tt = parseFloat(dt[0]))
          } else 2 === dt.length && (tt = parseFloat(dt[0]), jt = parseInt(dt[1], 10));
          if ("undefined" === typeof jt) return 0;
          if ("number" === typeof tt && ("loaded" !== bt._state || bt._playLock)) return bt._queue.push({
            event: "seek",
            action: function() {
              bt.seek.apply(bt, dt)
            }
          }), bt;
          var qt = bt._soundById(jt);
          if (qt) {
            if (!("number" === typeof tt && tt >= 0)) {
              if (bt._webAudio) {
                var Wt = bt.playing(jt) ? Kt.ctx.currentTime - qt._playStart : 0,
                  Dt = qt._rateSeek ? qt._rateSeek - qt._seek : 0;
                return qt._seek + (Dt + Wt * Math.abs(qt._rate))
              }
              return qt._node.currentTime
            }
            var Qt = bt.playing(jt);
            Qt && bt.pause(jt, !0), qt._seek = tt, qt._ended = !1, bt._clearTimer(jt), bt._webAudio || !qt._node || isNaN(qt._node.duration) || (qt._node.currentTime = tt);
            var Ct = function() {
              Qt && bt.play(jt, !0), bt._emit("seek", jt)
            };
            if (Qt && !bt._webAudio) {
              var Jt = function() {
                bt._playLock ? setTimeout(Jt, 0) : Ct()
              };
              setTimeout(Jt, 0)
            } else Ct()
          }
          return bt
        },
        playing: function(tt) {
          var jt = this;
          if ("number" === typeof tt) {
            var bt = jt._soundById(tt);
            return !!bt && !bt.lJ
          }
          for (var dt = 0; dt < jt._sounds.length; dt++)
            if (!jt._sounds[dt].lJ) return !0;
          return !1
        },
        duration: function(tt) {
          var jt = this,
            bt = jt._duration,
            dt = jt._soundById(tt);
          return dt && (bt = jt._sprite[dt._sprite][1] / 1e3), bt
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var tt = this, jt = tt._sounds, bt = 0; bt < jt.length; bt++) jt[bt].lJ || tt.stop(jt[bt]._id), tt._webAudio || (tt._clearSound(jt[bt]._node), jt[bt]._node.removeEventListener("error", jt[bt]._errorFn, !1), jt[bt]._node.removeEventListener(Kt._canPlayEvent, jt[bt]._loadFn, !1), jt[bt]._node.removeEventListener("ended", jt[bt]._endFn, !1), Kt._releaseHtml5Audio(jt[bt]._node)), delete jt[bt]._node, tt._clearTimer(jt[bt]._id);
          var dt = Kt._howls.indexOf(tt);
          dt >= 0 && Kt._howls.splice(dt, 1);
          var qt = !0;
          for (bt = 0; bt < Kt._howls.length; bt++)
            if (Kt._howls[bt]._src === tt._src || tt._src.indexOf(Kt._howls[bt]._src) >= 0) {
              qt = !1;
              break
            } return Qt && qt && delete Qt[tt._src], Kt.noAudio = !1, tt._state = "unloaded", tt._sounds = [], tt = null, null
        },
        on: function(tt, jt, bt, dt) {
          var qt = this["_on" + tt];
          return "function" === typeof jt && qt.push(dt ? {
            id: bt,
            qJ: jt,
            once: dt
          } : {
            id: bt,
            qJ: jt
          }), this
        },
        off: function(tt, jt, bt) {
          var dt = this,
            qt = dt["_on" + tt],
            Kt = 0;
          if ("number" === typeof jt && (bt = jt, jt = null), jt || bt)
            for (Kt = 0; Kt < qt.length; Kt++) {
              var Wt = bt === qt[Kt].id;
              if (jt === qt[Kt].qJ && Wt || !jt && Wt) {
                qt.splice(Kt, 1);
                break
              }
            } else if (tt) dt["_on" + tt] = [];
            else {
              var Dt = Object.keys(dt);
              for (Kt = 0; Kt < Dt.length; Kt++) 0 === Dt[Kt].indexOf("_on") && Array.isArray(dt[Dt[Kt]]) && (dt[Dt[Kt]] = [])
            } return dt
        },
        once: function(tt, jt, bt) {
          return this.on(tt, jt, bt, 1), this
        },
        _emit: function(tt, jt, bt) {
          for (var dt = this, qt = dt["_on" + tt], Kt = qt.length - 1; Kt >= 0; Kt--) qt[Kt].id && qt[Kt].id !== jt && "load" !== tt || (setTimeout(function(tt) {
            tt.call(this, jt, bt)
          }.bind(dt, qt[Kt].qJ), 0), qt[Kt].once && dt.off(tt, qt[Kt].qJ, qt[Kt].id));
          return dt._loadQueue(tt), dt
        },
        _loadQueue: function(tt) {
          var jt = this;
          if (jt._queue.length > 0) {
            var bt = jt._queue[0];
            bt.event === tt && (jt._queue.shift(), jt._loadQueue()), tt || bt.action()
          }
          return jt
        },
        _ended: function(tt) {
          var jt = this,
            bt = tt._sprite;
          if (!jt._webAudio && tt._node && !tt._node.paused && !tt._node.ended && tt._node.currentTime < tt._stop) return setTimeout(jt._ended.bind(jt, tt), 100), jt;
          var dt = !(!tt._loop && !jt._sprite[bt][2]);
          if (jt._emit("end", tt._id), !jt._webAudio && dt && jt.stop(tt._id, !0).play(tt._id), jt._webAudio && dt) {
            jt._emit("play", tt._id), tt._seek = tt._start || 0, tt._rateSeek = 0, tt._playStart = Kt.ctx.currentTime;
            var qt = 1e3 * (tt._stop - tt._start) / Math.abs(tt._rate);
            jt._endTimers[tt._id] = setTimeout(jt._ended.bind(jt, tt), qt)
          }
          return jt._webAudio && !dt && (tt.lJ = !0, tt._ended = !0, tt._seek = tt._start || 0, tt._rateSeek = 0, jt._clearTimer(tt._id), jt._cleanBuffer(tt._node), Kt._autoSuspend()), jt._webAudio || dt || jt.stop(tt._id, !0), jt
        },
        _clearTimer: function(tt) {
          var jt = this;
          if (jt._endTimers[tt]) {
            if ("function" !== typeof jt._endTimers[tt]) clearTimeout(jt._endTimers[tt]);
            else {
              var bt = jt._soundById(tt);
              bt && bt._node && bt._node.removeEventListener("ended", jt._endTimers[tt], !1)
            }
            delete jt._endTimers[tt]
          }
          return jt
        },
        _soundById: function(tt) {
          for (var jt = this, bt = 0; bt < jt._sounds.length; bt++)
            if (tt === jt._sounds[bt]._id) return jt._sounds[bt];
          return null
        },
        _inactiveSound: function() {
          var tt = this;
          tt._drain();
          for (var jt = 0; jt < tt._sounds.length; jt++)
            if (tt._sounds[jt]._ended) return tt._sounds[jt].reset();
          return new Dt(tt)
        },
        _drain: function() {
          var tt = this,
            jt = tt._pool,
            bt = 0,
            dt = 0;
          if (!(tt._sounds.length < jt)) {
            for (dt = 0; dt < tt._sounds.length; dt++) tt._sounds[dt]._ended && bt++;
            for (dt = tt._sounds.length - 1; dt >= 0; dt--) {
              if (bt <= jt) return;
              tt._sounds[dt]._ended && (tt._webAudio && tt._sounds[dt]._node && tt._sounds[dt]._node.disconnect(0), tt._sounds.splice(dt, 1), bt--)
            }
          }
        },
        _getSoundIds: function(tt) {
          if ("undefined" === typeof tt) {
            for (var jt = [], bt = 0; bt < this._sounds.length; bt++) jt.push(this._sounds[bt]._id);
            return jt
          }
          return [tt]
        },
        _refreshBuffer: function(tt) {
          return tt._node.bufferSource = Kt.ctx.createBufferSource(), tt._node.bufferSource.buffer = Qt[this._src], tt._panner ? tt._node.bufferSource.connect(tt._panner) : tt._node.bufferSource.connect(tt._node), tt._node.bufferSource.loop = tt._loop, tt._loop && (tt._node.bufferSource.loopStart = tt._start || 0, tt._node.bufferSource.loopEnd = tt._stop || 0), tt._node.bufferSource.playbackRate.setValueAtTime(tt._rate, Kt.ctx.currentTime), this
        },
        _cleanBuffer: function(tt) {
          var jt = Kt._navigator && Kt._navigator.vendor.indexOf("Apple") >= 0;
          if (Kt._scratchBuffer && tt.bufferSource && (tt.bufferSource.onended = null, tt.bufferSource.disconnect(0), jt)) try {
            tt.bufferSource.buffer = Kt._scratchBuffer
          } catch (bt) {}
          return tt.bufferSource = null, this
        },
        _clearSound: function(tt) {
          /MSIE |Trident\//.test(Kt._navigator && Kt._navigator.userAgent) || (tt.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Dt = function(tt) {
        this._parent = tt, this.init()
      };
      Dt.prototype = {
        init: function() {
          var tt = this,
            jt = tt._parent;
          return tt._muted = jt._muted, tt._loop = jt._loop, tt._volume = jt._volume, tt._rate = jt._rate, tt._seek = 0, tt.lJ = !0, tt._ended = !0, tt._sprite = "__default", tt._id = ++Kt._counter, jt._sounds.push(tt), tt.create(), tt
        },
        create: function() {
          var tt = this,
            jt = tt._parent,
            bt = Kt._muted || tt._muted || tt._parent._muted ? 0 : tt._volume;
          return jt._webAudio ? (tt._node = "undefined" === typeof Kt.ctx.createGain ? Kt.ctx.createGainNode() : Kt.ctx.createGain(), tt._node.gain.setValueAtTime(bt, Kt.ctx.currentTime), tt._node.paused = !0, tt._node.connect(Kt.masterGain)) : Kt.noAudio || (tt._node = Kt._obtainHtml5Audio(), tt._errorFn = tt._errorListener.bind(tt), tt._node.addEventListener("error", tt._errorFn, !1), tt._loadFn = tt._loadListener.bind(tt), tt._node.addEventListener(Kt._canPlayEvent, tt._loadFn, !1), tt._endFn = tt._endListener.bind(tt), tt._node.addEventListener("ended", tt._endFn, !1), tt._node.src = jt._src, tt._node.preload = !0 === jt._preload ? "auto" : jt._preload, tt._node.volume = bt * Kt.volume(), tt._node.load()), tt
        },
        reset: function() {
          var tt = this,
            jt = tt._parent;
          return tt._muted = jt._muted, tt._loop = jt._loop, tt._volume = jt._volume, tt._rate = jt._rate, tt._seek = 0, tt._rateSeek = 0, tt.lJ = !0, tt._ended = !0, tt._sprite = "__default", tt._id = ++Kt._counter, tt
        },
        _errorListener: function() {
          var tt = this;
          tt._parent._emit("loaderror", tt._id, tt._node.error ? tt._node.error.code : 0), tt._node.removeEventListener("error", tt._errorFn, !1)
        },
        _loadListener: function() {
          var tt = this,
            jt = tt._parent;
          jt._duration = Math.ceil(10 * tt._node.duration) / 10, 0 === Object.keys(jt._sprite).length && (jt._sprite = {
            __default: [0, 1e3 * jt._duration]
          }), "loaded" !== jt._state && (jt._state = "loaded", jt._emit("load"), jt._loadQueue()), tt._node.removeEventListener(Kt._canPlayEvent, tt._loadFn, !1)
        },
        _endListener: function() {
          var tt = this,
            jt = tt._parent;
          jt._duration === 1 / 0 && (jt._duration = Math.ceil(10 * tt._node.duration) / 10, jt._sprite.__default[1] === 1 / 0 && (jt._sprite.__default[1] = 1e3 * jt._duration), jt._ended(tt)), tt._node.removeEventListener("ended", tt._endFn, !1)
        }
      };
      var Qt = {},
        Ct = function(tt) {
          var jt = tt._src;
          if (Qt[jt]) return tt._duration = Qt[jt].duration, void pt(tt);
          if (/^data:[^;]+;base64,/.test(jt)) {
            for (var bt = atob(jt.split(",")[1]), dt = new Uint8Array(bt.length), qt = 0; qt < bt.length; ++qt) dt[qt] = bt.charCodeAt(qt);
            Vt(dt.buffer, tt)
          } else {
            var Kt = new XMLHttpRequest;
            Kt.open(tt._xhr.method, jt, !0), Kt.withCredentials = tt._xhr.withCredentials, Kt.responseType = "arraybuffer", tt._xhr.headers && Object.keys(tt._xhr.headers).forEach((function(jt) {
              Kt.setRequestHeader(jt, tt._xhr.headers[jt])
            })), Kt.onload = function() {
              var jt = (Kt.status + "")[0];
              "0" === jt || "2" === jt || "3" === jt ? Vt(Kt.response, tt) : tt._emit("loaderror", null, "Failed loading audio file with status: " + Kt.status + ".")
            }, Kt.onerror = function() {
              tt._webAudio && (tt._html5 = !0, tt._webAudio = !1, tt._sounds = [], delete Qt[jt], tt.load())
            }, Jt(Kt)
          }
        },
        Jt = function(tt) {
          try {
            tt.send()
          } catch (jt) {
            tt.onerror()
          }
        },
        Vt = function(tt, jt) {
          var bt = function() {
              jt._emit("loaderror", null, "Decoding audio data failed.")
            },
            dt = function(tt) {
              tt && jt._sounds.length > 0 ? (Qt[jt._src] = tt, pt(jt, tt)) : bt()
            };
          "undefined" !== typeof Promise && 1 === Kt.ctx.decodeAudioData.length ? Kt.ctx.decodeAudioData(tt).then(dt).catch(bt) : Kt.ctx.decodeAudioData(tt, dt, bt)
        },
        pt = function(tt, jt) {
          jt && !tt._duration && (tt._duration = jt.duration), 0 === Object.keys(tt._sprite).length && (tt._sprite = {
            __default: [0, 1e3 * tt._duration]
          }), "loaded" !== tt._state && (tt._state = "loaded", tt._emit("load"), tt._loadQueue())
        },
        It = function() {
          if (Kt.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Kt.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Kt.ctx = new webkitAudioContext : Kt.usingWebAudio = !1
            } catch (qt) {
              Kt.usingWebAudio = !1
            }
            Kt.ctx || (Kt.usingWebAudio = !1);
            var tt = /iP(hone|od|ad)/.test(Kt._navigator && Kt._navigator.platform),
              jt = Kt._navigator && Kt._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              bt = jt ? parseInt(jt[1], 10) : null;
            if (tt && bt && bt < 9) {
              var dt = /safari/.test(Kt._navigator && Kt._navigator.userAgent.toLowerCase());
              Kt._navigator && !dt && (Kt.usingWebAudio = !1)
            }
            Kt.usingWebAudio && (Kt.masterGain = "undefined" === typeof Kt.ctx.createGain ? Kt.ctx.createGainNode() : Kt.ctx.createGain(), Kt.masterGain.gain.setValueAtTime(Kt._muted ? 0 : Kt._volume, Kt.ctx.currentTime), Kt.masterGain.connect(Kt.ctx.destination)), Kt._setup()
          }
        };
      void 0 === (dt = function() {
        return {
          Howler: Kt,
          Howl: Wt
        }
      }.apply(jt, [])) || (tt.exports = dt), jt.Howler = Kt, jt.Howl = Wt, "undefined" !== typeof bt.g ? (bt.g.HowlerGlobal = qt, bt.g.Howler = Kt, bt.g.Howl = Wt, bt.g.Sound = Dt) : "undefined" !== typeof window && (window.HowlerGlobal = qt, window.Howler = Kt, window.Howl = Wt, window.Sound = Dt)
    }(),
    function() {
      var tt;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(tt) {
        var jt = this;
        if (!jt.ctx || !jt.ctx.listener) return jt;
        for (var bt = jt._howls.length - 1; bt >= 0; bt--) jt._howls[bt].stereo(tt);
        return jt
      }, HowlerGlobal.prototype.pos = function(tt, jt, bt) {
        var dt = this;
        return dt.ctx && dt.ctx.listener ? (jt = "number" !== typeof jt ? dt._pos[1] : jt, bt = "number" !== typeof bt ? dt._pos[2] : bt, "number" !== typeof tt ? dt._pos : (dt._pos = [tt, jt, bt], "undefined" !== typeof dt.ctx.listener.positionX ? (dt.ctx.listener.positionX.setTargetAtTime(dt._pos[0], Howler.ctx.currentTime, .1), dt.ctx.listener.positionY.setTargetAtTime(dt._pos[1], Howler.ctx.currentTime, .1), dt.ctx.listener.positionZ.setTargetAtTime(dt._pos[2], Howler.ctx.currentTime, .1)) : dt.ctx.listener.setPosition(dt._pos[0], dt._pos[1], dt._pos[2]), dt)) : dt
      }, HowlerGlobal.prototype.orientation = function(tt, jt, bt, dt, qt, Kt) {
        var Wt = this;
        if (!Wt.ctx || !Wt.ctx.listener) return Wt;
        var Dt = Wt._orientation;
        return jt = "number" !== typeof jt ? Dt[1] : jt, bt = "number" !== typeof bt ? Dt[2] : bt, dt = "number" !== typeof dt ? Dt[3] : dt, qt = "number" !== typeof qt ? Dt[4] : qt, Kt = "number" !== typeof Kt ? Dt[5] : Kt, "number" !== typeof tt ? Dt : (Wt._orientation = [tt, jt, bt, dt, qt, Kt], "undefined" !== typeof Wt.ctx.listener.forwardX ? (Wt.ctx.listener.forwardX.setTargetAtTime(tt, Howler.ctx.currentTime, .1), Wt.ctx.listener.forwardY.setTargetAtTime(jt, Howler.ctx.currentTime, .1), Wt.ctx.listener.forwardZ.setTargetAtTime(bt, Howler.ctx.currentTime, .1), Wt.ctx.listener.upX.setTargetAtTime(dt, Howler.ctx.currentTime, .1), Wt.ctx.listener.upY.setTargetAtTime(qt, Howler.ctx.currentTime, .1), Wt.ctx.listener.upZ.setTargetAtTime(Kt, Howler.ctx.currentTime, .1)) : Wt.ctx.listener.setOrientation(tt, jt, bt, dt, qt, Kt), Wt)
      }, Howl.prototype.init = (tt = Howl.prototype.init, function(jt) {
        var bt = this;
        return bt._orientation = jt.orientation || [1, 0, 0], bt._stereo = jt.stereo || null, bt._pos = jt.pos || null, bt._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof jt.coneInnerAngle ? jt.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof jt.coneOuterAngle ? jt.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof jt.coneOuterGain ? jt.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof jt.distanceModel ? jt.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof jt.maxDistance ? jt.maxDistance : 1e4,
          panningModel: "undefined" !== typeof jt.panningModel ? jt.panningModel : "HRTF",
          refDistance: "undefined" !== typeof jt.refDistance ? jt.refDistance : 1,
          rolloffFactor: "undefined" !== typeof jt.rolloffFactor ? jt.rolloffFactor : 1
        }, bt._onstereo = jt.onstereo ? [{
          qJ: jt.onstereo
        }] : [], bt._onpos = jt.onpos ? [{
          qJ: jt.onpos
        }] : [], bt._onorientation = jt.onorientation ? [{
          qJ: jt.onorientation
        }] : [], tt.call(this, jt)
      }), Howl.prototype.stereo = function(tt, bt) {
        var dt = this;
        if (!dt._webAudio) return dt;
        if ("loaded" !== dt._state) return dt._queue.push({
          event: "stereo",
          action: function() {
            dt.stereo(tt, bt)
          }
        }), dt;
        var qt = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof bt) {
          if ("number" !== typeof tt) return dt._stereo;
          dt._stereo = tt, dt._pos = [tt, 0, 0]
        }
        for (var Kt = dt._getSoundIds(bt), Wt = 0; Wt < Kt.length; Wt++) {
          var Dt = dt._soundById(Kt[Wt]);
          if (Dt) {
            if ("number" !== typeof tt) return Dt._stereo;
            Dt._stereo = tt, Dt._pos = [tt, 0, 0], Dt._node && (Dt._pannerAttr.panningModel = "equalpower", Dt._panner && Dt._panner.pan || jt(Dt, qt), "spatial" === qt ? "undefined" !== typeof Dt._panner.positionX ? (Dt._panner.positionX.setValueAtTime(tt, Howler.ctx.currentTime), Dt._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Dt._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Dt._panner.setPosition(tt, 0, 0) : Dt._panner.pan.setValueAtTime(tt, Howler.ctx.currentTime)), dt._emit("stereo", Dt._id)
          }
        }
        return dt
      }, Howl.prototype.pos = function(tt, bt, dt, qt) {
        var Kt = this;
        if (!Kt._webAudio) return Kt;
        if ("loaded" !== Kt._state) return Kt._queue.push({
          event: "pos",
          action: function() {
            Kt.pos(tt, bt, dt, qt)
          }
        }), Kt;
        if (bt = "number" !== typeof bt ? 0 : bt, dt = "number" !== typeof dt ? -.5 : dt, "undefined" === typeof qt) {
          if ("number" !== typeof tt) return Kt._pos;
          Kt._pos = [tt, bt, dt]
        }
        for (var Wt = Kt._getSoundIds(qt), Dt = 0; Dt < Wt.length; Dt++) {
          var Qt = Kt._soundById(Wt[Dt]);
          if (Qt) {
            if ("number" !== typeof tt) return Qt._pos;
            Qt._pos = [tt, bt, dt], Qt._node && (Qt._panner && !Qt._panner.pan || jt(Qt, "spatial"), "undefined" !== typeof Qt._panner.positionX ? (Qt._panner.positionX.setValueAtTime(tt, Howler.ctx.currentTime), Qt._panner.positionY.setValueAtTime(bt, Howler.ctx.currentTime), Qt._panner.positionZ.setValueAtTime(dt, Howler.ctx.currentTime)) : Qt._panner.setPosition(tt, bt, dt)), Kt._emit("pos", Qt._id)
          }
        }
        return Kt
      }, Howl.prototype.orientation = function(tt, bt, dt, qt) {
        var Kt = this;
        if (!Kt._webAudio) return Kt;
        if ("loaded" !== Kt._state) return Kt._queue.push({
          event: "orientation",
          action: function() {
            Kt.orientation(tt, bt, dt, qt)
          }
        }), Kt;
        if (bt = "number" !== typeof bt ? Kt._orientation[1] : bt, dt = "number" !== typeof dt ? Kt._orientation[2] : dt, "undefined" === typeof qt) {
          if ("number" !== typeof tt) return Kt._orientation;
          Kt._orientation = [tt, bt, dt]
        }
        for (var Wt = Kt._getSoundIds(qt), Dt = 0; Dt < Wt.length; Dt++) {
          var Qt = Kt._soundById(Wt[Dt]);
          if (Qt) {
            if ("number" !== typeof tt) return Qt._orientation;
            Qt._orientation = [tt, bt, dt], Qt._node && (Qt._panner || (Qt._pos || (Qt._pos = Kt._pos || [0, 0, -.5]), jt(Qt, "spatial")), "undefined" !== typeof Qt._panner.orientationX ? (Qt._panner.orientationX.setValueAtTime(tt, Howler.ctx.currentTime), Qt._panner.orientationY.setValueAtTime(bt, Howler.ctx.currentTime), Qt._panner.orientationZ.setValueAtTime(dt, Howler.ctx.currentTime)) : Qt._panner.setOrientation(tt, bt, dt)), Kt._emit("orientation", Qt._id)
          }
        }
        return Kt
      }, Howl.prototype.pannerAttr = function() {
        var tt, bt, dt, qt = this,
          Kt = arguments;
        if (!qt._webAudio) return qt;
        if (0 === Kt.length) return qt._pannerAttr;
        if (1 === Kt.length) {
          if ("object" !== typeof Kt[0]) return (dt = qt._soundById(parseInt(Kt[0], 10))) ? dt._pannerAttr : qt._pannerAttr;
          tt = Kt[0], "undefined" === typeof bt && (tt.pannerAttr || (tt.pannerAttr = {
            coneInnerAngle: tt.coneInnerAngle,
            coneOuterAngle: tt.coneOuterAngle,
            coneOuterGain: tt.coneOuterGain,
            distanceModel: tt.distanceModel,
            maxDistance: tt.maxDistance,
            refDistance: tt.refDistance,
            rolloffFactor: tt.rolloffFactor,
            panningModel: tt.panningModel
          }), qt._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof tt.pannerAttr.coneInnerAngle ? tt.pannerAttr.coneInnerAngle : qt._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof tt.pannerAttr.coneOuterAngle ? tt.pannerAttr.coneOuterAngle : qt._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof tt.pannerAttr.coneOuterGain ? tt.pannerAttr.coneOuterGain : qt._coneOuterGain,
            distanceModel: "undefined" !== typeof tt.pannerAttr.distanceModel ? tt.pannerAttr.distanceModel : qt._distanceModel,
            maxDistance: "undefined" !== typeof tt.pannerAttr.maxDistance ? tt.pannerAttr.maxDistance : qt._maxDistance,
            refDistance: "undefined" !== typeof tt.pannerAttr.refDistance ? tt.pannerAttr.refDistance : qt._refDistance,
            rolloffFactor: "undefined" !== typeof tt.pannerAttr.rolloffFactor ? tt.pannerAttr.rolloffFactor : qt._rolloffFactor,
            panningModel: "undefined" !== typeof tt.pannerAttr.panningModel ? tt.pannerAttr.panningModel : qt._panningModel
          })
        } else 2 === Kt.length && (tt = Kt[0], bt = parseInt(Kt[1], 10));
        for (var Wt = qt._getSoundIds(bt), Dt = 0; Dt < Wt.length; Dt++)
          if (dt = qt._soundById(Wt[Dt])) {
            var Qt = dt._pannerAttr;
            Qt = {
              coneInnerAngle: "undefined" !== typeof tt.coneInnerAngle ? tt.coneInnerAngle : Qt.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof tt.coneOuterAngle ? tt.coneOuterAngle : Qt.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof tt.coneOuterGain ? tt.coneOuterGain : Qt.coneOuterGain,
              distanceModel: "undefined" !== typeof tt.distanceModel ? tt.distanceModel : Qt.distanceModel,
              maxDistance: "undefined" !== typeof tt.maxDistance ? tt.maxDistance : Qt.maxDistance,
              refDistance: "undefined" !== typeof tt.refDistance ? tt.refDistance : Qt.refDistance,
              rolloffFactor: "undefined" !== typeof tt.rolloffFactor ? tt.rolloffFactor : Qt.rolloffFactor,
              panningModel: "undefined" !== typeof tt.panningModel ? tt.panningModel : Qt.panningModel
            };
            var Ct = dt._panner;
            Ct ? (Ct.coneInnerAngle = Qt.coneInnerAngle, Ct.coneOuterAngle = Qt.coneOuterAngle, Ct.coneOuterGain = Qt.coneOuterGain, Ct.distanceModel = Qt.distanceModel, Ct.maxDistance = Qt.maxDistance, Ct.refDistance = Qt.refDistance, Ct.rolloffFactor = Qt.rolloffFactor, Ct.panningModel = Qt.panningModel) : (dt._pos || (dt._pos = qt._pos || [0, 0, -.5]), jt(dt, "spatial"))
          } return qt
      }, Sound.prototype.init = function(tt) {
        return function() {
          var jt = this,
            bt = jt._parent;
          jt._orientation = bt._orientation, jt._stereo = bt._stereo, jt._pos = bt._pos, jt._pannerAttr = bt._pannerAttr, tt.call(this), jt._stereo ? bt.stereo(jt._stereo) : jt._pos && bt.pos(jt._pos[0], jt._pos[1], jt._pos[2], jt._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(tt) {
        return function() {
          var jt = this,
            bt = jt._parent;
          return jt._orientation = bt._orientation, jt._stereo = bt._stereo, jt._pos = bt._pos, jt._pannerAttr = bt._pannerAttr, jt._stereo ? bt.stereo(jt._stereo) : jt._pos ? bt.pos(jt._pos[0], jt._pos[1], jt._pos[2], jt._id) : jt._panner && (jt._panner.disconnect(0), jt._panner = void 0, bt._refreshBuffer(jt)), tt.call(this)
        }
      }(Sound.prototype.reset);
      var jt = function(tt, jt) {
        "spatial" === (jt = jt || "spatial") ? (tt._panner = Howler.ctx.createPanner(), tt._panner.coneInnerAngle = tt._pannerAttr.coneInnerAngle, tt._panner.coneOuterAngle = tt._pannerAttr.coneOuterAngle, tt._panner.coneOuterGain = tt._pannerAttr.coneOuterGain, tt._panner.distanceModel = tt._pannerAttr.distanceModel, tt._panner.maxDistance = tt._pannerAttr.maxDistance, tt._panner.refDistance = tt._pannerAttr.refDistance, tt._panner.rolloffFactor = tt._pannerAttr.rolloffFactor, tt._panner.panningModel = tt._pannerAttr.panningModel, "undefined" !== typeof tt._panner.positionX ? (tt._panner.positionX.setValueAtTime(tt._pos[0], Howler.ctx.currentTime), tt._panner.positionY.setValueAtTime(tt._pos[1], Howler.ctx.currentTime), tt._panner.positionZ.setValueAtTime(tt._pos[2], Howler.ctx.currentTime)) : tt._panner.setPosition(tt._pos[0], tt._pos[1], tt._pos[2]), "undefined" !== typeof tt._panner.orientationX ? (tt._panner.orientationX.setValueAtTime(tt._orientation[0], Howler.ctx.currentTime), tt._panner.orientationY.setValueAtTime(tt._orientation[1], Howler.ctx.currentTime), tt._panner.orientationZ.setValueAtTime(tt._orientation[2], Howler.ctx.currentTime)) : tt._panner.setOrientation(tt._orientation[0], tt._orientation[1], tt._orientation[2])) : (tt._panner = Howler.ctx.createStereoPanner(), tt._panner.pan.setValueAtTime(tt._stereo, Howler.ctx.currentTime)), tt._panner.connect(tt._node), tt.lJ || tt._parent.pause(tt._id, !0).play(tt._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);