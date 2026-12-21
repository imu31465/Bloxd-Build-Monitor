/*! For license information please see dgk76.139.94320569.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  7877: (kk, Rk, jk) => {
    var rk;
    ! function() {
      var Yk = function() {
        this.init()
      };
      Yk.prototype = {
        init: function() {
          var kk = this || Qk;
          return kk._counter = 1e3, kk._html5AudioPool = [], kk.html5PoolSize = 10, kk._codecs = {}, kk._howls = [], kk._muted = !1, kk._volume = 1, kk._canPlayEvent = "canplaythrough", kk._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, kk.masterGain = null, kk.noAudio = !1, kk.usingWebAudio = !0, kk.autoSuspend = !0, kk.ctx = null, kk.autoUnlock = !0, kk._setup(), kk
        },
        volume: function(kk) {
          var Rk = this || Qk;
          if (kk = parseFloat(kk), Rk.ctx || Ek(), "undefined" !== typeof kk && kk >= 0 && kk <= 1) {
            if (Rk._volume = kk, Rk._muted) return Rk;
            Rk.usingWebAudio && Rk.masterGain.gain.setValueAtTime(kk, Qk.ctx.currentTime);
            for (var jk = 0; jk < Rk._howls.length; jk++)
              if (!Rk._howls[jk]._webAudio)
                for (var rk = Rk._howls[jk]._getSoundIds(), Yk = 0; Yk < rk.length; Yk++) {
                  var wk = Rk._howls[jk]._soundById(rk[Yk]);
                  wk && wk._node && (wk._node.volume = wk._volume * kk)
                }
            return Rk
          }
          return Rk._volume
        },
        mute: function(kk) {
          var Rk = this || Qk;
          Rk.ctx || Ek(), Rk._muted = kk, Rk.usingWebAudio && Rk.masterGain.gain.setValueAtTime(kk ? 0 : Rk._volume, Qk.ctx.currentTime);
          for (var jk = 0; jk < Rk._howls.length; jk++)
            if (!Rk._howls[jk]._webAudio)
              for (var rk = Rk._howls[jk]._getSoundIds(), Yk = 0; Yk < rk.length; Yk++) {
                var wk = Rk._howls[jk]._soundById(rk[Yk]);
                wk && wk._node && (wk._node.muted = !!kk || wk._muted)
              }
          return Rk
        },
        stop: function() {
          for (var kk = this || Qk, Rk = 0; Rk < kk._howls.length; Rk++) kk._howls[Rk].stop();
          return kk
        },
        unload: function() {
          for (var kk = this || Qk, Rk = kk._howls.length - 1; Rk >= 0; Rk--) kk._howls[Rk].unload();
          return kk.usingWebAudio && kk.ctx && "undefined" !== typeof kk.ctx.close && (kk.ctx.close(), kk.ctx = null, Ek()), kk
        },
        codecs: function(kk) {
          return (this || Qk)._codecs[kk.replace(/^x-/, "")]
        },
        _setup: function() {
          var kk = this || Qk;
          if (kk.state = kk.ctx && kk.ctx.state || "suspended", kk._autoSuspend(), !kk.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (kk._canPlayEvent = "canplay")
            } catch (Rk) {
              kk.noAudio = !0
            } else kk.noAudio = !0;
          try {
            (new Audio).muted && (kk.noAudio = !0)
          } catch (Rk) {}
          return kk.noAudio || kk._setupCodecs(), kk
        },
        _setupCodecs: function() {
          var kk = this || Qk,
            Rk = null;
          try {
            Rk = "undefined" !== typeof Audio ? new Audio : null
          } catch (Uk) {
            return kk
          }
          if (!Rk || "function" !== typeof Rk.canPlayType) return kk;
          var jk = Rk.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            rk = kk._navigator ? kk._navigator.userAgent : "",
            Yk = rk.match(/OPR\/([0-6].)/g),
            wk = Yk && parseInt(Yk[0].split("/")[1], 10) < 33,
            Tk = -1 !== rk.indexOf("Safari") && -1 === rk.indexOf("Chrome"),
            ck = rk.match(/Version\/(.*?) /),
            yk = Tk && ck && parseInt(ck[1], 10) < 15;
          return kk._codecs = {
            mp3: !(wk || !jk && !Rk.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!jk,
            opus: !!Rk.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Rk.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Rk.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Rk.canPlayType('audio/wav; codecs="1"') || Rk.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Rk.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Rk.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Rk.canPlayType("audio/x-m4a;") || Rk.canPlayType("audio/m4a;") || Rk.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Rk.canPlayType("audio/x-m4b;") || Rk.canPlayType("audio/m4b;") || Rk.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Rk.canPlayType("audio/x-mp4;") || Rk.canPlayType("audio/mp4;") || Rk.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(yk || !Rk.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(yk || !Rk.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Rk.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Rk.canPlayType("audio/x-flac;") || Rk.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, kk
        },
        _unlockAudio: function() {
          var kk = this || Qk;
          if (!kk._audioUnlocked && kk.ctx) {
            kk._audioUnlocked = !1, kk.autoUnlock = !1, kk._mobileUnloaded || 44100 === kk.ctx.sampleRate || (kk._mobileUnloaded = !0, kk.unload()), kk._scratchBuffer = kk.ctx.createBuffer(1, 1, 22050);
            var Rk = function(jk) {
              for (; kk._html5AudioPool.length < kk.html5PoolSize;) try {
                var rk = new Audio;
                rk._unlocked = !0, kk._releaseHtml5Audio(rk)
              } catch (jk) {
                kk.noAudio = !0;
                break
              }
              for (var Yk = 0; Yk < kk._howls.length; Yk++)
                if (!kk._howls[Yk]._webAudio)
                  for (var Qk = kk._howls[Yk]._getSoundIds(), wk = 0; wk < Qk.length; wk++) {
                    var Tk = kk._howls[Yk]._soundById(Qk[wk]);
                    Tk && Tk._node && !Tk._node._unlocked && (Tk._node._unlocked = !0, Tk._node.load())
                  }
              kk._autoResume();
              var ck = kk.ctx.createBufferSource();
              ck.buffer = kk._scratchBuffer, ck.connect(kk.ctx.destination), "undefined" === typeof ck.start ? ck.noteOn(0) : ck.start(0), "function" === typeof kk.ctx.resume && kk.ctx.resume(), ck.onended = function() {
                ck.disconnect(0), kk._audioUnlocked = !0, document.removeEventListener("touchstart", Rk, !0), document.removeEventListener("touchend", Rk, !0), document.removeEventListener("click", Rk, !0), document.removeEventListener("keydown", Rk, !0);
                for (var jk = 0; jk < kk._howls.length; jk++) kk._howls[jk]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Rk, !0), document.addEventListener("touchend", Rk, !0), document.addEventListener("click", Rk, !0), document.addEventListener("keydown", Rk, !0), kk
          }
        },
        _obtainHtml5Audio: function() {
          var kk = this || Qk;
          if (kk._html5AudioPool.length) return kk._html5AudioPool.pop();
          var Rk = (new Audio).play();
          return Rk && "undefined" !== typeof Promise && (Rk instanceof Promise || "function" === typeof Rk.then) && Rk.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(kk) {
          var Rk = this || Qk;
          return kk._unlocked && Rk._html5AudioPool.push(kk), Rk
        },
        _autoSuspend: function() {
          var kk = this;
          if (kk.autoSuspend && kk.ctx && "undefined" !== typeof kk.ctx.suspend && Qk.usingWebAudio) {
            for (var Rk = 0; Rk < kk._howls.length; Rk++)
              if (kk._howls[Rk]._webAudio)
                for (var jk = 0; jk < kk._howls[Rk]._sounds.length; jk++)
                  if (!kk._howls[Rk]._sounds[jk].NA) return kk;
            return kk._suspendTimer && clearTimeout(kk._suspendTimer), kk._suspendTimer = setTimeout((function() {
              if (kk.autoSuspend) {
                kk._suspendTimer = null, kk.state = "suspending";
                var Rk = function() {
                  kk.state = "suspended", kk._resumeAfterSuspend && (delete kk._resumeAfterSuspend, kk._autoResume())
                };
                kk.ctx.suspend().then(Rk, Rk)
              }
            }), 3e4), kk
          }
        },
        _autoResume: function() {
          var kk = this;
          if (kk.ctx && "undefined" !== typeof kk.ctx.resume && Qk.usingWebAudio) return "running" === kk.state && "interrupted" !== kk.ctx.state && kk._suspendTimer ? (clearTimeout(kk._suspendTimer), kk._suspendTimer = null) : "suspended" === kk.state || "running" === kk.state && "interrupted" === kk.ctx.state ? (kk.ctx.resume().then((function() {
            kk.state = "running";
            for (var Rk = 0; Rk < kk._howls.length; Rk++) kk._howls[Rk]._emit("resume")
          })), kk._suspendTimer && (clearTimeout(kk._suspendTimer), kk._suspendTimer = null)) : "suspending" === kk.state && (kk._resumeAfterSuspend = !0), kk
        }
      };
      var Qk = new Yk,
        wk = function(kk) {
          kk.src && 0 !== kk.src.length ? this.init(kk) : console.error("An array of source files must be passed with any new Howl.")
        };
      wk.prototype = {
        init: function(kk) {
          var Rk = this;
          return Qk.ctx || Ek(), Rk._autoplay = kk.autoplay || !1, Rk._format = "string" !== typeof kk.format ? kk.format : [kk.format], Rk._html5 = kk.html5 || !1, Rk._muted = kk.mute || !1, Rk._loop = kk.loop || !1, Rk._pool = kk.pool || 5, Rk._preload = "boolean" !== typeof kk.preload && "metadata" !== kk.preload || kk.preload, Rk._rate = kk.rate || 1, Rk._sprite = kk.sprite || {}, Rk._src = "string" !== typeof kk.src ? kk.src : [kk.src], Rk._volume = void 0 !== kk.volume ? kk.volume : 1, Rk._xhr = {
            method: kk.xhr && kk.xhr.method ? kk.xhr.method : "GET",
            headers: kk.xhr && kk.xhr.headers ? kk.xhr.headers : null,
            withCredentials: !(!kk.xhr || !kk.xhr.withCredentials) && kk.xhr.withCredentials
          }, Rk._duration = 0, Rk._state = "unloaded", Rk._sounds = [], Rk._endTimers = {}, Rk._queue = [], Rk._playLock = !1, Rk._onend = kk.onend ? [{
            dA: kk.onend
          }] : [], Rk._onfade = kk.onfade ? [{
            dA: kk.onfade
          }] : [], Rk._onload = kk.onload ? [{
            dA: kk.onload
          }] : [], Rk._onloaderror = kk.onloaderror ? [{
            dA: kk.onloaderror
          }] : [], Rk._onplayerror = kk.onplayerror ? [{
            dA: kk.onplayerror
          }] : [], Rk._onpause = kk.onpause ? [{
            dA: kk.onpause
          }] : [], Rk._onplay = kk.onplay ? [{
            dA: kk.onplay
          }] : [], Rk._onstop = kk.onstop ? [{
            dA: kk.onstop
          }] : [], Rk._onmute = kk.onmute ? [{
            dA: kk.onmute
          }] : [], Rk._onvolume = kk.onvolume ? [{
            dA: kk.onvolume
          }] : [], Rk._onrate = kk.onrate ? [{
            dA: kk.onrate
          }] : [], Rk._onseek = kk.onseek ? [{
            dA: kk.onseek
          }] : [], Rk._onunlock = kk.onunlock ? [{
            dA: kk.onunlock
          }] : [], Rk._onresume = [], Rk._webAudio = Qk.usingWebAudio && !Rk._html5, "undefined" !== typeof Qk.ctx && Qk.ctx && Qk.autoUnlock && Qk._unlockAudio(), Qk._howls.push(Rk), Rk._autoplay && Rk._queue.push({
            event: "play",
            action: function() {
              Rk.play()
            }
          }), Rk._preload && "none" !== Rk._preload && Rk.load(), Rk
        },
        load: function() {
          var kk = this,
            Rk = null;
          if (Qk.noAudio) kk._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof kk._src && (kk._src = [kk._src]);
            for (var jk = 0; jk < kk._src.length; jk++) {
              var rk, Yk;
              if (kk._format && kk._format[jk]) rk = kk._format[jk];
              else {
                if ("string" !== typeof(Yk = kk._src[jk])) {
                  kk._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(rk = /^data:audio\/([^;,]+);/i.exec(Yk)) || (rk = /\.([^.]+)$/.exec(Yk.split("?", 1)[0])), rk && (rk = rk[1].toLowerCase())
              }
              if (rk || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), rk && Qk.codecs(rk)) {
                Rk = kk._src[jk];
                break
              }
            }
            if (Rk) return kk._src = Rk, kk._state = "loading", "https:" === window.location.protocol && "http:" === Rk.slice(0, 5) && (kk._html5 = !0, kk._webAudio = !1), new Tk(kk), kk._webAudio && yk(kk), kk;
            kk._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(kk, Rk) {
          var jk = this,
            rk = null;
          if ("number" === typeof kk) rk = kk, kk = null;
          else {
            if ("string" === typeof kk && "loaded" === jk._state && !jk._sprite[kk]) return null;
            if ("undefined" === typeof kk && (kk = "__default", !jk._playLock)) {
              for (var Yk = 0, wk = 0; wk < jk._sounds.length; wk++) jk._sounds[wk].NA && !jk._sounds[wk]._ended && (Yk++, rk = jk._sounds[wk]._id);
              1 === Yk ? kk = null : rk = null
            }
          }
          var Tk = rk ? jk._soundById(rk) : jk._inactiveSound();
          if (!Tk) return null;
          if (rk && !kk && (kk = Tk._sprite || "__default"), "loaded" !== jk._state) {
            Tk._sprite = kk, Tk._ended = !1;
            var ck = Tk._id;
            return jk._queue.push({
              event: "play",
              action: function() {
                jk.play(ck)
              }
            }), ck
          }
          if (rk && !Tk.NA) return Rk || jk._loadQueue("play"), Tk._id;
          jk._webAudio && Qk._autoResume();
          var yk = Math.max(0, Tk._seek > 0 ? Tk._seek : jk._sprite[kk][0] / 1e3),
            Uk = Math.max(0, (jk._sprite[kk][0] + jk._sprite[kk][1]) / 1e3 - yk),
            Ak = 1e3 * Uk / Math.abs(Tk._rate),
            Ck = jk._sprite[kk][0] / 1e3,
            Ek = (jk._sprite[kk][0] + jk._sprite[kk][1]) / 1e3;
          Tk._sprite = kk, Tk._ended = !1;
          var Gk = function() {
            Tk.NA = !1, Tk._seek = yk, Tk._start = Ck, Tk._stop = Ek, Tk._loop = !(!Tk._loop && !jk._sprite[kk][2])
          };
          if (!(yk >= Ek)) {
            var Lk = Tk._node;
            if (jk._webAudio) {
              var Dk = function() {
                jk._playLock = !1, Gk(), jk._refreshBuffer(Tk);
                var kk = Tk._muted || jk._muted ? 0 : Tk._volume;
                Lk.gain.setValueAtTime(kk, Qk.ctx.currentTime), Tk._playStart = Qk.ctx.currentTime, "undefined" === typeof Lk.bufferSource.start ? Tk._loop ? Lk.bufferSource.noteGrainOn(0, yk, 86400) : Lk.bufferSource.noteGrainOn(0, yk, Uk) : Tk._loop ? Lk.bufferSource.start(0, yk, 86400) : Lk.bufferSource.start(0, yk, Uk), Ak !== 1 / 0 && (jk._endTimers[Tk._id] = setTimeout(jk._ended.bind(jk, Tk), Ak)), Rk || setTimeout((function() {
                  jk._emit("play", Tk._id), jk._loadQueue()
                }), 0)
              };
              "running" === Qk.state && "interrupted" !== Qk.ctx.state ? Dk() : (jk._playLock = !0, jk.once("resume", Dk), jk._clearTimer(Tk._id))
            } else {
              var bk = function() {
                Lk.currentTime = yk, Lk.muted = Tk._muted || jk._muted || Qk._muted || Lk.muted, Lk.volume = Tk._volume * Qk.volume(), Lk.playbackRate = Tk._rate;
                try {
                  var rk = Lk.play();
                  if (rk && "undefined" !== typeof Promise && (rk instanceof Promise || "function" === typeof rk.then) ? (jk._playLock = !0, Gk(), rk.then((function() {
                      jk._playLock = !1, Lk._unlocked = !0, Rk ? jk._loadQueue() : jk._emit("play", Tk._id)
                    })).catch((function() {
                      jk._playLock = !1, jk._emit("playerror", Tk._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Tk._ended = !0, Tk.NA = !0
                    }))) : Rk || (jk._playLock = !1, Gk(), jk._emit("play", Tk._id)), Lk.playbackRate = Tk._rate, Lk.paused) return void jk._emit("playerror", Tk._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== kk || Tk._loop ? jk._endTimers[Tk._id] = setTimeout(jk._ended.bind(jk, Tk), Ak) : (jk._endTimers[Tk._id] = function() {
                    jk._ended(Tk), Lk.removeEventListener("ended", jk._endTimers[Tk._id], !1)
                  }, Lk.addEventListener("ended", jk._endTimers[Tk._id], !1))
                } catch (Yk) {
                  jk._emit("playerror", Tk._id, Yk)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Lk.src && (Lk.src = jk._src, Lk.load());
              var Bk = window && window.ejecta || !Lk.readyState && Qk._navigator.isCocoonJS;
              if (Lk.readyState >= 3 || Bk) bk();
              else {
                jk._playLock = !0, jk._state = "loading";
                var Ik = function() {
                  jk._state = "loaded", bk(), Lk.removeEventListener(Qk._canPlayEvent, Ik, !1)
                };
                Lk.addEventListener(Qk._canPlayEvent, Ik, !1), jk._clearTimer(Tk._id)
              }
            }
            return Tk._id
          }
          jk._ended(Tk)
        },
        pause: function(kk) {
          var Rk = this;
          if ("loaded" !== Rk._state || Rk._playLock) return Rk._queue.push({
            event: "pause",
            action: function() {
              Rk.pause(kk)
            }
          }), Rk;
          for (var jk = Rk._getSoundIds(kk), rk = 0; rk < jk.length; rk++) {
            Rk._clearTimer(jk[rk]);
            var Yk = Rk._soundById(jk[rk]);
            if (Yk && !Yk.NA && (Yk._seek = Rk.seek(jk[rk]), Yk._rateSeek = 0, Yk.NA = !0, Rk._stopFade(jk[rk]), Yk._node))
              if (Rk._webAudio) {
                if (!Yk._node.bufferSource) continue;
                "undefined" === typeof Yk._node.bufferSource.stop ? Yk._node.bufferSource.noteOff(0) : Yk._node.bufferSource.stop(0), Rk._cleanBuffer(Yk._node)
              } else isNaN(Yk._node.duration) && Yk._node.duration !== 1 / 0 || Yk._node.pause();
            arguments[1] || Rk._emit("pause", Yk ? Yk._id : null)
          }
          return Rk
        },
        stop: function(kk, Rk) {
          var jk = this;
          if ("loaded" !== jk._state || jk._playLock) return jk._queue.push({
            event: "stop",
            action: function() {
              jk.stop(kk)
            }
          }), jk;
          for (var rk = jk._getSoundIds(kk), Yk = 0; Yk < rk.length; Yk++) {
            jk._clearTimer(rk[Yk]);
            var Qk = jk._soundById(rk[Yk]);
            Qk && (Qk._seek = Qk._start || 0, Qk._rateSeek = 0, Qk.NA = !0, Qk._ended = !0, jk._stopFade(rk[Yk]), Qk._node && (jk._webAudio ? Qk._node.bufferSource && ("undefined" === typeof Qk._node.bufferSource.stop ? Qk._node.bufferSource.noteOff(0) : Qk._node.bufferSource.stop(0), jk._cleanBuffer(Qk._node)) : isNaN(Qk._node.duration) && Qk._node.duration !== 1 / 0 || (Qk._node.currentTime = Qk._start || 0, Qk._node.pause(), Qk._node.duration === 1 / 0 && jk._clearSound(Qk._node))), Rk || jk._emit("stop", Qk._id))
          }
          return jk
        },
        mute: function(kk, Rk) {
          var jk = this;
          if ("loaded" !== jk._state || jk._playLock) return jk._queue.push({
            event: "mute",
            action: function() {
              jk.mute(kk, Rk)
            }
          }), jk;
          if ("undefined" === typeof Rk) {
            if ("boolean" !== typeof kk) return jk._muted;
            jk._muted = kk
          }
          for (var rk = jk._getSoundIds(Rk), Yk = 0; Yk < rk.length; Yk++) {
            var wk = jk._soundById(rk[Yk]);
            wk && (wk._muted = kk, wk._interval && jk._stopFade(wk._id), jk._webAudio && wk._node ? wk._node.gain.setValueAtTime(kk ? 0 : wk._volume, Qk.ctx.currentTime) : wk._node && (wk._node.muted = !!Qk._muted || kk), jk._emit("mute", wk._id))
          }
          return jk
        },
        volume: function() {
          var kk, Rk, jk, rk = this,
            Yk = arguments;
          if (0 === Yk.length) return rk._volume;
          if (1 === Yk.length || 2 === Yk.length && "undefined" === typeof Yk[1] ? rk._getSoundIds().indexOf(Yk[0]) >= 0 ? Rk = parseInt(Yk[0], 10) : kk = parseFloat(Yk[0]) : Yk.length >= 2 && (kk = parseFloat(Yk[0]), Rk = parseInt(Yk[1], 10)), !("undefined" !== typeof kk && kk >= 0 && kk <= 1)) return (jk = Rk ? rk._soundById(Rk) : rk._sounds[0]) ? jk._volume : 0;
          if ("loaded" !== rk._state || rk._playLock) return rk._queue.push({
            event: "volume",
            action: function() {
              rk.volume.apply(rk, Yk)
            }
          }), rk;
          "undefined" === typeof Rk && (rk._volume = kk), Rk = rk._getSoundIds(Rk);
          for (var wk = 0; wk < Rk.length; wk++)(jk = rk._soundById(Rk[wk])) && (jk._volume = kk, Yk[2] || rk._stopFade(Rk[wk]), rk._webAudio && jk._node && !jk._muted ? jk._node.gain.setValueAtTime(kk, Qk.ctx.currentTime) : jk._node && !jk._muted && (jk._node.volume = kk * Qk.volume()), rk._emit("volume", jk._id));
          return rk
        },
        fade: function(kk, Rk, jk, rk) {
          var Yk = this;
          if ("loaded" !== Yk._state || Yk._playLock) return Yk._queue.push({
            event: "fade",
            action: function() {
              Yk.fade(kk, Rk, jk, rk)
            }
          }), Yk;
          kk = Math.min(Math.max(0, parseFloat(kk)), 1), Rk = Math.min(Math.max(0, parseFloat(Rk)), 1), jk = parseFloat(jk), Yk.volume(kk, rk);
          for (var wk = Yk._getSoundIds(rk), Tk = 0; Tk < wk.length; Tk++) {
            var ck = Yk._soundById(wk[Tk]);
            if (ck) {
              if (rk || Yk._stopFade(wk[Tk]), Yk._webAudio && !ck._muted) {
                var yk = Qk.ctx.currentTime,
                  Uk = yk + jk / 1e3;
                ck._volume = kk, ck._node.gain.setValueAtTime(kk, yk), ck._node.gain.linearRampToValueAtTime(Rk, Uk)
              }
              Yk._startFadeInterval(ck, kk, Rk, jk, wk[Tk], "undefined" === typeof rk)
            }
          }
          return Yk
        },
        _startFadeInterval: function(kk, Rk, jk, rk, Yk, Qk) {
          var wk = this,
            Tk = Rk,
            ck = jk - Rk,
            yk = Math.abs(ck / .01),
            Uk = Math.max(4, yk > 0 ? rk / yk : rk),
            Ak = Date.now();
          kk._fadeTo = jk, kk._interval = setInterval((function() {
            var Yk = (Date.now() - Ak) / rk;
            Ak = Date.now(), Tk += ck * Yk, Tk = Math.round(100 * Tk) / 100, Tk = ck < 0 ? Math.max(jk, Tk) : Math.min(jk, Tk), wk._webAudio ? kk._volume = Tk : wk.volume(Tk, kk._id, !0), Qk && (wk._volume = Tk), (jk < Rk && Tk <= jk || jk > Rk && Tk >= jk) && (clearInterval(kk._interval), kk._interval = null, kk._fadeTo = null, wk.volume(jk, kk._id), wk._emit("fade", kk._id))
          }), Uk)
        },
        _stopFade: function(kk) {
          var Rk = this,
            jk = Rk._soundById(kk);
          return jk && jk._interval && (Rk._webAudio && jk._node.gain.cancelScheduledValues(Qk.ctx.currentTime), clearInterval(jk._interval), jk._interval = null, Rk.volume(jk._fadeTo, kk), jk._fadeTo = null, Rk._emit("fade", kk)), Rk
        },
        loop: function() {
          var kk, Rk, jk, rk = this,
            Yk = arguments;
          if (0 === Yk.length) return rk._loop;
          if (1 === Yk.length) {
            if ("boolean" !== typeof Yk[0]) return !!(jk = rk._soundById(parseInt(Yk[0], 10))) && jk._loop;
            kk = Yk[0], rk._loop = kk
          } else 2 === Yk.length && (kk = Yk[0], Rk = parseInt(Yk[1], 10));
          for (var Qk = rk._getSoundIds(Rk), wk = 0; wk < Qk.length; wk++)(jk = rk._soundById(Qk[wk])) && (jk._loop = kk, rk._webAudio && jk._node && jk._node.bufferSource && (jk._node.bufferSource.loop = kk, kk && (jk._node.bufferSource.loopStart = jk._start || 0, jk._node.bufferSource.loopEnd = jk._stop, rk.playing(Qk[wk]) && (rk.pause(Qk[wk], !0), rk.play(Qk[wk], !0)))));
          return rk
        },
        rate: function() {
          var kk, Rk, jk, rk = this,
            Yk = arguments;
          if (0 === Yk.length) Rk = rk._sounds[0]._id;
          else if (1 === Yk.length) {
            rk._getSoundIds().indexOf(Yk[0]) >= 0 ? Rk = parseInt(Yk[0], 10) : kk = parseFloat(Yk[0])
          } else 2 === Yk.length && (kk = parseFloat(Yk[0]), Rk = parseInt(Yk[1], 10));
          if ("number" !== typeof kk) return (jk = rk._soundById(Rk)) ? jk._rate : rk._rate;
          if ("loaded" !== rk._state || rk._playLock) return rk._queue.push({
            event: "rate",
            action: function() {
              rk.rate.apply(rk, Yk)
            }
          }), rk;
          "undefined" === typeof Rk && (rk._rate = kk), Rk = rk._getSoundIds(Rk);
          for (var wk = 0; wk < Rk.length; wk++)
            if (jk = rk._soundById(Rk[wk])) {
              rk.playing(Rk[wk]) && (jk._rateSeek = rk.seek(Rk[wk]), jk._playStart = rk._webAudio ? Qk.ctx.currentTime : jk._playStart), jk._rate = kk, rk._webAudio && jk._node && jk._node.bufferSource ? jk._node.bufferSource.playbackRate.setValueAtTime(kk, Qk.ctx.currentTime) : jk._node && (jk._node.playbackRate = kk);
              var Tk = rk.seek(Rk[wk]),
                ck = 1e3 * ((rk._sprite[jk._sprite][0] + rk._sprite[jk._sprite][1]) / 1e3 - Tk) / Math.abs(jk._rate);
              !rk._endTimers[Rk[wk]] && jk.NA || (rk._clearTimer(Rk[wk]), rk._endTimers[Rk[wk]] = setTimeout(rk._ended.bind(rk, jk), ck)), rk._emit("rate", jk._id)
            } return rk
        },
        seek: function() {
          var kk, Rk, jk = this,
            rk = arguments;
          if (0 === rk.length) jk._sounds.length && (Rk = jk._sounds[0]._id);
          else if (1 === rk.length) {
            jk._getSoundIds().indexOf(rk[0]) >= 0 ? Rk = parseInt(rk[0], 10) : jk._sounds.length && (Rk = jk._sounds[0]._id, kk = parseFloat(rk[0]))
          } else 2 === rk.length && (kk = parseFloat(rk[0]), Rk = parseInt(rk[1], 10));
          if ("undefined" === typeof Rk) return 0;
          if ("number" === typeof kk && ("loaded" !== jk._state || jk._playLock)) return jk._queue.push({
            event: "seek",
            action: function() {
              jk.seek.apply(jk, rk)
            }
          }), jk;
          var Yk = jk._soundById(Rk);
          if (Yk) {
            if (!("number" === typeof kk && kk >= 0)) {
              if (jk._webAudio) {
                var wk = jk.playing(Rk) ? Qk.ctx.currentTime - Yk._playStart : 0,
                  Tk = Yk._rateSeek ? Yk._rateSeek - Yk._seek : 0;
                return Yk._seek + (Tk + wk * Math.abs(Yk._rate))
              }
              return Yk._node.currentTime
            }
            var ck = jk.playing(Rk);
            ck && jk.pause(Rk, !0), Yk._seek = kk, Yk._ended = !1, jk._clearTimer(Rk), jk._webAudio || !Yk._node || isNaN(Yk._node.duration) || (Yk._node.currentTime = kk);
            var yk = function() {
              ck && jk.play(Rk, !0), jk._emit("seek", Rk)
            };
            if (ck && !jk._webAudio) {
              var Uk = function() {
                jk._playLock ? setTimeout(Uk, 0) : yk()
              };
              setTimeout(Uk, 0)
            } else yk()
          }
          return jk
        },
        playing: function(kk) {
          var Rk = this;
          if ("number" === typeof kk) {
            var jk = Rk._soundById(kk);
            return !!jk && !jk.NA
          }
          for (var rk = 0; rk < Rk._sounds.length; rk++)
            if (!Rk._sounds[rk].NA) return !0;
          return !1
        },
        duration: function(kk) {
          var Rk = this,
            jk = Rk._duration,
            rk = Rk._soundById(kk);
          return rk && (jk = Rk._sprite[rk._sprite][1] / 1e3), jk
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var kk = this, Rk = kk._sounds, jk = 0; jk < Rk.length; jk++) Rk[jk].NA || kk.stop(Rk[jk]._id), kk._webAudio || (kk._clearSound(Rk[jk]._node), Rk[jk]._node.removeEventListener("error", Rk[jk]._errorFn, !1), Rk[jk]._node.removeEventListener(Qk._canPlayEvent, Rk[jk]._loadFn, !1), Rk[jk]._node.removeEventListener("ended", Rk[jk]._endFn, !1), Qk._releaseHtml5Audio(Rk[jk]._node)), delete Rk[jk]._node, kk._clearTimer(Rk[jk]._id);
          var rk = Qk._howls.indexOf(kk);
          rk >= 0 && Qk._howls.splice(rk, 1);
          var Yk = !0;
          for (jk = 0; jk < Qk._howls.length; jk++)
            if (Qk._howls[jk]._src === kk._src || kk._src.indexOf(Qk._howls[jk]._src) >= 0) {
              Yk = !1;
              break
            } return ck && Yk && delete ck[kk._src], Qk.noAudio = !1, kk._state = "unloaded", kk._sounds = [], kk = null, null
        },
        on: function(kk, Rk, jk, rk) {
          var Yk = this["_on" + kk];
          return "function" === typeof Rk && Yk.push(rk ? {
            id: jk,
            dA: Rk,
            once: rk
          } : {
            id: jk,
            dA: Rk
          }), this
        },
        off: function(kk, Rk, jk) {
          var rk = this,
            Yk = rk["_on" + kk],
            Qk = 0;
          if ("number" === typeof Rk && (jk = Rk, Rk = null), Rk || jk)
            for (Qk = 0; Qk < Yk.length; Qk++) {
              var wk = jk === Yk[Qk].id;
              if (Rk === Yk[Qk].dA && wk || !Rk && wk) {
                Yk.splice(Qk, 1);
                break
              }
            } else if (kk) rk["_on" + kk] = [];
            else {
              var Tk = Object.keys(rk);
              for (Qk = 0; Qk < Tk.length; Qk++) 0 === Tk[Qk].indexOf("_on") && Array.isArray(rk[Tk[Qk]]) && (rk[Tk[Qk]] = [])
            } return rk
        },
        once: function(kk, Rk, jk) {
          return this.on(kk, Rk, jk, 1), this
        },
        _emit: function(kk, Rk, jk) {
          for (var rk = this, Yk = rk["_on" + kk], Qk = Yk.length - 1; Qk >= 0; Qk--) Yk[Qk].id && Yk[Qk].id !== Rk && "load" !== kk || (setTimeout(function(kk) {
            kk.call(this, Rk, jk)
          }.bind(rk, Yk[Qk].dA), 0), Yk[Qk].once && rk.off(kk, Yk[Qk].dA, Yk[Qk].id));
          return rk._loadQueue(kk), rk
        },
        _loadQueue: function(kk) {
          var Rk = this;
          if (Rk._queue.length > 0) {
            var jk = Rk._queue[0];
            jk.event === kk && (Rk._queue.shift(), Rk._loadQueue()), kk || jk.action()
          }
          return Rk
        },
        _ended: function(kk) {
          var Rk = this,
            jk = kk._sprite;
          if (!Rk._webAudio && kk._node && !kk._node.paused && !kk._node.ended && kk._node.currentTime < kk._stop) return setTimeout(Rk._ended.bind(Rk, kk), 100), Rk;
          var rk = !(!kk._loop && !Rk._sprite[jk][2]);
          if (Rk._emit("end", kk._id), !Rk._webAudio && rk && Rk.stop(kk._id, !0).play(kk._id), Rk._webAudio && rk) {
            Rk._emit("play", kk._id), kk._seek = kk._start || 0, kk._rateSeek = 0, kk._playStart = Qk.ctx.currentTime;
            var Yk = 1e3 * (kk._stop - kk._start) / Math.abs(kk._rate);
            Rk._endTimers[kk._id] = setTimeout(Rk._ended.bind(Rk, kk), Yk)
          }
          return Rk._webAudio && !rk && (kk.NA = !0, kk._ended = !0, kk._seek = kk._start || 0, kk._rateSeek = 0, Rk._clearTimer(kk._id), Rk._cleanBuffer(kk._node), Qk._autoSuspend()), Rk._webAudio || rk || Rk.stop(kk._id, !0), Rk
        },
        _clearTimer: function(kk) {
          var Rk = this;
          if (Rk._endTimers[kk]) {
            if ("function" !== typeof Rk._endTimers[kk]) clearTimeout(Rk._endTimers[kk]);
            else {
              var jk = Rk._soundById(kk);
              jk && jk._node && jk._node.removeEventListener("ended", Rk._endTimers[kk], !1)
            }
            delete Rk._endTimers[kk]
          }
          return Rk
        },
        _soundById: function(kk) {
          for (var Rk = this, jk = 0; jk < Rk._sounds.length; jk++)
            if (kk === Rk._sounds[jk]._id) return Rk._sounds[jk];
          return null
        },
        _inactiveSound: function() {
          var kk = this;
          kk._drain();
          for (var Rk = 0; Rk < kk._sounds.length; Rk++)
            if (kk._sounds[Rk]._ended) return kk._sounds[Rk].reset();
          return new Tk(kk)
        },
        _drain: function() {
          var kk = this,
            Rk = kk._pool,
            jk = 0,
            rk = 0;
          if (!(kk._sounds.length < Rk)) {
            for (rk = 0; rk < kk._sounds.length; rk++) kk._sounds[rk]._ended && jk++;
            for (rk = kk._sounds.length - 1; rk >= 0; rk--) {
              if (jk <= Rk) return;
              kk._sounds[rk]._ended && (kk._webAudio && kk._sounds[rk]._node && kk._sounds[rk]._node.disconnect(0), kk._sounds.splice(rk, 1), jk--)
            }
          }
        },
        _getSoundIds: function(kk) {
          if ("undefined" === typeof kk) {
            for (var Rk = [], jk = 0; jk < this._sounds.length; jk++) Rk.push(this._sounds[jk]._id);
            return Rk
          }
          return [kk]
        },
        _refreshBuffer: function(kk) {
          return kk._node.bufferSource = Qk.ctx.createBufferSource(), kk._node.bufferSource.buffer = ck[this._src], kk._panner ? kk._node.bufferSource.connect(kk._panner) : kk._node.bufferSource.connect(kk._node), kk._node.bufferSource.loop = kk._loop, kk._loop && (kk._node.bufferSource.loopStart = kk._start || 0, kk._node.bufferSource.loopEnd = kk._stop || 0), kk._node.bufferSource.playbackRate.setValueAtTime(kk._rate, Qk.ctx.currentTime), this
        },
        _cleanBuffer: function(kk) {
          var Rk = Qk._navigator && Qk._navigator.vendor.indexOf("Apple") >= 0;
          if (Qk._scratchBuffer && kk.bufferSource && (kk.bufferSource.onended = null, kk.bufferSource.disconnect(0), Rk)) try {
            kk.bufferSource.buffer = Qk._scratchBuffer
          } catch (jk) {}
          return kk.bufferSource = null, this
        },
        _clearSound: function(kk) {
          /MSIE |Trident\//.test(Qk._navigator && Qk._navigator.userAgent) || (kk.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Tk = function(kk) {
        this._parent = kk, this.init()
      };
      Tk.prototype = {
        init: function() {
          var kk = this,
            Rk = kk._parent;
          return kk._muted = Rk._muted, kk._loop = Rk._loop, kk._volume = Rk._volume, kk._rate = Rk._rate, kk._seek = 0, kk.NA = !0, kk._ended = !0, kk._sprite = "__default", kk._id = ++Qk._counter, Rk._sounds.push(kk), kk.create(), kk
        },
        create: function() {
          var kk = this,
            Rk = kk._parent,
            jk = Qk._muted || kk._muted || kk._parent._muted ? 0 : kk._volume;
          return Rk._webAudio ? (kk._node = "undefined" === typeof Qk.ctx.createGain ? Qk.ctx.createGainNode() : Qk.ctx.createGain(), kk._node.gain.setValueAtTime(jk, Qk.ctx.currentTime), kk._node.paused = !0, kk._node.connect(Qk.masterGain)) : Qk.noAudio || (kk._node = Qk._obtainHtml5Audio(), kk._errorFn = kk._errorListener.bind(kk), kk._node.addEventListener("error", kk._errorFn, !1), kk._loadFn = kk._loadListener.bind(kk), kk._node.addEventListener(Qk._canPlayEvent, kk._loadFn, !1), kk._endFn = kk._endListener.bind(kk), kk._node.addEventListener("ended", kk._endFn, !1), kk._node.src = Rk._src, kk._node.preload = !0 === Rk._preload ? "auto" : Rk._preload, kk._node.volume = jk * Qk.volume(), kk._node.load()), kk
        },
        reset: function() {
          var kk = this,
            Rk = kk._parent;
          return kk._muted = Rk._muted, kk._loop = Rk._loop, kk._volume = Rk._volume, kk._rate = Rk._rate, kk._seek = 0, kk._rateSeek = 0, kk.NA = !0, kk._ended = !0, kk._sprite = "__default", kk._id = ++Qk._counter, kk
        },
        _errorListener: function() {
          var kk = this;
          kk._parent._emit("loaderror", kk._id, kk._node.error ? kk._node.error.code : 0), kk._node.removeEventListener("error", kk._errorFn, !1)
        },
        _loadListener: function() {
          var kk = this,
            Rk = kk._parent;
          Rk._duration = Math.ceil(10 * kk._node.duration) / 10, 0 === Object.keys(Rk._sprite).length && (Rk._sprite = {
            __default: [0, 1e3 * Rk._duration]
          }), "loaded" !== Rk._state && (Rk._state = "loaded", Rk._emit("load"), Rk._loadQueue()), kk._node.removeEventListener(Qk._canPlayEvent, kk._loadFn, !1)
        },
        _endListener: function() {
          var kk = this,
            Rk = kk._parent;
          Rk._duration === 1 / 0 && (Rk._duration = Math.ceil(10 * kk._node.duration) / 10, Rk._sprite.__default[1] === 1 / 0 && (Rk._sprite.__default[1] = 1e3 * Rk._duration), Rk._ended(kk)), kk._node.removeEventListener("ended", kk._endFn, !1)
        }
      };
      var ck = {},
        yk = function(kk) {
          var Rk = kk._src;
          if (ck[Rk]) return kk._duration = ck[Rk].duration, void Ck(kk);
          if (/^data:[^;]+;base64,/.test(Rk)) {
            for (var jk = atob(Rk.split(",")[1]), rk = new Uint8Array(jk.length), Yk = 0; Yk < jk.length; ++Yk) rk[Yk] = jk.charCodeAt(Yk);
            Ak(rk.buffer, kk)
          } else {
            var Qk = new XMLHttpRequest;
            Qk.open(kk._xhr.method, Rk, !0), Qk.withCredentials = kk._xhr.withCredentials, Qk.responseType = "arraybuffer", kk._xhr.headers && Object.keys(kk._xhr.headers).forEach((function(Rk) {
              Qk.setRequestHeader(Rk, kk._xhr.headers[Rk])
            })), Qk.onload = function() {
              var Rk = (Qk.status + "")[0];
              "0" === Rk || "2" === Rk || "3" === Rk ? Ak(Qk.response, kk) : kk._emit("loaderror", null, "Failed loading audio file with status: " + Qk.status + ".")
            }, Qk.onerror = function() {
              kk._webAudio && (kk._html5 = !0, kk._webAudio = !1, kk._sounds = [], delete ck[Rk], kk.load())
            }, Uk(Qk)
          }
        },
        Uk = function(kk) {
          try {
            kk.send()
          } catch (Rk) {
            kk.onerror()
          }
        },
        Ak = function(kk, Rk) {
          var jk = function() {
              Rk._emit("loaderror", null, "Decoding audio data failed.")
            },
            rk = function(kk) {
              kk && Rk._sounds.length > 0 ? (ck[Rk._src] = kk, Ck(Rk, kk)) : jk()
            };
          "undefined" !== typeof Promise && 1 === Qk.ctx.decodeAudioData.length ? Qk.ctx.decodeAudioData(kk).then(rk).catch(jk) : Qk.ctx.decodeAudioData(kk, rk, jk)
        },
        Ck = function(kk, Rk) {
          Rk && !kk._duration && (kk._duration = Rk.duration), 0 === Object.keys(kk._sprite).length && (kk._sprite = {
            __default: [0, 1e3 * kk._duration]
          }), "loaded" !== kk._state && (kk._state = "loaded", kk._emit("load"), kk._loadQueue())
        },
        Ek = function() {
          if (Qk.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Qk.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Qk.ctx = new webkitAudioContext : Qk.usingWebAudio = !1
            } catch (Yk) {
              Qk.usingWebAudio = !1
            }
            Qk.ctx || (Qk.usingWebAudio = !1);
            var kk = /iP(hone|od|ad)/.test(Qk._navigator && Qk._navigator.platform),
              Rk = Qk._navigator && Qk._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              jk = Rk ? parseInt(Rk[1], 10) : null;
            if (kk && jk && jk < 9) {
              var rk = /safari/.test(Qk._navigator && Qk._navigator.userAgent.toLowerCase());
              Qk._navigator && !rk && (Qk.usingWebAudio = !1)
            }
            Qk.usingWebAudio && (Qk.masterGain = "undefined" === typeof Qk.ctx.createGain ? Qk.ctx.createGainNode() : Qk.ctx.createGain(), Qk.masterGain.gain.setValueAtTime(Qk._muted ? 0 : Qk._volume, Qk.ctx.currentTime), Qk.masterGain.connect(Qk.ctx.destination)), Qk._setup()
          }
        };
      void 0 === (rk = function() {
        return {
          Howler: Qk,
          Howl: wk
        }
      }.apply(Rk, [])) || (kk.exports = rk), Rk.Howler = Qk, Rk.Howl = wk, "undefined" !== typeof jk.g ? (jk.g.HowlerGlobal = Yk, jk.g.Howler = Qk, jk.g.Howl = wk, jk.g.Sound = Tk) : "undefined" !== typeof window && (window.HowlerGlobal = Yk, window.Howler = Qk, window.Howl = wk, window.Sound = Tk)
    }(),
    function() {
      var kk;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(kk) {
        var Rk = this;
        if (!Rk.ctx || !Rk.ctx.listener) return Rk;
        for (var jk = Rk._howls.length - 1; jk >= 0; jk--) Rk._howls[jk].stereo(kk);
        return Rk
      }, HowlerGlobal.prototype.pos = function(kk, Rk, jk) {
        var rk = this;
        return rk.ctx && rk.ctx.listener ? (Rk = "number" !== typeof Rk ? rk._pos[1] : Rk, jk = "number" !== typeof jk ? rk._pos[2] : jk, "number" !== typeof kk ? rk._pos : (rk._pos = [kk, Rk, jk], "undefined" !== typeof rk.ctx.listener.positionX ? (rk.ctx.listener.positionX.setTargetAtTime(rk._pos[0], Howler.ctx.currentTime, .1), rk.ctx.listener.positionY.setTargetAtTime(rk._pos[1], Howler.ctx.currentTime, .1), rk.ctx.listener.positionZ.setTargetAtTime(rk._pos[2], Howler.ctx.currentTime, .1)) : rk.ctx.listener.setPosition(rk._pos[0], rk._pos[1], rk._pos[2]), rk)) : rk
      }, HowlerGlobal.prototype.orientation = function(kk, Rk, jk, rk, Yk, Qk) {
        var wk = this;
        if (!wk.ctx || !wk.ctx.listener) return wk;
        var Tk = wk._orientation;
        return Rk = "number" !== typeof Rk ? Tk[1] : Rk, jk = "number" !== typeof jk ? Tk[2] : jk, rk = "number" !== typeof rk ? Tk[3] : rk, Yk = "number" !== typeof Yk ? Tk[4] : Yk, Qk = "number" !== typeof Qk ? Tk[5] : Qk, "number" !== typeof kk ? Tk : (wk._orientation = [kk, Rk, jk, rk, Yk, Qk], "undefined" !== typeof wk.ctx.listener.forwardX ? (wk.ctx.listener.forwardX.setTargetAtTime(kk, Howler.ctx.currentTime, .1), wk.ctx.listener.forwardY.setTargetAtTime(Rk, Howler.ctx.currentTime, .1), wk.ctx.listener.forwardZ.setTargetAtTime(jk, Howler.ctx.currentTime, .1), wk.ctx.listener.upX.setTargetAtTime(rk, Howler.ctx.currentTime, .1), wk.ctx.listener.upY.setTargetAtTime(Yk, Howler.ctx.currentTime, .1), wk.ctx.listener.upZ.setTargetAtTime(Qk, Howler.ctx.currentTime, .1)) : wk.ctx.listener.setOrientation(kk, Rk, jk, rk, Yk, Qk), wk)
      }, Howl.prototype.init = (kk = Howl.prototype.init, function(Rk) {
        var jk = this;
        return jk._orientation = Rk.orientation || [1, 0, 0], jk._stereo = Rk.stereo || null, jk._pos = Rk.pos || null, jk._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Rk.coneInnerAngle ? Rk.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Rk.coneOuterAngle ? Rk.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Rk.coneOuterGain ? Rk.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Rk.distanceModel ? Rk.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Rk.maxDistance ? Rk.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Rk.panningModel ? Rk.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Rk.refDistance ? Rk.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Rk.rolloffFactor ? Rk.rolloffFactor : 1
        }, jk._onstereo = Rk.onstereo ? [{
          dA: Rk.onstereo
        }] : [], jk._onpos = Rk.onpos ? [{
          dA: Rk.onpos
        }] : [], jk._onorientation = Rk.onorientation ? [{
          dA: Rk.onorientation
        }] : [], kk.call(this, Rk)
      }), Howl.prototype.stereo = function(kk, jk) {
        var rk = this;
        if (!rk._webAudio) return rk;
        if ("loaded" !== rk._state) return rk._queue.push({
          event: "stereo",
          action: function() {
            rk.stereo(kk, jk)
          }
        }), rk;
        var Yk = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof jk) {
          if ("number" !== typeof kk) return rk._stereo;
          rk._stereo = kk, rk._pos = [kk, 0, 0]
        }
        for (var Qk = rk._getSoundIds(jk), wk = 0; wk < Qk.length; wk++) {
          var Tk = rk._soundById(Qk[wk]);
          if (Tk) {
            if ("number" !== typeof kk) return Tk._stereo;
            Tk._stereo = kk, Tk._pos = [kk, 0, 0], Tk._node && (Tk._pannerAttr.panningModel = "equalpower", Tk._panner && Tk._panner.pan || Rk(Tk, Yk), "spatial" === Yk ? "undefined" !== typeof Tk._panner.positionX ? (Tk._panner.positionX.setValueAtTime(kk, Howler.ctx.currentTime), Tk._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Tk._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Tk._panner.setPosition(kk, 0, 0) : Tk._panner.pan.setValueAtTime(kk, Howler.ctx.currentTime)), rk._emit("stereo", Tk._id)
          }
        }
        return rk
      }, Howl.prototype.pos = function(kk, jk, rk, Yk) {
        var Qk = this;
        if (!Qk._webAudio) return Qk;
        if ("loaded" !== Qk._state) return Qk._queue.push({
          event: "pos",
          action: function() {
            Qk.pos(kk, jk, rk, Yk)
          }
        }), Qk;
        if (jk = "number" !== typeof jk ? 0 : jk, rk = "number" !== typeof rk ? -.5 : rk, "undefined" === typeof Yk) {
          if ("number" !== typeof kk) return Qk._pos;
          Qk._pos = [kk, jk, rk]
        }
        for (var wk = Qk._getSoundIds(Yk), Tk = 0; Tk < wk.length; Tk++) {
          var ck = Qk._soundById(wk[Tk]);
          if (ck) {
            if ("number" !== typeof kk) return ck._pos;
            ck._pos = [kk, jk, rk], ck._node && (ck._panner && !ck._panner.pan || Rk(ck, "spatial"), "undefined" !== typeof ck._panner.positionX ? (ck._panner.positionX.setValueAtTime(kk, Howler.ctx.currentTime), ck._panner.positionY.setValueAtTime(jk, Howler.ctx.currentTime), ck._panner.positionZ.setValueAtTime(rk, Howler.ctx.currentTime)) : ck._panner.setPosition(kk, jk, rk)), Qk._emit("pos", ck._id)
          }
        }
        return Qk
      }, Howl.prototype.orientation = function(kk, jk, rk, Yk) {
        var Qk = this;
        if (!Qk._webAudio) return Qk;
        if ("loaded" !== Qk._state) return Qk._queue.push({
          event: "orientation",
          action: function() {
            Qk.orientation(kk, jk, rk, Yk)
          }
        }), Qk;
        if (jk = "number" !== typeof jk ? Qk._orientation[1] : jk, rk = "number" !== typeof rk ? Qk._orientation[2] : rk, "undefined" === typeof Yk) {
          if ("number" !== typeof kk) return Qk._orientation;
          Qk._orientation = [kk, jk, rk]
        }
        for (var wk = Qk._getSoundIds(Yk), Tk = 0; Tk < wk.length; Tk++) {
          var ck = Qk._soundById(wk[Tk]);
          if (ck) {
            if ("number" !== typeof kk) return ck._orientation;
            ck._orientation = [kk, jk, rk], ck._node && (ck._panner || (ck._pos || (ck._pos = Qk._pos || [0, 0, -.5]), Rk(ck, "spatial")), "undefined" !== typeof ck._panner.orientationX ? (ck._panner.orientationX.setValueAtTime(kk, Howler.ctx.currentTime), ck._panner.orientationY.setValueAtTime(jk, Howler.ctx.currentTime), ck._panner.orientationZ.setValueAtTime(rk, Howler.ctx.currentTime)) : ck._panner.setOrientation(kk, jk, rk)), Qk._emit("orientation", ck._id)
          }
        }
        return Qk
      }, Howl.prototype.pannerAttr = function() {
        var kk, jk, rk, Yk = this,
          Qk = arguments;
        if (!Yk._webAudio) return Yk;
        if (0 === Qk.length) return Yk._pannerAttr;
        if (1 === Qk.length) {
          if ("object" !== typeof Qk[0]) return (rk = Yk._soundById(parseInt(Qk[0], 10))) ? rk._pannerAttr : Yk._pannerAttr;
          kk = Qk[0], "undefined" === typeof jk && (kk.pannerAttr || (kk.pannerAttr = {
            coneInnerAngle: kk.coneInnerAngle,
            coneOuterAngle: kk.coneOuterAngle,
            coneOuterGain: kk.coneOuterGain,
            distanceModel: kk.distanceModel,
            maxDistance: kk.maxDistance,
            refDistance: kk.refDistance,
            rolloffFactor: kk.rolloffFactor,
            panningModel: kk.panningModel
          }), Yk._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof kk.pannerAttr.coneInnerAngle ? kk.pannerAttr.coneInnerAngle : Yk._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof kk.pannerAttr.coneOuterAngle ? kk.pannerAttr.coneOuterAngle : Yk._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof kk.pannerAttr.coneOuterGain ? kk.pannerAttr.coneOuterGain : Yk._coneOuterGain,
            distanceModel: "undefined" !== typeof kk.pannerAttr.distanceModel ? kk.pannerAttr.distanceModel : Yk._distanceModel,
            maxDistance: "undefined" !== typeof kk.pannerAttr.maxDistance ? kk.pannerAttr.maxDistance : Yk._maxDistance,
            refDistance: "undefined" !== typeof kk.pannerAttr.refDistance ? kk.pannerAttr.refDistance : Yk._refDistance,
            rolloffFactor: "undefined" !== typeof kk.pannerAttr.rolloffFactor ? kk.pannerAttr.rolloffFactor : Yk._rolloffFactor,
            panningModel: "undefined" !== typeof kk.pannerAttr.panningModel ? kk.pannerAttr.panningModel : Yk._panningModel
          })
        } else 2 === Qk.length && (kk = Qk[0], jk = parseInt(Qk[1], 10));
        for (var wk = Yk._getSoundIds(jk), Tk = 0; Tk < wk.length; Tk++)
          if (rk = Yk._soundById(wk[Tk])) {
            var ck = rk._pannerAttr;
            ck = {
              coneInnerAngle: "undefined" !== typeof kk.coneInnerAngle ? kk.coneInnerAngle : ck.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof kk.coneOuterAngle ? kk.coneOuterAngle : ck.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof kk.coneOuterGain ? kk.coneOuterGain : ck.coneOuterGain,
              distanceModel: "undefined" !== typeof kk.distanceModel ? kk.distanceModel : ck.distanceModel,
              maxDistance: "undefined" !== typeof kk.maxDistance ? kk.maxDistance : ck.maxDistance,
              refDistance: "undefined" !== typeof kk.refDistance ? kk.refDistance : ck.refDistance,
              rolloffFactor: "undefined" !== typeof kk.rolloffFactor ? kk.rolloffFactor : ck.rolloffFactor,
              panningModel: "undefined" !== typeof kk.panningModel ? kk.panningModel : ck.panningModel
            };
            var yk = rk._panner;
            yk ? (yk.coneInnerAngle = ck.coneInnerAngle, yk.coneOuterAngle = ck.coneOuterAngle, yk.coneOuterGain = ck.coneOuterGain, yk.distanceModel = ck.distanceModel, yk.maxDistance = ck.maxDistance, yk.refDistance = ck.refDistance, yk.rolloffFactor = ck.rolloffFactor, yk.panningModel = ck.panningModel) : (rk._pos || (rk._pos = Yk._pos || [0, 0, -.5]), Rk(rk, "spatial"))
          } return Yk
      }, Sound.prototype.init = function(kk) {
        return function() {
          var Rk = this,
            jk = Rk._parent;
          Rk._orientation = jk._orientation, Rk._stereo = jk._stereo, Rk._pos = jk._pos, Rk._pannerAttr = jk._pannerAttr, kk.call(this), Rk._stereo ? jk.stereo(Rk._stereo) : Rk._pos && jk.pos(Rk._pos[0], Rk._pos[1], Rk._pos[2], Rk._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(kk) {
        return function() {
          var Rk = this,
            jk = Rk._parent;
          return Rk._orientation = jk._orientation, Rk._stereo = jk._stereo, Rk._pos = jk._pos, Rk._pannerAttr = jk._pannerAttr, Rk._stereo ? jk.stereo(Rk._stereo) : Rk._pos ? jk.pos(Rk._pos[0], Rk._pos[1], Rk._pos[2], Rk._id) : Rk._panner && (Rk._panner.disconnect(0), Rk._panner = void 0, jk._refreshBuffer(Rk)), kk.call(this)
        }
      }(Sound.prototype.reset);
      var Rk = function(kk, Rk) {
        "spatial" === (Rk = Rk || "spatial") ? (kk._panner = Howler.ctx.createPanner(), kk._panner.coneInnerAngle = kk._pannerAttr.coneInnerAngle, kk._panner.coneOuterAngle = kk._pannerAttr.coneOuterAngle, kk._panner.coneOuterGain = kk._pannerAttr.coneOuterGain, kk._panner.distanceModel = kk._pannerAttr.distanceModel, kk._panner.maxDistance = kk._pannerAttr.maxDistance, kk._panner.refDistance = kk._pannerAttr.refDistance, kk._panner.rolloffFactor = kk._pannerAttr.rolloffFactor, kk._panner.panningModel = kk._pannerAttr.panningModel, "undefined" !== typeof kk._panner.positionX ? (kk._panner.positionX.setValueAtTime(kk._pos[0], Howler.ctx.currentTime), kk._panner.positionY.setValueAtTime(kk._pos[1], Howler.ctx.currentTime), kk._panner.positionZ.setValueAtTime(kk._pos[2], Howler.ctx.currentTime)) : kk._panner.setPosition(kk._pos[0], kk._pos[1], kk._pos[2]), "undefined" !== typeof kk._panner.orientationX ? (kk._panner.orientationX.setValueAtTime(kk._orientation[0], Howler.ctx.currentTime), kk._panner.orientationY.setValueAtTime(kk._orientation[1], Howler.ctx.currentTime), kk._panner.orientationZ.setValueAtTime(kk._orientation[2], Howler.ctx.currentTime)) : kk._panner.setOrientation(kk._orientation[0], kk._orientation[1], kk._orientation[2])) : (kk._panner = Howler.ctx.createStereoPanner(), kk._panner.pan.setValueAtTime(kk._stereo, Howler.ctx.currentTime)), kk._panner.connect(kk._node), kk.NA || kk._parent.pause(kk._id, !0).play(kk._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);