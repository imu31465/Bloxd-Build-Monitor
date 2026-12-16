/*! For license information please see awn0ps.137.a7520bbe.chunk.js.LICENSE.txt */
export const id = 137;
export const ids = [137];
export const modules = {
  7863: (ww, Pw, Uw) => {
    var Fw;
    ! function() {
      var Dw = function() {
        this.init()
      };
      Dw.prototype = {
        init: function() {
          var ww = this || uw;
          return ww._counter = 1e3, ww._html5AudioPool = [], ww.html5PoolSize = 10, ww._codecs = {}, ww._howls = [], ww._muted = !1, ww._volume = 1, ww._canPlayEvent = "canplaythrough", ww._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ww.masterGain = null, ww.noAudio = !1, ww.usingWebAudio = !0, ww.autoSuspend = !0, ww.ctx = null, ww.autoUnlock = !0, ww._setup(), ww
        },
        volume: function(ww) {
          var Pw = this || uw;
          if (ww = parseFloat(ww), Pw.ctx || Qw(), "undefined" !== typeof ww && ww >= 0 && ww <= 1) {
            if (Pw._volume = ww, Pw._muted) return Pw;
            Pw.usingWebAudio && Pw.masterGain.gain.setValueAtTime(ww, uw.ctx.currentTime);
            for (var Uw = 0; Uw < Pw._howls.length; Uw++)
              if (!Pw._howls[Uw]._webAudio)
                for (var Fw = Pw._howls[Uw]._getSoundIds(), Dw = 0; Dw < Fw.length; Dw++) {
                  var jw = Pw._howls[Uw]._soundById(Fw[Dw]);
                  jw && jw._node && (jw._node.volume = jw._volume * ww)
                }
            return Pw
          }
          return Pw._volume
        },
        mute: function(ww) {
          var Pw = this || uw;
          Pw.ctx || Qw(), Pw._muted = ww, Pw.usingWebAudio && Pw.masterGain.gain.setValueAtTime(ww ? 0 : Pw._volume, uw.ctx.currentTime);
          for (var Uw = 0; Uw < Pw._howls.length; Uw++)
            if (!Pw._howls[Uw]._webAudio)
              for (var Fw = Pw._howls[Uw]._getSoundIds(), Dw = 0; Dw < Fw.length; Dw++) {
                var jw = Pw._howls[Uw]._soundById(Fw[Dw]);
                jw && jw._node && (jw._node.muted = !!ww || jw._muted)
              }
          return Pw
        },
        stop: function() {
          for (var ww = this || uw, Pw = 0; Pw < ww._howls.length; Pw++) ww._howls[Pw].stop();
          return ww
        },
        unload: function() {
          for (var ww = this || uw, Pw = ww._howls.length - 1; Pw >= 0; Pw--) ww._howls[Pw].unload();
          return ww.usingWebAudio && ww.ctx && "undefined" !== typeof ww.ctx.close && (ww.ctx.close(), ww.ctx = null, Qw()), ww
        },
        codecs: function(ww) {
          return (this || uw)._codecs[ww.replace(/^x-/, "")]
        },
        _setup: function() {
          var ww = this || uw;
          if (ww.state = ww.ctx && ww.ctx.state || "suspended", ww._autoSuspend(), !ww.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ww._canPlayEvent = "canplay")
            } catch (Pw) {
              ww.noAudio = !0
            } else ww.noAudio = !0;
          try {
            (new Audio).muted && (ww.noAudio = !0)
          } catch (Pw) {}
          return ww.noAudio || ww._setupCodecs(), ww
        },
        _setupCodecs: function() {
          var ww = this || uw,
            Pw = null;
          try {
            Pw = "undefined" !== typeof Audio ? new Audio : null
          } catch (Kw) {
            return ww
          }
          if (!Pw || "function" !== typeof Pw.canPlayType) return ww;
          var Uw = Pw.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            Fw = ww._navigator ? ww._navigator.userAgent : "",
            Dw = Fw.match(/OPR\/([0-6].)/g),
            jw = Dw && parseInt(Dw[0].split("/")[1], 10) < 33,
            pw = -1 !== Fw.indexOf("Safari") && -1 === Fw.indexOf("Chrome"),
            ow = Fw.match(/Version\/(.*?) /),
            Lw = pw && ow && parseInt(ow[1], 10) < 15;
          return ww._codecs = {
            mp3: !(jw || !Uw && !Pw.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Uw,
            opus: !!Pw.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Pw.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Pw.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Pw.canPlayType('audio/wav; codecs="1"') || Pw.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Pw.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Pw.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Pw.canPlayType("audio/x-m4a;") || Pw.canPlayType("audio/m4a;") || Pw.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Pw.canPlayType("audio/x-m4b;") || Pw.canPlayType("audio/m4b;") || Pw.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Pw.canPlayType("audio/x-mp4;") || Pw.canPlayType("audio/mp4;") || Pw.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Lw || !Pw.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Lw || !Pw.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Pw.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Pw.canPlayType("audio/x-flac;") || Pw.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ww
        },
        _unlockAudio: function() {
          var ww = this || uw;
          if (!ww._audioUnlocked && ww.ctx) {
            ww._audioUnlocked = !1, ww.autoUnlock = !1, ww._mobileUnloaded || 44100 === ww.ctx.sampleRate || (ww._mobileUnloaded = !0, ww.unload()), ww._scratchBuffer = ww.ctx.createBuffer(1, 1, 22050);
            var Pw = function(Uw) {
              for (; ww._html5AudioPool.length < ww.html5PoolSize;) try {
                var Fw = new Audio;
                Fw._unlocked = !0, ww._releaseHtml5Audio(Fw)
              } catch (Uw) {
                ww.noAudio = !0;
                break
              }
              for (var Dw = 0; Dw < ww._howls.length; Dw++)
                if (!ww._howls[Dw]._webAudio)
                  for (var uw = ww._howls[Dw]._getSoundIds(), jw = 0; jw < uw.length; jw++) {
                    var pw = ww._howls[Dw]._soundById(uw[jw]);
                    pw && pw._node && !pw._node._unlocked && (pw._node._unlocked = !0, pw._node.load())
                  }
              ww._autoResume();
              var ow = ww.ctx.createBufferSource();
              ow.buffer = ww._scratchBuffer, ow.connect(ww.ctx.destination), "undefined" === typeof ow.start ? ow.noteOn(0) : ow.start(0), "function" === typeof ww.ctx.resume && ww.ctx.resume(), ow.onended = function() {
                ow.disconnect(0), ww._audioUnlocked = !0, document.removeEventListener("touchstart", Pw, !0), document.removeEventListener("touchend", Pw, !0), document.removeEventListener("click", Pw, !0), document.removeEventListener("keydown", Pw, !0);
                for (var Uw = 0; Uw < ww._howls.length; Uw++) ww._howls[Uw]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Pw, !0), document.addEventListener("touchend", Pw, !0), document.addEventListener("click", Pw, !0), document.addEventListener("keydown", Pw, !0), ww
          }
        },
        _obtainHtml5Audio: function() {
          var ww = this || uw;
          if (ww._html5AudioPool.length) return ww._html5AudioPool.pop();
          var Pw = (new Audio).play();
          return Pw && "undefined" !== typeof Promise && (Pw instanceof Promise || "function" === typeof Pw.then) && Pw.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ww) {
          var Pw = this || uw;
          return ww._unlocked && Pw._html5AudioPool.push(ww), Pw
        },
        _autoSuspend: function() {
          var ww = this;
          if (ww.autoSuspend && ww.ctx && "undefined" !== typeof ww.ctx.suspend && uw.usingWebAudio) {
            for (var Pw = 0; Pw < ww._howls.length; Pw++)
              if (ww._howls[Pw]._webAudio)
                for (var Uw = 0; Uw < ww._howls[Pw]._sounds.length; Uw++)
                  if (!ww._howls[Pw]._sounds[Uw].Ct) return ww;
            return ww._suspendTimer && clearTimeout(ww._suspendTimer), ww._suspendTimer = setTimeout((function() {
              if (ww.autoSuspend) {
                ww._suspendTimer = null, ww.state = "suspending";
                var Pw = function() {
                  ww.state = "suspended", ww._resumeAfterSuspend && (delete ww._resumeAfterSuspend, ww._autoResume())
                };
                ww.ctx.suspend().then(Pw, Pw)
              }
            }), 3e4), ww
          }
        },
        _autoResume: function() {
          var ww = this;
          if (ww.ctx && "undefined" !== typeof ww.ctx.resume && uw.usingWebAudio) return "running" === ww.state && "interrupted" !== ww.ctx.state && ww._suspendTimer ? (clearTimeout(ww._suspendTimer), ww._suspendTimer = null) : "suspended" === ww.state || "running" === ww.state && "interrupted" === ww.ctx.state ? (ww.ctx.resume().then((function() {
            ww.state = "running";
            for (var Pw = 0; Pw < ww._howls.length; Pw++) ww._howls[Pw]._emit("resume")
          })), ww._suspendTimer && (clearTimeout(ww._suspendTimer), ww._suspendTimer = null)) : "suspending" === ww.state && (ww._resumeAfterSuspend = !0), ww
        }
      };
      var uw = new Dw,
        jw = function(ww) {
          ww.src && 0 !== ww.src.length ? this.init(ww) : console.error("An array of source files must be passed with any new Howl.")
        };
      jw.prototype = {
        init: function(ww) {
          var Pw = this;
          return uw.ctx || Qw(), Pw._autoplay = ww.autoplay || !1, Pw._format = "string" !== typeof ww.format ? ww.format : [ww.format], Pw._html5 = ww.html5 || !1, Pw._muted = ww.mute || !1, Pw._loop = ww.loop || !1, Pw._pool = ww.pool || 5, Pw._preload = "boolean" !== typeof ww.preload && "metadata" !== ww.preload || ww.preload, Pw._rate = ww.rate || 1, Pw._sprite = ww.sprite || {}, Pw._src = "string" !== typeof ww.src ? ww.src : [ww.src], Pw._volume = void 0 !== ww.volume ? ww.volume : 1, Pw._xhr = {
            method: ww.xhr && ww.xhr.method ? ww.xhr.method : "GET",
            headers: ww.xhr && ww.xhr.headers ? ww.xhr.headers : null,
            withCredentials: !(!ww.xhr || !ww.xhr.withCredentials) && ww.xhr.withCredentials
          }, Pw._duration = 0, Pw._state = "unloaded", Pw._sounds = [], Pw._endTimers = {}, Pw._queue = [], Pw._playLock = !1, Pw._onend = ww.onend ? [{
            gt: ww.onend
          }] : [], Pw._onfade = ww.onfade ? [{
            gt: ww.onfade
          }] : [], Pw._onload = ww.onload ? [{
            gt: ww.onload
          }] : [], Pw._onloaderror = ww.onloaderror ? [{
            gt: ww.onloaderror
          }] : [], Pw._onplayerror = ww.onplayerror ? [{
            gt: ww.onplayerror
          }] : [], Pw._onpause = ww.onpause ? [{
            gt: ww.onpause
          }] : [], Pw._onplay = ww.onplay ? [{
            gt: ww.onplay
          }] : [], Pw._onstop = ww.onstop ? [{
            gt: ww.onstop
          }] : [], Pw._onmute = ww.onmute ? [{
            gt: ww.onmute
          }] : [], Pw._onvolume = ww.onvolume ? [{
            gt: ww.onvolume
          }] : [], Pw._onrate = ww.onrate ? [{
            gt: ww.onrate
          }] : [], Pw._onseek = ww.onseek ? [{
            gt: ww.onseek
          }] : [], Pw._onunlock = ww.onunlock ? [{
            gt: ww.onunlock
          }] : [], Pw._onresume = [], Pw._webAudio = uw.usingWebAudio && !Pw._html5, "undefined" !== typeof uw.ctx && uw.ctx && uw.autoUnlock && uw._unlockAudio(), uw._howls.push(Pw), Pw._autoplay && Pw._queue.push({
            event: "play",
            action: function() {
              Pw.play()
            }
          }), Pw._preload && "none" !== Pw._preload && Pw.load(), Pw
        },
        load: function() {
          var ww = this,
            Pw = null;
          if (uw.noAudio) ww._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ww._src && (ww._src = [ww._src]);
            for (var Uw = 0; Uw < ww._src.length; Uw++) {
              var Fw, Dw;
              if (ww._format && ww._format[Uw]) Fw = ww._format[Uw];
              else {
                if ("string" !== typeof(Dw = ww._src[Uw])) {
                  ww._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(Fw = /^data:audio\/([^;,]+);/i.exec(Dw)) || (Fw = /\.([^.]+)$/.exec(Dw.split("?", 1)[0])), Fw && (Fw = Fw[1].toLowerCase())
              }
              if (Fw || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), Fw && uw.codecs(Fw)) {
                Pw = ww._src[Uw];
                break
              }
            }
            if (Pw) return ww._src = Pw, ww._state = "loading", "https:" === window.location.protocol && "http:" === Pw.slice(0, 5) && (ww._html5 = !0, ww._webAudio = !1), new pw(ww), ww._webAudio && Lw(ww), ww;
            ww._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ww, Pw) {
          var Uw = this,
            Fw = null;
          if ("number" === typeof ww) Fw = ww, ww = null;
          else {
            if ("string" === typeof ww && "loaded" === Uw._state && !Uw._sprite[ww]) return null;
            if ("undefined" === typeof ww && (ww = "__default", !Uw._playLock)) {
              for (var Dw = 0, jw = 0; jw < Uw._sounds.length; jw++) Uw._sounds[jw].Ct && !Uw._sounds[jw]._ended && (Dw++, Fw = Uw._sounds[jw]._id);
              1 === Dw ? ww = null : Fw = null
            }
          }
          var pw = Fw ? Uw._soundById(Fw) : Uw._inactiveSound();
          if (!pw) return null;
          if (Fw && !ww && (ww = pw._sprite || "__default"), "loaded" !== Uw._state) {
            pw._sprite = ww, pw._ended = !1;
            var ow = pw._id;
            return Uw._queue.push({
              event: "play",
              action: function() {
                Uw.play(ow)
              }
            }), ow
          }
          if (Fw && !pw.Ct) return Pw || Uw._loadQueue("play"), pw._id;
          Uw._webAudio && uw._autoResume();
          var Lw = Math.max(0, pw._seek > 0 ? pw._seek : Uw._sprite[ww][0] / 1e3),
            Kw = Math.max(0, (Uw._sprite[ww][0] + Uw._sprite[ww][1]) / 1e3 - Lw),
            tw = 1e3 * Kw / Math.abs(pw._rate),
            ew = Uw._sprite[ww][0] / 1e3,
            Qw = (Uw._sprite[ww][0] + Uw._sprite[ww][1]) / 1e3;
          pw._sprite = ww, pw._ended = !1;
          var hw = function() {
            pw.Ct = !1, pw._seek = Lw, pw._start = ew, pw._stop = Qw, pw._loop = !(!pw._loop && !Uw._sprite[ww][2])
          };
          if (!(Lw >= Qw)) {
            var Ew = pw._node;
            if (Uw._webAudio) {
              var Zw = function() {
                Uw._playLock = !1, hw(), Uw._refreshBuffer(pw);
                var ww = pw._muted || Uw._muted ? 0 : pw._volume;
                Ew.gain.setValueAtTime(ww, uw.ctx.currentTime), pw._playStart = uw.ctx.currentTime, "undefined" === typeof Ew.bufferSource.start ? pw._loop ? Ew.bufferSource.noteGrainOn(0, Lw, 86400) : Ew.bufferSource.noteGrainOn(0, Lw, Kw) : pw._loop ? Ew.bufferSource.start(0, Lw, 86400) : Ew.bufferSource.start(0, Lw, Kw), tw !== 1 / 0 && (Uw._endTimers[pw._id] = setTimeout(Uw._ended.bind(Uw, pw), tw)), Pw || setTimeout((function() {
                  Uw._emit("play", pw._id), Uw._loadQueue()
                }), 0)
              };
              "running" === uw.state && "interrupted" !== uw.ctx.state ? Zw() : (Uw._playLock = !0, Uw.once("resume", Zw), Uw._clearTimer(pw._id))
            } else {
              var gw = function() {
                Ew.currentTime = Lw, Ew.muted = pw._muted || Uw._muted || uw._muted || Ew.muted, Ew.volume = pw._volume * uw.volume(), Ew.playbackRate = pw._rate;
                try {
                  var Fw = Ew.play();
                  if (Fw && "undefined" !== typeof Promise && (Fw instanceof Promise || "function" === typeof Fw.then) ? (Uw._playLock = !0, hw(), Fw.then((function() {
                      Uw._playLock = !1, Ew._unlocked = !0, Pw ? Uw._loadQueue() : Uw._emit("play", pw._id)
                    })).catch((function() {
                      Uw._playLock = !1, Uw._emit("playerror", pw._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), pw._ended = !0, pw.Ct = !0
                    }))) : Pw || (Uw._playLock = !1, hw(), Uw._emit("play", pw._id)), Ew.playbackRate = pw._rate, Ew.paused) return void Uw._emit("playerror", pw._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ww || pw._loop ? Uw._endTimers[pw._id] = setTimeout(Uw._ended.bind(Uw, pw), tw) : (Uw._endTimers[pw._id] = function() {
                    Uw._ended(pw), Ew.removeEventListener("ended", Uw._endTimers[pw._id], !1)
                  }, Ew.addEventListener("ended", Uw._endTimers[pw._id], !1))
                } catch (Dw) {
                  Uw._emit("playerror", pw._id, Dw)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Ew.src && (Ew.src = Uw._src, Ew.load());
              var Ww = window && window.ejecta || !Ew.readyState && uw._navigator.isCocoonJS;
              if (Ew.readyState >= 3 || Ww) gw();
              else {
                Uw._playLock = !0, Uw._state = "loading";
                var nw = function() {
                  Uw._state = "loaded", gw(), Ew.removeEventListener(uw._canPlayEvent, nw, !1)
                };
                Ew.addEventListener(uw._canPlayEvent, nw, !1), Uw._clearTimer(pw._id)
              }
            }
            return pw._id
          }
          Uw._ended(pw)
        },
        pause: function(ww) {
          var Pw = this;
          if ("loaded" !== Pw._state || Pw._playLock) return Pw._queue.push({
            event: "pause",
            action: function() {
              Pw.pause(ww)
            }
          }), Pw;
          for (var Uw = Pw._getSoundIds(ww), Fw = 0; Fw < Uw.length; Fw++) {
            Pw._clearTimer(Uw[Fw]);
            var Dw = Pw._soundById(Uw[Fw]);
            if (Dw && !Dw.Ct && (Dw._seek = Pw.seek(Uw[Fw]), Dw._rateSeek = 0, Dw.Ct = !0, Pw._stopFade(Uw[Fw]), Dw._node))
              if (Pw._webAudio) {
                if (!Dw._node.bufferSource) continue;
                "undefined" === typeof Dw._node.bufferSource.stop ? Dw._node.bufferSource.noteOff(0) : Dw._node.bufferSource.stop(0), Pw._cleanBuffer(Dw._node)
              } else isNaN(Dw._node.duration) && Dw._node.duration !== 1 / 0 || Dw._node.pause();
            arguments[1] || Pw._emit("pause", Dw ? Dw._id : null)
          }
          return Pw
        },
        stop: function(ww, Pw) {
          var Uw = this;
          if ("loaded" !== Uw._state || Uw._playLock) return Uw._queue.push({
            event: "stop",
            action: function() {
              Uw.stop(ww)
            }
          }), Uw;
          for (var Fw = Uw._getSoundIds(ww), Dw = 0; Dw < Fw.length; Dw++) {
            Uw._clearTimer(Fw[Dw]);
            var uw = Uw._soundById(Fw[Dw]);
            uw && (uw._seek = uw._start || 0, uw._rateSeek = 0, uw.Ct = !0, uw._ended = !0, Uw._stopFade(Fw[Dw]), uw._node && (Uw._webAudio ? uw._node.bufferSource && ("undefined" === typeof uw._node.bufferSource.stop ? uw._node.bufferSource.noteOff(0) : uw._node.bufferSource.stop(0), Uw._cleanBuffer(uw._node)) : isNaN(uw._node.duration) && uw._node.duration !== 1 / 0 || (uw._node.currentTime = uw._start || 0, uw._node.pause(), uw._node.duration === 1 / 0 && Uw._clearSound(uw._node))), Pw || Uw._emit("stop", uw._id))
          }
          return Uw
        },
        mute: function(ww, Pw) {
          var Uw = this;
          if ("loaded" !== Uw._state || Uw._playLock) return Uw._queue.push({
            event: "mute",
            action: function() {
              Uw.mute(ww, Pw)
            }
          }), Uw;
          if ("undefined" === typeof Pw) {
            if ("boolean" !== typeof ww) return Uw._muted;
            Uw._muted = ww
          }
          for (var Fw = Uw._getSoundIds(Pw), Dw = 0; Dw < Fw.length; Dw++) {
            var jw = Uw._soundById(Fw[Dw]);
            jw && (jw._muted = ww, jw._interval && Uw._stopFade(jw._id), Uw._webAudio && jw._node ? jw._node.gain.setValueAtTime(ww ? 0 : jw._volume, uw.ctx.currentTime) : jw._node && (jw._node.muted = !!uw._muted || ww), Uw._emit("mute", jw._id))
          }
          return Uw
        },
        volume: function() {
          var ww, Pw, Uw, Fw = this,
            Dw = arguments;
          if (0 === Dw.length) return Fw._volume;
          if (1 === Dw.length || 2 === Dw.length && "undefined" === typeof Dw[1] ? Fw._getSoundIds().indexOf(Dw[0]) >= 0 ? Pw = parseInt(Dw[0], 10) : ww = parseFloat(Dw[0]) : Dw.length >= 2 && (ww = parseFloat(Dw[0]), Pw = parseInt(Dw[1], 10)), !("undefined" !== typeof ww && ww >= 0 && ww <= 1)) return (Uw = Pw ? Fw._soundById(Pw) : Fw._sounds[0]) ? Uw._volume : 0;
          if ("loaded" !== Fw._state || Fw._playLock) return Fw._queue.push({
            event: "volume",
            action: function() {
              Fw.volume.apply(Fw, Dw)
            }
          }), Fw;
          "undefined" === typeof Pw && (Fw._volume = ww), Pw = Fw._getSoundIds(Pw);
          for (var jw = 0; jw < Pw.length; jw++)(Uw = Fw._soundById(Pw[jw])) && (Uw._volume = ww, Dw[2] || Fw._stopFade(Pw[jw]), Fw._webAudio && Uw._node && !Uw._muted ? Uw._node.gain.setValueAtTime(ww, uw.ctx.currentTime) : Uw._node && !Uw._muted && (Uw._node.volume = ww * uw.volume()), Fw._emit("volume", Uw._id));
          return Fw
        },
        fade: function(ww, Pw, Uw, Fw) {
          var Dw = this;
          if ("loaded" !== Dw._state || Dw._playLock) return Dw._queue.push({
            event: "fade",
            action: function() {
              Dw.fade(ww, Pw, Uw, Fw)
            }
          }), Dw;
          ww = Math.min(Math.max(0, parseFloat(ww)), 1), Pw = Math.min(Math.max(0, parseFloat(Pw)), 1), Uw = parseFloat(Uw), Dw.volume(ww, Fw);
          for (var jw = Dw._getSoundIds(Fw), pw = 0; pw < jw.length; pw++) {
            var ow = Dw._soundById(jw[pw]);
            if (ow) {
              if (Fw || Dw._stopFade(jw[pw]), Dw._webAudio && !ow._muted) {
                var Lw = uw.ctx.currentTime,
                  Kw = Lw + Uw / 1e3;
                ow._volume = ww, ow._node.gain.setValueAtTime(ww, Lw), ow._node.gain.linearRampToValueAtTime(Pw, Kw)
              }
              Dw._startFadeInterval(ow, ww, Pw, Uw, jw[pw], "undefined" === typeof Fw)
            }
          }
          return Dw
        },
        _startFadeInterval: function(ww, Pw, Uw, Fw, Dw, uw) {
          var jw = this,
            pw = Pw,
            ow = Uw - Pw,
            Lw = Math.abs(ow / .01),
            Kw = Math.max(4, Lw > 0 ? Fw / Lw : Fw),
            tw = Date.now();
          ww._fadeTo = Uw, ww._interval = setInterval((function() {
            var Dw = (Date.now() - tw) / Fw;
            tw = Date.now(), pw += ow * Dw, pw = Math.round(100 * pw) / 100, pw = ow < 0 ? Math.max(Uw, pw) : Math.min(Uw, pw), jw._webAudio ? ww._volume = pw : jw.volume(pw, ww._id, !0), uw && (jw._volume = pw), (Uw < Pw && pw <= Uw || Uw > Pw && pw >= Uw) && (clearInterval(ww._interval), ww._interval = null, ww._fadeTo = null, jw.volume(Uw, ww._id), jw._emit("fade", ww._id))
          }), Kw)
        },
        _stopFade: function(ww) {
          var Pw = this,
            Uw = Pw._soundById(ww);
          return Uw && Uw._interval && (Pw._webAudio && Uw._node.gain.cancelScheduledValues(uw.ctx.currentTime), clearInterval(Uw._interval), Uw._interval = null, Pw.volume(Uw._fadeTo, ww), Uw._fadeTo = null, Pw._emit("fade", ww)), Pw
        },
        loop: function() {
          var ww, Pw, Uw, Fw = this,
            Dw = arguments;
          if (0 === Dw.length) return Fw._loop;
          if (1 === Dw.length) {
            if ("boolean" !== typeof Dw[0]) return !!(Uw = Fw._soundById(parseInt(Dw[0], 10))) && Uw._loop;
            ww = Dw[0], Fw._loop = ww
          } else 2 === Dw.length && (ww = Dw[0], Pw = parseInt(Dw[1], 10));
          for (var uw = Fw._getSoundIds(Pw), jw = 0; jw < uw.length; jw++)(Uw = Fw._soundById(uw[jw])) && (Uw._loop = ww, Fw._webAudio && Uw._node && Uw._node.bufferSource && (Uw._node.bufferSource.loop = ww, ww && (Uw._node.bufferSource.loopStart = Uw._start || 0, Uw._node.bufferSource.loopEnd = Uw._stop, Fw.playing(uw[jw]) && (Fw.pause(uw[jw], !0), Fw.play(uw[jw], !0)))));
          return Fw
        },
        rate: function() {
          var ww, Pw, Uw, Fw = this,
            Dw = arguments;
          if (0 === Dw.length) Pw = Fw._sounds[0]._id;
          else if (1 === Dw.length) {
            Fw._getSoundIds().indexOf(Dw[0]) >= 0 ? Pw = parseInt(Dw[0], 10) : ww = parseFloat(Dw[0])
          } else 2 === Dw.length && (ww = parseFloat(Dw[0]), Pw = parseInt(Dw[1], 10));
          if ("number" !== typeof ww) return (Uw = Fw._soundById(Pw)) ? Uw._rate : Fw._rate;
          if ("loaded" !== Fw._state || Fw._playLock) return Fw._queue.push({
            event: "rate",
            action: function() {
              Fw.rate.apply(Fw, Dw)
            }
          }), Fw;
          "undefined" === typeof Pw && (Fw._rate = ww), Pw = Fw._getSoundIds(Pw);
          for (var jw = 0; jw < Pw.length; jw++)
            if (Uw = Fw._soundById(Pw[jw])) {
              Fw.playing(Pw[jw]) && (Uw._rateSeek = Fw.seek(Pw[jw]), Uw._playStart = Fw._webAudio ? uw.ctx.currentTime : Uw._playStart), Uw._rate = ww, Fw._webAudio && Uw._node && Uw._node.bufferSource ? Uw._node.bufferSource.playbackRate.setValueAtTime(ww, uw.ctx.currentTime) : Uw._node && (Uw._node.playbackRate = ww);
              var pw = Fw.seek(Pw[jw]),
                ow = 1e3 * ((Fw._sprite[Uw._sprite][0] + Fw._sprite[Uw._sprite][1]) / 1e3 - pw) / Math.abs(Uw._rate);
              !Fw._endTimers[Pw[jw]] && Uw.Ct || (Fw._clearTimer(Pw[jw]), Fw._endTimers[Pw[jw]] = setTimeout(Fw._ended.bind(Fw, Uw), ow)), Fw._emit("rate", Uw._id)
            } return Fw
        },
        seek: function() {
          var ww, Pw, Uw = this,
            Fw = arguments;
          if (0 === Fw.length) Uw._sounds.length && (Pw = Uw._sounds[0]._id);
          else if (1 === Fw.length) {
            Uw._getSoundIds().indexOf(Fw[0]) >= 0 ? Pw = parseInt(Fw[0], 10) : Uw._sounds.length && (Pw = Uw._sounds[0]._id, ww = parseFloat(Fw[0]))
          } else 2 === Fw.length && (ww = parseFloat(Fw[0]), Pw = parseInt(Fw[1], 10));
          if ("undefined" === typeof Pw) return 0;
          if ("number" === typeof ww && ("loaded" !== Uw._state || Uw._playLock)) return Uw._queue.push({
            event: "seek",
            action: function() {
              Uw.seek.apply(Uw, Fw)
            }
          }), Uw;
          var Dw = Uw._soundById(Pw);
          if (Dw) {
            if (!("number" === typeof ww && ww >= 0)) {
              if (Uw._webAudio) {
                var jw = Uw.playing(Pw) ? uw.ctx.currentTime - Dw._playStart : 0,
                  pw = Dw._rateSeek ? Dw._rateSeek - Dw._seek : 0;
                return Dw._seek + (pw + jw * Math.abs(Dw._rate))
              }
              return Dw._node.currentTime
            }
            var ow = Uw.playing(Pw);
            ow && Uw.pause(Pw, !0), Dw._seek = ww, Dw._ended = !1, Uw._clearTimer(Pw), Uw._webAudio || !Dw._node || isNaN(Dw._node.duration) || (Dw._node.currentTime = ww);
            var Lw = function() {
              ow && Uw.play(Pw, !0), Uw._emit("seek", Pw)
            };
            if (ow && !Uw._webAudio) {
              var Kw = function() {
                Uw._playLock ? setTimeout(Kw, 0) : Lw()
              };
              setTimeout(Kw, 0)
            } else Lw()
          }
          return Uw
        },
        playing: function(ww) {
          var Pw = this;
          if ("number" === typeof ww) {
            var Uw = Pw._soundById(ww);
            return !!Uw && !Uw.Ct
          }
          for (var Fw = 0; Fw < Pw._sounds.length; Fw++)
            if (!Pw._sounds[Fw].Ct) return !0;
          return !1
        },
        duration: function(ww) {
          var Pw = this,
            Uw = Pw._duration,
            Fw = Pw._soundById(ww);
          return Fw && (Uw = Pw._sprite[Fw._sprite][1] / 1e3), Uw
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ww = this, Pw = ww._sounds, Uw = 0; Uw < Pw.length; Uw++) Pw[Uw].Ct || ww.stop(Pw[Uw]._id), ww._webAudio || (ww._clearSound(Pw[Uw]._node), Pw[Uw]._node.removeEventListener("error", Pw[Uw]._errorFn, !1), Pw[Uw]._node.removeEventListener(uw._canPlayEvent, Pw[Uw]._loadFn, !1), Pw[Uw]._node.removeEventListener("ended", Pw[Uw]._endFn, !1), uw._releaseHtml5Audio(Pw[Uw]._node)), delete Pw[Uw]._node, ww._clearTimer(Pw[Uw]._id);
          var Fw = uw._howls.indexOf(ww);
          Fw >= 0 && uw._howls.splice(Fw, 1);
          var Dw = !0;
          for (Uw = 0; Uw < uw._howls.length; Uw++)
            if (uw._howls[Uw]._src === ww._src || ww._src.indexOf(uw._howls[Uw]._src) >= 0) {
              Dw = !1;
              break
            } return ow && Dw && delete ow[ww._src], uw.noAudio = !1, ww._state = "unloaded", ww._sounds = [], ww = null, null
        },
        on: function(ww, Pw, Uw, Fw) {
          var Dw = this["_on" + ww];
          return "function" === typeof Pw && Dw.push(Fw ? {
            id: Uw,
            gt: Pw,
            once: Fw
          } : {
            id: Uw,
            gt: Pw
          }), this
        },
        off: function(ww, Pw, Uw) {
          var Fw = this,
            Dw = Fw["_on" + ww],
            uw = 0;
          if ("number" === typeof Pw && (Uw = Pw, Pw = null), Pw || Uw)
            for (uw = 0; uw < Dw.length; uw++) {
              var jw = Uw === Dw[uw].id;
              if (Pw === Dw[uw].gt && jw || !Pw && jw) {
                Dw.splice(uw, 1);
                break
              }
            } else if (ww) Fw["_on" + ww] = [];
            else {
              var pw = Object.keys(Fw);
              for (uw = 0; uw < pw.length; uw++) 0 === pw[uw].indexOf("_on") && Array.isArray(Fw[pw[uw]]) && (Fw[pw[uw]] = [])
            } return Fw
        },
        once: function(ww, Pw, Uw) {
          return this.on(ww, Pw, Uw, 1), this
        },
        _emit: function(ww, Pw, Uw) {
          for (var Fw = this, Dw = Fw["_on" + ww], uw = Dw.length - 1; uw >= 0; uw--) Dw[uw].id && Dw[uw].id !== Pw && "load" !== ww || (setTimeout(function(ww) {
            ww.call(this, Pw, Uw)
          }.bind(Fw, Dw[uw].gt), 0), Dw[uw].once && Fw.off(ww, Dw[uw].gt, Dw[uw].id));
          return Fw._loadQueue(ww), Fw
        },
        _loadQueue: function(ww) {
          var Pw = this;
          if (Pw._queue.length > 0) {
            var Uw = Pw._queue[0];
            Uw.event === ww && (Pw._queue.shift(), Pw._loadQueue()), ww || Uw.action()
          }
          return Pw
        },
        _ended: function(ww) {
          var Pw = this,
            Uw = ww._sprite;
          if (!Pw._webAudio && ww._node && !ww._node.paused && !ww._node.ended && ww._node.currentTime < ww._stop) return setTimeout(Pw._ended.bind(Pw, ww), 100), Pw;
          var Fw = !(!ww._loop && !Pw._sprite[Uw][2]);
          if (Pw._emit("end", ww._id), !Pw._webAudio && Fw && Pw.stop(ww._id, !0).play(ww._id), Pw._webAudio && Fw) {
            Pw._emit("play", ww._id), ww._seek = ww._start || 0, ww._rateSeek = 0, ww._playStart = uw.ctx.currentTime;
            var Dw = 1e3 * (ww._stop - ww._start) / Math.abs(ww._rate);
            Pw._endTimers[ww._id] = setTimeout(Pw._ended.bind(Pw, ww), Dw)
          }
          return Pw._webAudio && !Fw && (ww.Ct = !0, ww._ended = !0, ww._seek = ww._start || 0, ww._rateSeek = 0, Pw._clearTimer(ww._id), Pw._cleanBuffer(ww._node), uw._autoSuspend()), Pw._webAudio || Fw || Pw.stop(ww._id, !0), Pw
        },
        _clearTimer: function(ww) {
          var Pw = this;
          if (Pw._endTimers[ww]) {
            if ("function" !== typeof Pw._endTimers[ww]) clearTimeout(Pw._endTimers[ww]);
            else {
              var Uw = Pw._soundById(ww);
              Uw && Uw._node && Uw._node.removeEventListener("ended", Pw._endTimers[ww], !1)
            }
            delete Pw._endTimers[ww]
          }
          return Pw
        },
        _soundById: function(ww) {
          for (var Pw = this, Uw = 0; Uw < Pw._sounds.length; Uw++)
            if (ww === Pw._sounds[Uw]._id) return Pw._sounds[Uw];
          return null
        },
        _inactiveSound: function() {
          var ww = this;
          ww._drain();
          for (var Pw = 0; Pw < ww._sounds.length; Pw++)
            if (ww._sounds[Pw]._ended) return ww._sounds[Pw].reset();
          return new pw(ww)
        },
        _drain: function() {
          var ww = this,
            Pw = ww._pool,
            Uw = 0,
            Fw = 0;
          if (!(ww._sounds.length < Pw)) {
            for (Fw = 0; Fw < ww._sounds.length; Fw++) ww._sounds[Fw]._ended && Uw++;
            for (Fw = ww._sounds.length - 1; Fw >= 0; Fw--) {
              if (Uw <= Pw) return;
              ww._sounds[Fw]._ended && (ww._webAudio && ww._sounds[Fw]._node && ww._sounds[Fw]._node.disconnect(0), ww._sounds.splice(Fw, 1), Uw--)
            }
          }
        },
        _getSoundIds: function(ww) {
          if ("undefined" === typeof ww) {
            for (var Pw = [], Uw = 0; Uw < this._sounds.length; Uw++) Pw.push(this._sounds[Uw]._id);
            return Pw
          }
          return [ww]
        },
        _refreshBuffer: function(ww) {
          return ww._node.bufferSource = uw.ctx.createBufferSource(), ww._node.bufferSource.buffer = ow[this._src], ww._panner ? ww._node.bufferSource.connect(ww._panner) : ww._node.bufferSource.connect(ww._node), ww._node.bufferSource.loop = ww._loop, ww._loop && (ww._node.bufferSource.loopStart = ww._start || 0, ww._node.bufferSource.loopEnd = ww._stop || 0), ww._node.bufferSource.playbackRate.setValueAtTime(ww._rate, uw.ctx.currentTime), this
        },
        _cleanBuffer: function(ww) {
          var Pw = uw._navigator && uw._navigator.vendor.indexOf("Apple") >= 0;
          if (uw._scratchBuffer && ww.bufferSource && (ww.bufferSource.onended = null, ww.bufferSource.disconnect(0), Pw)) try {
            ww.bufferSource.buffer = uw._scratchBuffer
          } catch (Uw) {}
          return ww.bufferSource = null, this
        },
        _clearSound: function(ww) {
          /MSIE |Trident\//.test(uw._navigator && uw._navigator.userAgent) || (ww.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var pw = function(ww) {
        this._parent = ww, this.init()
      };
      pw.prototype = {
        init: function() {
          var ww = this,
            Pw = ww._parent;
          return ww._muted = Pw._muted, ww._loop = Pw._loop, ww._volume = Pw._volume, ww._rate = Pw._rate, ww._seek = 0, ww.Ct = !0, ww._ended = !0, ww._sprite = "__default", ww._id = ++uw._counter, Pw._sounds.push(ww), ww.create(), ww
        },
        create: function() {
          var ww = this,
            Pw = ww._parent,
            Uw = uw._muted || ww._muted || ww._parent._muted ? 0 : ww._volume;
          return Pw._webAudio ? (ww._node = "undefined" === typeof uw.ctx.createGain ? uw.ctx.createGainNode() : uw.ctx.createGain(), ww._node.gain.setValueAtTime(Uw, uw.ctx.currentTime), ww._node.paused = !0, ww._node.connect(uw.masterGain)) : uw.noAudio || (ww._node = uw._obtainHtml5Audio(), ww._errorFn = ww._errorListener.bind(ww), ww._node.addEventListener("error", ww._errorFn, !1), ww._loadFn = ww._loadListener.bind(ww), ww._node.addEventListener(uw._canPlayEvent, ww._loadFn, !1), ww._endFn = ww._endListener.bind(ww), ww._node.addEventListener("ended", ww._endFn, !1), ww._node.src = Pw._src, ww._node.preload = !0 === Pw._preload ? "auto" : Pw._preload, ww._node.volume = Uw * uw.volume(), ww._node.load()), ww
        },
        reset: function() {
          var ww = this,
            Pw = ww._parent;
          return ww._muted = Pw._muted, ww._loop = Pw._loop, ww._volume = Pw._volume, ww._rate = Pw._rate, ww._seek = 0, ww._rateSeek = 0, ww.Ct = !0, ww._ended = !0, ww._sprite = "__default", ww._id = ++uw._counter, ww
        },
        _errorListener: function() {
          var ww = this;
          ww._parent._emit("loaderror", ww._id, ww._node.error ? ww._node.error.code : 0), ww._node.removeEventListener("error", ww._errorFn, !1)
        },
        _loadListener: function() {
          var ww = this,
            Pw = ww._parent;
          Pw._duration = Math.ceil(10 * ww._node.duration) / 10, 0 === Object.keys(Pw._sprite).length && (Pw._sprite = {
            __default: [0, 1e3 * Pw._duration]
          }), "loaded" !== Pw._state && (Pw._state = "loaded", Pw._emit("load"), Pw._loadQueue()), ww._node.removeEventListener(uw._canPlayEvent, ww._loadFn, !1)
        },
        _endListener: function() {
          var ww = this,
            Pw = ww._parent;
          Pw._duration === 1 / 0 && (Pw._duration = Math.ceil(10 * ww._node.duration) / 10, Pw._sprite.__default[1] === 1 / 0 && (Pw._sprite.__default[1] = 1e3 * Pw._duration), Pw._ended(ww)), ww._node.removeEventListener("ended", ww._endFn, !1)
        }
      };
      var ow = {},
        Lw = function(ww) {
          var Pw = ww._src;
          if (ow[Pw]) return ww._duration = ow[Pw].duration, void ew(ww);
          if (/^data:[^;]+;base64,/.test(Pw)) {
            for (var Uw = atob(Pw.split(",")[1]), Fw = new Uint8Array(Uw.length), Dw = 0; Dw < Uw.length; ++Dw) Fw[Dw] = Uw.charCodeAt(Dw);
            tw(Fw.buffer, ww)
          } else {
            var uw = new XMLHttpRequest;
            uw.open(ww._xhr.method, Pw, !0), uw.withCredentials = ww._xhr.withCredentials, uw.responseType = "arraybuffer", ww._xhr.headers && Object.keys(ww._xhr.headers).forEach((function(Pw) {
              uw.setRequestHeader(Pw, ww._xhr.headers[Pw])
            })), uw.onload = function() {
              var Pw = (uw.status + "")[0];
              "0" === Pw || "2" === Pw || "3" === Pw ? tw(uw.response, ww) : ww._emit("loaderror", null, "Failed loading audio file with status: " + uw.status + ".")
            }, uw.onerror = function() {
              ww._webAudio && (ww._html5 = !0, ww._webAudio = !1, ww._sounds = [], delete ow[Pw], ww.load())
            }, Kw(uw)
          }
        },
        Kw = function(ww) {
          try {
            ww.send()
          } catch (Pw) {
            ww.onerror()
          }
        },
        tw = function(ww, Pw) {
          var Uw = function() {
              Pw._emit("loaderror", null, "Decoding audio data failed.")
            },
            Fw = function(ww) {
              ww && Pw._sounds.length > 0 ? (ow[Pw._src] = ww, ew(Pw, ww)) : Uw()
            };
          "undefined" !== typeof Promise && 1 === uw.ctx.decodeAudioData.length ? uw.ctx.decodeAudioData(ww).then(Fw).catch(Uw) : uw.ctx.decodeAudioData(ww, Fw, Uw)
        },
        ew = function(ww, Pw) {
          Pw && !ww._duration && (ww._duration = Pw.duration), 0 === Object.keys(ww._sprite).length && (ww._sprite = {
            __default: [0, 1e3 * ww._duration]
          }), "loaded" !== ww._state && (ww._state = "loaded", ww._emit("load"), ww._loadQueue())
        },
        Qw = function() {
          if (uw.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? uw.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? uw.ctx = new webkitAudioContext : uw.usingWebAudio = !1
            } catch (Dw) {
              uw.usingWebAudio = !1
            }
            uw.ctx || (uw.usingWebAudio = !1);
            var ww = /iP(hone|od|ad)/.test(uw._navigator && uw._navigator.platform),
              Pw = uw._navigator && uw._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Uw = Pw ? parseInt(Pw[1], 10) : null;
            if (ww && Uw && Uw < 9) {
              var Fw = /safari/.test(uw._navigator && uw._navigator.userAgent.toLowerCase());
              uw._navigator && !Fw && (uw.usingWebAudio = !1)
            }
            uw.usingWebAudio && (uw.masterGain = "undefined" === typeof uw.ctx.createGain ? uw.ctx.createGainNode() : uw.ctx.createGain(), uw.masterGain.gain.setValueAtTime(uw._muted ? 0 : uw._volume, uw.ctx.currentTime), uw.masterGain.connect(uw.ctx.destination)), uw._setup()
          }
        };
      void 0 === (Fw = function() {
        return {
          Howler: uw,
          Howl: jw
        }
      }.apply(Pw, [])) || (ww.exports = Fw), Pw.Howler = uw, Pw.Howl = jw, "undefined" !== typeof Uw.g ? (Uw.g.HowlerGlobal = Dw, Uw.g.Howler = uw, Uw.g.Howl = jw, Uw.g.Sound = pw) : "undefined" !== typeof window && (window.HowlerGlobal = Dw, window.Howler = uw, window.Howl = jw, window.Sound = pw)
    }(),
    function() {
      var ww;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ww) {
        var Pw = this;
        if (!Pw.ctx || !Pw.ctx.listener) return Pw;
        for (var Uw = Pw._howls.length - 1; Uw >= 0; Uw--) Pw._howls[Uw].stereo(ww);
        return Pw
      }, HowlerGlobal.prototype.pos = function(ww, Pw, Uw) {
        var Fw = this;
        return Fw.ctx && Fw.ctx.listener ? (Pw = "number" !== typeof Pw ? Fw._pos[1] : Pw, Uw = "number" !== typeof Uw ? Fw._pos[2] : Uw, "number" !== typeof ww ? Fw._pos : (Fw._pos = [ww, Pw, Uw], "undefined" !== typeof Fw.ctx.listener.positionX ? (Fw.ctx.listener.positionX.setTargetAtTime(Fw._pos[0], Howler.ctx.currentTime, .1), Fw.ctx.listener.positionY.setTargetAtTime(Fw._pos[1], Howler.ctx.currentTime, .1), Fw.ctx.listener.positionZ.setTargetAtTime(Fw._pos[2], Howler.ctx.currentTime, .1)) : Fw.ctx.listener.setPosition(Fw._pos[0], Fw._pos[1], Fw._pos[2]), Fw)) : Fw
      }, HowlerGlobal.prototype.orientation = function(ww, Pw, Uw, Fw, Dw, uw) {
        var jw = this;
        if (!jw.ctx || !jw.ctx.listener) return jw;
        var pw = jw._orientation;
        return Pw = "number" !== typeof Pw ? pw[1] : Pw, Uw = "number" !== typeof Uw ? pw[2] : Uw, Fw = "number" !== typeof Fw ? pw[3] : Fw, Dw = "number" !== typeof Dw ? pw[4] : Dw, uw = "number" !== typeof uw ? pw[5] : uw, "number" !== typeof ww ? pw : (jw._orientation = [ww, Pw, Uw, Fw, Dw, uw], "undefined" !== typeof jw.ctx.listener.forwardX ? (jw.ctx.listener.forwardX.setTargetAtTime(ww, Howler.ctx.currentTime, .1), jw.ctx.listener.forwardY.setTargetAtTime(Pw, Howler.ctx.currentTime, .1), jw.ctx.listener.forwardZ.setTargetAtTime(Uw, Howler.ctx.currentTime, .1), jw.ctx.listener.upX.setTargetAtTime(Fw, Howler.ctx.currentTime, .1), jw.ctx.listener.upY.setTargetAtTime(Dw, Howler.ctx.currentTime, .1), jw.ctx.listener.upZ.setTargetAtTime(uw, Howler.ctx.currentTime, .1)) : jw.ctx.listener.setOrientation(ww, Pw, Uw, Fw, Dw, uw), jw)
      }, Howl.prototype.init = (ww = Howl.prototype.init, function(Pw) {
        var Uw = this;
        return Uw._orientation = Pw.orientation || [1, 0, 0], Uw._stereo = Pw.stereo || null, Uw._pos = Pw.pos || null, Uw._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Pw.coneInnerAngle ? Pw.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Pw.coneOuterAngle ? Pw.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Pw.coneOuterGain ? Pw.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Pw.distanceModel ? Pw.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Pw.maxDistance ? Pw.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Pw.panningModel ? Pw.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Pw.refDistance ? Pw.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Pw.rolloffFactor ? Pw.rolloffFactor : 1
        }, Uw._onstereo = Pw.onstereo ? [{
          gt: Pw.onstereo
        }] : [], Uw._onpos = Pw.onpos ? [{
          gt: Pw.onpos
        }] : [], Uw._onorientation = Pw.onorientation ? [{
          gt: Pw.onorientation
        }] : [], ww.call(this, Pw)
      }), Howl.prototype.stereo = function(ww, Uw) {
        var Fw = this;
        if (!Fw._webAudio) return Fw;
        if ("loaded" !== Fw._state) return Fw._queue.push({
          event: "stereo",
          action: function() {
            Fw.stereo(ww, Uw)
          }
        }), Fw;
        var Dw = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Uw) {
          if ("number" !== typeof ww) return Fw._stereo;
          Fw._stereo = ww, Fw._pos = [ww, 0, 0]
        }
        for (var uw = Fw._getSoundIds(Uw), jw = 0; jw < uw.length; jw++) {
          var pw = Fw._soundById(uw[jw]);
          if (pw) {
            if ("number" !== typeof ww) return pw._stereo;
            pw._stereo = ww, pw._pos = [ww, 0, 0], pw._node && (pw._pannerAttr.panningModel = "equalpower", pw._panner && pw._panner.pan || Pw(pw, Dw), "spatial" === Dw ? "undefined" !== typeof pw._panner.positionX ? (pw._panner.positionX.setValueAtTime(ww, Howler.ctx.currentTime), pw._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), pw._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : pw._panner.setPosition(ww, 0, 0) : pw._panner.pan.setValueAtTime(ww, Howler.ctx.currentTime)), Fw._emit("stereo", pw._id)
          }
        }
        return Fw
      }, Howl.prototype.pos = function(ww, Uw, Fw, Dw) {
        var uw = this;
        if (!uw._webAudio) return uw;
        if ("loaded" !== uw._state) return uw._queue.push({
          event: "pos",
          action: function() {
            uw.pos(ww, Uw, Fw, Dw)
          }
        }), uw;
        if (Uw = "number" !== typeof Uw ? 0 : Uw, Fw = "number" !== typeof Fw ? -.5 : Fw, "undefined" === typeof Dw) {
          if ("number" !== typeof ww) return uw._pos;
          uw._pos = [ww, Uw, Fw]
        }
        for (var jw = uw._getSoundIds(Dw), pw = 0; pw < jw.length; pw++) {
          var ow = uw._soundById(jw[pw]);
          if (ow) {
            if ("number" !== typeof ww) return ow._pos;
            ow._pos = [ww, Uw, Fw], ow._node && (ow._panner && !ow._panner.pan || Pw(ow, "spatial"), "undefined" !== typeof ow._panner.positionX ? (ow._panner.positionX.setValueAtTime(ww, Howler.ctx.currentTime), ow._panner.positionY.setValueAtTime(Uw, Howler.ctx.currentTime), ow._panner.positionZ.setValueAtTime(Fw, Howler.ctx.currentTime)) : ow._panner.setPosition(ww, Uw, Fw)), uw._emit("pos", ow._id)
          }
        }
        return uw
      }, Howl.prototype.orientation = function(ww, Uw, Fw, Dw) {
        var uw = this;
        if (!uw._webAudio) return uw;
        if ("loaded" !== uw._state) return uw._queue.push({
          event: "orientation",
          action: function() {
            uw.orientation(ww, Uw, Fw, Dw)
          }
        }), uw;
        if (Uw = "number" !== typeof Uw ? uw._orientation[1] : Uw, Fw = "number" !== typeof Fw ? uw._orientation[2] : Fw, "undefined" === typeof Dw) {
          if ("number" !== typeof ww) return uw._orientation;
          uw._orientation = [ww, Uw, Fw]
        }
        for (var jw = uw._getSoundIds(Dw), pw = 0; pw < jw.length; pw++) {
          var ow = uw._soundById(jw[pw]);
          if (ow) {
            if ("number" !== typeof ww) return ow._orientation;
            ow._orientation = [ww, Uw, Fw], ow._node && (ow._panner || (ow._pos || (ow._pos = uw._pos || [0, 0, -.5]), Pw(ow, "spatial")), "undefined" !== typeof ow._panner.orientationX ? (ow._panner.orientationX.setValueAtTime(ww, Howler.ctx.currentTime), ow._panner.orientationY.setValueAtTime(Uw, Howler.ctx.currentTime), ow._panner.orientationZ.setValueAtTime(Fw, Howler.ctx.currentTime)) : ow._panner.setOrientation(ww, Uw, Fw)), uw._emit("orientation", ow._id)
          }
        }
        return uw
      }, Howl.prototype.pannerAttr = function() {
        var ww, Uw, Fw, Dw = this,
          uw = arguments;
        if (!Dw._webAudio) return Dw;
        if (0 === uw.length) return Dw._pannerAttr;
        if (1 === uw.length) {
          if ("object" !== typeof uw[0]) return (Fw = Dw._soundById(parseInt(uw[0], 10))) ? Fw._pannerAttr : Dw._pannerAttr;
          ww = uw[0], "undefined" === typeof Uw && (ww.pannerAttr || (ww.pannerAttr = {
            coneInnerAngle: ww.coneInnerAngle,
            coneOuterAngle: ww.coneOuterAngle,
            coneOuterGain: ww.coneOuterGain,
            distanceModel: ww.distanceModel,
            maxDistance: ww.maxDistance,
            refDistance: ww.refDistance,
            rolloffFactor: ww.rolloffFactor,
            panningModel: ww.panningModel
          }), Dw._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ww.pannerAttr.coneInnerAngle ? ww.pannerAttr.coneInnerAngle : Dw._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ww.pannerAttr.coneOuterAngle ? ww.pannerAttr.coneOuterAngle : Dw._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ww.pannerAttr.coneOuterGain ? ww.pannerAttr.coneOuterGain : Dw._coneOuterGain,
            distanceModel: "undefined" !== typeof ww.pannerAttr.distanceModel ? ww.pannerAttr.distanceModel : Dw._distanceModel,
            maxDistance: "undefined" !== typeof ww.pannerAttr.maxDistance ? ww.pannerAttr.maxDistance : Dw._maxDistance,
            refDistance: "undefined" !== typeof ww.pannerAttr.refDistance ? ww.pannerAttr.refDistance : Dw._refDistance,
            rolloffFactor: "undefined" !== typeof ww.pannerAttr.rolloffFactor ? ww.pannerAttr.rolloffFactor : Dw._rolloffFactor,
            panningModel: "undefined" !== typeof ww.pannerAttr.panningModel ? ww.pannerAttr.panningModel : Dw._panningModel
          })
        } else 2 === uw.length && (ww = uw[0], Uw = parseInt(uw[1], 10));
        for (var jw = Dw._getSoundIds(Uw), pw = 0; pw < jw.length; pw++)
          if (Fw = Dw._soundById(jw[pw])) {
            var ow = Fw._pannerAttr;
            ow = {
              coneInnerAngle: "undefined" !== typeof ww.coneInnerAngle ? ww.coneInnerAngle : ow.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ww.coneOuterAngle ? ww.coneOuterAngle : ow.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ww.coneOuterGain ? ww.coneOuterGain : ow.coneOuterGain,
              distanceModel: "undefined" !== typeof ww.distanceModel ? ww.distanceModel : ow.distanceModel,
              maxDistance: "undefined" !== typeof ww.maxDistance ? ww.maxDistance : ow.maxDistance,
              refDistance: "undefined" !== typeof ww.refDistance ? ww.refDistance : ow.refDistance,
              rolloffFactor: "undefined" !== typeof ww.rolloffFactor ? ww.rolloffFactor : ow.rolloffFactor,
              panningModel: "undefined" !== typeof ww.panningModel ? ww.panningModel : ow.panningModel
            };
            var Lw = Fw._panner;
            Lw ? (Lw.coneInnerAngle = ow.coneInnerAngle, Lw.coneOuterAngle = ow.coneOuterAngle, Lw.coneOuterGain = ow.coneOuterGain, Lw.distanceModel = ow.distanceModel, Lw.maxDistance = ow.maxDistance, Lw.refDistance = ow.refDistance, Lw.rolloffFactor = ow.rolloffFactor, Lw.panningModel = ow.panningModel) : (Fw._pos || (Fw._pos = Dw._pos || [0, 0, -.5]), Pw(Fw, "spatial"))
          } return Dw
      }, Sound.prototype.init = function(ww) {
        return function() {
          var Pw = this,
            Uw = Pw._parent;
          Pw._orientation = Uw._orientation, Pw._stereo = Uw._stereo, Pw._pos = Uw._pos, Pw._pannerAttr = Uw._pannerAttr, ww.call(this), Pw._stereo ? Uw.stereo(Pw._stereo) : Pw._pos && Uw.pos(Pw._pos[0], Pw._pos[1], Pw._pos[2], Pw._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ww) {
        return function() {
          var Pw = this,
            Uw = Pw._parent;
          return Pw._orientation = Uw._orientation, Pw._stereo = Uw._stereo, Pw._pos = Uw._pos, Pw._pannerAttr = Uw._pannerAttr, Pw._stereo ? Uw.stereo(Pw._stereo) : Pw._pos ? Uw.pos(Pw._pos[0], Pw._pos[1], Pw._pos[2], Pw._id) : Pw._panner && (Pw._panner.disconnect(0), Pw._panner = void 0, Uw._refreshBuffer(Pw)), ww.call(this)
        }
      }(Sound.prototype.reset);
      var Pw = function(ww, Pw) {
        "spatial" === (Pw = Pw || "spatial") ? (ww._panner = Howler.ctx.createPanner(), ww._panner.coneInnerAngle = ww._pannerAttr.coneInnerAngle, ww._panner.coneOuterAngle = ww._pannerAttr.coneOuterAngle, ww._panner.coneOuterGain = ww._pannerAttr.coneOuterGain, ww._panner.distanceModel = ww._pannerAttr.distanceModel, ww._panner.maxDistance = ww._pannerAttr.maxDistance, ww._panner.refDistance = ww._pannerAttr.refDistance, ww._panner.rolloffFactor = ww._pannerAttr.rolloffFactor, ww._panner.panningModel = ww._pannerAttr.panningModel, "undefined" !== typeof ww._panner.positionX ? (ww._panner.positionX.setValueAtTime(ww._pos[0], Howler.ctx.currentTime), ww._panner.positionY.setValueAtTime(ww._pos[1], Howler.ctx.currentTime), ww._panner.positionZ.setValueAtTime(ww._pos[2], Howler.ctx.currentTime)) : ww._panner.setPosition(ww._pos[0], ww._pos[1], ww._pos[2]), "undefined" !== typeof ww._panner.orientationX ? (ww._panner.orientationX.setValueAtTime(ww._orientation[0], Howler.ctx.currentTime), ww._panner.orientationY.setValueAtTime(ww._orientation[1], Howler.ctx.currentTime), ww._panner.orientationZ.setValueAtTime(ww._orientation[2], Howler.ctx.currentTime)) : ww._panner.setOrientation(ww._orientation[0], ww._orientation[1], ww._orientation[2])) : (ww._panner = Howler.ctx.createStereoPanner(), ww._panner.pan.setValueAtTime(ww._stereo, Howler.ctx.currentTime)), ww._panner.connect(ww._node), ww.Ct || ww._parent.pause(ww._id, !0).play(ww._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);