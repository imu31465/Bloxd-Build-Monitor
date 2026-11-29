/*! For license information please see rsoc6a.113.49b87fa2.chunk.js.LICENSE.txt */
export const id = 113;
export const ids = [113];
export const modules = {
  5602: (XX, RX, CX) => {
    var fX;
    ! function() {
      var aX = function() {
        this.init()
      };
      aX.prototype = {
        init: function() {
          var XX = this || nX;
          return XX._counter = 1e3, XX._html5AudioPool = [], XX.html5PoolSize = 10, XX._codecs = {}, XX._howls = [], XX._muted = !1, XX._volume = 1, XX._canPlayEvent = "canplaythrough", XX._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, XX.masterGain = null, XX.noAudio = !1, XX.usingWebAudio = !0, XX.autoSuspend = !0, XX.ctx = null, XX.autoUnlock = !0, XX._setup(), XX
        },
        volume: function(XX) {
          var RX = this || nX;
          if (XX = parseFloat(XX), RX.ctx || PX(), "undefined" !== typeof XX && XX >= 0 && XX <= 1) {
            if (RX._volume = XX, RX._muted) return RX;
            RX.usingWebAudio && RX.masterGain.gain.setValueAtTime(XX, nX.ctx.currentTime);
            for (var CX = 0; CX < RX._howls.length; CX++)
              if (!RX._howls[CX]._webAudio)
                for (var fX = RX._howls[CX]._getSoundIds(), aX = 0; aX < fX.length; aX++) {
                  var AX = RX._howls[CX]._soundById(fX[aX]);
                  AX && AX._node && (AX._node.volume = AX._volume * XX)
                }
            return RX
          }
          return RX._volume
        },
        mute: function(XX) {
          var RX = this || nX;
          RX.ctx || PX(), RX._muted = XX, RX.usingWebAudio && RX.masterGain.gain.setValueAtTime(XX ? 0 : RX._volume, nX.ctx.currentTime);
          for (var CX = 0; CX < RX._howls.length; CX++)
            if (!RX._howls[CX]._webAudio)
              for (var fX = RX._howls[CX]._getSoundIds(), aX = 0; aX < fX.length; aX++) {
                var AX = RX._howls[CX]._soundById(fX[aX]);
                AX && AX._node && (AX._node.muted = !!XX || AX._muted)
              }
          return RX
        },
        stop: function() {
          for (var XX = this || nX, RX = 0; RX < XX._howls.length; RX++) XX._howls[RX].stop();
          return XX
        },
        unload: function() {
          for (var XX = this || nX, RX = XX._howls.length - 1; RX >= 0; RX--) XX._howls[RX].unload();
          return XX.usingWebAudio && XX.ctx && "undefined" !== typeof XX.ctx.close && (XX.ctx.close(), XX.ctx = null, PX()), XX
        },
        codecs: function(XX) {
          return (this || nX)._codecs[XX.replace(/^x-/, "")]
        },
        _setup: function() {
          var XX = this || nX;
          if (XX.state = XX.ctx && XX.ctx.state || "suspended", XX._autoSuspend(), !XX.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (XX._canPlayEvent = "canplay")
            } catch (RX) {
              XX.noAudio = !0
            } else XX.noAudio = !0;
          try {
            (new Audio).muted && (XX.noAudio = !0)
          } catch (RX) {}
          return XX.noAudio || XX._setupCodecs(), XX
        },
        _setupCodecs: function() {
          var XX = this || nX,
            RX = null;
          try {
            RX = "undefined" !== typeof Audio ? new Audio : null
          } catch (cX) {
            return XX
          }
          if (!RX || "function" !== typeof RX.canPlayType) return XX;
          var CX = RX.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            fX = XX._navigator ? XX._navigator.userAgent : "",
            aX = fX.match(/OPR\/([0-6].)/g),
            AX = aX && parseInt(aX[0].split("/")[1], 10) < 33,
            oX = -1 !== fX.indexOf("Safari") && -1 === fX.indexOf("Chrome"),
            iX = fX.match(/Version\/(.*?) /),
            LX = oX && iX && parseInt(iX[1], 10) < 15;
          return XX._codecs = {
            mp3: !(AX || !CX && !RX.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!CX,
            opus: !!RX.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!RX.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!RX.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(RX.canPlayType('audio/wav; codecs="1"') || RX.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!RX.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!RX.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(RX.canPlayType("audio/x-m4a;") || RX.canPlayType("audio/m4a;") || RX.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(RX.canPlayType("audio/x-m4b;") || RX.canPlayType("audio/m4b;") || RX.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(RX.canPlayType("audio/x-mp4;") || RX.canPlayType("audio/mp4;") || RX.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(LX || !RX.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(LX || !RX.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!RX.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(RX.canPlayType("audio/x-flac;") || RX.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, XX
        },
        _unlockAudio: function() {
          var XX = this || nX;
          if (!XX._audioUnlocked && XX.ctx) {
            XX._audioUnlocked = !1, XX.autoUnlock = !1, XX._mobileUnloaded || 44100 === XX.ctx.sampleRate || (XX._mobileUnloaded = !0, XX.unload()), XX._scratchBuffer = XX.ctx.createBuffer(1, 1, 22050);
            var RX = function(CX) {
              for (; XX._html5AudioPool.length < XX.html5PoolSize;) try {
                var fX = new Audio;
                fX._unlocked = !0, XX._releaseHtml5Audio(fX)
              } catch (CX) {
                XX.noAudio = !0;
                break
              }
              for (var aX = 0; aX < XX._howls.length; aX++)
                if (!XX._howls[aX]._webAudio)
                  for (var nX = XX._howls[aX]._getSoundIds(), AX = 0; AX < nX.length; AX++) {
                    var oX = XX._howls[aX]._soundById(nX[AX]);
                    oX && oX._node && !oX._node._unlocked && (oX._node._unlocked = !0, oX._node.load())
                  }
              XX._autoResume();
              var iX = XX.ctx.createBufferSource();
              iX.buffer = XX._scratchBuffer, iX.connect(XX.ctx.destination), "undefined" === typeof iX.start ? iX.noteOn(0) : iX.start(0), "function" === typeof XX.ctx.resume && XX.ctx.resume(), iX.onended = function() {
                iX.disconnect(0), XX._audioUnlocked = !0, document.removeEventListener("touchstart", RX, !0), document.removeEventListener("touchend", RX, !0), document.removeEventListener("click", RX, !0), document.removeEventListener("keydown", RX, !0);
                for (var CX = 0; CX < XX._howls.length; CX++) XX._howls[CX]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", RX, !0), document.addEventListener("touchend", RX, !0), document.addEventListener("click", RX, !0), document.addEventListener("keydown", RX, !0), XX
          }
        },
        _obtainHtml5Audio: function() {
          var XX = this || nX;
          if (XX._html5AudioPool.length) return XX._html5AudioPool.pop();
          var RX = (new Audio).play();
          return RX && "undefined" !== typeof Promise && (RX instanceof Promise || "function" === typeof RX.then) && RX.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(XX) {
          var RX = this || nX;
          return XX._unlocked && RX._html5AudioPool.push(XX), RX
        },
        _autoSuspend: function() {
          var XX = this;
          if (XX.autoSuspend && XX.ctx && "undefined" !== typeof XX.ctx.suspend && nX.usingWebAudio) {
            for (var RX = 0; RX < XX._howls.length; RX++)
              if (XX._howls[RX]._webAudio)
                for (var CX = 0; CX < XX._howls[RX]._sounds.length; CX++)
                  if (!XX._howls[RX]._sounds[CX].Dd) return XX;
            return XX._suspendTimer && clearTimeout(XX._suspendTimer), XX._suspendTimer = setTimeout((function() {
              if (XX.autoSuspend) {
                XX._suspendTimer = null, XX.state = "suspending";
                var RX = function() {
                  XX.state = "suspended", XX._resumeAfterSuspend && (delete XX._resumeAfterSuspend, XX._autoResume())
                };
                XX.ctx.suspend().then(RX, RX)
              }
            }), 3e4), XX
          }
        },
        _autoResume: function() {
          var XX = this;
          if (XX.ctx && "undefined" !== typeof XX.ctx.resume && nX.usingWebAudio) return "running" === XX.state && "interrupted" !== XX.ctx.state && XX._suspendTimer ? (clearTimeout(XX._suspendTimer), XX._suspendTimer = null) : "suspended" === XX.state || "running" === XX.state && "interrupted" === XX.ctx.state ? (XX.ctx.resume().then((function() {
            XX.state = "running";
            for (var RX = 0; RX < XX._howls.length; RX++) XX._howls[RX]._emit("resume")
          })), XX._suspendTimer && (clearTimeout(XX._suspendTimer), XX._suspendTimer = null)) : "suspending" === XX.state && (XX._resumeAfterSuspend = !0), XX
        }
      };
      var nX = new aX,
        AX = function(XX) {
          XX.src && 0 !== XX.src.length ? this.init(XX) : console.error("An array of source files must be passed with any new Howl.")
        };
      AX.prototype = {
        init: function(XX) {
          var RX = this;
          return nX.ctx || PX(), RX._autoplay = XX.autoplay || !1, RX._format = "string" !== typeof XX.format ? XX.format : [XX.format], RX._html5 = XX.html5 || !1, RX._muted = XX.mute || !1, RX._loop = XX.loop || !1, RX._pool = XX.pool || 5, RX._preload = "boolean" !== typeof XX.preload && "metadata" !== XX.preload || XX.preload, RX._rate = XX.rate || 1, RX._sprite = XX.sprite || {}, RX._src = "string" !== typeof XX.src ? XX.src : [XX.src], RX._volume = void 0 !== XX.volume ? XX.volume : 1, RX._xhr = {
            method: XX.xhr && XX.xhr.method ? XX.xhr.method : "GET",
            headers: XX.xhr && XX.xhr.headers ? XX.xhr.headers : null,
            withCredentials: !(!XX.xhr || !XX.xhr.withCredentials) && XX.xhr.withCredentials
          }, RX._duration = 0, RX._state = "unloaded", RX._sounds = [], RX._endTimers = {}, RX._queue = [], RX._playLock = !1, RX._onend = XX.onend ? [{
            zd: XX.onend
          }] : [], RX._onfade = XX.onfade ? [{
            zd: XX.onfade
          }] : [], RX._onload = XX.onload ? [{
            zd: XX.onload
          }] : [], RX._onloaderror = XX.onloaderror ? [{
            zd: XX.onloaderror
          }] : [], RX._onplayerror = XX.onplayerror ? [{
            zd: XX.onplayerror
          }] : [], RX._onpause = XX.onpause ? [{
            zd: XX.onpause
          }] : [], RX._onplay = XX.onplay ? [{
            zd: XX.onplay
          }] : [], RX._onstop = XX.onstop ? [{
            zd: XX.onstop
          }] : [], RX._onmute = XX.onmute ? [{
            zd: XX.onmute
          }] : [], RX._onvolume = XX.onvolume ? [{
            zd: XX.onvolume
          }] : [], RX._onrate = XX.onrate ? [{
            zd: XX.onrate
          }] : [], RX._onseek = XX.onseek ? [{
            zd: XX.onseek
          }] : [], RX._onunlock = XX.onunlock ? [{
            zd: XX.onunlock
          }] : [], RX._onresume = [], RX._webAudio = nX.usingWebAudio && !RX._html5, "undefined" !== typeof nX.ctx && nX.ctx && nX.autoUnlock && nX._unlockAudio(), nX._howls.push(RX), RX._autoplay && RX._queue.push({
            event: "play",
            action: function() {
              RX.play()
            }
          }), RX._preload && "none" !== RX._preload && RX.load(), RX
        },
        load: function() {
          var XX = this,
            RX = null;
          if (nX.noAudio) XX._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof XX._src && (XX._src = [XX._src]);
            for (var CX = 0; CX < XX._src.length; CX++) {
              var fX, aX;
              if (XX._format && XX._format[CX]) fX = XX._format[CX];
              else {
                if ("string" !== typeof(aX = XX._src[CX])) {
                  XX._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(fX = /^data:audio\/([^;,]+);/i.exec(aX)) || (fX = /\.([^.]+)$/.exec(aX.split("?", 1)[0])), fX && (fX = fX[1].toLowerCase())
              }
              if (fX || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), fX && nX.codecs(fX)) {
                RX = XX._src[CX];
                break
              }
            }
            if (RX) return XX._src = RX, XX._state = "loading", "https:" === window.location.protocol && "http:" === RX.slice(0, 5) && (XX._html5 = !0, XX._webAudio = !1), new oX(XX), XX._webAudio && LX(XX), XX;
            XX._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(XX, RX) {
          var CX = this,
            fX = null;
          if ("number" === typeof XX) fX = XX, XX = null;
          else {
            if ("string" === typeof XX && "loaded" === CX._state && !CX._sprite[XX]) return null;
            if ("undefined" === typeof XX && (XX = "__default", !CX._playLock)) {
              for (var aX = 0, AX = 0; AX < CX._sounds.length; AX++) CX._sounds[AX].Dd && !CX._sounds[AX]._ended && (aX++, fX = CX._sounds[AX]._id);
              1 === aX ? XX = null : fX = null
            }
          }
          var oX = fX ? CX._soundById(fX) : CX._inactiveSound();
          if (!oX) return null;
          if (fX && !XX && (XX = oX._sprite || "__default"), "loaded" !== CX._state) {
            oX._sprite = XX, oX._ended = !1;
            var iX = oX._id;
            return CX._queue.push({
              event: "play",
              action: function() {
                CX.play(iX)
              }
            }), iX
          }
          if (fX && !oX.Dd) return RX || CX._loadQueue("play"), oX._id;
          CX._webAudio && nX._autoResume();
          var LX = Math.max(0, oX._seek > 0 ? oX._seek : CX._sprite[XX][0] / 1e3),
            cX = Math.max(0, (CX._sprite[XX][0] + CX._sprite[XX][1]) / 1e3 - LX),
            dX = 1e3 * cX / Math.abs(oX._rate),
            hX = CX._sprite[XX][0] / 1e3,
            PX = (CX._sprite[XX][0] + CX._sprite[XX][1]) / 1e3;
          oX._sprite = XX, oX._ended = !1;
          var GX = function() {
            oX.Dd = !1, oX._seek = LX, oX._start = hX, oX._stop = PX, oX._loop = !(!oX._loop && !CX._sprite[XX][2])
          };
          if (!(LX >= PX)) {
            var NX = oX._node;
            if (CX._webAudio) {
              var eX = function() {
                CX._playLock = !1, GX(), CX._refreshBuffer(oX);
                var XX = oX._muted || CX._muted ? 0 : oX._volume;
                NX.gain.setValueAtTime(XX, nX.ctx.currentTime), oX._playStart = nX.ctx.currentTime, "undefined" === typeof NX.bufferSource.start ? oX._loop ? NX.bufferSource.noteGrainOn(0, LX, 86400) : NX.bufferSource.noteGrainOn(0, LX, cX) : oX._loop ? NX.bufferSource.start(0, LX, 86400) : NX.bufferSource.start(0, LX, cX), dX !== 1 / 0 && (CX._endTimers[oX._id] = setTimeout(CX._ended.bind(CX, oX), dX)), RX || setTimeout((function() {
                  CX._emit("play", oX._id), CX._loadQueue()
                }), 0)
              };
              "running" === nX.state && "interrupted" !== nX.ctx.state ? eX() : (CX._playLock = !0, CX.once("resume", eX), CX._clearTimer(oX._id))
            } else {
              var bX = function() {
                NX.currentTime = LX, NX.muted = oX._muted || CX._muted || nX._muted || NX.muted, NX.volume = oX._volume * nX.volume(), NX.playbackRate = oX._rate;
                try {
                  var fX = NX.play();
                  if (fX && "undefined" !== typeof Promise && (fX instanceof Promise || "function" === typeof fX.then) ? (CX._playLock = !0, GX(), fX.then((function() {
                      CX._playLock = !1, NX._unlocked = !0, RX ? CX._loadQueue() : CX._emit("play", oX._id)
                    })).catch((function() {
                      CX._playLock = !1, CX._emit("playerror", oX._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), oX._ended = !0, oX.Dd = !0
                    }))) : RX || (CX._playLock = !1, GX(), CX._emit("play", oX._id)), NX.playbackRate = oX._rate, NX.paused) return void CX._emit("playerror", oX._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== XX || oX._loop ? CX._endTimers[oX._id] = setTimeout(CX._ended.bind(CX, oX), dX) : (CX._endTimers[oX._id] = function() {
                    CX._ended(oX), NX.removeEventListener("ended", CX._endTimers[oX._id], !1)
                  }, NX.addEventListener("ended", CX._endTimers[oX._id], !1))
                } catch (aX) {
                  CX._emit("playerror", oX._id, aX)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === NX.src && (NX.src = CX._src, NX.load());
              var QX = window && window.ejecta || !NX.readyState && nX._navigator.isCocoonJS;
              if (NX.readyState >= 3 || QX) bX();
              else {
                CX._playLock = !0, CX._state = "loading";
                var TX = function() {
                  CX._state = "loaded", bX(), NX.removeEventListener(nX._canPlayEvent, TX, !1)
                };
                NX.addEventListener(nX._canPlayEvent, TX, !1), CX._clearTimer(oX._id)
              }
            }
            return oX._id
          }
          CX._ended(oX)
        },
        pause: function(XX) {
          var RX = this;
          if ("loaded" !== RX._state || RX._playLock) return RX._queue.push({
            event: "pause",
            action: function() {
              RX.pause(XX)
            }
          }), RX;
          for (var CX = RX._getSoundIds(XX), fX = 0; fX < CX.length; fX++) {
            RX._clearTimer(CX[fX]);
            var aX = RX._soundById(CX[fX]);
            if (aX && !aX.Dd && (aX._seek = RX.seek(CX[fX]), aX._rateSeek = 0, aX.Dd = !0, RX._stopFade(CX[fX]), aX._node))
              if (RX._webAudio) {
                if (!aX._node.bufferSource) continue;
                "undefined" === typeof aX._node.bufferSource.stop ? aX._node.bufferSource.noteOff(0) : aX._node.bufferSource.stop(0), RX._cleanBuffer(aX._node)
              } else isNaN(aX._node.duration) && aX._node.duration !== 1 / 0 || aX._node.pause();
            arguments[1] || RX._emit("pause", aX ? aX._id : null)
          }
          return RX
        },
        stop: function(XX, RX) {
          var CX = this;
          if ("loaded" !== CX._state || CX._playLock) return CX._queue.push({
            event: "stop",
            action: function() {
              CX.stop(XX)
            }
          }), CX;
          for (var fX = CX._getSoundIds(XX), aX = 0; aX < fX.length; aX++) {
            CX._clearTimer(fX[aX]);
            var nX = CX._soundById(fX[aX]);
            nX && (nX._seek = nX._start || 0, nX._rateSeek = 0, nX.Dd = !0, nX._ended = !0, CX._stopFade(fX[aX]), nX._node && (CX._webAudio ? nX._node.bufferSource && ("undefined" === typeof nX._node.bufferSource.stop ? nX._node.bufferSource.noteOff(0) : nX._node.bufferSource.stop(0), CX._cleanBuffer(nX._node)) : isNaN(nX._node.duration) && nX._node.duration !== 1 / 0 || (nX._node.currentTime = nX._start || 0, nX._node.pause(), nX._node.duration === 1 / 0 && CX._clearSound(nX._node))), RX || CX._emit("stop", nX._id))
          }
          return CX
        },
        mute: function(XX, RX) {
          var CX = this;
          if ("loaded" !== CX._state || CX._playLock) return CX._queue.push({
            event: "mute",
            action: function() {
              CX.mute(XX, RX)
            }
          }), CX;
          if ("undefined" === typeof RX) {
            if ("boolean" !== typeof XX) return CX._muted;
            CX._muted = XX
          }
          for (var fX = CX._getSoundIds(RX), aX = 0; aX < fX.length; aX++) {
            var AX = CX._soundById(fX[aX]);
            AX && (AX._muted = XX, AX._interval && CX._stopFade(AX._id), CX._webAudio && AX._node ? AX._node.gain.setValueAtTime(XX ? 0 : AX._volume, nX.ctx.currentTime) : AX._node && (AX._node.muted = !!nX._muted || XX), CX._emit("mute", AX._id))
          }
          return CX
        },
        volume: function() {
          var XX, RX, CX, fX = this,
            aX = arguments;
          if (0 === aX.length) return fX._volume;
          if (1 === aX.length || 2 === aX.length && "undefined" === typeof aX[1] ? fX._getSoundIds().indexOf(aX[0]) >= 0 ? RX = parseInt(aX[0], 10) : XX = parseFloat(aX[0]) : aX.length >= 2 && (XX = parseFloat(aX[0]), RX = parseInt(aX[1], 10)), !("undefined" !== typeof XX && XX >= 0 && XX <= 1)) return (CX = RX ? fX._soundById(RX) : fX._sounds[0]) ? CX._volume : 0;
          if ("loaded" !== fX._state || fX._playLock) return fX._queue.push({
            event: "volume",
            action: function() {
              fX.volume.apply(fX, aX)
            }
          }), fX;
          "undefined" === typeof RX && (fX._volume = XX), RX = fX._getSoundIds(RX);
          for (var AX = 0; AX < RX.length; AX++)(CX = fX._soundById(RX[AX])) && (CX._volume = XX, aX[2] || fX._stopFade(RX[AX]), fX._webAudio && CX._node && !CX._muted ? CX._node.gain.setValueAtTime(XX, nX.ctx.currentTime) : CX._node && !CX._muted && (CX._node.volume = XX * nX.volume()), fX._emit("volume", CX._id));
          return fX
        },
        fade: function(XX, RX, CX, fX) {
          var aX = this;
          if ("loaded" !== aX._state || aX._playLock) return aX._queue.push({
            event: "fade",
            action: function() {
              aX.fade(XX, RX, CX, fX)
            }
          }), aX;
          XX = Math.min(Math.max(0, parseFloat(XX)), 1), RX = Math.min(Math.max(0, parseFloat(RX)), 1), CX = parseFloat(CX), aX.volume(XX, fX);
          for (var AX = aX._getSoundIds(fX), oX = 0; oX < AX.length; oX++) {
            var iX = aX._soundById(AX[oX]);
            if (iX) {
              if (fX || aX._stopFade(AX[oX]), aX._webAudio && !iX._muted) {
                var LX = nX.ctx.currentTime,
                  cX = LX + CX / 1e3;
                iX._volume = XX, iX._node.gain.setValueAtTime(XX, LX), iX._node.gain.linearRampToValueAtTime(RX, cX)
              }
              aX._startFadeInterval(iX, XX, RX, CX, AX[oX], "undefined" === typeof fX)
            }
          }
          return aX
        },
        _startFadeInterval: function(XX, RX, CX, fX, aX, nX) {
          var AX = this,
            oX = RX,
            iX = CX - RX,
            LX = Math.abs(iX / .01),
            cX = Math.max(4, LX > 0 ? fX / LX : fX),
            dX = Date.now();
          XX._fadeTo = CX, XX._interval = setInterval((function() {
            var aX = (Date.now() - dX) / fX;
            dX = Date.now(), oX += iX * aX, oX = Math.round(100 * oX) / 100, oX = iX < 0 ? Math.max(CX, oX) : Math.min(CX, oX), AX._webAudio ? XX._volume = oX : AX.volume(oX, XX._id, !0), nX && (AX._volume = oX), (CX < RX && oX <= CX || CX > RX && oX >= CX) && (clearInterval(XX._interval), XX._interval = null, XX._fadeTo = null, AX.volume(CX, XX._id), AX._emit("fade", XX._id))
          }), cX)
        },
        _stopFade: function(XX) {
          var RX = this,
            CX = RX._soundById(XX);
          return CX && CX._interval && (RX._webAudio && CX._node.gain.cancelScheduledValues(nX.ctx.currentTime), clearInterval(CX._interval), CX._interval = null, RX.volume(CX._fadeTo, XX), CX._fadeTo = null, RX._emit("fade", XX)), RX
        },
        loop: function() {
          var XX, RX, CX, fX = this,
            aX = arguments;
          if (0 === aX.length) return fX._loop;
          if (1 === aX.length) {
            if ("boolean" !== typeof aX[0]) return !!(CX = fX._soundById(parseInt(aX[0], 10))) && CX._loop;
            XX = aX[0], fX._loop = XX
          } else 2 === aX.length && (XX = aX[0], RX = parseInt(aX[1], 10));
          for (var nX = fX._getSoundIds(RX), AX = 0; AX < nX.length; AX++)(CX = fX._soundById(nX[AX])) && (CX._loop = XX, fX._webAudio && CX._node && CX._node.bufferSource && (CX._node.bufferSource.loop = XX, XX && (CX._node.bufferSource.loopStart = CX._start || 0, CX._node.bufferSource.loopEnd = CX._stop, fX.playing(nX[AX]) && (fX.pause(nX[AX], !0), fX.play(nX[AX], !0)))));
          return fX
        },
        rate: function() {
          var XX, RX, CX, fX = this,
            aX = arguments;
          if (0 === aX.length) RX = fX._sounds[0]._id;
          else if (1 === aX.length) {
            fX._getSoundIds().indexOf(aX[0]) >= 0 ? RX = parseInt(aX[0], 10) : XX = parseFloat(aX[0])
          } else 2 === aX.length && (XX = parseFloat(aX[0]), RX = parseInt(aX[1], 10));
          if ("number" !== typeof XX) return (CX = fX._soundById(RX)) ? CX._rate : fX._rate;
          if ("loaded" !== fX._state || fX._playLock) return fX._queue.push({
            event: "rate",
            action: function() {
              fX.rate.apply(fX, aX)
            }
          }), fX;
          "undefined" === typeof RX && (fX._rate = XX), RX = fX._getSoundIds(RX);
          for (var AX = 0; AX < RX.length; AX++)
            if (CX = fX._soundById(RX[AX])) {
              fX.playing(RX[AX]) && (CX._rateSeek = fX.seek(RX[AX]), CX._playStart = fX._webAudio ? nX.ctx.currentTime : CX._playStart), CX._rate = XX, fX._webAudio && CX._node && CX._node.bufferSource ? CX._node.bufferSource.playbackRate.setValueAtTime(XX, nX.ctx.currentTime) : CX._node && (CX._node.playbackRate = XX);
              var oX = fX.seek(RX[AX]),
                iX = 1e3 * ((fX._sprite[CX._sprite][0] + fX._sprite[CX._sprite][1]) / 1e3 - oX) / Math.abs(CX._rate);
              !fX._endTimers[RX[AX]] && CX.Dd || (fX._clearTimer(RX[AX]), fX._endTimers[RX[AX]] = setTimeout(fX._ended.bind(fX, CX), iX)), fX._emit("rate", CX._id)
            } return fX
        },
        seek: function() {
          var XX, RX, CX = this,
            fX = arguments;
          if (0 === fX.length) CX._sounds.length && (RX = CX._sounds[0]._id);
          else if (1 === fX.length) {
            CX._getSoundIds().indexOf(fX[0]) >= 0 ? RX = parseInt(fX[0], 10) : CX._sounds.length && (RX = CX._sounds[0]._id, XX = parseFloat(fX[0]))
          } else 2 === fX.length && (XX = parseFloat(fX[0]), RX = parseInt(fX[1], 10));
          if ("undefined" === typeof RX) return 0;
          if ("number" === typeof XX && ("loaded" !== CX._state || CX._playLock)) return CX._queue.push({
            event: "seek",
            action: function() {
              CX.seek.apply(CX, fX)
            }
          }), CX;
          var aX = CX._soundById(RX);
          if (aX) {
            if (!("number" === typeof XX && XX >= 0)) {
              if (CX._webAudio) {
                var AX = CX.playing(RX) ? nX.ctx.currentTime - aX._playStart : 0,
                  oX = aX._rateSeek ? aX._rateSeek - aX._seek : 0;
                return aX._seek + (oX + AX * Math.abs(aX._rate))
              }
              return aX._node.currentTime
            }
            var iX = CX.playing(RX);
            iX && CX.pause(RX, !0), aX._seek = XX, aX._ended = !1, CX._clearTimer(RX), CX._webAudio || !aX._node || isNaN(aX._node.duration) || (aX._node.currentTime = XX);
            var LX = function() {
              iX && CX.play(RX, !0), CX._emit("seek", RX)
            };
            if (iX && !CX._webAudio) {
              var cX = function() {
                CX._playLock ? setTimeout(cX, 0) : LX()
              };
              setTimeout(cX, 0)
            } else LX()
          }
          return CX
        },
        playing: function(XX) {
          var RX = this;
          if ("number" === typeof XX) {
            var CX = RX._soundById(XX);
            return !!CX && !CX.Dd
          }
          for (var fX = 0; fX < RX._sounds.length; fX++)
            if (!RX._sounds[fX].Dd) return !0;
          return !1
        },
        duration: function(XX) {
          var RX = this,
            CX = RX._duration,
            fX = RX._soundById(XX);
          return fX && (CX = RX._sprite[fX._sprite][1] / 1e3), CX
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var XX = this, RX = XX._sounds, CX = 0; CX < RX.length; CX++) RX[CX].Dd || XX.stop(RX[CX]._id), XX._webAudio || (XX._clearSound(RX[CX]._node), RX[CX]._node.removeEventListener("error", RX[CX]._errorFn, !1), RX[CX]._node.removeEventListener(nX._canPlayEvent, RX[CX]._loadFn, !1), RX[CX]._node.removeEventListener("ended", RX[CX]._endFn, !1), nX._releaseHtml5Audio(RX[CX]._node)), delete RX[CX]._node, XX._clearTimer(RX[CX]._id);
          var fX = nX._howls.indexOf(XX);
          fX >= 0 && nX._howls.splice(fX, 1);
          var aX = !0;
          for (CX = 0; CX < nX._howls.length; CX++)
            if (nX._howls[CX]._src === XX._src || XX._src.indexOf(nX._howls[CX]._src) >= 0) {
              aX = !1;
              break
            } return iX && aX && delete iX[XX._src], nX.noAudio = !1, XX._state = "unloaded", XX._sounds = [], XX = null, null
        },
        on: function(XX, RX, CX, fX) {
          var aX = this["_on" + XX];
          return "function" === typeof RX && aX.push(fX ? {
            id: CX,
            zd: RX,
            once: fX
          } : {
            id: CX,
            zd: RX
          }), this
        },
        off: function(XX, RX, CX) {
          var fX = this,
            aX = fX["_on" + XX],
            nX = 0;
          if ("number" === typeof RX && (CX = RX, RX = null), RX || CX)
            for (nX = 0; nX < aX.length; nX++) {
              var AX = CX === aX[nX].id;
              if (RX === aX[nX].zd && AX || !RX && AX) {
                aX.splice(nX, 1);
                break
              }
            } else if (XX) fX["_on" + XX] = [];
            else {
              var oX = Object.keys(fX);
              for (nX = 0; nX < oX.length; nX++) 0 === oX[nX].indexOf("_on") && Array.isArray(fX[oX[nX]]) && (fX[oX[nX]] = [])
            } return fX
        },
        once: function(XX, RX, CX) {
          return this.on(XX, RX, CX, 1), this
        },
        _emit: function(XX, RX, CX) {
          for (var fX = this, aX = fX["_on" + XX], nX = aX.length - 1; nX >= 0; nX--) aX[nX].id && aX[nX].id !== RX && "load" !== XX || (setTimeout(function(XX) {
            XX.call(this, RX, CX)
          }.bind(fX, aX[nX].zd), 0), aX[nX].once && fX.off(XX, aX[nX].zd, aX[nX].id));
          return fX._loadQueue(XX), fX
        },
        _loadQueue: function(XX) {
          var RX = this;
          if (RX._queue.length > 0) {
            var CX = RX._queue[0];
            CX.event === XX && (RX._queue.shift(), RX._loadQueue()), XX || CX.action()
          }
          return RX
        },
        _ended: function(XX) {
          var RX = this,
            CX = XX._sprite;
          if (!RX._webAudio && XX._node && !XX._node.paused && !XX._node.ended && XX._node.currentTime < XX._stop) return setTimeout(RX._ended.bind(RX, XX), 100), RX;
          var fX = !(!XX._loop && !RX._sprite[CX][2]);
          if (RX._emit("end", XX._id), !RX._webAudio && fX && RX.stop(XX._id, !0).play(XX._id), RX._webAudio && fX) {
            RX._emit("play", XX._id), XX._seek = XX._start || 0, XX._rateSeek = 0, XX._playStart = nX.ctx.currentTime;
            var aX = 1e3 * (XX._stop - XX._start) / Math.abs(XX._rate);
            RX._endTimers[XX._id] = setTimeout(RX._ended.bind(RX, XX), aX)
          }
          return RX._webAudio && !fX && (XX.Dd = !0, XX._ended = !0, XX._seek = XX._start || 0, XX._rateSeek = 0, RX._clearTimer(XX._id), RX._cleanBuffer(XX._node), nX._autoSuspend()), RX._webAudio || fX || RX.stop(XX._id, !0), RX
        },
        _clearTimer: function(XX) {
          var RX = this;
          if (RX._endTimers[XX]) {
            if ("function" !== typeof RX._endTimers[XX]) clearTimeout(RX._endTimers[XX]);
            else {
              var CX = RX._soundById(XX);
              CX && CX._node && CX._node.removeEventListener("ended", RX._endTimers[XX], !1)
            }
            delete RX._endTimers[XX]
          }
          return RX
        },
        _soundById: function(XX) {
          for (var RX = this, CX = 0; CX < RX._sounds.length; CX++)
            if (XX === RX._sounds[CX]._id) return RX._sounds[CX];
          return null
        },
        _inactiveSound: function() {
          var XX = this;
          XX._drain();
          for (var RX = 0; RX < XX._sounds.length; RX++)
            if (XX._sounds[RX]._ended) return XX._sounds[RX].reset();
          return new oX(XX)
        },
        _drain: function() {
          var XX = this,
            RX = XX._pool,
            CX = 0,
            fX = 0;
          if (!(XX._sounds.length < RX)) {
            for (fX = 0; fX < XX._sounds.length; fX++) XX._sounds[fX]._ended && CX++;
            for (fX = XX._sounds.length - 1; fX >= 0; fX--) {
              if (CX <= RX) return;
              XX._sounds[fX]._ended && (XX._webAudio && XX._sounds[fX]._node && XX._sounds[fX]._node.disconnect(0), XX._sounds.splice(fX, 1), CX--)
            }
          }
        },
        _getSoundIds: function(XX) {
          if ("undefined" === typeof XX) {
            for (var RX = [], CX = 0; CX < this._sounds.length; CX++) RX.push(this._sounds[CX]._id);
            return RX
          }
          return [XX]
        },
        _refreshBuffer: function(XX) {
          return XX._node.bufferSource = nX.ctx.createBufferSource(), XX._node.bufferSource.buffer = iX[this._src], XX._panner ? XX._node.bufferSource.connect(XX._panner) : XX._node.bufferSource.connect(XX._node), XX._node.bufferSource.loop = XX._loop, XX._loop && (XX._node.bufferSource.loopStart = XX._start || 0, XX._node.bufferSource.loopEnd = XX._stop || 0), XX._node.bufferSource.playbackRate.setValueAtTime(XX._rate, nX.ctx.currentTime), this
        },
        _cleanBuffer: function(XX) {
          var RX = nX._navigator && nX._navigator.vendor.indexOf("Apple") >= 0;
          if (nX._scratchBuffer && XX.bufferSource && (XX.bufferSource.onended = null, XX.bufferSource.disconnect(0), RX)) try {
            XX.bufferSource.buffer = nX._scratchBuffer
          } catch (CX) {}
          return XX.bufferSource = null, this
        },
        _clearSound: function(XX) {
          /MSIE |Trident\//.test(nX._navigator && nX._navigator.userAgent) || (XX.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var oX = function(XX) {
        this._parent = XX, this.init()
      };
      oX.prototype = {
        init: function() {
          var XX = this,
            RX = XX._parent;
          return XX._muted = RX._muted, XX._loop = RX._loop, XX._volume = RX._volume, XX._rate = RX._rate, XX._seek = 0, XX.Dd = !0, XX._ended = !0, XX._sprite = "__default", XX._id = ++nX._counter, RX._sounds.push(XX), XX.create(), XX
        },
        create: function() {
          var XX = this,
            RX = XX._parent,
            CX = nX._muted || XX._muted || XX._parent._muted ? 0 : XX._volume;
          return RX._webAudio ? (XX._node = "undefined" === typeof nX.ctx.createGain ? nX.ctx.createGainNode() : nX.ctx.createGain(), XX._node.gain.setValueAtTime(CX, nX.ctx.currentTime), XX._node.paused = !0, XX._node.connect(nX.masterGain)) : nX.noAudio || (XX._node = nX._obtainHtml5Audio(), XX._errorFn = XX._errorListener.bind(XX), XX._node.addEventListener("error", XX._errorFn, !1), XX._loadFn = XX._loadListener.bind(XX), XX._node.addEventListener(nX._canPlayEvent, XX._loadFn, !1), XX._endFn = XX._endListener.bind(XX), XX._node.addEventListener("ended", XX._endFn, !1), XX._node.src = RX._src, XX._node.preload = !0 === RX._preload ? "auto" : RX._preload, XX._node.volume = CX * nX.volume(), XX._node.load()), XX
        },
        reset: function() {
          var XX = this,
            RX = XX._parent;
          return XX._muted = RX._muted, XX._loop = RX._loop, XX._volume = RX._volume, XX._rate = RX._rate, XX._seek = 0, XX._rateSeek = 0, XX.Dd = !0, XX._ended = !0, XX._sprite = "__default", XX._id = ++nX._counter, XX
        },
        _errorListener: function() {
          var XX = this;
          XX._parent._emit("loaderror", XX._id, XX._node.error ? XX._node.error.code : 0), XX._node.removeEventListener("error", XX._errorFn, !1)
        },
        _loadListener: function() {
          var XX = this,
            RX = XX._parent;
          RX._duration = Math.ceil(10 * XX._node.duration) / 10, 0 === Object.keys(RX._sprite).length && (RX._sprite = {
            __default: [0, 1e3 * RX._duration]
          }), "loaded" !== RX._state && (RX._state = "loaded", RX._emit("load"), RX._loadQueue()), XX._node.removeEventListener(nX._canPlayEvent, XX._loadFn, !1)
        },
        _endListener: function() {
          var XX = this,
            RX = XX._parent;
          RX._duration === 1 / 0 && (RX._duration = Math.ceil(10 * XX._node.duration) / 10, RX._sprite.__default[1] === 1 / 0 && (RX._sprite.__default[1] = 1e3 * RX._duration), RX._ended(XX)), XX._node.removeEventListener("ended", XX._endFn, !1)
        }
      };
      var iX = {},
        LX = function(XX) {
          var RX = XX._src;
          if (iX[RX]) return XX._duration = iX[RX].duration, void hX(XX);
          if (/^data:[^;]+;base64,/.test(RX)) {
            for (var CX = atob(RX.split(",")[1]), fX = new Uint8Array(CX.length), aX = 0; aX < CX.length; ++aX) fX[aX] = CX.charCodeAt(aX);
            dX(fX.buffer, XX)
          } else {
            var nX = new XMLHttpRequest;
            nX.open(XX._xhr.method, RX, !0), nX.withCredentials = XX._xhr.withCredentials, nX.responseType = "arraybuffer", XX._xhr.headers && Object.keys(XX._xhr.headers).forEach((function(RX) {
              nX.setRequestHeader(RX, XX._xhr.headers[RX])
            })), nX.onload = function() {
              var RX = (nX.status + "")[0];
              "0" === RX || "2" === RX || "3" === RX ? dX(nX.response, XX) : XX._emit("loaderror", null, "Failed loading audio file with status: " + nX.status + ".")
            }, nX.onerror = function() {
              XX._webAudio && (XX._html5 = !0, XX._webAudio = !1, XX._sounds = [], delete iX[RX], XX.load())
            }, cX(nX)
          }
        },
        cX = function(XX) {
          try {
            XX.send()
          } catch (RX) {
            XX.onerror()
          }
        },
        dX = function(XX, RX) {
          var CX = function() {
              RX._emit("loaderror", null, "Decoding audio data failed.")
            },
            fX = function(XX) {
              XX && RX._sounds.length > 0 ? (iX[RX._src] = XX, hX(RX, XX)) : CX()
            };
          "undefined" !== typeof Promise && 1 === nX.ctx.decodeAudioData.length ? nX.ctx.decodeAudioData(XX).then(fX).catch(CX) : nX.ctx.decodeAudioData(XX, fX, CX)
        },
        hX = function(XX, RX) {
          RX && !XX._duration && (XX._duration = RX.duration), 0 === Object.keys(XX._sprite).length && (XX._sprite = {
            __default: [0, 1e3 * XX._duration]
          }), "loaded" !== XX._state && (XX._state = "loaded", XX._emit("load"), XX._loadQueue())
        },
        PX = function() {
          if (nX.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? nX.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? nX.ctx = new webkitAudioContext : nX.usingWebAudio = !1
            } catch (aX) {
              nX.usingWebAudio = !1
            }
            nX.ctx || (nX.usingWebAudio = !1);
            var XX = /iP(hone|od|ad)/.test(nX._navigator && nX._navigator.platform),
              RX = nX._navigator && nX._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              CX = RX ? parseInt(RX[1], 10) : null;
            if (XX && CX && CX < 9) {
              var fX = /safari/.test(nX._navigator && nX._navigator.userAgent.toLowerCase());
              nX._navigator && !fX && (nX.usingWebAudio = !1)
            }
            nX.usingWebAudio && (nX.masterGain = "undefined" === typeof nX.ctx.createGain ? nX.ctx.createGainNode() : nX.ctx.createGain(), nX.masterGain.gain.setValueAtTime(nX._muted ? 0 : nX._volume, nX.ctx.currentTime), nX.masterGain.connect(nX.ctx.destination)), nX._setup()
          }
        };
      void 0 === (fX = function() {
        return {
          Howler: nX,
          Howl: AX
        }
      }.apply(RX, [])) || (XX.exports = fX), RX.Howler = nX, RX.Howl = AX, "undefined" !== typeof CX.g ? (CX.g.HowlerGlobal = aX, CX.g.Howler = nX, CX.g.Howl = AX, CX.g.Sound = oX) : "undefined" !== typeof window && (window.HowlerGlobal = aX, window.Howler = nX, window.Howl = AX, window.Sound = oX)
    }(),
    function() {
      var XX;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(XX) {
        var RX = this;
        if (!RX.ctx || !RX.ctx.listener) return RX;
        for (var CX = RX._howls.length - 1; CX >= 0; CX--) RX._howls[CX].stereo(XX);
        return RX
      }, HowlerGlobal.prototype.pos = function(XX, RX, CX) {
        var fX = this;
        return fX.ctx && fX.ctx.listener ? (RX = "number" !== typeof RX ? fX._pos[1] : RX, CX = "number" !== typeof CX ? fX._pos[2] : CX, "number" !== typeof XX ? fX._pos : (fX._pos = [XX, RX, CX], "undefined" !== typeof fX.ctx.listener.positionX ? (fX.ctx.listener.positionX.setTargetAtTime(fX._pos[0], Howler.ctx.currentTime, .1), fX.ctx.listener.positionY.setTargetAtTime(fX._pos[1], Howler.ctx.currentTime, .1), fX.ctx.listener.positionZ.setTargetAtTime(fX._pos[2], Howler.ctx.currentTime, .1)) : fX.ctx.listener.setPosition(fX._pos[0], fX._pos[1], fX._pos[2]), fX)) : fX
      }, HowlerGlobal.prototype.orientation = function(XX, RX, CX, fX, aX, nX) {
        var AX = this;
        if (!AX.ctx || !AX.ctx.listener) return AX;
        var oX = AX._orientation;
        return RX = "number" !== typeof RX ? oX[1] : RX, CX = "number" !== typeof CX ? oX[2] : CX, fX = "number" !== typeof fX ? oX[3] : fX, aX = "number" !== typeof aX ? oX[4] : aX, nX = "number" !== typeof nX ? oX[5] : nX, "number" !== typeof XX ? oX : (AX._orientation = [XX, RX, CX, fX, aX, nX], "undefined" !== typeof AX.ctx.listener.forwardX ? (AX.ctx.listener.forwardX.setTargetAtTime(XX, Howler.ctx.currentTime, .1), AX.ctx.listener.forwardY.setTargetAtTime(RX, Howler.ctx.currentTime, .1), AX.ctx.listener.forwardZ.setTargetAtTime(CX, Howler.ctx.currentTime, .1), AX.ctx.listener.upX.setTargetAtTime(fX, Howler.ctx.currentTime, .1), AX.ctx.listener.upY.setTargetAtTime(aX, Howler.ctx.currentTime, .1), AX.ctx.listener.upZ.setTargetAtTime(nX, Howler.ctx.currentTime, .1)) : AX.ctx.listener.setOrientation(XX, RX, CX, fX, aX, nX), AX)
      }, Howl.prototype.init = (XX = Howl.prototype.init, function(RX) {
        var CX = this;
        return CX._orientation = RX.orientation || [1, 0, 0], CX._stereo = RX.stereo || null, CX._pos = RX.pos || null, CX._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof RX.coneInnerAngle ? RX.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof RX.coneOuterAngle ? RX.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof RX.coneOuterGain ? RX.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof RX.distanceModel ? RX.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof RX.maxDistance ? RX.maxDistance : 1e4,
          panningModel: "undefined" !== typeof RX.panningModel ? RX.panningModel : "HRTF",
          refDistance: "undefined" !== typeof RX.refDistance ? RX.refDistance : 1,
          rolloffFactor: "undefined" !== typeof RX.rolloffFactor ? RX.rolloffFactor : 1
        }, CX._onstereo = RX.onstereo ? [{
          zd: RX.onstereo
        }] : [], CX._onpos = RX.onpos ? [{
          zd: RX.onpos
        }] : [], CX._onorientation = RX.onorientation ? [{
          zd: RX.onorientation
        }] : [], XX.call(this, RX)
      }), Howl.prototype.stereo = function(XX, CX) {
        var fX = this;
        if (!fX._webAudio) return fX;
        if ("loaded" !== fX._state) return fX._queue.push({
          event: "stereo",
          action: function() {
            fX.stereo(XX, CX)
          }
        }), fX;
        var aX = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof CX) {
          if ("number" !== typeof XX) return fX._stereo;
          fX._stereo = XX, fX._pos = [XX, 0, 0]
        }
        for (var nX = fX._getSoundIds(CX), AX = 0; AX < nX.length; AX++) {
          var oX = fX._soundById(nX[AX]);
          if (oX) {
            if ("number" !== typeof XX) return oX._stereo;
            oX._stereo = XX, oX._pos = [XX, 0, 0], oX._node && (oX._pannerAttr.panningModel = "equalpower", oX._panner && oX._panner.pan || RX(oX, aX), "spatial" === aX ? "undefined" !== typeof oX._panner.positionX ? (oX._panner.positionX.setValueAtTime(XX, Howler.ctx.currentTime), oX._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), oX._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : oX._panner.setPosition(XX, 0, 0) : oX._panner.pan.setValueAtTime(XX, Howler.ctx.currentTime)), fX._emit("stereo", oX._id)
          }
        }
        return fX
      }, Howl.prototype.pos = function(XX, CX, fX, aX) {
        var nX = this;
        if (!nX._webAudio) return nX;
        if ("loaded" !== nX._state) return nX._queue.push({
          event: "pos",
          action: function() {
            nX.pos(XX, CX, fX, aX)
          }
        }), nX;
        if (CX = "number" !== typeof CX ? 0 : CX, fX = "number" !== typeof fX ? -.5 : fX, "undefined" === typeof aX) {
          if ("number" !== typeof XX) return nX._pos;
          nX._pos = [XX, CX, fX]
        }
        for (var AX = nX._getSoundIds(aX), oX = 0; oX < AX.length; oX++) {
          var iX = nX._soundById(AX[oX]);
          if (iX) {
            if ("number" !== typeof XX) return iX._pos;
            iX._pos = [XX, CX, fX], iX._node && (iX._panner && !iX._panner.pan || RX(iX, "spatial"), "undefined" !== typeof iX._panner.positionX ? (iX._panner.positionX.setValueAtTime(XX, Howler.ctx.currentTime), iX._panner.positionY.setValueAtTime(CX, Howler.ctx.currentTime), iX._panner.positionZ.setValueAtTime(fX, Howler.ctx.currentTime)) : iX._panner.setPosition(XX, CX, fX)), nX._emit("pos", iX._id)
          }
        }
        return nX
      }, Howl.prototype.orientation = function(XX, CX, fX, aX) {
        var nX = this;
        if (!nX._webAudio) return nX;
        if ("loaded" !== nX._state) return nX._queue.push({
          event: "orientation",
          action: function() {
            nX.orientation(XX, CX, fX, aX)
          }
        }), nX;
        if (CX = "number" !== typeof CX ? nX._orientation[1] : CX, fX = "number" !== typeof fX ? nX._orientation[2] : fX, "undefined" === typeof aX) {
          if ("number" !== typeof XX) return nX._orientation;
          nX._orientation = [XX, CX, fX]
        }
        for (var AX = nX._getSoundIds(aX), oX = 0; oX < AX.length; oX++) {
          var iX = nX._soundById(AX[oX]);
          if (iX) {
            if ("number" !== typeof XX) return iX._orientation;
            iX._orientation = [XX, CX, fX], iX._node && (iX._panner || (iX._pos || (iX._pos = nX._pos || [0, 0, -.5]), RX(iX, "spatial")), "undefined" !== typeof iX._panner.orientationX ? (iX._panner.orientationX.setValueAtTime(XX, Howler.ctx.currentTime), iX._panner.orientationY.setValueAtTime(CX, Howler.ctx.currentTime), iX._panner.orientationZ.setValueAtTime(fX, Howler.ctx.currentTime)) : iX._panner.setOrientation(XX, CX, fX)), nX._emit("orientation", iX._id)
          }
        }
        return nX
      }, Howl.prototype.pannerAttr = function() {
        var XX, CX, fX, aX = this,
          nX = arguments;
        if (!aX._webAudio) return aX;
        if (0 === nX.length) return aX._pannerAttr;
        if (1 === nX.length) {
          if ("object" !== typeof nX[0]) return (fX = aX._soundById(parseInt(nX[0], 10))) ? fX._pannerAttr : aX._pannerAttr;
          XX = nX[0], "undefined" === typeof CX && (XX.pannerAttr || (XX.pannerAttr = {
            coneInnerAngle: XX.coneInnerAngle,
            coneOuterAngle: XX.coneOuterAngle,
            coneOuterGain: XX.coneOuterGain,
            distanceModel: XX.distanceModel,
            maxDistance: XX.maxDistance,
            refDistance: XX.refDistance,
            rolloffFactor: XX.rolloffFactor,
            panningModel: XX.panningModel
          }), aX._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof XX.pannerAttr.coneInnerAngle ? XX.pannerAttr.coneInnerAngle : aX._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof XX.pannerAttr.coneOuterAngle ? XX.pannerAttr.coneOuterAngle : aX._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof XX.pannerAttr.coneOuterGain ? XX.pannerAttr.coneOuterGain : aX._coneOuterGain,
            distanceModel: "undefined" !== typeof XX.pannerAttr.distanceModel ? XX.pannerAttr.distanceModel : aX._distanceModel,
            maxDistance: "undefined" !== typeof XX.pannerAttr.maxDistance ? XX.pannerAttr.maxDistance : aX._maxDistance,
            refDistance: "undefined" !== typeof XX.pannerAttr.refDistance ? XX.pannerAttr.refDistance : aX._refDistance,
            rolloffFactor: "undefined" !== typeof XX.pannerAttr.rolloffFactor ? XX.pannerAttr.rolloffFactor : aX._rolloffFactor,
            panningModel: "undefined" !== typeof XX.pannerAttr.panningModel ? XX.pannerAttr.panningModel : aX._panningModel
          })
        } else 2 === nX.length && (XX = nX[0], CX = parseInt(nX[1], 10));
        for (var AX = aX._getSoundIds(CX), oX = 0; oX < AX.length; oX++)
          if (fX = aX._soundById(AX[oX])) {
            var iX = fX._pannerAttr;
            iX = {
              coneInnerAngle: "undefined" !== typeof XX.coneInnerAngle ? XX.coneInnerAngle : iX.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof XX.coneOuterAngle ? XX.coneOuterAngle : iX.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof XX.coneOuterGain ? XX.coneOuterGain : iX.coneOuterGain,
              distanceModel: "undefined" !== typeof XX.distanceModel ? XX.distanceModel : iX.distanceModel,
              maxDistance: "undefined" !== typeof XX.maxDistance ? XX.maxDistance : iX.maxDistance,
              refDistance: "undefined" !== typeof XX.refDistance ? XX.refDistance : iX.refDistance,
              rolloffFactor: "undefined" !== typeof XX.rolloffFactor ? XX.rolloffFactor : iX.rolloffFactor,
              panningModel: "undefined" !== typeof XX.panningModel ? XX.panningModel : iX.panningModel
            };
            var LX = fX._panner;
            LX ? (LX.coneInnerAngle = iX.coneInnerAngle, LX.coneOuterAngle = iX.coneOuterAngle, LX.coneOuterGain = iX.coneOuterGain, LX.distanceModel = iX.distanceModel, LX.maxDistance = iX.maxDistance, LX.refDistance = iX.refDistance, LX.rolloffFactor = iX.rolloffFactor, LX.panningModel = iX.panningModel) : (fX._pos || (fX._pos = aX._pos || [0, 0, -.5]), RX(fX, "spatial"))
          } return aX
      }, Sound.prototype.init = function(XX) {
        return function() {
          var RX = this,
            CX = RX._parent;
          RX._orientation = CX._orientation, RX._stereo = CX._stereo, RX._pos = CX._pos, RX._pannerAttr = CX._pannerAttr, XX.call(this), RX._stereo ? CX.stereo(RX._stereo) : RX._pos && CX.pos(RX._pos[0], RX._pos[1], RX._pos[2], RX._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(XX) {
        return function() {
          var RX = this,
            CX = RX._parent;
          return RX._orientation = CX._orientation, RX._stereo = CX._stereo, RX._pos = CX._pos, RX._pannerAttr = CX._pannerAttr, RX._stereo ? CX.stereo(RX._stereo) : RX._pos ? CX.pos(RX._pos[0], RX._pos[1], RX._pos[2], RX._id) : RX._panner && (RX._panner.disconnect(0), RX._panner = void 0, CX._refreshBuffer(RX)), XX.call(this)
        }
      }(Sound.prototype.reset);
      var RX = function(XX, RX) {
        "spatial" === (RX = RX || "spatial") ? (XX._panner = Howler.ctx.createPanner(), XX._panner.coneInnerAngle = XX._pannerAttr.coneInnerAngle, XX._panner.coneOuterAngle = XX._pannerAttr.coneOuterAngle, XX._panner.coneOuterGain = XX._pannerAttr.coneOuterGain, XX._panner.distanceModel = XX._pannerAttr.distanceModel, XX._panner.maxDistance = XX._pannerAttr.maxDistance, XX._panner.refDistance = XX._pannerAttr.refDistance, XX._panner.rolloffFactor = XX._pannerAttr.rolloffFactor, XX._panner.panningModel = XX._pannerAttr.panningModel, "undefined" !== typeof XX._panner.positionX ? (XX._panner.positionX.setValueAtTime(XX._pos[0], Howler.ctx.currentTime), XX._panner.positionY.setValueAtTime(XX._pos[1], Howler.ctx.currentTime), XX._panner.positionZ.setValueAtTime(XX._pos[2], Howler.ctx.currentTime)) : XX._panner.setPosition(XX._pos[0], XX._pos[1], XX._pos[2]), "undefined" !== typeof XX._panner.orientationX ? (XX._panner.orientationX.setValueAtTime(XX._orientation[0], Howler.ctx.currentTime), XX._panner.orientationY.setValueAtTime(XX._orientation[1], Howler.ctx.currentTime), XX._panner.orientationZ.setValueAtTime(XX._orientation[2], Howler.ctx.currentTime)) : XX._panner.setOrientation(XX._orientation[0], XX._orientation[1], XX._orientation[2])) : (XX._panner = Howler.ctx.createStereoPanner(), XX._panner.pan.setValueAtTime(XX._stereo, Howler.ctx.currentTime)), XX._panner.connect(XX._node), XX.Dd || XX._parent.pause(XX._id, !0).play(XX._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);