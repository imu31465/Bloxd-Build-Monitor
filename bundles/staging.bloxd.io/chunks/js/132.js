/*! For license information please see bgtm8b.132.1e1a4cd0.chunk.js.LICENSE.txt */
export const id = 132;
export const ids = [132];
export const modules = {
  7344: (OO, yO, EO) => {
    var kO;
    ! function() {
      var LO = function() {
        this.init()
      };
      LO.prototype = {
        init: function() {
          var OO = this || zO;
          return OO._counter = 1e3, OO._html5AudioPool = [], OO.html5PoolSize = 10, OO._codecs = {}, OO._howls = [], OO._muted = !1, OO._volume = 1, OO._canPlayEvent = "canplaythrough", OO._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, OO.masterGain = null, OO.noAudio = !1, OO.usingWebAudio = !0, OO.autoSuspend = !0, OO.ctx = null, OO.autoUnlock = !0, OO._setup(), OO
        },
        volume: function(OO) {
          var yO = this || zO;
          if (OO = parseFloat(OO), yO.ctx || tO(), "undefined" !== typeof OO && OO >= 0 && OO <= 1) {
            if (yO._volume = OO, yO._muted) return yO;
            yO.usingWebAudio && yO.masterGain.gain.setValueAtTime(OO, zO.ctx.currentTime);
            for (var EO = 0; EO < yO._howls.length; EO++)
              if (!yO._howls[EO]._webAudio)
                for (var kO = yO._howls[EO]._getSoundIds(), LO = 0; LO < kO.length; LO++) {
                  var nO = yO._howls[EO]._soundById(kO[LO]);
                  nO && nO._node && (nO._node.volume = nO._volume * OO)
                }
            return yO
          }
          return yO._volume
        },
        mute: function(OO) {
          var yO = this || zO;
          yO.ctx || tO(), yO._muted = OO, yO.usingWebAudio && yO.masterGain.gain.setValueAtTime(OO ? 0 : yO._volume, zO.ctx.currentTime);
          for (var EO = 0; EO < yO._howls.length; EO++)
            if (!yO._howls[EO]._webAudio)
              for (var kO = yO._howls[EO]._getSoundIds(), LO = 0; LO < kO.length; LO++) {
                var nO = yO._howls[EO]._soundById(kO[LO]);
                nO && nO._node && (nO._node.muted = !!OO || nO._muted)
              }
          return yO
        },
        stop: function() {
          for (var OO = this || zO, yO = 0; yO < OO._howls.length; yO++) OO._howls[yO].stop();
          return OO
        },
        unload: function() {
          for (var OO = this || zO, yO = OO._howls.length - 1; yO >= 0; yO--) OO._howls[yO].unload();
          return OO.usingWebAudio && OO.ctx && "undefined" !== typeof OO.ctx.close && (OO.ctx.close(), OO.ctx = null, tO()), OO
        },
        codecs: function(OO) {
          return (this || zO)._codecs[OO.replace(/^x-/, "")]
        },
        _setup: function() {
          var OO = this || zO;
          if (OO.state = OO.ctx && OO.ctx.state || "suspended", OO._autoSuspend(), !OO.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (OO._canPlayEvent = "canplay")
            } catch (yO) {
              OO.noAudio = !0
            } else OO.noAudio = !0;
          try {
            (new Audio).muted && (OO.noAudio = !0)
          } catch (yO) {}
          return OO.noAudio || OO._setupCodecs(), OO
        },
        _setupCodecs: function() {
          var OO = this || zO,
            yO = null;
          try {
            yO = "undefined" !== typeof Audio ? new Audio : null
          } catch (QO) {
            return OO
          }
          if (!yO || "function" !== typeof yO.canPlayType) return OO;
          var EO = yO.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            kO = OO._navigator ? OO._navigator.userAgent : "",
            LO = kO.match(/OPR\/([0-6].)/g),
            nO = LO && parseInt(LO[0].split("/")[1], 10) < 33,
            dO = -1 !== kO.indexOf("Safari") && -1 === kO.indexOf("Chrome"),
            BO = kO.match(/Version\/(.*?) /),
            HO = dO && BO && parseInt(BO[1], 10) < 15;
          return OO._codecs = {
            mp3: !(nO || !EO && !yO.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!EO,
            opus: !!yO.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!yO.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!yO.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(yO.canPlayType('audio/wav; codecs="1"') || yO.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!yO.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!yO.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(yO.canPlayType("audio/x-m4a;") || yO.canPlayType("audio/m4a;") || yO.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(yO.canPlayType("audio/x-m4b;") || yO.canPlayType("audio/m4b;") || yO.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(yO.canPlayType("audio/x-mp4;") || yO.canPlayType("audio/mp4;") || yO.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(HO || !yO.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(HO || !yO.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!yO.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(yO.canPlayType("audio/x-flac;") || yO.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, OO
        },
        _unlockAudio: function() {
          var OO = this || zO;
          if (!OO._audioUnlocked && OO.ctx) {
            OO._audioUnlocked = !1, OO.autoUnlock = !1, OO._mobileUnloaded || 44100 === OO.ctx.sampleRate || (OO._mobileUnloaded = !0, OO.unload()), OO._scratchBuffer = OO.ctx.createBuffer(1, 1, 22050);
            var yO = function(EO) {
              for (; OO._html5AudioPool.length < OO.html5PoolSize;) try {
                var kO = new Audio;
                kO._unlocked = !0, OO._releaseHtml5Audio(kO)
              } catch (EO) {
                OO.noAudio = !0;
                break
              }
              for (var LO = 0; LO < OO._howls.length; LO++)
                if (!OO._howls[LO]._webAudio)
                  for (var zO = OO._howls[LO]._getSoundIds(), nO = 0; nO < zO.length; nO++) {
                    var dO = OO._howls[LO]._soundById(zO[nO]);
                    dO && dO._node && !dO._node._unlocked && (dO._node._unlocked = !0, dO._node.load())
                  }
              OO._autoResume();
              var BO = OO.ctx.createBufferSource();
              BO.buffer = OO._scratchBuffer, BO.connect(OO.ctx.destination), "undefined" === typeof BO.start ? BO.noteOn(0) : BO.start(0), "function" === typeof OO.ctx.resume && OO.ctx.resume(), BO.onended = function() {
                BO.disconnect(0), OO._audioUnlocked = !0, document.removeEventListener("touchstart", yO, !0), document.removeEventListener("touchend", yO, !0), document.removeEventListener("click", yO, !0), document.removeEventListener("keydown", yO, !0);
                for (var EO = 0; EO < OO._howls.length; EO++) OO._howls[EO]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", yO, !0), document.addEventListener("touchend", yO, !0), document.addEventListener("click", yO, !0), document.addEventListener("keydown", yO, !0), OO
          }
        },
        _obtainHtml5Audio: function() {
          var OO = this || zO;
          if (OO._html5AudioPool.length) return OO._html5AudioPool.pop();
          var yO = (new Audio).play();
          return yO && "undefined" !== typeof Promise && (yO instanceof Promise || "function" === typeof yO.then) && yO.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(OO) {
          var yO = this || zO;
          return OO._unlocked && yO._html5AudioPool.push(OO), yO
        },
        _autoSuspend: function() {
          var OO = this;
          if (OO.autoSuspend && OO.ctx && "undefined" !== typeof OO.ctx.suspend && zO.usingWebAudio) {
            for (var yO = 0; yO < OO._howls.length; yO++)
              if (OO._howls[yO]._webAudio)
                for (var EO = 0; EO < OO._howls[yO]._sounds.length; EO++)
                  if (!OO._howls[yO]._sounds[EO].qh) return OO;
            return OO._suspendTimer && clearTimeout(OO._suspendTimer), OO._suspendTimer = setTimeout((function() {
              if (OO.autoSuspend) {
                OO._suspendTimer = null, OO.state = "suspending";
                var yO = function() {
                  OO.state = "suspended", OO._resumeAfterSuspend && (delete OO._resumeAfterSuspend, OO._autoResume())
                };
                OO.ctx.suspend().then(yO, yO)
              }
            }), 3e4), OO
          }
        },
        _autoResume: function() {
          var OO = this;
          if (OO.ctx && "undefined" !== typeof OO.ctx.resume && zO.usingWebAudio) return "running" === OO.state && "interrupted" !== OO.ctx.state && OO._suspendTimer ? (clearTimeout(OO._suspendTimer), OO._suspendTimer = null) : "suspended" === OO.state || "running" === OO.state && "interrupted" === OO.ctx.state ? (OO.ctx.resume().then((function() {
            OO.state = "running";
            for (var yO = 0; yO < OO._howls.length; yO++) OO._howls[yO]._emit("resume")
          })), OO._suspendTimer && (clearTimeout(OO._suspendTimer), OO._suspendTimer = null)) : "suspending" === OO.state && (OO._resumeAfterSuspend = !0), OO
        }
      };
      var zO = new LO,
        nO = function(OO) {
          OO.src && 0 !== OO.src.length ? this.init(OO) : console.error("An array of source files must be passed with any new Howl.")
        };
      nO.prototype = {
        init: function(OO) {
          var yO = this;
          return zO.ctx || tO(), yO._autoplay = OO.autoplay || !1, yO._format = "string" !== typeof OO.format ? OO.format : [OO.format], yO._html5 = OO.html5 || !1, yO._muted = OO.mute || !1, yO._loop = OO.loop || !1, yO._pool = OO.pool || 5, yO._preload = "boolean" !== typeof OO.preload && "metadata" !== OO.preload || OO.preload, yO._rate = OO.rate || 1, yO._sprite = OO.sprite || {}, yO._src = "string" !== typeof OO.src ? OO.src : [OO.src], yO._volume = void 0 !== OO.volume ? OO.volume : 1, yO._xhr = {
            method: OO.xhr && OO.xhr.method ? OO.xhr.method : "GET",
            headers: OO.xhr && OO.xhr.headers ? OO.xhr.headers : null,
            withCredentials: !(!OO.xhr || !OO.xhr.withCredentials) && OO.xhr.withCredentials
          }, yO._duration = 0, yO._state = "unloaded", yO._sounds = [], yO._endTimers = {}, yO._queue = [], yO._playLock = !1, yO._onend = OO.onend ? [{
            bh: OO.onend
          }] : [], yO._onfade = OO.onfade ? [{
            bh: OO.onfade
          }] : [], yO._onload = OO.onload ? [{
            bh: OO.onload
          }] : [], yO._onloaderror = OO.onloaderror ? [{
            bh: OO.onloaderror
          }] : [], yO._onplayerror = OO.onplayerror ? [{
            bh: OO.onplayerror
          }] : [], yO._onpause = OO.onpause ? [{
            bh: OO.onpause
          }] : [], yO._onplay = OO.onplay ? [{
            bh: OO.onplay
          }] : [], yO._onstop = OO.onstop ? [{
            bh: OO.onstop
          }] : [], yO._onmute = OO.onmute ? [{
            bh: OO.onmute
          }] : [], yO._onvolume = OO.onvolume ? [{
            bh: OO.onvolume
          }] : [], yO._onrate = OO.onrate ? [{
            bh: OO.onrate
          }] : [], yO._onseek = OO.onseek ? [{
            bh: OO.onseek
          }] : [], yO._onunlock = OO.onunlock ? [{
            bh: OO.onunlock
          }] : [], yO._onresume = [], yO._webAudio = zO.usingWebAudio && !yO._html5, "undefined" !== typeof zO.ctx && zO.ctx && zO.autoUnlock && zO._unlockAudio(), zO._howls.push(yO), yO._autoplay && yO._queue.push({
            event: "play",
            action: function() {
              yO.play()
            }
          }), yO._preload && "none" !== yO._preload && yO.load(), yO
        },
        load: function() {
          var OO = this,
            yO = null;
          if (zO.noAudio) OO._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof OO._src && (OO._src = [OO._src]);
            for (var EO = 0; EO < OO._src.length; EO++) {
              var kO, LO;
              if (OO._format && OO._format[EO]) kO = OO._format[EO];
              else {
                if ("string" !== typeof(LO = OO._src[EO])) {
                  OO._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(kO = /^data:audio\/([^;,]+);/i.exec(LO)) || (kO = /\.([^.]+)$/.exec(LO.split("?", 1)[0])), kO && (kO = kO[1].toLowerCase())
              }
              if (kO || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), kO && zO.codecs(kO)) {
                yO = OO._src[EO];
                break
              }
            }
            if (yO) return OO._src = yO, OO._state = "loading", "https:" === window.location.protocol && "http:" === yO.slice(0, 5) && (OO._html5 = !0, OO._webAudio = !1), new dO(OO), OO._webAudio && HO(OO), OO;
            OO._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(OO, yO) {
          var EO = this,
            kO = null;
          if ("number" === typeof OO) kO = OO, OO = null;
          else {
            if ("string" === typeof OO && "loaded" === EO._state && !EO._sprite[OO]) return null;
            if ("undefined" === typeof OO && (OO = "__default", !EO._playLock)) {
              for (var LO = 0, nO = 0; nO < EO._sounds.length; nO++) EO._sounds[nO].qh && !EO._sounds[nO]._ended && (LO++, kO = EO._sounds[nO]._id);
              1 === LO ? OO = null : kO = null
            }
          }
          var dO = kO ? EO._soundById(kO) : EO._inactiveSound();
          if (!dO) return null;
          if (kO && !OO && (OO = dO._sprite || "__default"), "loaded" !== EO._state) {
            dO._sprite = OO, dO._ended = !1;
            var BO = dO._id;
            return EO._queue.push({
              event: "play",
              action: function() {
                EO.play(BO)
              }
            }), BO
          }
          if (kO && !dO.qh) return yO || EO._loadQueue("play"), dO._id;
          EO._webAudio && zO._autoResume();
          var HO = Math.max(0, dO._seek > 0 ? dO._seek : EO._sprite[OO][0] / 1e3),
            QO = Math.max(0, (EO._sprite[OO][0] + EO._sprite[OO][1]) / 1e3 - HO),
            hO = 1e3 * QO / Math.abs(dO._rate),
            VO = EO._sprite[OO][0] / 1e3,
            tO = (EO._sprite[OO][0] + EO._sprite[OO][1]) / 1e3;
          dO._sprite = OO, dO._ended = !1;
          var gO = function() {
            dO.qh = !1, dO._seek = HO, dO._start = VO, dO._stop = tO, dO._loop = !(!dO._loop && !EO._sprite[OO][2])
          };
          if (!(HO >= tO)) {
            var wO = dO._node;
            if (EO._webAudio) {
              var bO = function() {
                EO._playLock = !1, gO(), EO._refreshBuffer(dO);
                var OO = dO._muted || EO._muted ? 0 : dO._volume;
                wO.gain.setValueAtTime(OO, zO.ctx.currentTime), dO._playStart = zO.ctx.currentTime, "undefined" === typeof wO.bufferSource.start ? dO._loop ? wO.bufferSource.noteGrainOn(0, HO, 86400) : wO.bufferSource.noteGrainOn(0, HO, QO) : dO._loop ? wO.bufferSource.start(0, HO, 86400) : wO.bufferSource.start(0, HO, QO), hO !== 1 / 0 && (EO._endTimers[dO._id] = setTimeout(EO._ended.bind(EO, dO), hO)), yO || setTimeout((function() {
                  EO._emit("play", dO._id), EO._loadQueue()
                }), 0)
              };
              "running" === zO.state && "interrupted" !== zO.ctx.state ? bO() : (EO._playLock = !0, EO.once("resume", bO), EO._clearTimer(dO._id))
            } else {
              var DO = function() {
                wO.currentTime = HO, wO.muted = dO._muted || EO._muted || zO._muted || wO.muted, wO.volume = dO._volume * zO.volume(), wO.playbackRate = dO._rate;
                try {
                  var kO = wO.play();
                  if (kO && "undefined" !== typeof Promise && (kO instanceof Promise || "function" === typeof kO.then) ? (EO._playLock = !0, gO(), kO.then((function() {
                      EO._playLock = !1, wO._unlocked = !0, yO ? EO._loadQueue() : EO._emit("play", dO._id)
                    })).catch((function() {
                      EO._playLock = !1, EO._emit("playerror", dO._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), dO._ended = !0, dO.qh = !0
                    }))) : yO || (EO._playLock = !1, gO(), EO._emit("play", dO._id)), wO.playbackRate = dO._rate, wO.paused) return void EO._emit("playerror", dO._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== OO || dO._loop ? EO._endTimers[dO._id] = setTimeout(EO._ended.bind(EO, dO), hO) : (EO._endTimers[dO._id] = function() {
                    EO._ended(dO), wO.removeEventListener("ended", EO._endTimers[dO._id], !1)
                  }, wO.addEventListener("ended", EO._endTimers[dO._id], !1))
                } catch (LO) {
                  EO._emit("playerror", dO._id, LO)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === wO.src && (wO.src = EO._src, wO.load());
              var UO = window && window.ejecta || !wO.readyState && zO._navigator.isCocoonJS;
              if (wO.readyState >= 3 || UO) DO();
              else {
                EO._playLock = !0, EO._state = "loading";
                var RO = function() {
                  EO._state = "loaded", DO(), wO.removeEventListener(zO._canPlayEvent, RO, !1)
                };
                wO.addEventListener(zO._canPlayEvent, RO, !1), EO._clearTimer(dO._id)
              }
            }
            return dO._id
          }
          EO._ended(dO)
        },
        pause: function(OO) {
          var yO = this;
          if ("loaded" !== yO._state || yO._playLock) return yO._queue.push({
            event: "pause",
            action: function() {
              yO.pause(OO)
            }
          }), yO;
          for (var EO = yO._getSoundIds(OO), kO = 0; kO < EO.length; kO++) {
            yO._clearTimer(EO[kO]);
            var LO = yO._soundById(EO[kO]);
            if (LO && !LO.qh && (LO._seek = yO.seek(EO[kO]), LO._rateSeek = 0, LO.qh = !0, yO._stopFade(EO[kO]), LO._node))
              if (yO._webAudio) {
                if (!LO._node.bufferSource) continue;
                "undefined" === typeof LO._node.bufferSource.stop ? LO._node.bufferSource.noteOff(0) : LO._node.bufferSource.stop(0), yO._cleanBuffer(LO._node)
              } else isNaN(LO._node.duration) && LO._node.duration !== 1 / 0 || LO._node.pause();
            arguments[1] || yO._emit("pause", LO ? LO._id : null)
          }
          return yO
        },
        stop: function(OO, yO) {
          var EO = this;
          if ("loaded" !== EO._state || EO._playLock) return EO._queue.push({
            event: "stop",
            action: function() {
              EO.stop(OO)
            }
          }), EO;
          for (var kO = EO._getSoundIds(OO), LO = 0; LO < kO.length; LO++) {
            EO._clearTimer(kO[LO]);
            var zO = EO._soundById(kO[LO]);
            zO && (zO._seek = zO._start || 0, zO._rateSeek = 0, zO.qh = !0, zO._ended = !0, EO._stopFade(kO[LO]), zO._node && (EO._webAudio ? zO._node.bufferSource && ("undefined" === typeof zO._node.bufferSource.stop ? zO._node.bufferSource.noteOff(0) : zO._node.bufferSource.stop(0), EO._cleanBuffer(zO._node)) : isNaN(zO._node.duration) && zO._node.duration !== 1 / 0 || (zO._node.currentTime = zO._start || 0, zO._node.pause(), zO._node.duration === 1 / 0 && EO._clearSound(zO._node))), yO || EO._emit("stop", zO._id))
          }
          return EO
        },
        mute: function(OO, yO) {
          var EO = this;
          if ("loaded" !== EO._state || EO._playLock) return EO._queue.push({
            event: "mute",
            action: function() {
              EO.mute(OO, yO)
            }
          }), EO;
          if ("undefined" === typeof yO) {
            if ("boolean" !== typeof OO) return EO._muted;
            EO._muted = OO
          }
          for (var kO = EO._getSoundIds(yO), LO = 0; LO < kO.length; LO++) {
            var nO = EO._soundById(kO[LO]);
            nO && (nO._muted = OO, nO._interval && EO._stopFade(nO._id), EO._webAudio && nO._node ? nO._node.gain.setValueAtTime(OO ? 0 : nO._volume, zO.ctx.currentTime) : nO._node && (nO._node.muted = !!zO._muted || OO), EO._emit("mute", nO._id))
          }
          return EO
        },
        volume: function() {
          var OO, yO, EO, kO = this,
            LO = arguments;
          if (0 === LO.length) return kO._volume;
          if (1 === LO.length || 2 === LO.length && "undefined" === typeof LO[1] ? kO._getSoundIds().indexOf(LO[0]) >= 0 ? yO = parseInt(LO[0], 10) : OO = parseFloat(LO[0]) : LO.length >= 2 && (OO = parseFloat(LO[0]), yO = parseInt(LO[1], 10)), !("undefined" !== typeof OO && OO >= 0 && OO <= 1)) return (EO = yO ? kO._soundById(yO) : kO._sounds[0]) ? EO._volume : 0;
          if ("loaded" !== kO._state || kO._playLock) return kO._queue.push({
            event: "volume",
            action: function() {
              kO.volume.apply(kO, LO)
            }
          }), kO;
          "undefined" === typeof yO && (kO._volume = OO), yO = kO._getSoundIds(yO);
          for (var nO = 0; nO < yO.length; nO++)(EO = kO._soundById(yO[nO])) && (EO._volume = OO, LO[2] || kO._stopFade(yO[nO]), kO._webAudio && EO._node && !EO._muted ? EO._node.gain.setValueAtTime(OO, zO.ctx.currentTime) : EO._node && !EO._muted && (EO._node.volume = OO * zO.volume()), kO._emit("volume", EO._id));
          return kO
        },
        fade: function(OO, yO, EO, kO) {
          var LO = this;
          if ("loaded" !== LO._state || LO._playLock) return LO._queue.push({
            event: "fade",
            action: function() {
              LO.fade(OO, yO, EO, kO)
            }
          }), LO;
          OO = Math.min(Math.max(0, parseFloat(OO)), 1), yO = Math.min(Math.max(0, parseFloat(yO)), 1), EO = parseFloat(EO), LO.volume(OO, kO);
          for (var nO = LO._getSoundIds(kO), dO = 0; dO < nO.length; dO++) {
            var BO = LO._soundById(nO[dO]);
            if (BO) {
              if (kO || LO._stopFade(nO[dO]), LO._webAudio && !BO._muted) {
                var HO = zO.ctx.currentTime,
                  QO = HO + EO / 1e3;
                BO._volume = OO, BO._node.gain.setValueAtTime(OO, HO), BO._node.gain.linearRampToValueAtTime(yO, QO)
              }
              LO._startFadeInterval(BO, OO, yO, EO, nO[dO], "undefined" === typeof kO)
            }
          }
          return LO
        },
        _startFadeInterval: function(OO, yO, EO, kO, LO, zO) {
          var nO = this,
            dO = yO,
            BO = EO - yO,
            HO = Math.abs(BO / .01),
            QO = Math.max(4, HO > 0 ? kO / HO : kO),
            hO = Date.now();
          OO._fadeTo = EO, OO._interval = setInterval((function() {
            var LO = (Date.now() - hO) / kO;
            hO = Date.now(), dO += BO * LO, dO = Math.round(100 * dO) / 100, dO = BO < 0 ? Math.max(EO, dO) : Math.min(EO, dO), nO._webAudio ? OO._volume = dO : nO.volume(dO, OO._id, !0), zO && (nO._volume = dO), (EO < yO && dO <= EO || EO > yO && dO >= EO) && (clearInterval(OO._interval), OO._interval = null, OO._fadeTo = null, nO.volume(EO, OO._id), nO._emit("fade", OO._id))
          }), QO)
        },
        _stopFade: function(OO) {
          var yO = this,
            EO = yO._soundById(OO);
          return EO && EO._interval && (yO._webAudio && EO._node.gain.cancelScheduledValues(zO.ctx.currentTime), clearInterval(EO._interval), EO._interval = null, yO.volume(EO._fadeTo, OO), EO._fadeTo = null, yO._emit("fade", OO)), yO
        },
        loop: function() {
          var OO, yO, EO, kO = this,
            LO = arguments;
          if (0 === LO.length) return kO._loop;
          if (1 === LO.length) {
            if ("boolean" !== typeof LO[0]) return !!(EO = kO._soundById(parseInt(LO[0], 10))) && EO._loop;
            OO = LO[0], kO._loop = OO
          } else 2 === LO.length && (OO = LO[0], yO = parseInt(LO[1], 10));
          for (var zO = kO._getSoundIds(yO), nO = 0; nO < zO.length; nO++)(EO = kO._soundById(zO[nO])) && (EO._loop = OO, kO._webAudio && EO._node && EO._node.bufferSource && (EO._node.bufferSource.loop = OO, OO && (EO._node.bufferSource.loopStart = EO._start || 0, EO._node.bufferSource.loopEnd = EO._stop, kO.playing(zO[nO]) && (kO.pause(zO[nO], !0), kO.play(zO[nO], !0)))));
          return kO
        },
        rate: function() {
          var OO, yO, EO, kO = this,
            LO = arguments;
          if (0 === LO.length) yO = kO._sounds[0]._id;
          else if (1 === LO.length) {
            kO._getSoundIds().indexOf(LO[0]) >= 0 ? yO = parseInt(LO[0], 10) : OO = parseFloat(LO[0])
          } else 2 === LO.length && (OO = parseFloat(LO[0]), yO = parseInt(LO[1], 10));
          if ("number" !== typeof OO) return (EO = kO._soundById(yO)) ? EO._rate : kO._rate;
          if ("loaded" !== kO._state || kO._playLock) return kO._queue.push({
            event: "rate",
            action: function() {
              kO.rate.apply(kO, LO)
            }
          }), kO;
          "undefined" === typeof yO && (kO._rate = OO), yO = kO._getSoundIds(yO);
          for (var nO = 0; nO < yO.length; nO++)
            if (EO = kO._soundById(yO[nO])) {
              kO.playing(yO[nO]) && (EO._rateSeek = kO.seek(yO[nO]), EO._playStart = kO._webAudio ? zO.ctx.currentTime : EO._playStart), EO._rate = OO, kO._webAudio && EO._node && EO._node.bufferSource ? EO._node.bufferSource.playbackRate.setValueAtTime(OO, zO.ctx.currentTime) : EO._node && (EO._node.playbackRate = OO);
              var dO = kO.seek(yO[nO]),
                BO = 1e3 * ((kO._sprite[EO._sprite][0] + kO._sprite[EO._sprite][1]) / 1e3 - dO) / Math.abs(EO._rate);
              !kO._endTimers[yO[nO]] && EO.qh || (kO._clearTimer(yO[nO]), kO._endTimers[yO[nO]] = setTimeout(kO._ended.bind(kO, EO), BO)), kO._emit("rate", EO._id)
            } return kO
        },
        seek: function() {
          var OO, yO, EO = this,
            kO = arguments;
          if (0 === kO.length) EO._sounds.length && (yO = EO._sounds[0]._id);
          else if (1 === kO.length) {
            EO._getSoundIds().indexOf(kO[0]) >= 0 ? yO = parseInt(kO[0], 10) : EO._sounds.length && (yO = EO._sounds[0]._id, OO = parseFloat(kO[0]))
          } else 2 === kO.length && (OO = parseFloat(kO[0]), yO = parseInt(kO[1], 10));
          if ("undefined" === typeof yO) return 0;
          if ("number" === typeof OO && ("loaded" !== EO._state || EO._playLock)) return EO._queue.push({
            event: "seek",
            action: function() {
              EO.seek.apply(EO, kO)
            }
          }), EO;
          var LO = EO._soundById(yO);
          if (LO) {
            if (!("number" === typeof OO && OO >= 0)) {
              if (EO._webAudio) {
                var nO = EO.playing(yO) ? zO.ctx.currentTime - LO._playStart : 0,
                  dO = LO._rateSeek ? LO._rateSeek - LO._seek : 0;
                return LO._seek + (dO + nO * Math.abs(LO._rate))
              }
              return LO._node.currentTime
            }
            var BO = EO.playing(yO);
            BO && EO.pause(yO, !0), LO._seek = OO, LO._ended = !1, EO._clearTimer(yO), EO._webAudio || !LO._node || isNaN(LO._node.duration) || (LO._node.currentTime = OO);
            var HO = function() {
              BO && EO.play(yO, !0), EO._emit("seek", yO)
            };
            if (BO && !EO._webAudio) {
              var QO = function() {
                EO._playLock ? setTimeout(QO, 0) : HO()
              };
              setTimeout(QO, 0)
            } else HO()
          }
          return EO
        },
        playing: function(OO) {
          var yO = this;
          if ("number" === typeof OO) {
            var EO = yO._soundById(OO);
            return !!EO && !EO.qh
          }
          for (var kO = 0; kO < yO._sounds.length; kO++)
            if (!yO._sounds[kO].qh) return !0;
          return !1
        },
        duration: function(OO) {
          var yO = this,
            EO = yO._duration,
            kO = yO._soundById(OO);
          return kO && (EO = yO._sprite[kO._sprite][1] / 1e3), EO
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var OO = this, yO = OO._sounds, EO = 0; EO < yO.length; EO++) yO[EO].qh || OO.stop(yO[EO]._id), OO._webAudio || (OO._clearSound(yO[EO]._node), yO[EO]._node.removeEventListener("error", yO[EO]._errorFn, !1), yO[EO]._node.removeEventListener(zO._canPlayEvent, yO[EO]._loadFn, !1), yO[EO]._node.removeEventListener("ended", yO[EO]._endFn, !1), zO._releaseHtml5Audio(yO[EO]._node)), delete yO[EO]._node, OO._clearTimer(yO[EO]._id);
          var kO = zO._howls.indexOf(OO);
          kO >= 0 && zO._howls.splice(kO, 1);
          var LO = !0;
          for (EO = 0; EO < zO._howls.length; EO++)
            if (zO._howls[EO]._src === OO._src || OO._src.indexOf(zO._howls[EO]._src) >= 0) {
              LO = !1;
              break
            } return BO && LO && delete BO[OO._src], zO.noAudio = !1, OO._state = "unloaded", OO._sounds = [], OO = null, null
        },
        on: function(OO, yO, EO, kO) {
          var LO = this["_on" + OO];
          return "function" === typeof yO && LO.push(kO ? {
            id: EO,
            bh: yO,
            once: kO
          } : {
            id: EO,
            bh: yO
          }), this
        },
        off: function(OO, yO, EO) {
          var kO = this,
            LO = kO["_on" + OO],
            zO = 0;
          if ("number" === typeof yO && (EO = yO, yO = null), yO || EO)
            for (zO = 0; zO < LO.length; zO++) {
              var nO = EO === LO[zO].id;
              if (yO === LO[zO].bh && nO || !yO && nO) {
                LO.splice(zO, 1);
                break
              }
            } else if (OO) kO["_on" + OO] = [];
            else {
              var dO = Object.keys(kO);
              for (zO = 0; zO < dO.length; zO++) 0 === dO[zO].indexOf("_on") && Array.isArray(kO[dO[zO]]) && (kO[dO[zO]] = [])
            } return kO
        },
        once: function(OO, yO, EO) {
          return this.on(OO, yO, EO, 1), this
        },
        _emit: function(OO, yO, EO) {
          for (var kO = this, LO = kO["_on" + OO], zO = LO.length - 1; zO >= 0; zO--) LO[zO].id && LO[zO].id !== yO && "load" !== OO || (setTimeout(function(OO) {
            OO.call(this, yO, EO)
          }.bind(kO, LO[zO].bh), 0), LO[zO].once && kO.off(OO, LO[zO].bh, LO[zO].id));
          return kO._loadQueue(OO), kO
        },
        _loadQueue: function(OO) {
          var yO = this;
          if (yO._queue.length > 0) {
            var EO = yO._queue[0];
            EO.event === OO && (yO._queue.shift(), yO._loadQueue()), OO || EO.action()
          }
          return yO
        },
        _ended: function(OO) {
          var yO = this,
            EO = OO._sprite;
          if (!yO._webAudio && OO._node && !OO._node.paused && !OO._node.ended && OO._node.currentTime < OO._stop) return setTimeout(yO._ended.bind(yO, OO), 100), yO;
          var kO = !(!OO._loop && !yO._sprite[EO][2]);
          if (yO._emit("end", OO._id), !yO._webAudio && kO && yO.stop(OO._id, !0).play(OO._id), yO._webAudio && kO) {
            yO._emit("play", OO._id), OO._seek = OO._start || 0, OO._rateSeek = 0, OO._playStart = zO.ctx.currentTime;
            var LO = 1e3 * (OO._stop - OO._start) / Math.abs(OO._rate);
            yO._endTimers[OO._id] = setTimeout(yO._ended.bind(yO, OO), LO)
          }
          return yO._webAudio && !kO && (OO.qh = !0, OO._ended = !0, OO._seek = OO._start || 0, OO._rateSeek = 0, yO._clearTimer(OO._id), yO._cleanBuffer(OO._node), zO._autoSuspend()), yO._webAudio || kO || yO.stop(OO._id, !0), yO
        },
        _clearTimer: function(OO) {
          var yO = this;
          if (yO._endTimers[OO]) {
            if ("function" !== typeof yO._endTimers[OO]) clearTimeout(yO._endTimers[OO]);
            else {
              var EO = yO._soundById(OO);
              EO && EO._node && EO._node.removeEventListener("ended", yO._endTimers[OO], !1)
            }
            delete yO._endTimers[OO]
          }
          return yO
        },
        _soundById: function(OO) {
          for (var yO = this, EO = 0; EO < yO._sounds.length; EO++)
            if (OO === yO._sounds[EO]._id) return yO._sounds[EO];
          return null
        },
        _inactiveSound: function() {
          var OO = this;
          OO._drain();
          for (var yO = 0; yO < OO._sounds.length; yO++)
            if (OO._sounds[yO]._ended) return OO._sounds[yO].reset();
          return new dO(OO)
        },
        _drain: function() {
          var OO = this,
            yO = OO._pool,
            EO = 0,
            kO = 0;
          if (!(OO._sounds.length < yO)) {
            for (kO = 0; kO < OO._sounds.length; kO++) OO._sounds[kO]._ended && EO++;
            for (kO = OO._sounds.length - 1; kO >= 0; kO--) {
              if (EO <= yO) return;
              OO._sounds[kO]._ended && (OO._webAudio && OO._sounds[kO]._node && OO._sounds[kO]._node.disconnect(0), OO._sounds.splice(kO, 1), EO--)
            }
          }
        },
        _getSoundIds: function(OO) {
          if ("undefined" === typeof OO) {
            for (var yO = [], EO = 0; EO < this._sounds.length; EO++) yO.push(this._sounds[EO]._id);
            return yO
          }
          return [OO]
        },
        _refreshBuffer: function(OO) {
          return OO._node.bufferSource = zO.ctx.createBufferSource(), OO._node.bufferSource.buffer = BO[this._src], OO._panner ? OO._node.bufferSource.connect(OO._panner) : OO._node.bufferSource.connect(OO._node), OO._node.bufferSource.loop = OO._loop, OO._loop && (OO._node.bufferSource.loopStart = OO._start || 0, OO._node.bufferSource.loopEnd = OO._stop || 0), OO._node.bufferSource.playbackRate.setValueAtTime(OO._rate, zO.ctx.currentTime), this
        },
        _cleanBuffer: function(OO) {
          var yO = zO._navigator && zO._navigator.vendor.indexOf("Apple") >= 0;
          if (zO._scratchBuffer && OO.bufferSource && (OO.bufferSource.onended = null, OO.bufferSource.disconnect(0), yO)) try {
            OO.bufferSource.buffer = zO._scratchBuffer
          } catch (EO) {}
          return OO.bufferSource = null, this
        },
        _clearSound: function(OO) {
          /MSIE |Trident\//.test(zO._navigator && zO._navigator.userAgent) || (OO.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var dO = function(OO) {
        this._parent = OO, this.init()
      };
      dO.prototype = {
        init: function() {
          var OO = this,
            yO = OO._parent;
          return OO._muted = yO._muted, OO._loop = yO._loop, OO._volume = yO._volume, OO._rate = yO._rate, OO._seek = 0, OO.qh = !0, OO._ended = !0, OO._sprite = "__default", OO._id = ++zO._counter, yO._sounds.push(OO), OO.create(), OO
        },
        create: function() {
          var OO = this,
            yO = OO._parent,
            EO = zO._muted || OO._muted || OO._parent._muted ? 0 : OO._volume;
          return yO._webAudio ? (OO._node = "undefined" === typeof zO.ctx.createGain ? zO.ctx.createGainNode() : zO.ctx.createGain(), OO._node.gain.setValueAtTime(EO, zO.ctx.currentTime), OO._node.paused = !0, OO._node.connect(zO.masterGain)) : zO.noAudio || (OO._node = zO._obtainHtml5Audio(), OO._errorFn = OO._errorListener.bind(OO), OO._node.addEventListener("error", OO._errorFn, !1), OO._loadFn = OO._loadListener.bind(OO), OO._node.addEventListener(zO._canPlayEvent, OO._loadFn, !1), OO._endFn = OO._endListener.bind(OO), OO._node.addEventListener("ended", OO._endFn, !1), OO._node.src = yO._src, OO._node.preload = !0 === yO._preload ? "auto" : yO._preload, OO._node.volume = EO * zO.volume(), OO._node.load()), OO
        },
        reset: function() {
          var OO = this,
            yO = OO._parent;
          return OO._muted = yO._muted, OO._loop = yO._loop, OO._volume = yO._volume, OO._rate = yO._rate, OO._seek = 0, OO._rateSeek = 0, OO.qh = !0, OO._ended = !0, OO._sprite = "__default", OO._id = ++zO._counter, OO
        },
        _errorListener: function() {
          var OO = this;
          OO._parent._emit("loaderror", OO._id, OO._node.error ? OO._node.error.code : 0), OO._node.removeEventListener("error", OO._errorFn, !1)
        },
        _loadListener: function() {
          var OO = this,
            yO = OO._parent;
          yO._duration = Math.ceil(10 * OO._node.duration) / 10, 0 === Object.keys(yO._sprite).length && (yO._sprite = {
            __default: [0, 1e3 * yO._duration]
          }), "loaded" !== yO._state && (yO._state = "loaded", yO._emit("load"), yO._loadQueue()), OO._node.removeEventListener(zO._canPlayEvent, OO._loadFn, !1)
        },
        _endListener: function() {
          var OO = this,
            yO = OO._parent;
          yO._duration === 1 / 0 && (yO._duration = Math.ceil(10 * OO._node.duration) / 10, yO._sprite.__default[1] === 1 / 0 && (yO._sprite.__default[1] = 1e3 * yO._duration), yO._ended(OO)), OO._node.removeEventListener("ended", OO._endFn, !1)
        }
      };
      var BO = {},
        HO = function(OO) {
          var yO = OO._src;
          if (BO[yO]) return OO._duration = BO[yO].duration, void VO(OO);
          if (/^data:[^;]+;base64,/.test(yO)) {
            for (var EO = atob(yO.split(",")[1]), kO = new Uint8Array(EO.length), LO = 0; LO < EO.length; ++LO) kO[LO] = EO.charCodeAt(LO);
            hO(kO.buffer, OO)
          } else {
            var zO = new XMLHttpRequest;
            zO.open(OO._xhr.method, yO, !0), zO.withCredentials = OO._xhr.withCredentials, zO.responseType = "arraybuffer", OO._xhr.headers && Object.keys(OO._xhr.headers).forEach((function(yO) {
              zO.setRequestHeader(yO, OO._xhr.headers[yO])
            })), zO.onload = function() {
              var yO = (zO.status + "")[0];
              "0" === yO || "2" === yO || "3" === yO ? hO(zO.response, OO) : OO._emit("loaderror", null, "Failed loading audio file with status: " + zO.status + ".")
            }, zO.onerror = function() {
              OO._webAudio && (OO._html5 = !0, OO._webAudio = !1, OO._sounds = [], delete BO[yO], OO.load())
            }, QO(zO)
          }
        },
        QO = function(OO) {
          try {
            OO.send()
          } catch (yO) {
            OO.onerror()
          }
        },
        hO = function(OO, yO) {
          var EO = function() {
              yO._emit("loaderror", null, "Decoding audio data failed.")
            },
            kO = function(OO) {
              OO && yO._sounds.length > 0 ? (BO[yO._src] = OO, VO(yO, OO)) : EO()
            };
          "undefined" !== typeof Promise && 1 === zO.ctx.decodeAudioData.length ? zO.ctx.decodeAudioData(OO).then(kO).catch(EO) : zO.ctx.decodeAudioData(OO, kO, EO)
        },
        VO = function(OO, yO) {
          yO && !OO._duration && (OO._duration = yO.duration), 0 === Object.keys(OO._sprite).length && (OO._sprite = {
            __default: [0, 1e3 * OO._duration]
          }), "loaded" !== OO._state && (OO._state = "loaded", OO._emit("load"), OO._loadQueue())
        },
        tO = function() {
          if (zO.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? zO.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? zO.ctx = new webkitAudioContext : zO.usingWebAudio = !1
            } catch (LO) {
              zO.usingWebAudio = !1
            }
            zO.ctx || (zO.usingWebAudio = !1);
            var OO = /iP(hone|od|ad)/.test(zO._navigator && zO._navigator.platform),
              yO = zO._navigator && zO._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              EO = yO ? parseInt(yO[1], 10) : null;
            if (OO && EO && EO < 9) {
              var kO = /safari/.test(zO._navigator && zO._navigator.userAgent.toLowerCase());
              zO._navigator && !kO && (zO.usingWebAudio = !1)
            }
            zO.usingWebAudio && (zO.masterGain = "undefined" === typeof zO.ctx.createGain ? zO.ctx.createGainNode() : zO.ctx.createGain(), zO.masterGain.gain.setValueAtTime(zO._muted ? 0 : zO._volume, zO.ctx.currentTime), zO.masterGain.connect(zO.ctx.destination)), zO._setup()
          }
        };
      void 0 === (kO = function() {
        return {
          Howler: zO,
          Howl: nO
        }
      }.apply(yO, [])) || (OO.exports = kO), yO.Howler = zO, yO.Howl = nO, "undefined" !== typeof EO.g ? (EO.g.HowlerGlobal = LO, EO.g.Howler = zO, EO.g.Howl = nO, EO.g.Sound = dO) : "undefined" !== typeof window && (window.HowlerGlobal = LO, window.Howler = zO, window.Howl = nO, window.Sound = dO)
    }(),
    function() {
      var OO;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(OO) {
        var yO = this;
        if (!yO.ctx || !yO.ctx.listener) return yO;
        for (var EO = yO._howls.length - 1; EO >= 0; EO--) yO._howls[EO].stereo(OO);
        return yO
      }, HowlerGlobal.prototype.pos = function(OO, yO, EO) {
        var kO = this;
        return kO.ctx && kO.ctx.listener ? (yO = "number" !== typeof yO ? kO._pos[1] : yO, EO = "number" !== typeof EO ? kO._pos[2] : EO, "number" !== typeof OO ? kO._pos : (kO._pos = [OO, yO, EO], "undefined" !== typeof kO.ctx.listener.positionX ? (kO.ctx.listener.positionX.setTargetAtTime(kO._pos[0], Howler.ctx.currentTime, .1), kO.ctx.listener.positionY.setTargetAtTime(kO._pos[1], Howler.ctx.currentTime, .1), kO.ctx.listener.positionZ.setTargetAtTime(kO._pos[2], Howler.ctx.currentTime, .1)) : kO.ctx.listener.setPosition(kO._pos[0], kO._pos[1], kO._pos[2]), kO)) : kO
      }, HowlerGlobal.prototype.orientation = function(OO, yO, EO, kO, LO, zO) {
        var nO = this;
        if (!nO.ctx || !nO.ctx.listener) return nO;
        var dO = nO._orientation;
        return yO = "number" !== typeof yO ? dO[1] : yO, EO = "number" !== typeof EO ? dO[2] : EO, kO = "number" !== typeof kO ? dO[3] : kO, LO = "number" !== typeof LO ? dO[4] : LO, zO = "number" !== typeof zO ? dO[5] : zO, "number" !== typeof OO ? dO : (nO._orientation = [OO, yO, EO, kO, LO, zO], "undefined" !== typeof nO.ctx.listener.forwardX ? (nO.ctx.listener.forwardX.setTargetAtTime(OO, Howler.ctx.currentTime, .1), nO.ctx.listener.forwardY.setTargetAtTime(yO, Howler.ctx.currentTime, .1), nO.ctx.listener.forwardZ.setTargetAtTime(EO, Howler.ctx.currentTime, .1), nO.ctx.listener.upX.setTargetAtTime(kO, Howler.ctx.currentTime, .1), nO.ctx.listener.upY.setTargetAtTime(LO, Howler.ctx.currentTime, .1), nO.ctx.listener.upZ.setTargetAtTime(zO, Howler.ctx.currentTime, .1)) : nO.ctx.listener.setOrientation(OO, yO, EO, kO, LO, zO), nO)
      }, Howl.prototype.init = (OO = Howl.prototype.init, function(yO) {
        var EO = this;
        return EO._orientation = yO.orientation || [1, 0, 0], EO._stereo = yO.stereo || null, EO._pos = yO.pos || null, EO._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof yO.coneInnerAngle ? yO.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof yO.coneOuterAngle ? yO.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof yO.coneOuterGain ? yO.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof yO.distanceModel ? yO.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof yO.maxDistance ? yO.maxDistance : 1e4,
          panningModel: "undefined" !== typeof yO.panningModel ? yO.panningModel : "HRTF",
          refDistance: "undefined" !== typeof yO.refDistance ? yO.refDistance : 1,
          rolloffFactor: "undefined" !== typeof yO.rolloffFactor ? yO.rolloffFactor : 1
        }, EO._onstereo = yO.onstereo ? [{
          bh: yO.onstereo
        }] : [], EO._onpos = yO.onpos ? [{
          bh: yO.onpos
        }] : [], EO._onorientation = yO.onorientation ? [{
          bh: yO.onorientation
        }] : [], OO.call(this, yO)
      }), Howl.prototype.stereo = function(OO, EO) {
        var kO = this;
        if (!kO._webAudio) return kO;
        if ("loaded" !== kO._state) return kO._queue.push({
          event: "stereo",
          action: function() {
            kO.stereo(OO, EO)
          }
        }), kO;
        var LO = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof EO) {
          if ("number" !== typeof OO) return kO._stereo;
          kO._stereo = OO, kO._pos = [OO, 0, 0]
        }
        for (var zO = kO._getSoundIds(EO), nO = 0; nO < zO.length; nO++) {
          var dO = kO._soundById(zO[nO]);
          if (dO) {
            if ("number" !== typeof OO) return dO._stereo;
            dO._stereo = OO, dO._pos = [OO, 0, 0], dO._node && (dO._pannerAttr.panningModel = "equalpower", dO._panner && dO._panner.pan || yO(dO, LO), "spatial" === LO ? "undefined" !== typeof dO._panner.positionX ? (dO._panner.positionX.setValueAtTime(OO, Howler.ctx.currentTime), dO._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), dO._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : dO._panner.setPosition(OO, 0, 0) : dO._panner.pan.setValueAtTime(OO, Howler.ctx.currentTime)), kO._emit("stereo", dO._id)
          }
        }
        return kO
      }, Howl.prototype.pos = function(OO, EO, kO, LO) {
        var zO = this;
        if (!zO._webAudio) return zO;
        if ("loaded" !== zO._state) return zO._queue.push({
          event: "pos",
          action: function() {
            zO.pos(OO, EO, kO, LO)
          }
        }), zO;
        if (EO = "number" !== typeof EO ? 0 : EO, kO = "number" !== typeof kO ? -.5 : kO, "undefined" === typeof LO) {
          if ("number" !== typeof OO) return zO._pos;
          zO._pos = [OO, EO, kO]
        }
        for (var nO = zO._getSoundIds(LO), dO = 0; dO < nO.length; dO++) {
          var BO = zO._soundById(nO[dO]);
          if (BO) {
            if ("number" !== typeof OO) return BO._pos;
            BO._pos = [OO, EO, kO], BO._node && (BO._panner && !BO._panner.pan || yO(BO, "spatial"), "undefined" !== typeof BO._panner.positionX ? (BO._panner.positionX.setValueAtTime(OO, Howler.ctx.currentTime), BO._panner.positionY.setValueAtTime(EO, Howler.ctx.currentTime), BO._panner.positionZ.setValueAtTime(kO, Howler.ctx.currentTime)) : BO._panner.setPosition(OO, EO, kO)), zO._emit("pos", BO._id)
          }
        }
        return zO
      }, Howl.prototype.orientation = function(OO, EO, kO, LO) {
        var zO = this;
        if (!zO._webAudio) return zO;
        if ("loaded" !== zO._state) return zO._queue.push({
          event: "orientation",
          action: function() {
            zO.orientation(OO, EO, kO, LO)
          }
        }), zO;
        if (EO = "number" !== typeof EO ? zO._orientation[1] : EO, kO = "number" !== typeof kO ? zO._orientation[2] : kO, "undefined" === typeof LO) {
          if ("number" !== typeof OO) return zO._orientation;
          zO._orientation = [OO, EO, kO]
        }
        for (var nO = zO._getSoundIds(LO), dO = 0; dO < nO.length; dO++) {
          var BO = zO._soundById(nO[dO]);
          if (BO) {
            if ("number" !== typeof OO) return BO._orientation;
            BO._orientation = [OO, EO, kO], BO._node && (BO._panner || (BO._pos || (BO._pos = zO._pos || [0, 0, -.5]), yO(BO, "spatial")), "undefined" !== typeof BO._panner.orientationX ? (BO._panner.orientationX.setValueAtTime(OO, Howler.ctx.currentTime), BO._panner.orientationY.setValueAtTime(EO, Howler.ctx.currentTime), BO._panner.orientationZ.setValueAtTime(kO, Howler.ctx.currentTime)) : BO._panner.setOrientation(OO, EO, kO)), zO._emit("orientation", BO._id)
          }
        }
        return zO
      }, Howl.prototype.pannerAttr = function() {
        var OO, EO, kO, LO = this,
          zO = arguments;
        if (!LO._webAudio) return LO;
        if (0 === zO.length) return LO._pannerAttr;
        if (1 === zO.length) {
          if ("object" !== typeof zO[0]) return (kO = LO._soundById(parseInt(zO[0], 10))) ? kO._pannerAttr : LO._pannerAttr;
          OO = zO[0], "undefined" === typeof EO && (OO.pannerAttr || (OO.pannerAttr = {
            coneInnerAngle: OO.coneInnerAngle,
            coneOuterAngle: OO.coneOuterAngle,
            coneOuterGain: OO.coneOuterGain,
            distanceModel: OO.distanceModel,
            maxDistance: OO.maxDistance,
            refDistance: OO.refDistance,
            rolloffFactor: OO.rolloffFactor,
            panningModel: OO.panningModel
          }), LO._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof OO.pannerAttr.coneInnerAngle ? OO.pannerAttr.coneInnerAngle : LO._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof OO.pannerAttr.coneOuterAngle ? OO.pannerAttr.coneOuterAngle : LO._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof OO.pannerAttr.coneOuterGain ? OO.pannerAttr.coneOuterGain : LO._coneOuterGain,
            distanceModel: "undefined" !== typeof OO.pannerAttr.distanceModel ? OO.pannerAttr.distanceModel : LO._distanceModel,
            maxDistance: "undefined" !== typeof OO.pannerAttr.maxDistance ? OO.pannerAttr.maxDistance : LO._maxDistance,
            refDistance: "undefined" !== typeof OO.pannerAttr.refDistance ? OO.pannerAttr.refDistance : LO._refDistance,
            rolloffFactor: "undefined" !== typeof OO.pannerAttr.rolloffFactor ? OO.pannerAttr.rolloffFactor : LO._rolloffFactor,
            panningModel: "undefined" !== typeof OO.pannerAttr.panningModel ? OO.pannerAttr.panningModel : LO._panningModel
          })
        } else 2 === zO.length && (OO = zO[0], EO = parseInt(zO[1], 10));
        for (var nO = LO._getSoundIds(EO), dO = 0; dO < nO.length; dO++)
          if (kO = LO._soundById(nO[dO])) {
            var BO = kO._pannerAttr;
            BO = {
              coneInnerAngle: "undefined" !== typeof OO.coneInnerAngle ? OO.coneInnerAngle : BO.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof OO.coneOuterAngle ? OO.coneOuterAngle : BO.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof OO.coneOuterGain ? OO.coneOuterGain : BO.coneOuterGain,
              distanceModel: "undefined" !== typeof OO.distanceModel ? OO.distanceModel : BO.distanceModel,
              maxDistance: "undefined" !== typeof OO.maxDistance ? OO.maxDistance : BO.maxDistance,
              refDistance: "undefined" !== typeof OO.refDistance ? OO.refDistance : BO.refDistance,
              rolloffFactor: "undefined" !== typeof OO.rolloffFactor ? OO.rolloffFactor : BO.rolloffFactor,
              panningModel: "undefined" !== typeof OO.panningModel ? OO.panningModel : BO.panningModel
            };
            var HO = kO._panner;
            HO ? (HO.coneInnerAngle = BO.coneInnerAngle, HO.coneOuterAngle = BO.coneOuterAngle, HO.coneOuterGain = BO.coneOuterGain, HO.distanceModel = BO.distanceModel, HO.maxDistance = BO.maxDistance, HO.refDistance = BO.refDistance, HO.rolloffFactor = BO.rolloffFactor, HO.panningModel = BO.panningModel) : (kO._pos || (kO._pos = LO._pos || [0, 0, -.5]), yO(kO, "spatial"))
          } return LO
      }, Sound.prototype.init = function(OO) {
        return function() {
          var yO = this,
            EO = yO._parent;
          yO._orientation = EO._orientation, yO._stereo = EO._stereo, yO._pos = EO._pos, yO._pannerAttr = EO._pannerAttr, OO.call(this), yO._stereo ? EO.stereo(yO._stereo) : yO._pos && EO.pos(yO._pos[0], yO._pos[1], yO._pos[2], yO._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(OO) {
        return function() {
          var yO = this,
            EO = yO._parent;
          return yO._orientation = EO._orientation, yO._stereo = EO._stereo, yO._pos = EO._pos, yO._pannerAttr = EO._pannerAttr, yO._stereo ? EO.stereo(yO._stereo) : yO._pos ? EO.pos(yO._pos[0], yO._pos[1], yO._pos[2], yO._id) : yO._panner && (yO._panner.disconnect(0), yO._panner = void 0, EO._refreshBuffer(yO)), OO.call(this)
        }
      }(Sound.prototype.reset);
      var yO = function(OO, yO) {
        "spatial" === (yO = yO || "spatial") ? (OO._panner = Howler.ctx.createPanner(), OO._panner.coneInnerAngle = OO._pannerAttr.coneInnerAngle, OO._panner.coneOuterAngle = OO._pannerAttr.coneOuterAngle, OO._panner.coneOuterGain = OO._pannerAttr.coneOuterGain, OO._panner.distanceModel = OO._pannerAttr.distanceModel, OO._panner.maxDistance = OO._pannerAttr.maxDistance, OO._panner.refDistance = OO._pannerAttr.refDistance, OO._panner.rolloffFactor = OO._pannerAttr.rolloffFactor, OO._panner.panningModel = OO._pannerAttr.panningModel, "undefined" !== typeof OO._panner.positionX ? (OO._panner.positionX.setValueAtTime(OO._pos[0], Howler.ctx.currentTime), OO._panner.positionY.setValueAtTime(OO._pos[1], Howler.ctx.currentTime), OO._panner.positionZ.setValueAtTime(OO._pos[2], Howler.ctx.currentTime)) : OO._panner.setPosition(OO._pos[0], OO._pos[1], OO._pos[2]), "undefined" !== typeof OO._panner.orientationX ? (OO._panner.orientationX.setValueAtTime(OO._orientation[0], Howler.ctx.currentTime), OO._panner.orientationY.setValueAtTime(OO._orientation[1], Howler.ctx.currentTime), OO._panner.orientationZ.setValueAtTime(OO._orientation[2], Howler.ctx.currentTime)) : OO._panner.setOrientation(OO._orientation[0], OO._orientation[1], OO._orientation[2])) : (OO._panner = Howler.ctx.createStereoPanner(), OO._panner.pan.setValueAtTime(OO._stereo, Howler.ctx.currentTime)), OO._panner.connect(OO._node), OO.qh || OO._parent.pause(OO._id, !0).play(OO._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);