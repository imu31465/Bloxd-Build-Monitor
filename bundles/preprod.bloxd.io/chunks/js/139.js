/*! For license information please see gzjsf9.139.343bb402.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  8684: (kk, ek, Ck) => {
    var Xk;
    ! function() {
      var Sk = function() {
        this.init()
      };
      Sk.prototype = {
        init: function() {
          var kk = this || Tk;
          return kk._counter = 1e3, kk._html5AudioPool = [], kk.html5PoolSize = 10, kk._codecs = {}, kk._howls = [], kk._muted = !1, kk._volume = 1, kk._canPlayEvent = "canplaythrough", kk._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, kk.masterGain = null, kk.noAudio = !1, kk.usingWebAudio = !0, kk.autoSuspend = !0, kk.ctx = null, kk.autoUnlock = !0, kk._setup(), kk
        },
        volume: function(kk) {
          var ek = this || Tk;
          if (kk = parseFloat(kk), ek.ctx || Kk(), "undefined" !== typeof kk && kk >= 0 && kk <= 1) {
            if (ek._volume = kk, ek._muted) return ek;
            ek.usingWebAudio && ek.masterGain.gain.setValueAtTime(kk, Tk.ctx.currentTime);
            for (var Ck = 0; Ck < ek._howls.length; Ck++)
              if (!ek._howls[Ck]._webAudio)
                for (var Xk = ek._howls[Ck]._getSoundIds(), Sk = 0; Sk < Xk.length; Sk++) {
                  var wk = ek._howls[Ck]._soundById(Xk[Sk]);
                  wk && wk._node && (wk._node.volume = wk._volume * kk)
                }
            return ek
          }
          return ek._volume
        },
        mute: function(kk) {
          var ek = this || Tk;
          ek.ctx || Kk(), ek._muted = kk, ek.usingWebAudio && ek.masterGain.gain.setValueAtTime(kk ? 0 : ek._volume, Tk.ctx.currentTime);
          for (var Ck = 0; Ck < ek._howls.length; Ck++)
            if (!ek._howls[Ck]._webAudio)
              for (var Xk = ek._howls[Ck]._getSoundIds(), Sk = 0; Sk < Xk.length; Sk++) {
                var wk = ek._howls[Ck]._soundById(Xk[Sk]);
                wk && wk._node && (wk._node.muted = !!kk || wk._muted)
              }
          return ek
        },
        stop: function() {
          for (var kk = this || Tk, ek = 0; ek < kk._howls.length; ek++) kk._howls[ek].stop();
          return kk
        },
        unload: function() {
          for (var kk = this || Tk, ek = kk._howls.length - 1; ek >= 0; ek--) kk._howls[ek].unload();
          return kk.usingWebAudio && kk.ctx && "undefined" !== typeof kk.ctx.close && (kk.ctx.close(), kk.ctx = null, Kk()), kk
        },
        codecs: function(kk) {
          return (this || Tk)._codecs[kk.replace(/^x-/, "")]
        },
        _setup: function() {
          var kk = this || Tk;
          if (kk.state = kk.ctx && kk.ctx.state || "suspended", kk._autoSuspend(), !kk.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (kk._canPlayEvent = "canplay")
            } catch (ek) {
              kk.noAudio = !0
            } else kk.noAudio = !0;
          try {
            (new Audio).muted && (kk.noAudio = !0)
          } catch (ek) {}
          return kk.noAudio || kk._setupCodecs(), kk
        },
        _setupCodecs: function() {
          var kk = this || Tk,
            ek = null;
          try {
            ek = "undefined" !== typeof Audio ? new Audio : null
          } catch (Yk) {
            return kk
          }
          if (!ek || "function" !== typeof ek.canPlayType) return kk;
          var Ck = ek.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            Xk = kk._navigator ? kk._navigator.userAgent : "",
            Sk = Xk.match(/OPR\/([0-6].)/g),
            wk = Sk && parseInt(Sk[0].split("/")[1], 10) < 33,
            ik = -1 !== Xk.indexOf("Safari") && -1 === Xk.indexOf("Chrome"),
            Gk = Xk.match(/Version\/(.*?) /),
            Vk = ik && Gk && parseInt(Gk[1], 10) < 15;
          return kk._codecs = {
            mp3: !(wk || !Ck && !ek.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Ck,
            opus: !!ek.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!ek.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!ek.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(ek.canPlayType('audio/wav; codecs="1"') || ek.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!ek.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!ek.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(ek.canPlayType("audio/x-m4a;") || ek.canPlayType("audio/m4a;") || ek.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(ek.canPlayType("audio/x-m4b;") || ek.canPlayType("audio/m4b;") || ek.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(ek.canPlayType("audio/x-mp4;") || ek.canPlayType("audio/mp4;") || ek.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Vk || !ek.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Vk || !ek.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!ek.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(ek.canPlayType("audio/x-flac;") || ek.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, kk
        },
        _unlockAudio: function() {
          var kk = this || Tk;
          if (!kk._audioUnlocked && kk.ctx) {
            kk._audioUnlocked = !1, kk.autoUnlock = !1, kk._mobileUnloaded || 44100 === kk.ctx.sampleRate || (kk._mobileUnloaded = !0, kk.unload()), kk._scratchBuffer = kk.ctx.createBuffer(1, 1, 22050);
            var ek = function(Ck) {
              for (; kk._html5AudioPool.length < kk.html5PoolSize;) try {
                var Xk = new Audio;
                Xk._unlocked = !0, kk._releaseHtml5Audio(Xk)
              } catch (Ck) {
                kk.noAudio = !0;
                break
              }
              for (var Sk = 0; Sk < kk._howls.length; Sk++)
                if (!kk._howls[Sk]._webAudio)
                  for (var Tk = kk._howls[Sk]._getSoundIds(), wk = 0; wk < Tk.length; wk++) {
                    var ik = kk._howls[Sk]._soundById(Tk[wk]);
                    ik && ik._node && !ik._node._unlocked && (ik._node._unlocked = !0, ik._node.load())
                  }
              kk._autoResume();
              var Gk = kk.ctx.createBufferSource();
              Gk.buffer = kk._scratchBuffer, Gk.connect(kk.ctx.destination), "undefined" === typeof Gk.start ? Gk.noteOn(0) : Gk.start(0), "function" === typeof kk.ctx.resume && kk.ctx.resume(), Gk.onended = function() {
                Gk.disconnect(0), kk._audioUnlocked = !0, document.removeEventListener("touchstart", ek, !0), document.removeEventListener("touchend", ek, !0), document.removeEventListener("click", ek, !0), document.removeEventListener("keydown", ek, !0);
                for (var Ck = 0; Ck < kk._howls.length; Ck++) kk._howls[Ck]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", ek, !0), document.addEventListener("touchend", ek, !0), document.addEventListener("click", ek, !0), document.addEventListener("keydown", ek, !0), kk
          }
        },
        _obtainHtml5Audio: function() {
          var kk = this || Tk;
          if (kk._html5AudioPool.length) return kk._html5AudioPool.pop();
          var ek = (new Audio).play();
          return ek && "undefined" !== typeof Promise && (ek instanceof Promise || "function" === typeof ek.then) && ek.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(kk) {
          var ek = this || Tk;
          return kk._unlocked && ek._html5AudioPool.push(kk), ek
        },
        _autoSuspend: function() {
          var kk = this;
          if (kk.autoSuspend && kk.ctx && "undefined" !== typeof kk.ctx.suspend && Tk.usingWebAudio) {
            for (var ek = 0; ek < kk._howls.length; ek++)
              if (kk._howls[ek]._webAudio)
                for (var Ck = 0; Ck < kk._howls[ek]._sounds.length; Ck++)
                  if (!kk._howls[ek]._sounds[Ck]._paused) return kk;
            return kk._suspendTimer && clearTimeout(kk._suspendTimer), kk._suspendTimer = setTimeout((function() {
              if (kk.autoSuspend) {
                kk._suspendTimer = null, kk.state = "suspending";
                var ek = function() {
                  kk.state = "suspended", kk._resumeAfterSuspend && (delete kk._resumeAfterSuspend, kk._autoResume())
                };
                kk.ctx.suspend().then(ek, ek)
              }
            }), 3e4), kk
          }
        },
        _autoResume: function() {
          var kk = this;
          if (kk.ctx && "undefined" !== typeof kk.ctx.resume && Tk.usingWebAudio) return "running" === kk.state && "interrupted" !== kk.ctx.state && kk._suspendTimer ? (clearTimeout(kk._suspendTimer), kk._suspendTimer = null) : "suspended" === kk.state || "running" === kk.state && "interrupted" === kk.ctx.state ? (kk.ctx.resume().then((function() {
            kk.state = "running";
            for (var ek = 0; ek < kk._howls.length; ek++) kk._howls[ek]._emit("resume")
          })), kk._suspendTimer && (clearTimeout(kk._suspendTimer), kk._suspendTimer = null)) : "suspending" === kk.state && (kk._resumeAfterSuspend = !0), kk
        }
      };
      var Tk = new Sk,
        wk = function(kk) {
          kk.src && 0 !== kk.src.length ? this.init(kk) : console.error("An array of source files must be passed with any new Howl.")
        };
      wk.prototype = {
        init: function(kk) {
          var ek = this;
          return Tk.ctx || Kk(), ek._autoplay = kk.autoplay || !1, ek._format = "string" !== typeof kk.format ? kk.format : [kk.format], ek._html5 = kk.html5 || !1, ek._muted = kk.mute || !1, ek._loop = kk.loop || !1, ek._pool = kk.pool || 5, ek._preload = "boolean" !== typeof kk.preload && "metadata" !== kk.preload || kk.preload, ek._rate = kk.rate || 1, ek._sprite = kk.sprite || {}, ek._src = "string" !== typeof kk.src ? kk.src : [kk.src], ek._volume = void 0 !== kk.volume ? kk.volume : 1, ek._xhr = {
            method: kk.xhr && kk.xhr.method ? kk.xhr.method : "GET",
            headers: kk.xhr && kk.xhr.headers ? kk.xhr.headers : null,
            withCredentials: !(!kk.xhr || !kk.xhr.withCredentials) && kk.xhr.withCredentials
          }, ek._duration = 0, ek._state = "unloaded", ek._sounds = [], ek._endTimers = {}, ek._queue = [], ek._playLock = !1, ek._onend = kk.onend ? [{
            fn: kk.onend
          }] : [], ek._onfade = kk.onfade ? [{
            fn: kk.onfade
          }] : [], ek._onload = kk.onload ? [{
            fn: kk.onload
          }] : [], ek._onloaderror = kk.onloaderror ? [{
            fn: kk.onloaderror
          }] : [], ek._onplayerror = kk.onplayerror ? [{
            fn: kk.onplayerror
          }] : [], ek._onpause = kk.onpause ? [{
            fn: kk.onpause
          }] : [], ek._onplay = kk.onplay ? [{
            fn: kk.onplay
          }] : [], ek._onstop = kk.onstop ? [{
            fn: kk.onstop
          }] : [], ek._onmute = kk.onmute ? [{
            fn: kk.onmute
          }] : [], ek._onvolume = kk.onvolume ? [{
            fn: kk.onvolume
          }] : [], ek._onrate = kk.onrate ? [{
            fn: kk.onrate
          }] : [], ek._onseek = kk.onseek ? [{
            fn: kk.onseek
          }] : [], ek._onunlock = kk.onunlock ? [{
            fn: kk.onunlock
          }] : [], ek._onresume = [], ek._webAudio = Tk.usingWebAudio && !ek._html5, "undefined" !== typeof Tk.ctx && Tk.ctx && Tk.autoUnlock && Tk._unlockAudio(), Tk._howls.push(ek), ek._autoplay && ek._queue.push({
            event: "play",
            action: function() {
              ek.play()
            }
          }), ek._preload && "none" !== ek._preload && ek.load(), ek
        },
        load: function() {
          var kk = this,
            ek = null;
          if (Tk.noAudio) kk._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof kk._src && (kk._src = [kk._src]);
            for (var Ck = 0; Ck < kk._src.length; Ck++) {
              var Xk, Sk;
              if (kk._format && kk._format[Ck]) Xk = kk._format[Ck];
              else {
                if ("string" !== typeof(Sk = kk._src[Ck])) {
                  kk._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(Xk = /^data:audio\/([^;,]+);/i.exec(Sk)) || (Xk = /\.([^.]+)$/.exec(Sk.split("?", 1)[0])), Xk && (Xk = Xk[1].toLowerCase())
              }
              if (Xk || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), Xk && Tk.codecs(Xk)) {
                ek = kk._src[Ck];
                break
              }
            }
            if (ek) return kk._src = ek, kk._state = "loading", "https:" === window.location.protocol && "http:" === ek.slice(0, 5) && (kk._html5 = !0, kk._webAudio = !1), new ik(kk), kk._webAudio && Vk(kk), kk;
            kk._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(kk, ek) {
          var Ck = this,
            Xk = null;
          if ("number" === typeof kk) Xk = kk, kk = null;
          else {
            if ("string" === typeof kk && "loaded" === Ck._state && !Ck._sprite[kk]) return null;
            if ("undefined" === typeof kk && (kk = "__default", !Ck._playLock)) {
              for (var Sk = 0, wk = 0; wk < Ck._sounds.length; wk++) Ck._sounds[wk]._paused && !Ck._sounds[wk]._ended && (Sk++, Xk = Ck._sounds[wk]._id);
              1 === Sk ? kk = null : Xk = null
            }
          }
          var ik = Xk ? Ck._soundById(Xk) : Ck._inactiveSound();
          if (!ik) return null;
          if (Xk && !kk && (kk = ik._sprite || "__default"), "loaded" !== Ck._state) {
            ik._sprite = kk, ik._ended = !1;
            var Gk = ik._id;
            return Ck._queue.push({
              event: "play",
              action: function() {
                Ck.play(Gk)
              }
            }), Gk
          }
          if (Xk && !ik._paused) return ek || Ck._loadQueue("play"), ik._id;
          Ck._webAudio && Tk._autoResume();
          var Vk = Math.max(0, ik._seek > 0 ? ik._seek : Ck._sprite[kk][0] / 1e3),
            Yk = Math.max(0, (Ck._sprite[kk][0] + Ck._sprite[kk][1]) / 1e3 - Vk),
            dk = 1e3 * Yk / Math.abs(ik._rate),
            uk = Ck._sprite[kk][0] / 1e3,
            Kk = (Ck._sprite[kk][0] + Ck._sprite[kk][1]) / 1e3;
          ik._sprite = kk, ik._ended = !1;
          var Qk = function() {
            ik._paused = !1, ik._seek = Vk, ik._start = uk, ik._stop = Kk, ik._loop = !(!ik._loop && !Ck._sprite[kk][2])
          };
          if (!(Vk >= Kk)) {
            var Jk = ik._node;
            if (Ck._webAudio) {
              var Pk = function() {
                Ck._playLock = !1, Qk(), Ck._refreshBuffer(ik);
                var kk = ik._muted || Ck._muted ? 0 : ik._volume;
                Jk.gain.setValueAtTime(kk, Tk.ctx.currentTime), ik._playStart = Tk.ctx.currentTime, "undefined" === typeof Jk.bufferSource.start ? ik._loop ? Jk.bufferSource.noteGrainOn(0, Vk, 86400) : Jk.bufferSource.noteGrainOn(0, Vk, Yk) : ik._loop ? Jk.bufferSource.start(0, Vk, 86400) : Jk.bufferSource.start(0, Vk, Yk), dk !== 1 / 0 && (Ck._endTimers[ik._id] = setTimeout(Ck._ended.bind(Ck, ik), dk)), ek || setTimeout((function() {
                  Ck._emit("play", ik._id), Ck._loadQueue()
                }), 0)
              };
              "running" === Tk.state && "interrupted" !== Tk.ctx.state ? Pk() : (Ck._playLock = !0, Ck.once("resume", Pk), Ck._clearTimer(ik._id))
            } else {
              var xk = function() {
                Jk.currentTime = Vk, Jk.muted = ik._muted || Ck._muted || Tk._muted || Jk.muted, Jk.volume = ik._volume * Tk.volume(), Jk.playbackRate = ik._rate;
                try {
                  var Xk = Jk.play();
                  if (Xk && "undefined" !== typeof Promise && (Xk instanceof Promise || "function" === typeof Xk.then) ? (Ck._playLock = !0, Qk(), Xk.then((function() {
                      Ck._playLock = !1, Jk._unlocked = !0, ek ? Ck._loadQueue() : Ck._emit("play", ik._id)
                    })).catch((function() {
                      Ck._playLock = !1, Ck._emit("playerror", ik._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), ik._ended = !0, ik._paused = !0
                    }))) : ek || (Ck._playLock = !1, Qk(), Ck._emit("play", ik._id)), Jk.playbackRate = ik._rate, Jk.paused) return void Ck._emit("playerror", ik._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== kk || ik._loop ? Ck._endTimers[ik._id] = setTimeout(Ck._ended.bind(Ck, ik), dk) : (Ck._endTimers[ik._id] = function() {
                    Ck._ended(ik), Jk.removeEventListener("ended", Ck._endTimers[ik._id], !1)
                  }, Jk.addEventListener("ended", Ck._endTimers[ik._id], !1))
                } catch (Sk) {
                  Ck._emit("playerror", ik._id, Sk)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Jk.src && (Jk.src = Ck._src, Jk.load());
              var ck = window && window.ejecta || !Jk.readyState && Tk._navigator.isCocoonJS;
              if (Jk.readyState >= 3 || ck) xk();
              else {
                Ck._playLock = !0, Ck._state = "loading";
                var Ak = function() {
                  Ck._state = "loaded", xk(), Jk.removeEventListener(Tk._canPlayEvent, Ak, !1)
                };
                Jk.addEventListener(Tk._canPlayEvent, Ak, !1), Ck._clearTimer(ik._id)
              }
            }
            return ik._id
          }
          Ck._ended(ik)
        },
        pause: function(kk) {
          var ek = this;
          if ("loaded" !== ek._state || ek._playLock) return ek._queue.push({
            event: "pause",
            action: function() {
              ek.pause(kk)
            }
          }), ek;
          for (var Ck = ek._getSoundIds(kk), Xk = 0; Xk < Ck.length; Xk++) {
            ek._clearTimer(Ck[Xk]);
            var Sk = ek._soundById(Ck[Xk]);
            if (Sk && !Sk._paused && (Sk._seek = ek.seek(Ck[Xk]), Sk._rateSeek = 0, Sk._paused = !0, ek._stopFade(Ck[Xk]), Sk._node))
              if (ek._webAudio) {
                if (!Sk._node.bufferSource) continue;
                "undefined" === typeof Sk._node.bufferSource.stop ? Sk._node.bufferSource.noteOff(0) : Sk._node.bufferSource.stop(0), ek._cleanBuffer(Sk._node)
              } else isNaN(Sk._node.duration) && Sk._node.duration !== 1 / 0 || Sk._node.pause();
            arguments[1] || ek._emit("pause", Sk ? Sk._id : null)
          }
          return ek
        },
        stop: function(kk, ek) {
          var Ck = this;
          if ("loaded" !== Ck._state || Ck._playLock) return Ck._queue.push({
            event: "stop",
            action: function() {
              Ck.stop(kk)
            }
          }), Ck;
          for (var Xk = Ck._getSoundIds(kk), Sk = 0; Sk < Xk.length; Sk++) {
            Ck._clearTimer(Xk[Sk]);
            var Tk = Ck._soundById(Xk[Sk]);
            Tk && (Tk._seek = Tk._start || 0, Tk._rateSeek = 0, Tk._paused = !0, Tk._ended = !0, Ck._stopFade(Xk[Sk]), Tk._node && (Ck._webAudio ? Tk._node.bufferSource && ("undefined" === typeof Tk._node.bufferSource.stop ? Tk._node.bufferSource.noteOff(0) : Tk._node.bufferSource.stop(0), Ck._cleanBuffer(Tk._node)) : isNaN(Tk._node.duration) && Tk._node.duration !== 1 / 0 || (Tk._node.currentTime = Tk._start || 0, Tk._node.pause(), Tk._node.duration === 1 / 0 && Ck._clearSound(Tk._node))), ek || Ck._emit("stop", Tk._id))
          }
          return Ck
        },
        mute: function(kk, ek) {
          var Ck = this;
          if ("loaded" !== Ck._state || Ck._playLock) return Ck._queue.push({
            event: "mute",
            action: function() {
              Ck.mute(kk, ek)
            }
          }), Ck;
          if ("undefined" === typeof ek) {
            if ("boolean" !== typeof kk) return Ck._muted;
            Ck._muted = kk
          }
          for (var Xk = Ck._getSoundIds(ek), Sk = 0; Sk < Xk.length; Sk++) {
            var wk = Ck._soundById(Xk[Sk]);
            wk && (wk._muted = kk, wk._interval && Ck._stopFade(wk._id), Ck._webAudio && wk._node ? wk._node.gain.setValueAtTime(kk ? 0 : wk._volume, Tk.ctx.currentTime) : wk._node && (wk._node.muted = !!Tk._muted || kk), Ck._emit("mute", wk._id))
          }
          return Ck
        },
        volume: function() {
          var kk, ek, Ck, Xk = this,
            Sk = arguments;
          if (0 === Sk.length) return Xk._volume;
          if (1 === Sk.length || 2 === Sk.length && "undefined" === typeof Sk[1] ? Xk._getSoundIds().indexOf(Sk[0]) >= 0 ? ek = parseInt(Sk[0], 10) : kk = parseFloat(Sk[0]) : Sk.length >= 2 && (kk = parseFloat(Sk[0]), ek = parseInt(Sk[1], 10)), !("undefined" !== typeof kk && kk >= 0 && kk <= 1)) return (Ck = ek ? Xk._soundById(ek) : Xk._sounds[0]) ? Ck._volume : 0;
          if ("loaded" !== Xk._state || Xk._playLock) return Xk._queue.push({
            event: "volume",
            action: function() {
              Xk.volume.apply(Xk, Sk)
            }
          }), Xk;
          "undefined" === typeof ek && (Xk._volume = kk), ek = Xk._getSoundIds(ek);
          for (var wk = 0; wk < ek.length; wk++)(Ck = Xk._soundById(ek[wk])) && (Ck._volume = kk, Sk[2] || Xk._stopFade(ek[wk]), Xk._webAudio && Ck._node && !Ck._muted ? Ck._node.gain.setValueAtTime(kk, Tk.ctx.currentTime) : Ck._node && !Ck._muted && (Ck._node.volume = kk * Tk.volume()), Xk._emit("volume", Ck._id));
          return Xk
        },
        fade: function(kk, ek, Ck, Xk) {
          var Sk = this;
          if ("loaded" !== Sk._state || Sk._playLock) return Sk._queue.push({
            event: "fade",
            action: function() {
              Sk.fade(kk, ek, Ck, Xk)
            }
          }), Sk;
          kk = Math.min(Math.max(0, parseFloat(kk)), 1), ek = Math.min(Math.max(0, parseFloat(ek)), 1), Ck = parseFloat(Ck), Sk.volume(kk, Xk);
          for (var wk = Sk._getSoundIds(Xk), ik = 0; ik < wk.length; ik++) {
            var Gk = Sk._soundById(wk[ik]);
            if (Gk) {
              if (Xk || Sk._stopFade(wk[ik]), Sk._webAudio && !Gk._muted) {
                var Vk = Tk.ctx.currentTime,
                  Yk = Vk + Ck / 1e3;
                Gk._volume = kk, Gk._node.gain.setValueAtTime(kk, Vk), Gk._node.gain.linearRampToValueAtTime(ek, Yk)
              }
              Sk._startFadeInterval(Gk, kk, ek, Ck, wk[ik], "undefined" === typeof Xk)
            }
          }
          return Sk
        },
        _startFadeInterval: function(kk, ek, Ck, Xk, Sk, Tk) {
          var wk = this,
            ik = ek,
            Gk = Ck - ek,
            Vk = Math.abs(Gk / .01),
            Yk = Math.max(4, Vk > 0 ? Xk / Vk : Xk),
            dk = Date.now();
          kk._fadeTo = Ck, kk._interval = setInterval((function() {
            var Sk = (Date.now() - dk) / Xk;
            dk = Date.now(), ik += Gk * Sk, ik = Math.round(100 * ik) / 100, ik = Gk < 0 ? Math.max(Ck, ik) : Math.min(Ck, ik), wk._webAudio ? kk._volume = ik : wk.volume(ik, kk._id, !0), Tk && (wk._volume = ik), (Ck < ek && ik <= Ck || Ck > ek && ik >= Ck) && (clearInterval(kk._interval), kk._interval = null, kk._fadeTo = null, wk.volume(Ck, kk._id), wk._emit("fade", kk._id))
          }), Yk)
        },
        _stopFade: function(kk) {
          var ek = this,
            Ck = ek._soundById(kk);
          return Ck && Ck._interval && (ek._webAudio && Ck._node.gain.cancelScheduledValues(Tk.ctx.currentTime), clearInterval(Ck._interval), Ck._interval = null, ek.volume(Ck._fadeTo, kk), Ck._fadeTo = null, ek._emit("fade", kk)), ek
        },
        loop: function() {
          var kk, ek, Ck, Xk = this,
            Sk = arguments;
          if (0 === Sk.length) return Xk._loop;
          if (1 === Sk.length) {
            if ("boolean" !== typeof Sk[0]) return !!(Ck = Xk._soundById(parseInt(Sk[0], 10))) && Ck._loop;
            kk = Sk[0], Xk._loop = kk
          } else 2 === Sk.length && (kk = Sk[0], ek = parseInt(Sk[1], 10));
          for (var Tk = Xk._getSoundIds(ek), wk = 0; wk < Tk.length; wk++)(Ck = Xk._soundById(Tk[wk])) && (Ck._loop = kk, Xk._webAudio && Ck._node && Ck._node.bufferSource && (Ck._node.bufferSource.loop = kk, kk && (Ck._node.bufferSource.loopStart = Ck._start || 0, Ck._node.bufferSource.loopEnd = Ck._stop, Xk.playing(Tk[wk]) && (Xk.pause(Tk[wk], !0), Xk.play(Tk[wk], !0)))));
          return Xk
        },
        rate: function() {
          var kk, ek, Ck, Xk = this,
            Sk = arguments;
          if (0 === Sk.length) ek = Xk._sounds[0]._id;
          else if (1 === Sk.length) {
            Xk._getSoundIds().indexOf(Sk[0]) >= 0 ? ek = parseInt(Sk[0], 10) : kk = parseFloat(Sk[0])
          } else 2 === Sk.length && (kk = parseFloat(Sk[0]), ek = parseInt(Sk[1], 10));
          if ("number" !== typeof kk) return (Ck = Xk._soundById(ek)) ? Ck._rate : Xk._rate;
          if ("loaded" !== Xk._state || Xk._playLock) return Xk._queue.push({
            event: "rate",
            action: function() {
              Xk.rate.apply(Xk, Sk)
            }
          }), Xk;
          "undefined" === typeof ek && (Xk._rate = kk), ek = Xk._getSoundIds(ek);
          for (var wk = 0; wk < ek.length; wk++)
            if (Ck = Xk._soundById(ek[wk])) {
              Xk.playing(ek[wk]) && (Ck._rateSeek = Xk.seek(ek[wk]), Ck._playStart = Xk._webAudio ? Tk.ctx.currentTime : Ck._playStart), Ck._rate = kk, Xk._webAudio && Ck._node && Ck._node.bufferSource ? Ck._node.bufferSource.playbackRate.setValueAtTime(kk, Tk.ctx.currentTime) : Ck._node && (Ck._node.playbackRate = kk);
              var ik = Xk.seek(ek[wk]),
                Gk = 1e3 * ((Xk._sprite[Ck._sprite][0] + Xk._sprite[Ck._sprite][1]) / 1e3 - ik) / Math.abs(Ck._rate);
              !Xk._endTimers[ek[wk]] && Ck._paused || (Xk._clearTimer(ek[wk]), Xk._endTimers[ek[wk]] = setTimeout(Xk._ended.bind(Xk, Ck), Gk)), Xk._emit("rate", Ck._id)
            } return Xk
        },
        seek: function() {
          var kk, ek, Ck = this,
            Xk = arguments;
          if (0 === Xk.length) Ck._sounds.length && (ek = Ck._sounds[0]._id);
          else if (1 === Xk.length) {
            Ck._getSoundIds().indexOf(Xk[0]) >= 0 ? ek = parseInt(Xk[0], 10) : Ck._sounds.length && (ek = Ck._sounds[0]._id, kk = parseFloat(Xk[0]))
          } else 2 === Xk.length && (kk = parseFloat(Xk[0]), ek = parseInt(Xk[1], 10));
          if ("undefined" === typeof ek) return 0;
          if ("number" === typeof kk && ("loaded" !== Ck._state || Ck._playLock)) return Ck._queue.push({
            event: "seek",
            action: function() {
              Ck.seek.apply(Ck, Xk)
            }
          }), Ck;
          var Sk = Ck._soundById(ek);
          if (Sk) {
            if (!("number" === typeof kk && kk >= 0)) {
              if (Ck._webAudio) {
                var wk = Ck.playing(ek) ? Tk.ctx.currentTime - Sk._playStart : 0,
                  ik = Sk._rateSeek ? Sk._rateSeek - Sk._seek : 0;
                return Sk._seek + (ik + wk * Math.abs(Sk._rate))
              }
              return Sk._node.currentTime
            }
            var Gk = Ck.playing(ek);
            Gk && Ck.pause(ek, !0), Sk._seek = kk, Sk._ended = !1, Ck._clearTimer(ek), Ck._webAudio || !Sk._node || isNaN(Sk._node.duration) || (Sk._node.currentTime = kk);
            var Vk = function() {
              Gk && Ck.play(ek, !0), Ck._emit("seek", ek)
            };
            if (Gk && !Ck._webAudio) {
              var Yk = function() {
                Ck._playLock ? setTimeout(Yk, 0) : Vk()
              };
              setTimeout(Yk, 0)
            } else Vk()
          }
          return Ck
        },
        playing: function(kk) {
          var ek = this;
          if ("number" === typeof kk) {
            var Ck = ek._soundById(kk);
            return !!Ck && !Ck._paused
          }
          for (var Xk = 0; Xk < ek._sounds.length; Xk++)
            if (!ek._sounds[Xk]._paused) return !0;
          return !1
        },
        duration: function(kk) {
          var ek = this,
            Ck = ek._duration,
            Xk = ek._soundById(kk);
          return Xk && (Ck = ek._sprite[Xk._sprite][1] / 1e3), Ck
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var kk = this, ek = kk._sounds, Ck = 0; Ck < ek.length; Ck++) ek[Ck]._paused || kk.stop(ek[Ck]._id), kk._webAudio || (kk._clearSound(ek[Ck]._node), ek[Ck]._node.removeEventListener("error", ek[Ck]._errorFn, !1), ek[Ck]._node.removeEventListener(Tk._canPlayEvent, ek[Ck]._loadFn, !1), ek[Ck]._node.removeEventListener("ended", ek[Ck]._endFn, !1), Tk._releaseHtml5Audio(ek[Ck]._node)), delete ek[Ck]._node, kk._clearTimer(ek[Ck]._id);
          var Xk = Tk._howls.indexOf(kk);
          Xk >= 0 && Tk._howls.splice(Xk, 1);
          var Sk = !0;
          for (Ck = 0; Ck < Tk._howls.length; Ck++)
            if (Tk._howls[Ck]._src === kk._src || kk._src.indexOf(Tk._howls[Ck]._src) >= 0) {
              Sk = !1;
              break
            } return Gk && Sk && delete Gk[kk._src], Tk.noAudio = !1, kk._state = "unloaded", kk._sounds = [], kk = null, null
        },
        on: function(kk, ek, Ck, Xk) {
          var Sk = this["_on" + kk];
          return "function" === typeof ek && Sk.push(Xk ? {
            id: Ck,
            fn: ek,
            once: Xk
          } : {
            id: Ck,
            fn: ek
          }), this
        },
        off: function(kk, ek, Ck) {
          var Xk = this,
            Sk = Xk["_on" + kk],
            Tk = 0;
          if ("number" === typeof ek && (Ck = ek, ek = null), ek || Ck)
            for (Tk = 0; Tk < Sk.length; Tk++) {
              var wk = Ck === Sk[Tk].id;
              if (ek === Sk[Tk].fn && wk || !ek && wk) {
                Sk.splice(Tk, 1);
                break
              }
            } else if (kk) Xk["_on" + kk] = [];
            else {
              var ik = Object.keys(Xk);
              for (Tk = 0; Tk < ik.length; Tk++) 0 === ik[Tk].indexOf("_on") && Array.isArray(Xk[ik[Tk]]) && (Xk[ik[Tk]] = [])
            } return Xk
        },
        once: function(kk, ek, Ck) {
          return this.on(kk, ek, Ck, 1), this
        },
        _emit: function(kk, ek, Ck) {
          for (var Xk = this, Sk = Xk["_on" + kk], Tk = Sk.length - 1; Tk >= 0; Tk--) Sk[Tk].id && Sk[Tk].id !== ek && "load" !== kk || (setTimeout(function(kk) {
            kk.call(this, ek, Ck)
          }.bind(Xk, Sk[Tk].fn), 0), Sk[Tk].once && Xk.off(kk, Sk[Tk].fn, Sk[Tk].id));
          return Xk._loadQueue(kk), Xk
        },
        _loadQueue: function(kk) {
          var ek = this;
          if (ek._queue.length > 0) {
            var Ck = ek._queue[0];
            Ck.event === kk && (ek._queue.shift(), ek._loadQueue()), kk || Ck.action()
          }
          return ek
        },
        _ended: function(kk) {
          var ek = this,
            Ck = kk._sprite;
          if (!ek._webAudio && kk._node && !kk._node.paused && !kk._node.ended && kk._node.currentTime < kk._stop) return setTimeout(ek._ended.bind(ek, kk), 100), ek;
          var Xk = !(!kk._loop && !ek._sprite[Ck][2]);
          if (ek._emit("end", kk._id), !ek._webAudio && Xk && ek.stop(kk._id, !0).play(kk._id), ek._webAudio && Xk) {
            ek._emit("play", kk._id), kk._seek = kk._start || 0, kk._rateSeek = 0, kk._playStart = Tk.ctx.currentTime;
            var Sk = 1e3 * (kk._stop - kk._start) / Math.abs(kk._rate);
            ek._endTimers[kk._id] = setTimeout(ek._ended.bind(ek, kk), Sk)
          }
          return ek._webAudio && !Xk && (kk._paused = !0, kk._ended = !0, kk._seek = kk._start || 0, kk._rateSeek = 0, ek._clearTimer(kk._id), ek._cleanBuffer(kk._node), Tk._autoSuspend()), ek._webAudio || Xk || ek.stop(kk._id, !0), ek
        },
        _clearTimer: function(kk) {
          var ek = this;
          if (ek._endTimers[kk]) {
            if ("function" !== typeof ek._endTimers[kk]) clearTimeout(ek._endTimers[kk]);
            else {
              var Ck = ek._soundById(kk);
              Ck && Ck._node && Ck._node.removeEventListener("ended", ek._endTimers[kk], !1)
            }
            delete ek._endTimers[kk]
          }
          return ek
        },
        _soundById: function(kk) {
          for (var ek = this, Ck = 0; Ck < ek._sounds.length; Ck++)
            if (kk === ek._sounds[Ck]._id) return ek._sounds[Ck];
          return null
        },
        _inactiveSound: function() {
          var kk = this;
          kk._drain();
          for (var ek = 0; ek < kk._sounds.length; ek++)
            if (kk._sounds[ek]._ended) return kk._sounds[ek].reset();
          return new ik(kk)
        },
        _drain: function() {
          var kk = this,
            ek = kk._pool,
            Ck = 0,
            Xk = 0;
          if (!(kk._sounds.length < ek)) {
            for (Xk = 0; Xk < kk._sounds.length; Xk++) kk._sounds[Xk]._ended && Ck++;
            for (Xk = kk._sounds.length - 1; Xk >= 0; Xk--) {
              if (Ck <= ek) return;
              kk._sounds[Xk]._ended && (kk._webAudio && kk._sounds[Xk]._node && kk._sounds[Xk]._node.disconnect(0), kk._sounds.splice(Xk, 1), Ck--)
            }
          }
        },
        _getSoundIds: function(kk) {
          if ("undefined" === typeof kk) {
            for (var ek = [], Ck = 0; Ck < this._sounds.length; Ck++) ek.push(this._sounds[Ck]._id);
            return ek
          }
          return [kk]
        },
        _refreshBuffer: function(kk) {
          return kk._node.bufferSource = Tk.ctx.createBufferSource(), kk._node.bufferSource.buffer = Gk[this._src], kk._panner ? kk._node.bufferSource.connect(kk._panner) : kk._node.bufferSource.connect(kk._node), kk._node.bufferSource.loop = kk._loop, kk._loop && (kk._node.bufferSource.loopStart = kk._start || 0, kk._node.bufferSource.loopEnd = kk._stop || 0), kk._node.bufferSource.playbackRate.setValueAtTime(kk._rate, Tk.ctx.currentTime), this
        },
        _cleanBuffer: function(kk) {
          var ek = Tk._navigator && Tk._navigator.vendor.indexOf("Apple") >= 0;
          if (Tk._scratchBuffer && kk.bufferSource && (kk.bufferSource.onended = null, kk.bufferSource.disconnect(0), ek)) try {
            kk.bufferSource.buffer = Tk._scratchBuffer
          } catch (Ck) {}
          return kk.bufferSource = null, this
        },
        _clearSound: function(kk) {
          /MSIE |Trident\//.test(Tk._navigator && Tk._navigator.userAgent) || (kk.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var ik = function(kk) {
        this._parent = kk, this.init()
      };
      ik.prototype = {
        init: function() {
          var kk = this,
            ek = kk._parent;
          return kk._muted = ek._muted, kk._loop = ek._loop, kk._volume = ek._volume, kk._rate = ek._rate, kk._seek = 0, kk._paused = !0, kk._ended = !0, kk._sprite = "__default", kk._id = ++Tk._counter, ek._sounds.push(kk), kk.create(), kk
        },
        create: function() {
          var kk = this,
            ek = kk._parent,
            Ck = Tk._muted || kk._muted || kk._parent._muted ? 0 : kk._volume;
          return ek._webAudio ? (kk._node = "undefined" === typeof Tk.ctx.createGain ? Tk.ctx.createGainNode() : Tk.ctx.createGain(), kk._node.gain.setValueAtTime(Ck, Tk.ctx.currentTime), kk._node.paused = !0, kk._node.connect(Tk.masterGain)) : Tk.noAudio || (kk._node = Tk._obtainHtml5Audio(), kk._errorFn = kk._errorListener.bind(kk), kk._node.addEventListener("error", kk._errorFn, !1), kk._loadFn = kk._loadListener.bind(kk), kk._node.addEventListener(Tk._canPlayEvent, kk._loadFn, !1), kk._endFn = kk._endListener.bind(kk), kk._node.addEventListener("ended", kk._endFn, !1), kk._node.src = ek._src, kk._node.preload = !0 === ek._preload ? "auto" : ek._preload, kk._node.volume = Ck * Tk.volume(), kk._node.load()), kk
        },
        reset: function() {
          var kk = this,
            ek = kk._parent;
          return kk._muted = ek._muted, kk._loop = ek._loop, kk._volume = ek._volume, kk._rate = ek._rate, kk._seek = 0, kk._rateSeek = 0, kk._paused = !0, kk._ended = !0, kk._sprite = "__default", kk._id = ++Tk._counter, kk
        },
        _errorListener: function() {
          var kk = this;
          kk._parent._emit("loaderror", kk._id, kk._node.error ? kk._node.error.code : 0), kk._node.removeEventListener("error", kk._errorFn, !1)
        },
        _loadListener: function() {
          var kk = this,
            ek = kk._parent;
          ek._duration = Math.ceil(10 * kk._node.duration) / 10, 0 === Object.keys(ek._sprite).length && (ek._sprite = {
            __default: [0, 1e3 * ek._duration]
          }), "loaded" !== ek._state && (ek._state = "loaded", ek._emit("load"), ek._loadQueue()), kk._node.removeEventListener(Tk._canPlayEvent, kk._loadFn, !1)
        },
        _endListener: function() {
          var kk = this,
            ek = kk._parent;
          ek._duration === 1 / 0 && (ek._duration = Math.ceil(10 * kk._node.duration) / 10, ek._sprite.__default[1] === 1 / 0 && (ek._sprite.__default[1] = 1e3 * ek._duration), ek._ended(kk)), kk._node.removeEventListener("ended", kk._endFn, !1)
        }
      };
      var Gk = {},
        Vk = function(kk) {
          var ek = kk._src;
          if (Gk[ek]) return kk._duration = Gk[ek].duration, void uk(kk);
          if (/^data:[^;]+;base64,/.test(ek)) {
            for (var Ck = atob(ek.split(",")[1]), Xk = new Uint8Array(Ck.length), Sk = 0; Sk < Ck.length; ++Sk) Xk[Sk] = Ck.charCodeAt(Sk);
            dk(Xk.buffer, kk)
          } else {
            var Tk = new XMLHttpRequest;
            Tk.open(kk._xhr.method, ek, !0), Tk.withCredentials = kk._xhr.withCredentials, Tk.responseType = "arraybuffer", kk._xhr.headers && Object.keys(kk._xhr.headers).forEach((function(ek) {
              Tk.setRequestHeader(ek, kk._xhr.headers[ek])
            })), Tk.onload = function() {
              var ek = (Tk.status + "")[0];
              "0" === ek || "2" === ek || "3" === ek ? dk(Tk.response, kk) : kk._emit("loaderror", null, "Failed loading audio file with status: " + Tk.status + ".")
            }, Tk.onerror = function() {
              kk._webAudio && (kk._html5 = !0, kk._webAudio = !1, kk._sounds = [], delete Gk[ek], kk.load())
            }, Yk(Tk)
          }
        },
        Yk = function(kk) {
          try {
            kk.send()
          } catch (ek) {
            kk.onerror()
          }
        },
        dk = function(kk, ek) {
          var Ck = function() {
              ek._emit("loaderror", null, "Decoding audio data failed.")
            },
            Xk = function(kk) {
              kk && ek._sounds.length > 0 ? (Gk[ek._src] = kk, uk(ek, kk)) : Ck()
            };
          "undefined" !== typeof Promise && 1 === Tk.ctx.decodeAudioData.length ? Tk.ctx.decodeAudioData(kk).then(Xk).catch(Ck) : Tk.ctx.decodeAudioData(kk, Xk, Ck)
        },
        uk = function(kk, ek) {
          ek && !kk._duration && (kk._duration = ek.duration), 0 === Object.keys(kk._sprite).length && (kk._sprite = {
            __default: [0, 1e3 * kk._duration]
          }), "loaded" !== kk._state && (kk._state = "loaded", kk._emit("load"), kk._loadQueue())
        },
        Kk = function() {
          if (Tk.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Tk.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Tk.ctx = new webkitAudioContext : Tk.usingWebAudio = !1
            } catch (Sk) {
              Tk.usingWebAudio = !1
            }
            Tk.ctx || (Tk.usingWebAudio = !1);
            var kk = /iP(hone|od|ad)/.test(Tk._navigator && Tk._navigator.platform),
              ek = Tk._navigator && Tk._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Ck = ek ? parseInt(ek[1], 10) : null;
            if (kk && Ck && Ck < 9) {
              var Xk = /safari/.test(Tk._navigator && Tk._navigator.userAgent.toLowerCase());
              Tk._navigator && !Xk && (Tk.usingWebAudio = !1)
            }
            Tk.usingWebAudio && (Tk.masterGain = "undefined" === typeof Tk.ctx.createGain ? Tk.ctx.createGainNode() : Tk.ctx.createGain(), Tk.masterGain.gain.setValueAtTime(Tk._muted ? 0 : Tk._volume, Tk.ctx.currentTime), Tk.masterGain.connect(Tk.ctx.destination)), Tk._setup()
          }
        };
      void 0 === (Xk = function() {
        return {
          Howler: Tk,
          Howl: wk
        }
      }.apply(ek, [])) || (kk.exports = Xk), ek.Howler = Tk, ek.Howl = wk, "undefined" !== typeof Ck.g ? (Ck.g.HowlerGlobal = Sk, Ck.g.Howler = Tk, Ck.g.Howl = wk, Ck.g.Sound = ik) : "undefined" !== typeof window && (window.HowlerGlobal = Sk, window.Howler = Tk, window.Howl = wk, window.Sound = ik)
    }(),
    function() {
      var kk;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(kk) {
        var ek = this;
        if (!ek.ctx || !ek.ctx.listener) return ek;
        for (var Ck = ek._howls.length - 1; Ck >= 0; Ck--) ek._howls[Ck].stereo(kk);
        return ek
      }, HowlerGlobal.prototype.pos = function(kk, ek, Ck) {
        var Xk = this;
        return Xk.ctx && Xk.ctx.listener ? (ek = "number" !== typeof ek ? Xk._pos[1] : ek, Ck = "number" !== typeof Ck ? Xk._pos[2] : Ck, "number" !== typeof kk ? Xk._pos : (Xk._pos = [kk, ek, Ck], "undefined" !== typeof Xk.ctx.listener.positionX ? (Xk.ctx.listener.positionX.setTargetAtTime(Xk._pos[0], Howler.ctx.currentTime, .1), Xk.ctx.listener.positionY.setTargetAtTime(Xk._pos[1], Howler.ctx.currentTime, .1), Xk.ctx.listener.positionZ.setTargetAtTime(Xk._pos[2], Howler.ctx.currentTime, .1)) : Xk.ctx.listener.setPosition(Xk._pos[0], Xk._pos[1], Xk._pos[2]), Xk)) : Xk
      }, HowlerGlobal.prototype.orientation = function(kk, ek, Ck, Xk, Sk, Tk) {
        var wk = this;
        if (!wk.ctx || !wk.ctx.listener) return wk;
        var ik = wk._orientation;
        return ek = "number" !== typeof ek ? ik[1] : ek, Ck = "number" !== typeof Ck ? ik[2] : Ck, Xk = "number" !== typeof Xk ? ik[3] : Xk, Sk = "number" !== typeof Sk ? ik[4] : Sk, Tk = "number" !== typeof Tk ? ik[5] : Tk, "number" !== typeof kk ? ik : (wk._orientation = [kk, ek, Ck, Xk, Sk, Tk], "undefined" !== typeof wk.ctx.listener.forwardX ? (wk.ctx.listener.forwardX.setTargetAtTime(kk, Howler.ctx.currentTime, .1), wk.ctx.listener.forwardY.setTargetAtTime(ek, Howler.ctx.currentTime, .1), wk.ctx.listener.forwardZ.setTargetAtTime(Ck, Howler.ctx.currentTime, .1), wk.ctx.listener.upX.setTargetAtTime(Xk, Howler.ctx.currentTime, .1), wk.ctx.listener.upY.setTargetAtTime(Sk, Howler.ctx.currentTime, .1), wk.ctx.listener.upZ.setTargetAtTime(Tk, Howler.ctx.currentTime, .1)) : wk.ctx.listener.setOrientation(kk, ek, Ck, Xk, Sk, Tk), wk)
      }, Howl.prototype.init = (kk = Howl.prototype.init, function(ek) {
        var Ck = this;
        return Ck._orientation = ek.orientation || [1, 0, 0], Ck._stereo = ek.stereo || null, Ck._pos = ek.pos || null, Ck._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof ek.coneInnerAngle ? ek.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof ek.coneOuterAngle ? ek.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof ek.coneOuterGain ? ek.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof ek.distanceModel ? ek.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof ek.maxDistance ? ek.maxDistance : 1e4,
          panningModel: "undefined" !== typeof ek.panningModel ? ek.panningModel : "HRTF",
          refDistance: "undefined" !== typeof ek.refDistance ? ek.refDistance : 1,
          rolloffFactor: "undefined" !== typeof ek.rolloffFactor ? ek.rolloffFactor : 1
        }, Ck._onstereo = ek.onstereo ? [{
          fn: ek.onstereo
        }] : [], Ck._onpos = ek.onpos ? [{
          fn: ek.onpos
        }] : [], Ck._onorientation = ek.onorientation ? [{
          fn: ek.onorientation
        }] : [], kk.call(this, ek)
      }), Howl.prototype.stereo = function(kk, Ck) {
        var Xk = this;
        if (!Xk._webAudio) return Xk;
        if ("loaded" !== Xk._state) return Xk._queue.push({
          event: "stereo",
          action: function() {
            Xk.stereo(kk, Ck)
          }
        }), Xk;
        var Sk = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Ck) {
          if ("number" !== typeof kk) return Xk._stereo;
          Xk._stereo = kk, Xk._pos = [kk, 0, 0]
        }
        for (var Tk = Xk._getSoundIds(Ck), wk = 0; wk < Tk.length; wk++) {
          var ik = Xk._soundById(Tk[wk]);
          if (ik) {
            if ("number" !== typeof kk) return ik._stereo;
            ik._stereo = kk, ik._pos = [kk, 0, 0], ik._node && (ik._pannerAttr.panningModel = "equalpower", ik._panner && ik._panner.pan || ek(ik, Sk), "spatial" === Sk ? "undefined" !== typeof ik._panner.positionX ? (ik._panner.positionX.setValueAtTime(kk, Howler.ctx.currentTime), ik._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), ik._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : ik._panner.setPosition(kk, 0, 0) : ik._panner.pan.setValueAtTime(kk, Howler.ctx.currentTime)), Xk._emit("stereo", ik._id)
          }
        }
        return Xk
      }, Howl.prototype.pos = function(kk, Ck, Xk, Sk) {
        var Tk = this;
        if (!Tk._webAudio) return Tk;
        if ("loaded" !== Tk._state) return Tk._queue.push({
          event: "pos",
          action: function() {
            Tk.pos(kk, Ck, Xk, Sk)
          }
        }), Tk;
        if (Ck = "number" !== typeof Ck ? 0 : Ck, Xk = "number" !== typeof Xk ? -.5 : Xk, "undefined" === typeof Sk) {
          if ("number" !== typeof kk) return Tk._pos;
          Tk._pos = [kk, Ck, Xk]
        }
        for (var wk = Tk._getSoundIds(Sk), ik = 0; ik < wk.length; ik++) {
          var Gk = Tk._soundById(wk[ik]);
          if (Gk) {
            if ("number" !== typeof kk) return Gk._pos;
            Gk._pos = [kk, Ck, Xk], Gk._node && (Gk._panner && !Gk._panner.pan || ek(Gk, "spatial"), "undefined" !== typeof Gk._panner.positionX ? (Gk._panner.positionX.setValueAtTime(kk, Howler.ctx.currentTime), Gk._panner.positionY.setValueAtTime(Ck, Howler.ctx.currentTime), Gk._panner.positionZ.setValueAtTime(Xk, Howler.ctx.currentTime)) : Gk._panner.setPosition(kk, Ck, Xk)), Tk._emit("pos", Gk._id)
          }
        }
        return Tk
      }, Howl.prototype.orientation = function(kk, Ck, Xk, Sk) {
        var Tk = this;
        if (!Tk._webAudio) return Tk;
        if ("loaded" !== Tk._state) return Tk._queue.push({
          event: "orientation",
          action: function() {
            Tk.orientation(kk, Ck, Xk, Sk)
          }
        }), Tk;
        if (Ck = "number" !== typeof Ck ? Tk._orientation[1] : Ck, Xk = "number" !== typeof Xk ? Tk._orientation[2] : Xk, "undefined" === typeof Sk) {
          if ("number" !== typeof kk) return Tk._orientation;
          Tk._orientation = [kk, Ck, Xk]
        }
        for (var wk = Tk._getSoundIds(Sk), ik = 0; ik < wk.length; ik++) {
          var Gk = Tk._soundById(wk[ik]);
          if (Gk) {
            if ("number" !== typeof kk) return Gk._orientation;
            Gk._orientation = [kk, Ck, Xk], Gk._node && (Gk._panner || (Gk._pos || (Gk._pos = Tk._pos || [0, 0, -.5]), ek(Gk, "spatial")), "undefined" !== typeof Gk._panner.orientationX ? (Gk._panner.orientationX.setValueAtTime(kk, Howler.ctx.currentTime), Gk._panner.orientationY.setValueAtTime(Ck, Howler.ctx.currentTime), Gk._panner.orientationZ.setValueAtTime(Xk, Howler.ctx.currentTime)) : Gk._panner.setOrientation(kk, Ck, Xk)), Tk._emit("orientation", Gk._id)
          }
        }
        return Tk
      }, Howl.prototype.pannerAttr = function() {
        var kk, Ck, Xk, Sk = this,
          Tk = arguments;
        if (!Sk._webAudio) return Sk;
        if (0 === Tk.length) return Sk._pannerAttr;
        if (1 === Tk.length) {
          if ("object" !== typeof Tk[0]) return (Xk = Sk._soundById(parseInt(Tk[0], 10))) ? Xk._pannerAttr : Sk._pannerAttr;
          kk = Tk[0], "undefined" === typeof Ck && (kk.pannerAttr || (kk.pannerAttr = {
            coneInnerAngle: kk.coneInnerAngle,
            coneOuterAngle: kk.coneOuterAngle,
            coneOuterGain: kk.coneOuterGain,
            distanceModel: kk.distanceModel,
            maxDistance: kk.maxDistance,
            refDistance: kk.refDistance,
            rolloffFactor: kk.rolloffFactor,
            panningModel: kk.panningModel
          }), Sk._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof kk.pannerAttr.coneInnerAngle ? kk.pannerAttr.coneInnerAngle : Sk._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof kk.pannerAttr.coneOuterAngle ? kk.pannerAttr.coneOuterAngle : Sk._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof kk.pannerAttr.coneOuterGain ? kk.pannerAttr.coneOuterGain : Sk._coneOuterGain,
            distanceModel: "undefined" !== typeof kk.pannerAttr.distanceModel ? kk.pannerAttr.distanceModel : Sk._distanceModel,
            maxDistance: "undefined" !== typeof kk.pannerAttr.maxDistance ? kk.pannerAttr.maxDistance : Sk._maxDistance,
            refDistance: "undefined" !== typeof kk.pannerAttr.refDistance ? kk.pannerAttr.refDistance : Sk._refDistance,
            rolloffFactor: "undefined" !== typeof kk.pannerAttr.rolloffFactor ? kk.pannerAttr.rolloffFactor : Sk._rolloffFactor,
            panningModel: "undefined" !== typeof kk.pannerAttr.panningModel ? kk.pannerAttr.panningModel : Sk._panningModel
          })
        } else 2 === Tk.length && (kk = Tk[0], Ck = parseInt(Tk[1], 10));
        for (var wk = Sk._getSoundIds(Ck), ik = 0; ik < wk.length; ik++)
          if (Xk = Sk._soundById(wk[ik])) {
            var Gk = Xk._pannerAttr;
            Gk = {
              coneInnerAngle: "undefined" !== typeof kk.coneInnerAngle ? kk.coneInnerAngle : Gk.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof kk.coneOuterAngle ? kk.coneOuterAngle : Gk.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof kk.coneOuterGain ? kk.coneOuterGain : Gk.coneOuterGain,
              distanceModel: "undefined" !== typeof kk.distanceModel ? kk.distanceModel : Gk.distanceModel,
              maxDistance: "undefined" !== typeof kk.maxDistance ? kk.maxDistance : Gk.maxDistance,
              refDistance: "undefined" !== typeof kk.refDistance ? kk.refDistance : Gk.refDistance,
              rolloffFactor: "undefined" !== typeof kk.rolloffFactor ? kk.rolloffFactor : Gk.rolloffFactor,
              panningModel: "undefined" !== typeof kk.panningModel ? kk.panningModel : Gk.panningModel
            };
            var Vk = Xk._panner;
            Vk ? (Vk.coneInnerAngle = Gk.coneInnerAngle, Vk.coneOuterAngle = Gk.coneOuterAngle, Vk.coneOuterGain = Gk.coneOuterGain, Vk.distanceModel = Gk.distanceModel, Vk.maxDistance = Gk.maxDistance, Vk.refDistance = Gk.refDistance, Vk.rolloffFactor = Gk.rolloffFactor, Vk.panningModel = Gk.panningModel) : (Xk._pos || (Xk._pos = Sk._pos || [0, 0, -.5]), ek(Xk, "spatial"))
          } return Sk
      }, Sound.prototype.init = function(kk) {
        return function() {
          var ek = this,
            Ck = ek._parent;
          ek._orientation = Ck._orientation, ek._stereo = Ck._stereo, ek._pos = Ck._pos, ek._pannerAttr = Ck._pannerAttr, kk.call(this), ek._stereo ? Ck.stereo(ek._stereo) : ek._pos && Ck.pos(ek._pos[0], ek._pos[1], ek._pos[2], ek._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(kk) {
        return function() {
          var ek = this,
            Ck = ek._parent;
          return ek._orientation = Ck._orientation, ek._stereo = Ck._stereo, ek._pos = Ck._pos, ek._pannerAttr = Ck._pannerAttr, ek._stereo ? Ck.stereo(ek._stereo) : ek._pos ? Ck.pos(ek._pos[0], ek._pos[1], ek._pos[2], ek._id) : ek._panner && (ek._panner.disconnect(0), ek._panner = void 0, Ck._refreshBuffer(ek)), kk.call(this)
        }
      }(Sound.prototype.reset);
      var ek = function(kk, ek) {
        "spatial" === (ek = ek || "spatial") ? (kk._panner = Howler.ctx.createPanner(), kk._panner.coneInnerAngle = kk._pannerAttr.coneInnerAngle, kk._panner.coneOuterAngle = kk._pannerAttr.coneOuterAngle, kk._panner.coneOuterGain = kk._pannerAttr.coneOuterGain, kk._panner.distanceModel = kk._pannerAttr.distanceModel, kk._panner.maxDistance = kk._pannerAttr.maxDistance, kk._panner.refDistance = kk._pannerAttr.refDistance, kk._panner.rolloffFactor = kk._pannerAttr.rolloffFactor, kk._panner.panningModel = kk._pannerAttr.panningModel, "undefined" !== typeof kk._panner.positionX ? (kk._panner.positionX.setValueAtTime(kk._pos[0], Howler.ctx.currentTime), kk._panner.positionY.setValueAtTime(kk._pos[1], Howler.ctx.currentTime), kk._panner.positionZ.setValueAtTime(kk._pos[2], Howler.ctx.currentTime)) : kk._panner.setPosition(kk._pos[0], kk._pos[1], kk._pos[2]), "undefined" !== typeof kk._panner.orientationX ? (kk._panner.orientationX.setValueAtTime(kk._orientation[0], Howler.ctx.currentTime), kk._panner.orientationY.setValueAtTime(kk._orientation[1], Howler.ctx.currentTime), kk._panner.orientationZ.setValueAtTime(kk._orientation[2], Howler.ctx.currentTime)) : kk._panner.setOrientation(kk._orientation[0], kk._orientation[1], kk._orientation[2])) : (kk._panner = Howler.ctx.createStereoPanner(), kk._panner.pan.setValueAtTime(kk._stereo, Howler.ctx.currentTime)), kk._panner.connect(kk._node), kk._paused || kk._parent.pause(kk._id, !0).play(kk._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);