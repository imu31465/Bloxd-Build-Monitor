/*! For license information please see li2brt.132.b470ba27.chunk.js.LICENSE.txt */
export const id = 132;
export const ids = [132];
export const modules = {
  7314: (TT, wT, NT) => {
    var dT;
    ! function() {
      var yT = function() {
        this.init()
      };
      yT.prototype = {
        init: function() {
          var TT = this || rT;
          return TT._counter = 1e3, TT._html5AudioPool = [], TT.html5PoolSize = 10, TT._codecs = {}, TT._howls = [], TT._muted = !1, TT._volume = 1, TT._canPlayEvent = "canplaythrough", TT._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, TT.masterGain = null, TT.noAudio = !1, TT.usingWebAudio = !0, TT.autoSuspend = !0, TT.ctx = null, TT.autoUnlock = !0, TT._setup(), TT
        },
        volume: function(TT) {
          var wT = this || rT;
          if (TT = parseFloat(TT), wT.ctx || WT(), "undefined" !== typeof TT && TT >= 0 && TT <= 1) {
            if (wT._volume = TT, wT._muted) return wT;
            wT.usingWebAudio && wT.masterGain.gain.setValueAtTime(TT, rT.ctx.currentTime);
            for (var NT = 0; NT < wT._howls.length; NT++)
              if (!wT._howls[NT]._webAudio)
                for (var dT = wT._howls[NT]._getSoundIds(), yT = 0; yT < dT.length; yT++) {
                  var xT = wT._howls[NT]._soundById(dT[yT]);
                  xT && xT._node && (xT._node.volume = xT._volume * TT)
                }
            return wT
          }
          return wT._volume
        },
        mute: function(TT) {
          var wT = this || rT;
          wT.ctx || WT(), wT._muted = TT, wT.usingWebAudio && wT.masterGain.gain.setValueAtTime(TT ? 0 : wT._volume, rT.ctx.currentTime);
          for (var NT = 0; NT < wT._howls.length; NT++)
            if (!wT._howls[NT]._webAudio)
              for (var dT = wT._howls[NT]._getSoundIds(), yT = 0; yT < dT.length; yT++) {
                var xT = wT._howls[NT]._soundById(dT[yT]);
                xT && xT._node && (xT._node.muted = !!TT || xT._muted)
              }
          return wT
        },
        stop: function() {
          for (var TT = this || rT, wT = 0; wT < TT._howls.length; wT++) TT._howls[wT].stop();
          return TT
        },
        unload: function() {
          for (var TT = this || rT, wT = TT._howls.length - 1; wT >= 0; wT--) TT._howls[wT].unload();
          return TT.usingWebAudio && TT.ctx && "undefined" !== typeof TT.ctx.close && (TT.ctx.close(), TT.ctx = null, WT()), TT
        },
        codecs: function(TT) {
          return (this || rT)._codecs[TT.replace(/^x-/, "")]
        },
        _setup: function() {
          var TT = this || rT;
          if (TT.state = TT.ctx && TT.ctx.state || "suspended", TT._autoSuspend(), !TT.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (TT._canPlayEvent = "canplay")
            } catch (wT) {
              TT.noAudio = !0
            } else TT.noAudio = !0;
          try {
            (new Audio).muted && (TT.noAudio = !0)
          } catch (wT) {}
          return TT.noAudio || TT._setupCodecs(), TT
        },
        _setupCodecs: function() {
          var TT = this || rT,
            wT = null;
          try {
            wT = "undefined" !== typeof Audio ? new Audio : null
          } catch (VT) {
            return TT
          }
          if (!wT || "function" !== typeof wT.canPlayType) return TT;
          var NT = wT.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            dT = TT._navigator ? TT._navigator.userAgent : "",
            yT = dT.match(/OPR\/([0-6].)/g),
            xT = yT && parseInt(yT[0].split("/")[1], 10) < 33,
            YT = -1 !== dT.indexOf("Safari") && -1 === dT.indexOf("Chrome"),
            GT = dT.match(/Version\/(.*?) /),
            oT = YT && GT && parseInt(GT[1], 10) < 15;
          return TT._codecs = {
            mp3: !(xT || !NT && !wT.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!NT,
            opus: !!wT.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!wT.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!wT.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(wT.canPlayType('audio/wav; codecs="1"') || wT.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!wT.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!wT.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(wT.canPlayType("audio/x-m4a;") || wT.canPlayType("audio/m4a;") || wT.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(wT.canPlayType("audio/x-m4b;") || wT.canPlayType("audio/m4b;") || wT.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(wT.canPlayType("audio/x-mp4;") || wT.canPlayType("audio/mp4;") || wT.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(oT || !wT.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(oT || !wT.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!wT.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(wT.canPlayType("audio/x-flac;") || wT.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, TT
        },
        _unlockAudio: function() {
          var TT = this || rT;
          if (!TT._audioUnlocked && TT.ctx) {
            TT._audioUnlocked = !1, TT.autoUnlock = !1, TT._mobileUnloaded || 44100 === TT.ctx.sampleRate || (TT._mobileUnloaded = !0, TT.unload()), TT._scratchBuffer = TT.ctx.createBuffer(1, 1, 22050);
            var wT = function(NT) {
              for (; TT._html5AudioPool.length < TT.html5PoolSize;) try {
                var dT = new Audio;
                dT._unlocked = !0, TT._releaseHtml5Audio(dT)
              } catch (NT) {
                TT.noAudio = !0;
                break
              }
              for (var yT = 0; yT < TT._howls.length; yT++)
                if (!TT._howls[yT]._webAudio)
                  for (var rT = TT._howls[yT]._getSoundIds(), xT = 0; xT < rT.length; xT++) {
                    var YT = TT._howls[yT]._soundById(rT[xT]);
                    YT && YT._node && !YT._node._unlocked && (YT._node._unlocked = !0, YT._node.load())
                  }
              TT._autoResume();
              var GT = TT.ctx.createBufferSource();
              GT.buffer = TT._scratchBuffer, GT.connect(TT.ctx.destination), "undefined" === typeof GT.start ? GT.noteOn(0) : GT.start(0), "function" === typeof TT.ctx.resume && TT.ctx.resume(), GT.onended = function() {
                GT.disconnect(0), TT._audioUnlocked = !0, document.removeEventListener("touchstart", wT, !0), document.removeEventListener("touchend", wT, !0), document.removeEventListener("click", wT, !0), document.removeEventListener("keydown", wT, !0);
                for (var NT = 0; NT < TT._howls.length; NT++) TT._howls[NT]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", wT, !0), document.addEventListener("touchend", wT, !0), document.addEventListener("click", wT, !0), document.addEventListener("keydown", wT, !0), TT
          }
        },
        _obtainHtml5Audio: function() {
          var TT = this || rT;
          if (TT._html5AudioPool.length) return TT._html5AudioPool.pop();
          var wT = (new Audio).play();
          return wT && "undefined" !== typeof Promise && (wT instanceof Promise || "function" === typeof wT.then) && wT.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(TT) {
          var wT = this || rT;
          return TT._unlocked && wT._html5AudioPool.push(TT), wT
        },
        _autoSuspend: function() {
          var TT = this;
          if (TT.autoSuspend && TT.ctx && "undefined" !== typeof TT.ctx.suspend && rT.usingWebAudio) {
            for (var wT = 0; wT < TT._howls.length; wT++)
              if (TT._howls[wT]._webAudio)
                for (var NT = 0; NT < TT._howls[wT]._sounds.length; NT++)
                  if (!TT._howls[wT]._sounds[NT].Tm) return TT;
            return TT._suspendTimer && clearTimeout(TT._suspendTimer), TT._suspendTimer = setTimeout((function() {
              if (TT.autoSuspend) {
                TT._suspendTimer = null, TT.state = "suspending";
                var wT = function() {
                  TT.state = "suspended", TT._resumeAfterSuspend && (delete TT._resumeAfterSuspend, TT._autoResume())
                };
                TT.ctx.suspend().then(wT, wT)
              }
            }), 3e4), TT
          }
        },
        _autoResume: function() {
          var TT = this;
          if (TT.ctx && "undefined" !== typeof TT.ctx.resume && rT.usingWebAudio) return "running" === TT.state && "interrupted" !== TT.ctx.state && TT._suspendTimer ? (clearTimeout(TT._suspendTimer), TT._suspendTimer = null) : "suspended" === TT.state || "running" === TT.state && "interrupted" === TT.ctx.state ? (TT.ctx.resume().then((function() {
            TT.state = "running";
            for (var wT = 0; wT < TT._howls.length; wT++) TT._howls[wT]._emit("resume")
          })), TT._suspendTimer && (clearTimeout(TT._suspendTimer), TT._suspendTimer = null)) : "suspending" === TT.state && (TT._resumeAfterSuspend = !0), TT
        }
      };
      var rT = new yT,
        xT = function(TT) {
          TT.src && 0 !== TT.src.length ? this.init(TT) : console.error("An array of source files must be passed with any new Howl.")
        };
      xT.prototype = {
        init: function(TT) {
          var wT = this;
          return rT.ctx || WT(), wT._autoplay = TT.autoplay || !1, wT._format = "string" !== typeof TT.format ? TT.format : [TT.format], wT._html5 = TT.html5 || !1, wT._muted = TT.mute || !1, wT._loop = TT.loop || !1, wT._pool = TT.pool || 5, wT._preload = "boolean" !== typeof TT.preload && "metadata" !== TT.preload || TT.preload, wT._rate = TT.rate || 1, wT._sprite = TT.sprite || {}, wT._src = "string" !== typeof TT.src ? TT.src : [TT.src], wT._volume = void 0 !== TT.volume ? TT.volume : 1, wT._xhr = {
            method: TT.xhr && TT.xhr.method ? TT.xhr.method : "GET",
            headers: TT.xhr && TT.xhr.headers ? TT.xhr.headers : null,
            withCredentials: !(!TT.xhr || !TT.xhr.withCredentials) && TT.xhr.withCredentials
          }, wT._duration = 0, wT._state = "unloaded", wT._sounds = [], wT._endTimers = {}, wT._queue = [], wT._playLock = !1, wT._onend = TT.onend ? [{
            ih: TT.onend
          }] : [], wT._onfade = TT.onfade ? [{
            ih: TT.onfade
          }] : [], wT._onload = TT.onload ? [{
            ih: TT.onload
          }] : [], wT._onloaderror = TT.onloaderror ? [{
            ih: TT.onloaderror
          }] : [], wT._onplayerror = TT.onplayerror ? [{
            ih: TT.onplayerror
          }] : [], wT._onpause = TT.onpause ? [{
            ih: TT.onpause
          }] : [], wT._onplay = TT.onplay ? [{
            ih: TT.onplay
          }] : [], wT._onstop = TT.onstop ? [{
            ih: TT.onstop
          }] : [], wT._onmute = TT.onmute ? [{
            ih: TT.onmute
          }] : [], wT._onvolume = TT.onvolume ? [{
            ih: TT.onvolume
          }] : [], wT._onrate = TT.onrate ? [{
            ih: TT.onrate
          }] : [], wT._onseek = TT.onseek ? [{
            ih: TT.onseek
          }] : [], wT._onunlock = TT.onunlock ? [{
            ih: TT.onunlock
          }] : [], wT._onresume = [], wT._webAudio = rT.usingWebAudio && !wT._html5, "undefined" !== typeof rT.ctx && rT.ctx && rT.autoUnlock && rT._unlockAudio(), rT._howls.push(wT), wT._autoplay && wT._queue.push({
            event: "play",
            action: function() {
              wT.play()
            }
          }), wT._preload && "none" !== wT._preload && wT.load(), wT
        },
        load: function() {
          var TT = this,
            wT = null;
          if (rT.noAudio) TT._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof TT._src && (TT._src = [TT._src]);
            for (var NT = 0; NT < TT._src.length; NT++) {
              var dT, yT;
              if (TT._format && TT._format[NT]) dT = TT._format[NT];
              else {
                if ("string" !== typeof(yT = TT._src[NT])) {
                  TT._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(dT = /^data:audio\/([^;,]+);/i.exec(yT)) || (dT = /\.([^.]+)$/.exec(yT.split("?", 1)[0])), dT && (dT = dT[1].toLowerCase())
              }
              if (dT || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), dT && rT.codecs(dT)) {
                wT = TT._src[NT];
                break
              }
            }
            if (wT) return TT._src = wT, TT._state = "loading", "https:" === window.location.protocol && "http:" === wT.slice(0, 5) && (TT._html5 = !0, TT._webAudio = !1), new YT(TT), TT._webAudio && oT(TT), TT;
            TT._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(TT, wT) {
          var NT = this,
            dT = null;
          if ("number" === typeof TT) dT = TT, TT = null;
          else {
            if ("string" === typeof TT && "loaded" === NT._state && !NT._sprite[TT]) return null;
            if ("undefined" === typeof TT && (TT = "__default", !NT._playLock)) {
              for (var yT = 0, xT = 0; xT < NT._sounds.length; xT++) NT._sounds[xT].Tm && !NT._sounds[xT]._ended && (yT++, dT = NT._sounds[xT]._id);
              1 === yT ? TT = null : dT = null
            }
          }
          var YT = dT ? NT._soundById(dT) : NT._inactiveSound();
          if (!YT) return null;
          if (dT && !TT && (TT = YT._sprite || "__default"), "loaded" !== NT._state) {
            YT._sprite = TT, YT._ended = !1;
            var GT = YT._id;
            return NT._queue.push({
              event: "play",
              action: function() {
                NT.play(GT)
              }
            }), GT
          }
          if (dT && !YT.Tm) return wT || NT._loadQueue("play"), YT._id;
          NT._webAudio && rT._autoResume();
          var oT = Math.max(0, YT._seek > 0 ? YT._seek : NT._sprite[TT][0] / 1e3),
            VT = Math.max(0, (NT._sprite[TT][0] + NT._sprite[TT][1]) / 1e3 - oT),
            hT = 1e3 * VT / Math.abs(YT._rate),
            mT = NT._sprite[TT][0] / 1e3,
            WT = (NT._sprite[TT][0] + NT._sprite[TT][1]) / 1e3;
          YT._sprite = TT, YT._ended = !1;
          var BT = function() {
            YT.Tm = !1, YT._seek = oT, YT._start = mT, YT._stop = WT, YT._loop = !(!YT._loop && !NT._sprite[TT][2])
          };
          if (!(oT >= WT)) {
            var FT = YT._node;
            if (NT._webAudio) {
              var RT = function() {
                NT._playLock = !1, BT(), NT._refreshBuffer(YT);
                var TT = YT._muted || NT._muted ? 0 : YT._volume;
                FT.gain.setValueAtTime(TT, rT.ctx.currentTime), YT._playStart = rT.ctx.currentTime, "undefined" === typeof FT.bufferSource.start ? YT._loop ? FT.bufferSource.noteGrainOn(0, oT, 86400) : FT.bufferSource.noteGrainOn(0, oT, VT) : YT._loop ? FT.bufferSource.start(0, oT, 86400) : FT.bufferSource.start(0, oT, VT), hT !== 1 / 0 && (NT._endTimers[YT._id] = setTimeout(NT._ended.bind(NT, YT), hT)), wT || setTimeout((function() {
                  NT._emit("play", YT._id), NT._loadQueue()
                }), 0)
              };
              "running" === rT.state && "interrupted" !== rT.ctx.state ? RT() : (NT._playLock = !0, NT.once("resume", RT), NT._clearTimer(YT._id))
            } else {
              var ST = function() {
                FT.currentTime = oT, FT.muted = YT._muted || NT._muted || rT._muted || FT.muted, FT.volume = YT._volume * rT.volume(), FT.playbackRate = YT._rate;
                try {
                  var dT = FT.play();
                  if (dT && "undefined" !== typeof Promise && (dT instanceof Promise || "function" === typeof dT.then) ? (NT._playLock = !0, BT(), dT.then((function() {
                      NT._playLock = !1, FT._unlocked = !0, wT ? NT._loadQueue() : NT._emit("play", YT._id)
                    })).catch((function() {
                      NT._playLock = !1, NT._emit("playerror", YT._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), YT._ended = !0, YT.Tm = !0
                    }))) : wT || (NT._playLock = !1, BT(), NT._emit("play", YT._id)), FT.playbackRate = YT._rate, FT.paused) return void NT._emit("playerror", YT._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== TT || YT._loop ? NT._endTimers[YT._id] = setTimeout(NT._ended.bind(NT, YT), hT) : (NT._endTimers[YT._id] = function() {
                    NT._ended(YT), FT.removeEventListener("ended", NT._endTimers[YT._id], !1)
                  }, FT.addEventListener("ended", NT._endTimers[YT._id], !1))
                } catch (yT) {
                  NT._emit("playerror", YT._id, yT)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === FT.src && (FT.src = NT._src, FT.load());
              var AT = window && window.ejecta || !FT.readyState && rT._navigator.isCocoonJS;
              if (FT.readyState >= 3 || AT) ST();
              else {
                NT._playLock = !0, NT._state = "loading";
                var DT = function() {
                  NT._state = "loaded", ST(), FT.removeEventListener(rT._canPlayEvent, DT, !1)
                };
                FT.addEventListener(rT._canPlayEvent, DT, !1), NT._clearTimer(YT._id)
              }
            }
            return YT._id
          }
          NT._ended(YT)
        },
        pause: function(TT) {
          var wT = this;
          if ("loaded" !== wT._state || wT._playLock) return wT._queue.push({
            event: "pause",
            action: function() {
              wT.pause(TT)
            }
          }), wT;
          for (var NT = wT._getSoundIds(TT), dT = 0; dT < NT.length; dT++) {
            wT._clearTimer(NT[dT]);
            var yT = wT._soundById(NT[dT]);
            if (yT && !yT.Tm && (yT._seek = wT.seek(NT[dT]), yT._rateSeek = 0, yT.Tm = !0, wT._stopFade(NT[dT]), yT._node))
              if (wT._webAudio) {
                if (!yT._node.bufferSource) continue;
                "undefined" === typeof yT._node.bufferSource.stop ? yT._node.bufferSource.noteOff(0) : yT._node.bufferSource.stop(0), wT._cleanBuffer(yT._node)
              } else isNaN(yT._node.duration) && yT._node.duration !== 1 / 0 || yT._node.pause();
            arguments[1] || wT._emit("pause", yT ? yT._id : null)
          }
          return wT
        },
        stop: function(TT, wT) {
          var NT = this;
          if ("loaded" !== NT._state || NT._playLock) return NT._queue.push({
            event: "stop",
            action: function() {
              NT.stop(TT)
            }
          }), NT;
          for (var dT = NT._getSoundIds(TT), yT = 0; yT < dT.length; yT++) {
            NT._clearTimer(dT[yT]);
            var rT = NT._soundById(dT[yT]);
            rT && (rT._seek = rT._start || 0, rT._rateSeek = 0, rT.Tm = !0, rT._ended = !0, NT._stopFade(dT[yT]), rT._node && (NT._webAudio ? rT._node.bufferSource && ("undefined" === typeof rT._node.bufferSource.stop ? rT._node.bufferSource.noteOff(0) : rT._node.bufferSource.stop(0), NT._cleanBuffer(rT._node)) : isNaN(rT._node.duration) && rT._node.duration !== 1 / 0 || (rT._node.currentTime = rT._start || 0, rT._node.pause(), rT._node.duration === 1 / 0 && NT._clearSound(rT._node))), wT || NT._emit("stop", rT._id))
          }
          return NT
        },
        mute: function(TT, wT) {
          var NT = this;
          if ("loaded" !== NT._state || NT._playLock) return NT._queue.push({
            event: "mute",
            action: function() {
              NT.mute(TT, wT)
            }
          }), NT;
          if ("undefined" === typeof wT) {
            if ("boolean" !== typeof TT) return NT._muted;
            NT._muted = TT
          }
          for (var dT = NT._getSoundIds(wT), yT = 0; yT < dT.length; yT++) {
            var xT = NT._soundById(dT[yT]);
            xT && (xT._muted = TT, xT._interval && NT._stopFade(xT._id), NT._webAudio && xT._node ? xT._node.gain.setValueAtTime(TT ? 0 : xT._volume, rT.ctx.currentTime) : xT._node && (xT._node.muted = !!rT._muted || TT), NT._emit("mute", xT._id))
          }
          return NT
        },
        volume: function() {
          var TT, wT, NT, dT = this,
            yT = arguments;
          if (0 === yT.length) return dT._volume;
          if (1 === yT.length || 2 === yT.length && "undefined" === typeof yT[1] ? dT._getSoundIds().indexOf(yT[0]) >= 0 ? wT = parseInt(yT[0], 10) : TT = parseFloat(yT[0]) : yT.length >= 2 && (TT = parseFloat(yT[0]), wT = parseInt(yT[1], 10)), !("undefined" !== typeof TT && TT >= 0 && TT <= 1)) return (NT = wT ? dT._soundById(wT) : dT._sounds[0]) ? NT._volume : 0;
          if ("loaded" !== dT._state || dT._playLock) return dT._queue.push({
            event: "volume",
            action: function() {
              dT.volume.apply(dT, yT)
            }
          }), dT;
          "undefined" === typeof wT && (dT._volume = TT), wT = dT._getSoundIds(wT);
          for (var xT = 0; xT < wT.length; xT++)(NT = dT._soundById(wT[xT])) && (NT._volume = TT, yT[2] || dT._stopFade(wT[xT]), dT._webAudio && NT._node && !NT._muted ? NT._node.gain.setValueAtTime(TT, rT.ctx.currentTime) : NT._node && !NT._muted && (NT._node.volume = TT * rT.volume()), dT._emit("volume", NT._id));
          return dT
        },
        fade: function(TT, wT, NT, dT) {
          var yT = this;
          if ("loaded" !== yT._state || yT._playLock) return yT._queue.push({
            event: "fade",
            action: function() {
              yT.fade(TT, wT, NT, dT)
            }
          }), yT;
          TT = Math.min(Math.max(0, parseFloat(TT)), 1), wT = Math.min(Math.max(0, parseFloat(wT)), 1), NT = parseFloat(NT), yT.volume(TT, dT);
          for (var xT = yT._getSoundIds(dT), YT = 0; YT < xT.length; YT++) {
            var GT = yT._soundById(xT[YT]);
            if (GT) {
              if (dT || yT._stopFade(xT[YT]), yT._webAudio && !GT._muted) {
                var oT = rT.ctx.currentTime,
                  VT = oT + NT / 1e3;
                GT._volume = TT, GT._node.gain.setValueAtTime(TT, oT), GT._node.gain.linearRampToValueAtTime(wT, VT)
              }
              yT._startFadeInterval(GT, TT, wT, NT, xT[YT], "undefined" === typeof dT)
            }
          }
          return yT
        },
        _startFadeInterval: function(TT, wT, NT, dT, yT, rT) {
          var xT = this,
            YT = wT,
            GT = NT - wT,
            oT = Math.abs(GT / .01),
            VT = Math.max(4, oT > 0 ? dT / oT : dT),
            hT = Date.now();
          TT._fadeTo = NT, TT._interval = setInterval((function() {
            var yT = (Date.now() - hT) / dT;
            hT = Date.now(), YT += GT * yT, YT = Math.round(100 * YT) / 100, YT = GT < 0 ? Math.max(NT, YT) : Math.min(NT, YT), xT._webAudio ? TT._volume = YT : xT.volume(YT, TT._id, !0), rT && (xT._volume = YT), (NT < wT && YT <= NT || NT > wT && YT >= NT) && (clearInterval(TT._interval), TT._interval = null, TT._fadeTo = null, xT.volume(NT, TT._id), xT._emit("fade", TT._id))
          }), VT)
        },
        _stopFade: function(TT) {
          var wT = this,
            NT = wT._soundById(TT);
          return NT && NT._interval && (wT._webAudio && NT._node.gain.cancelScheduledValues(rT.ctx.currentTime), clearInterval(NT._interval), NT._interval = null, wT.volume(NT._fadeTo, TT), NT._fadeTo = null, wT._emit("fade", TT)), wT
        },
        loop: function() {
          var TT, wT, NT, dT = this,
            yT = arguments;
          if (0 === yT.length) return dT._loop;
          if (1 === yT.length) {
            if ("boolean" !== typeof yT[0]) return !!(NT = dT._soundById(parseInt(yT[0], 10))) && NT._loop;
            TT = yT[0], dT._loop = TT
          } else 2 === yT.length && (TT = yT[0], wT = parseInt(yT[1], 10));
          for (var rT = dT._getSoundIds(wT), xT = 0; xT < rT.length; xT++)(NT = dT._soundById(rT[xT])) && (NT._loop = TT, dT._webAudio && NT._node && NT._node.bufferSource && (NT._node.bufferSource.loop = TT, TT && (NT._node.bufferSource.loopStart = NT._start || 0, NT._node.bufferSource.loopEnd = NT._stop, dT.playing(rT[xT]) && (dT.pause(rT[xT], !0), dT.play(rT[xT], !0)))));
          return dT
        },
        rate: function() {
          var TT, wT, NT, dT = this,
            yT = arguments;
          if (0 === yT.length) wT = dT._sounds[0]._id;
          else if (1 === yT.length) {
            dT._getSoundIds().indexOf(yT[0]) >= 0 ? wT = parseInt(yT[0], 10) : TT = parseFloat(yT[0])
          } else 2 === yT.length && (TT = parseFloat(yT[0]), wT = parseInt(yT[1], 10));
          if ("number" !== typeof TT) return (NT = dT._soundById(wT)) ? NT._rate : dT._rate;
          if ("loaded" !== dT._state || dT._playLock) return dT._queue.push({
            event: "rate",
            action: function() {
              dT.rate.apply(dT, yT)
            }
          }), dT;
          "undefined" === typeof wT && (dT._rate = TT), wT = dT._getSoundIds(wT);
          for (var xT = 0; xT < wT.length; xT++)
            if (NT = dT._soundById(wT[xT])) {
              dT.playing(wT[xT]) && (NT._rateSeek = dT.seek(wT[xT]), NT._playStart = dT._webAudio ? rT.ctx.currentTime : NT._playStart), NT._rate = TT, dT._webAudio && NT._node && NT._node.bufferSource ? NT._node.bufferSource.playbackRate.setValueAtTime(TT, rT.ctx.currentTime) : NT._node && (NT._node.playbackRate = TT);
              var YT = dT.seek(wT[xT]),
                GT = 1e3 * ((dT._sprite[NT._sprite][0] + dT._sprite[NT._sprite][1]) / 1e3 - YT) / Math.abs(NT._rate);
              !dT._endTimers[wT[xT]] && NT.Tm || (dT._clearTimer(wT[xT]), dT._endTimers[wT[xT]] = setTimeout(dT._ended.bind(dT, NT), GT)), dT._emit("rate", NT._id)
            } return dT
        },
        seek: function() {
          var TT, wT, NT = this,
            dT = arguments;
          if (0 === dT.length) NT._sounds.length && (wT = NT._sounds[0]._id);
          else if (1 === dT.length) {
            NT._getSoundIds().indexOf(dT[0]) >= 0 ? wT = parseInt(dT[0], 10) : NT._sounds.length && (wT = NT._sounds[0]._id, TT = parseFloat(dT[0]))
          } else 2 === dT.length && (TT = parseFloat(dT[0]), wT = parseInt(dT[1], 10));
          if ("undefined" === typeof wT) return 0;
          if ("number" === typeof TT && ("loaded" !== NT._state || NT._playLock)) return NT._queue.push({
            event: "seek",
            action: function() {
              NT.seek.apply(NT, dT)
            }
          }), NT;
          var yT = NT._soundById(wT);
          if (yT) {
            if (!("number" === typeof TT && TT >= 0)) {
              if (NT._webAudio) {
                var xT = NT.playing(wT) ? rT.ctx.currentTime - yT._playStart : 0,
                  YT = yT._rateSeek ? yT._rateSeek - yT._seek : 0;
                return yT._seek + (YT + xT * Math.abs(yT._rate))
              }
              return yT._node.currentTime
            }
            var GT = NT.playing(wT);
            GT && NT.pause(wT, !0), yT._seek = TT, yT._ended = !1, NT._clearTimer(wT), NT._webAudio || !yT._node || isNaN(yT._node.duration) || (yT._node.currentTime = TT);
            var oT = function() {
              GT && NT.play(wT, !0), NT._emit("seek", wT)
            };
            if (GT && !NT._webAudio) {
              var VT = function() {
                NT._playLock ? setTimeout(VT, 0) : oT()
              };
              setTimeout(VT, 0)
            } else oT()
          }
          return NT
        },
        playing: function(TT) {
          var wT = this;
          if ("number" === typeof TT) {
            var NT = wT._soundById(TT);
            return !!NT && !NT.Tm
          }
          for (var dT = 0; dT < wT._sounds.length; dT++)
            if (!wT._sounds[dT].Tm) return !0;
          return !1
        },
        duration: function(TT) {
          var wT = this,
            NT = wT._duration,
            dT = wT._soundById(TT);
          return dT && (NT = wT._sprite[dT._sprite][1] / 1e3), NT
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var TT = this, wT = TT._sounds, NT = 0; NT < wT.length; NT++) wT[NT].Tm || TT.stop(wT[NT]._id), TT._webAudio || (TT._clearSound(wT[NT]._node), wT[NT]._node.removeEventListener("error", wT[NT]._errorFn, !1), wT[NT]._node.removeEventListener(rT._canPlayEvent, wT[NT]._loadFn, !1), wT[NT]._node.removeEventListener("ended", wT[NT]._endFn, !1), rT._releaseHtml5Audio(wT[NT]._node)), delete wT[NT]._node, TT._clearTimer(wT[NT]._id);
          var dT = rT._howls.indexOf(TT);
          dT >= 0 && rT._howls.splice(dT, 1);
          var yT = !0;
          for (NT = 0; NT < rT._howls.length; NT++)
            if (rT._howls[NT]._src === TT._src || TT._src.indexOf(rT._howls[NT]._src) >= 0) {
              yT = !1;
              break
            } return GT && yT && delete GT[TT._src], rT.noAudio = !1, TT._state = "unloaded", TT._sounds = [], TT = null, null
        },
        on: function(TT, wT, NT, dT) {
          var yT = this["_on" + TT];
          return "function" === typeof wT && yT.push(dT ? {
            id: NT,
            ih: wT,
            once: dT
          } : {
            id: NT,
            ih: wT
          }), this
        },
        off: function(TT, wT, NT) {
          var dT = this,
            yT = dT["_on" + TT],
            rT = 0;
          if ("number" === typeof wT && (NT = wT, wT = null), wT || NT)
            for (rT = 0; rT < yT.length; rT++) {
              var xT = NT === yT[rT].id;
              if (wT === yT[rT].ih && xT || !wT && xT) {
                yT.splice(rT, 1);
                break
              }
            } else if (TT) dT["_on" + TT] = [];
            else {
              var YT = Object.keys(dT);
              for (rT = 0; rT < YT.length; rT++) 0 === YT[rT].indexOf("_on") && Array.isArray(dT[YT[rT]]) && (dT[YT[rT]] = [])
            } return dT
        },
        once: function(TT, wT, NT) {
          return this.on(TT, wT, NT, 1), this
        },
        _emit: function(TT, wT, NT) {
          for (var dT = this, yT = dT["_on" + TT], rT = yT.length - 1; rT >= 0; rT--) yT[rT].id && yT[rT].id !== wT && "load" !== TT || (setTimeout(function(TT) {
            TT.call(this, wT, NT)
          }.bind(dT, yT[rT].ih), 0), yT[rT].once && dT.off(TT, yT[rT].ih, yT[rT].id));
          return dT._loadQueue(TT), dT
        },
        _loadQueue: function(TT) {
          var wT = this;
          if (wT._queue.length > 0) {
            var NT = wT._queue[0];
            NT.event === TT && (wT._queue.shift(), wT._loadQueue()), TT || NT.action()
          }
          return wT
        },
        _ended: function(TT) {
          var wT = this,
            NT = TT._sprite;
          if (!wT._webAudio && TT._node && !TT._node.paused && !TT._node.ended && TT._node.currentTime < TT._stop) return setTimeout(wT._ended.bind(wT, TT), 100), wT;
          var dT = !(!TT._loop && !wT._sprite[NT][2]);
          if (wT._emit("end", TT._id), !wT._webAudio && dT && wT.stop(TT._id, !0).play(TT._id), wT._webAudio && dT) {
            wT._emit("play", TT._id), TT._seek = TT._start || 0, TT._rateSeek = 0, TT._playStart = rT.ctx.currentTime;
            var yT = 1e3 * (TT._stop - TT._start) / Math.abs(TT._rate);
            wT._endTimers[TT._id] = setTimeout(wT._ended.bind(wT, TT), yT)
          }
          return wT._webAudio && !dT && (TT.Tm = !0, TT._ended = !0, TT._seek = TT._start || 0, TT._rateSeek = 0, wT._clearTimer(TT._id), wT._cleanBuffer(TT._node), rT._autoSuspend()), wT._webAudio || dT || wT.stop(TT._id, !0), wT
        },
        _clearTimer: function(TT) {
          var wT = this;
          if (wT._endTimers[TT]) {
            if ("function" !== typeof wT._endTimers[TT]) clearTimeout(wT._endTimers[TT]);
            else {
              var NT = wT._soundById(TT);
              NT && NT._node && NT._node.removeEventListener("ended", wT._endTimers[TT], !1)
            }
            delete wT._endTimers[TT]
          }
          return wT
        },
        _soundById: function(TT) {
          for (var wT = this, NT = 0; NT < wT._sounds.length; NT++)
            if (TT === wT._sounds[NT]._id) return wT._sounds[NT];
          return null
        },
        _inactiveSound: function() {
          var TT = this;
          TT._drain();
          for (var wT = 0; wT < TT._sounds.length; wT++)
            if (TT._sounds[wT]._ended) return TT._sounds[wT].reset();
          return new YT(TT)
        },
        _drain: function() {
          var TT = this,
            wT = TT._pool,
            NT = 0,
            dT = 0;
          if (!(TT._sounds.length < wT)) {
            for (dT = 0; dT < TT._sounds.length; dT++) TT._sounds[dT]._ended && NT++;
            for (dT = TT._sounds.length - 1; dT >= 0; dT--) {
              if (NT <= wT) return;
              TT._sounds[dT]._ended && (TT._webAudio && TT._sounds[dT]._node && TT._sounds[dT]._node.disconnect(0), TT._sounds.splice(dT, 1), NT--)
            }
          }
        },
        _getSoundIds: function(TT) {
          if ("undefined" === typeof TT) {
            for (var wT = [], NT = 0; NT < this._sounds.length; NT++) wT.push(this._sounds[NT]._id);
            return wT
          }
          return [TT]
        },
        _refreshBuffer: function(TT) {
          return TT._node.bufferSource = rT.ctx.createBufferSource(), TT._node.bufferSource.buffer = GT[this._src], TT._panner ? TT._node.bufferSource.connect(TT._panner) : TT._node.bufferSource.connect(TT._node), TT._node.bufferSource.loop = TT._loop, TT._loop && (TT._node.bufferSource.loopStart = TT._start || 0, TT._node.bufferSource.loopEnd = TT._stop || 0), TT._node.bufferSource.playbackRate.setValueAtTime(TT._rate, rT.ctx.currentTime), this
        },
        _cleanBuffer: function(TT) {
          var wT = rT._navigator && rT._navigator.vendor.indexOf("Apple") >= 0;
          if (rT._scratchBuffer && TT.bufferSource && (TT.bufferSource.onended = null, TT.bufferSource.disconnect(0), wT)) try {
            TT.bufferSource.buffer = rT._scratchBuffer
          } catch (NT) {}
          return TT.bufferSource = null, this
        },
        _clearSound: function(TT) {
          /MSIE |Trident\//.test(rT._navigator && rT._navigator.userAgent) || (TT.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var YT = function(TT) {
        this._parent = TT, this.init()
      };
      YT.prototype = {
        init: function() {
          var TT = this,
            wT = TT._parent;
          return TT._muted = wT._muted, TT._loop = wT._loop, TT._volume = wT._volume, TT._rate = wT._rate, TT._seek = 0, TT.Tm = !0, TT._ended = !0, TT._sprite = "__default", TT._id = ++rT._counter, wT._sounds.push(TT), TT.create(), TT
        },
        create: function() {
          var TT = this,
            wT = TT._parent,
            NT = rT._muted || TT._muted || TT._parent._muted ? 0 : TT._volume;
          return wT._webAudio ? (TT._node = "undefined" === typeof rT.ctx.createGain ? rT.ctx.createGainNode() : rT.ctx.createGain(), TT._node.gain.setValueAtTime(NT, rT.ctx.currentTime), TT._node.paused = !0, TT._node.connect(rT.masterGain)) : rT.noAudio || (TT._node = rT._obtainHtml5Audio(), TT._errorFn = TT._errorListener.bind(TT), TT._node.addEventListener("error", TT._errorFn, !1), TT._loadFn = TT._loadListener.bind(TT), TT._node.addEventListener(rT._canPlayEvent, TT._loadFn, !1), TT._endFn = TT._endListener.bind(TT), TT._node.addEventListener("ended", TT._endFn, !1), TT._node.src = wT._src, TT._node.preload = !0 === wT._preload ? "auto" : wT._preload, TT._node.volume = NT * rT.volume(), TT._node.load()), TT
        },
        reset: function() {
          var TT = this,
            wT = TT._parent;
          return TT._muted = wT._muted, TT._loop = wT._loop, TT._volume = wT._volume, TT._rate = wT._rate, TT._seek = 0, TT._rateSeek = 0, TT.Tm = !0, TT._ended = !0, TT._sprite = "__default", TT._id = ++rT._counter, TT
        },
        _errorListener: function() {
          var TT = this;
          TT._parent._emit("loaderror", TT._id, TT._node.error ? TT._node.error.code : 0), TT._node.removeEventListener("error", TT._errorFn, !1)
        },
        _loadListener: function() {
          var TT = this,
            wT = TT._parent;
          wT._duration = Math.ceil(10 * TT._node.duration) / 10, 0 === Object.keys(wT._sprite).length && (wT._sprite = {
            __default: [0, 1e3 * wT._duration]
          }), "loaded" !== wT._state && (wT._state = "loaded", wT._emit("load"), wT._loadQueue()), TT._node.removeEventListener(rT._canPlayEvent, TT._loadFn, !1)
        },
        _endListener: function() {
          var TT = this,
            wT = TT._parent;
          wT._duration === 1 / 0 && (wT._duration = Math.ceil(10 * TT._node.duration) / 10, wT._sprite.__default[1] === 1 / 0 && (wT._sprite.__default[1] = 1e3 * wT._duration), wT._ended(TT)), TT._node.removeEventListener("ended", TT._endFn, !1)
        }
      };
      var GT = {},
        oT = function(TT) {
          var wT = TT._src;
          if (GT[wT]) return TT._duration = GT[wT].duration, void mT(TT);
          if (/^data:[^;]+;base64,/.test(wT)) {
            for (var NT = atob(wT.split(",")[1]), dT = new Uint8Array(NT.length), yT = 0; yT < NT.length; ++yT) dT[yT] = NT.charCodeAt(yT);
            hT(dT.buffer, TT)
          } else {
            var rT = new XMLHttpRequest;
            rT.open(TT._xhr.method, wT, !0), rT.withCredentials = TT._xhr.withCredentials, rT.responseType = "arraybuffer", TT._xhr.headers && Object.keys(TT._xhr.headers).forEach((function(wT) {
              rT.setRequestHeader(wT, TT._xhr.headers[wT])
            })), rT.onload = function() {
              var wT = (rT.status + "")[0];
              "0" === wT || "2" === wT || "3" === wT ? hT(rT.response, TT) : TT._emit("loaderror", null, "Failed loading audio file with status: " + rT.status + ".")
            }, rT.onerror = function() {
              TT._webAudio && (TT._html5 = !0, TT._webAudio = !1, TT._sounds = [], delete GT[wT], TT.load())
            }, VT(rT)
          }
        },
        VT = function(TT) {
          try {
            TT.send()
          } catch (wT) {
            TT.onerror()
          }
        },
        hT = function(TT, wT) {
          var NT = function() {
              wT._emit("loaderror", null, "Decoding audio data failed.")
            },
            dT = function(TT) {
              TT && wT._sounds.length > 0 ? (GT[wT._src] = TT, mT(wT, TT)) : NT()
            };
          "undefined" !== typeof Promise && 1 === rT.ctx.decodeAudioData.length ? rT.ctx.decodeAudioData(TT).then(dT).catch(NT) : rT.ctx.decodeAudioData(TT, dT, NT)
        },
        mT = function(TT, wT) {
          wT && !TT._duration && (TT._duration = wT.duration), 0 === Object.keys(TT._sprite).length && (TT._sprite = {
            __default: [0, 1e3 * TT._duration]
          }), "loaded" !== TT._state && (TT._state = "loaded", TT._emit("load"), TT._loadQueue())
        },
        WT = function() {
          if (rT.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? rT.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? rT.ctx = new webkitAudioContext : rT.usingWebAudio = !1
            } catch (yT) {
              rT.usingWebAudio = !1
            }
            rT.ctx || (rT.usingWebAudio = !1);
            var TT = /iP(hone|od|ad)/.test(rT._navigator && rT._navigator.platform),
              wT = rT._navigator && rT._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              NT = wT ? parseInt(wT[1], 10) : null;
            if (TT && NT && NT < 9) {
              var dT = /safari/.test(rT._navigator && rT._navigator.userAgent.toLowerCase());
              rT._navigator && !dT && (rT.usingWebAudio = !1)
            }
            rT.usingWebAudio && (rT.masterGain = "undefined" === typeof rT.ctx.createGain ? rT.ctx.createGainNode() : rT.ctx.createGain(), rT.masterGain.gain.setValueAtTime(rT._muted ? 0 : rT._volume, rT.ctx.currentTime), rT.masterGain.connect(rT.ctx.destination)), rT._setup()
          }
        };
      void 0 === (dT = function() {
        return {
          Howler: rT,
          Howl: xT
        }
      }.apply(wT, [])) || (TT.exports = dT), wT.Howler = rT, wT.Howl = xT, "undefined" !== typeof NT.g ? (NT.g.HowlerGlobal = yT, NT.g.Howler = rT, NT.g.Howl = xT, NT.g.Sound = YT) : "undefined" !== typeof window && (window.HowlerGlobal = yT, window.Howler = rT, window.Howl = xT, window.Sound = YT)
    }(),
    function() {
      var TT;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(TT) {
        var wT = this;
        if (!wT.ctx || !wT.ctx.listener) return wT;
        for (var NT = wT._howls.length - 1; NT >= 0; NT--) wT._howls[NT].stereo(TT);
        return wT
      }, HowlerGlobal.prototype.pos = function(TT, wT, NT) {
        var dT = this;
        return dT.ctx && dT.ctx.listener ? (wT = "number" !== typeof wT ? dT._pos[1] : wT, NT = "number" !== typeof NT ? dT._pos[2] : NT, "number" !== typeof TT ? dT._pos : (dT._pos = [TT, wT, NT], "undefined" !== typeof dT.ctx.listener.positionX ? (dT.ctx.listener.positionX.setTargetAtTime(dT._pos[0], Howler.ctx.currentTime, .1), dT.ctx.listener.positionY.setTargetAtTime(dT._pos[1], Howler.ctx.currentTime, .1), dT.ctx.listener.positionZ.setTargetAtTime(dT._pos[2], Howler.ctx.currentTime, .1)) : dT.ctx.listener.setPosition(dT._pos[0], dT._pos[1], dT._pos[2]), dT)) : dT
      }, HowlerGlobal.prototype.orientation = function(TT, wT, NT, dT, yT, rT) {
        var xT = this;
        if (!xT.ctx || !xT.ctx.listener) return xT;
        var YT = xT._orientation;
        return wT = "number" !== typeof wT ? YT[1] : wT, NT = "number" !== typeof NT ? YT[2] : NT, dT = "number" !== typeof dT ? YT[3] : dT, yT = "number" !== typeof yT ? YT[4] : yT, rT = "number" !== typeof rT ? YT[5] : rT, "number" !== typeof TT ? YT : (xT._orientation = [TT, wT, NT, dT, yT, rT], "undefined" !== typeof xT.ctx.listener.forwardX ? (xT.ctx.listener.forwardX.setTargetAtTime(TT, Howler.ctx.currentTime, .1), xT.ctx.listener.forwardY.setTargetAtTime(wT, Howler.ctx.currentTime, .1), xT.ctx.listener.forwardZ.setTargetAtTime(NT, Howler.ctx.currentTime, .1), xT.ctx.listener.upX.setTargetAtTime(dT, Howler.ctx.currentTime, .1), xT.ctx.listener.upY.setTargetAtTime(yT, Howler.ctx.currentTime, .1), xT.ctx.listener.upZ.setTargetAtTime(rT, Howler.ctx.currentTime, .1)) : xT.ctx.listener.setOrientation(TT, wT, NT, dT, yT, rT), xT)
      }, Howl.prototype.init = (TT = Howl.prototype.init, function(wT) {
        var NT = this;
        return NT._orientation = wT.orientation || [1, 0, 0], NT._stereo = wT.stereo || null, NT._pos = wT.pos || null, NT._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof wT.coneInnerAngle ? wT.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof wT.coneOuterAngle ? wT.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof wT.coneOuterGain ? wT.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof wT.distanceModel ? wT.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof wT.maxDistance ? wT.maxDistance : 1e4,
          panningModel: "undefined" !== typeof wT.panningModel ? wT.panningModel : "HRTF",
          refDistance: "undefined" !== typeof wT.refDistance ? wT.refDistance : 1,
          rolloffFactor: "undefined" !== typeof wT.rolloffFactor ? wT.rolloffFactor : 1
        }, NT._onstereo = wT.onstereo ? [{
          ih: wT.onstereo
        }] : [], NT._onpos = wT.onpos ? [{
          ih: wT.onpos
        }] : [], NT._onorientation = wT.onorientation ? [{
          ih: wT.onorientation
        }] : [], TT.call(this, wT)
      }), Howl.prototype.stereo = function(TT, NT) {
        var dT = this;
        if (!dT._webAudio) return dT;
        if ("loaded" !== dT._state) return dT._queue.push({
          event: "stereo",
          action: function() {
            dT.stereo(TT, NT)
          }
        }), dT;
        var yT = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof NT) {
          if ("number" !== typeof TT) return dT._stereo;
          dT._stereo = TT, dT._pos = [TT, 0, 0]
        }
        for (var rT = dT._getSoundIds(NT), xT = 0; xT < rT.length; xT++) {
          var YT = dT._soundById(rT[xT]);
          if (YT) {
            if ("number" !== typeof TT) return YT._stereo;
            YT._stereo = TT, YT._pos = [TT, 0, 0], YT._node && (YT._pannerAttr.panningModel = "equalpower", YT._panner && YT._panner.pan || wT(YT, yT), "spatial" === yT ? "undefined" !== typeof YT._panner.positionX ? (YT._panner.positionX.setValueAtTime(TT, Howler.ctx.currentTime), YT._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), YT._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : YT._panner.setPosition(TT, 0, 0) : YT._panner.pan.setValueAtTime(TT, Howler.ctx.currentTime)), dT._emit("stereo", YT._id)
          }
        }
        return dT
      }, Howl.prototype.pos = function(TT, NT, dT, yT) {
        var rT = this;
        if (!rT._webAudio) return rT;
        if ("loaded" !== rT._state) return rT._queue.push({
          event: "pos",
          action: function() {
            rT.pos(TT, NT, dT, yT)
          }
        }), rT;
        if (NT = "number" !== typeof NT ? 0 : NT, dT = "number" !== typeof dT ? -.5 : dT, "undefined" === typeof yT) {
          if ("number" !== typeof TT) return rT._pos;
          rT._pos = [TT, NT, dT]
        }
        for (var xT = rT._getSoundIds(yT), YT = 0; YT < xT.length; YT++) {
          var GT = rT._soundById(xT[YT]);
          if (GT) {
            if ("number" !== typeof TT) return GT._pos;
            GT._pos = [TT, NT, dT], GT._node && (GT._panner && !GT._panner.pan || wT(GT, "spatial"), "undefined" !== typeof GT._panner.positionX ? (GT._panner.positionX.setValueAtTime(TT, Howler.ctx.currentTime), GT._panner.positionY.setValueAtTime(NT, Howler.ctx.currentTime), GT._panner.positionZ.setValueAtTime(dT, Howler.ctx.currentTime)) : GT._panner.setPosition(TT, NT, dT)), rT._emit("pos", GT._id)
          }
        }
        return rT
      }, Howl.prototype.orientation = function(TT, NT, dT, yT) {
        var rT = this;
        if (!rT._webAudio) return rT;
        if ("loaded" !== rT._state) return rT._queue.push({
          event: "orientation",
          action: function() {
            rT.orientation(TT, NT, dT, yT)
          }
        }), rT;
        if (NT = "number" !== typeof NT ? rT._orientation[1] : NT, dT = "number" !== typeof dT ? rT._orientation[2] : dT, "undefined" === typeof yT) {
          if ("number" !== typeof TT) return rT._orientation;
          rT._orientation = [TT, NT, dT]
        }
        for (var xT = rT._getSoundIds(yT), YT = 0; YT < xT.length; YT++) {
          var GT = rT._soundById(xT[YT]);
          if (GT) {
            if ("number" !== typeof TT) return GT._orientation;
            GT._orientation = [TT, NT, dT], GT._node && (GT._panner || (GT._pos || (GT._pos = rT._pos || [0, 0, -.5]), wT(GT, "spatial")), "undefined" !== typeof GT._panner.orientationX ? (GT._panner.orientationX.setValueAtTime(TT, Howler.ctx.currentTime), GT._panner.orientationY.setValueAtTime(NT, Howler.ctx.currentTime), GT._panner.orientationZ.setValueAtTime(dT, Howler.ctx.currentTime)) : GT._panner.setOrientation(TT, NT, dT)), rT._emit("orientation", GT._id)
          }
        }
        return rT
      }, Howl.prototype.pannerAttr = function() {
        var TT, NT, dT, yT = this,
          rT = arguments;
        if (!yT._webAudio) return yT;
        if (0 === rT.length) return yT._pannerAttr;
        if (1 === rT.length) {
          if ("object" !== typeof rT[0]) return (dT = yT._soundById(parseInt(rT[0], 10))) ? dT._pannerAttr : yT._pannerAttr;
          TT = rT[0], "undefined" === typeof NT && (TT.pannerAttr || (TT.pannerAttr = {
            coneInnerAngle: TT.coneInnerAngle,
            coneOuterAngle: TT.coneOuterAngle,
            coneOuterGain: TT.coneOuterGain,
            distanceModel: TT.distanceModel,
            maxDistance: TT.maxDistance,
            refDistance: TT.refDistance,
            rolloffFactor: TT.rolloffFactor,
            panningModel: TT.panningModel
          }), yT._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof TT.pannerAttr.coneInnerAngle ? TT.pannerAttr.coneInnerAngle : yT._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof TT.pannerAttr.coneOuterAngle ? TT.pannerAttr.coneOuterAngle : yT._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof TT.pannerAttr.coneOuterGain ? TT.pannerAttr.coneOuterGain : yT._coneOuterGain,
            distanceModel: "undefined" !== typeof TT.pannerAttr.distanceModel ? TT.pannerAttr.distanceModel : yT._distanceModel,
            maxDistance: "undefined" !== typeof TT.pannerAttr.maxDistance ? TT.pannerAttr.maxDistance : yT._maxDistance,
            refDistance: "undefined" !== typeof TT.pannerAttr.refDistance ? TT.pannerAttr.refDistance : yT._refDistance,
            rolloffFactor: "undefined" !== typeof TT.pannerAttr.rolloffFactor ? TT.pannerAttr.rolloffFactor : yT._rolloffFactor,
            panningModel: "undefined" !== typeof TT.pannerAttr.panningModel ? TT.pannerAttr.panningModel : yT._panningModel
          })
        } else 2 === rT.length && (TT = rT[0], NT = parseInt(rT[1], 10));
        for (var xT = yT._getSoundIds(NT), YT = 0; YT < xT.length; YT++)
          if (dT = yT._soundById(xT[YT])) {
            var GT = dT._pannerAttr;
            GT = {
              coneInnerAngle: "undefined" !== typeof TT.coneInnerAngle ? TT.coneInnerAngle : GT.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof TT.coneOuterAngle ? TT.coneOuterAngle : GT.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof TT.coneOuterGain ? TT.coneOuterGain : GT.coneOuterGain,
              distanceModel: "undefined" !== typeof TT.distanceModel ? TT.distanceModel : GT.distanceModel,
              maxDistance: "undefined" !== typeof TT.maxDistance ? TT.maxDistance : GT.maxDistance,
              refDistance: "undefined" !== typeof TT.refDistance ? TT.refDistance : GT.refDistance,
              rolloffFactor: "undefined" !== typeof TT.rolloffFactor ? TT.rolloffFactor : GT.rolloffFactor,
              panningModel: "undefined" !== typeof TT.panningModel ? TT.panningModel : GT.panningModel
            };
            var oT = dT._panner;
            oT ? (oT.coneInnerAngle = GT.coneInnerAngle, oT.coneOuterAngle = GT.coneOuterAngle, oT.coneOuterGain = GT.coneOuterGain, oT.distanceModel = GT.distanceModel, oT.maxDistance = GT.maxDistance, oT.refDistance = GT.refDistance, oT.rolloffFactor = GT.rolloffFactor, oT.panningModel = GT.panningModel) : (dT._pos || (dT._pos = yT._pos || [0, 0, -.5]), wT(dT, "spatial"))
          } return yT
      }, Sound.prototype.init = function(TT) {
        return function() {
          var wT = this,
            NT = wT._parent;
          wT._orientation = NT._orientation, wT._stereo = NT._stereo, wT._pos = NT._pos, wT._pannerAttr = NT._pannerAttr, TT.call(this), wT._stereo ? NT.stereo(wT._stereo) : wT._pos && NT.pos(wT._pos[0], wT._pos[1], wT._pos[2], wT._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(TT) {
        return function() {
          var wT = this,
            NT = wT._parent;
          return wT._orientation = NT._orientation, wT._stereo = NT._stereo, wT._pos = NT._pos, wT._pannerAttr = NT._pannerAttr, wT._stereo ? NT.stereo(wT._stereo) : wT._pos ? NT.pos(wT._pos[0], wT._pos[1], wT._pos[2], wT._id) : wT._panner && (wT._panner.disconnect(0), wT._panner = void 0, NT._refreshBuffer(wT)), TT.call(this)
        }
      }(Sound.prototype.reset);
      var wT = function(TT, wT) {
        "spatial" === (wT = wT || "spatial") ? (TT._panner = Howler.ctx.createPanner(), TT._panner.coneInnerAngle = TT._pannerAttr.coneInnerAngle, TT._panner.coneOuterAngle = TT._pannerAttr.coneOuterAngle, TT._panner.coneOuterGain = TT._pannerAttr.coneOuterGain, TT._panner.distanceModel = TT._pannerAttr.distanceModel, TT._panner.maxDistance = TT._pannerAttr.maxDistance, TT._panner.refDistance = TT._pannerAttr.refDistance, TT._panner.rolloffFactor = TT._pannerAttr.rolloffFactor, TT._panner.panningModel = TT._pannerAttr.panningModel, "undefined" !== typeof TT._panner.positionX ? (TT._panner.positionX.setValueAtTime(TT._pos[0], Howler.ctx.currentTime), TT._panner.positionY.setValueAtTime(TT._pos[1], Howler.ctx.currentTime), TT._panner.positionZ.setValueAtTime(TT._pos[2], Howler.ctx.currentTime)) : TT._panner.setPosition(TT._pos[0], TT._pos[1], TT._pos[2]), "undefined" !== typeof TT._panner.orientationX ? (TT._panner.orientationX.setValueAtTime(TT._orientation[0], Howler.ctx.currentTime), TT._panner.orientationY.setValueAtTime(TT._orientation[1], Howler.ctx.currentTime), TT._panner.orientationZ.setValueAtTime(TT._orientation[2], Howler.ctx.currentTime)) : TT._panner.setOrientation(TT._orientation[0], TT._orientation[1], TT._orientation[2])) : (TT._panner = Howler.ctx.createStereoPanner(), TT._panner.pan.setValueAtTime(TT._stereo, Howler.ctx.currentTime)), TT._panner.connect(TT._node), TT.Tm || TT._parent.pause(TT._id, !0).play(TT._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);