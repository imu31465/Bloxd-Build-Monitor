/*! For license information please see gn1nl.123.daf1d6d5.chunk.js.LICENSE.txt */
export const id = 123;
export const ids = [123];
export const modules = {
  6493: (UU, uU, FU) => {
    var tU;
    ! function() {
      var aU = function() {
        this.init()
      };
      aU.prototype = {
        init: function() {
          var UU = this || gU;
          return UU._counter = 1e3, UU._html5AudioPool = [], UU.html5PoolSize = 10, UU._codecs = {}, UU._howls = [], UU._muted = !1, UU._volume = 1, UU._canPlayEvent = "canplaythrough", UU._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, UU.masterGain = null, UU.noAudio = !1, UU.usingWebAudio = !0, UU.autoSuspend = !0, UU.ctx = null, UU.autoUnlock = !0, UU._setup(), UU
        },
        volume: function(UU) {
          var uU = this || gU;
          if (UU = parseFloat(UU), uU.ctx || KU(), "undefined" !== typeof UU && UU >= 0 && UU <= 1) {
            if (uU._volume = UU, uU._muted) return uU;
            uU.usingWebAudio && uU.masterGain.gain.setValueAtTime(UU, gU.ctx.currentTime);
            for (var FU = 0; FU < uU._howls.length; FU++)
              if (!uU._howls[FU]._webAudio)
                for (var tU = uU._howls[FU]._getSoundIds(), aU = 0; aU < tU.length; aU++) {
                  var pU = uU._howls[FU]._soundById(tU[aU]);
                  pU && pU._node && (pU._node.volume = pU._volume * UU)
                }
            return uU
          }
          return uU._volume
        },
        mute: function(UU) {
          var uU = this || gU;
          uU.ctx || KU(), uU._muted = UU, uU.usingWebAudio && uU.masterGain.gain.setValueAtTime(UU ? 0 : uU._volume, gU.ctx.currentTime);
          for (var FU = 0; FU < uU._howls.length; FU++)
            if (!uU._howls[FU]._webAudio)
              for (var tU = uU._howls[FU]._getSoundIds(), aU = 0; aU < tU.length; aU++) {
                var pU = uU._howls[FU]._soundById(tU[aU]);
                pU && pU._node && (pU._node.muted = !!UU || pU._muted)
              }
          return uU
        },
        stop: function() {
          for (var UU = this || gU, uU = 0; uU < UU._howls.length; uU++) UU._howls[uU].stop();
          return UU
        },
        unload: function() {
          for (var UU = this || gU, uU = UU._howls.length - 1; uU >= 0; uU--) UU._howls[uU].unload();
          return UU.usingWebAudio && UU.ctx && "undefined" !== typeof UU.ctx.close && (UU.ctx.close(), UU.ctx = null, KU()), UU
        },
        codecs: function(UU) {
          return (this || gU)._codecs[UU.replace(/^x-/, "")]
        },
        _setup: function() {
          var UU = this || gU;
          if (UU.state = UU.ctx && UU.ctx.state || "suspended", UU._autoSuspend(), !UU.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (UU._canPlayEvent = "canplay")
            } catch (uU) {
              UU.noAudio = !0
            } else UU.noAudio = !0;
          try {
            (new Audio).muted && (UU.noAudio = !0)
          } catch (uU) {}
          return UU.noAudio || UU._setupCodecs(), UU
        },
        _setupCodecs: function() {
          var UU = this || gU,
            uU = null;
          try {
            uU = "undefined" !== typeof Audio ? new Audio : null
          } catch (AU) {
            return UU
          }
          if (!uU || "function" !== typeof uU.canPlayType) return UU;
          var FU = uU.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            tU = UU._navigator ? UU._navigator.userAgent : "",
            aU = tU.match(/OPR\/([0-6].)/g),
            pU = aU && parseInt(aU[0].split("/")[1], 10) < 33,
            nU = -1 !== tU.indexOf("Safari") && -1 === tU.indexOf("Chrome"),
            NU = tU.match(/Version\/(.*?) /),
            dU = nU && NU && parseInt(NU[1], 10) < 15;
          return UU._codecs = {
            mp3: !(pU || !FU && !uU.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!FU,
            opus: !!uU.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!uU.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!uU.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(uU.canPlayType('audio/wav; codecs="1"') || uU.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!uU.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!uU.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(uU.canPlayType("audio/x-m4a;") || uU.canPlayType("audio/m4a;") || uU.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(uU.canPlayType("audio/x-m4b;") || uU.canPlayType("audio/m4b;") || uU.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(uU.canPlayType("audio/x-mp4;") || uU.canPlayType("audio/mp4;") || uU.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(dU || !uU.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(dU || !uU.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!uU.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(uU.canPlayType("audio/x-flac;") || uU.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, UU
        },
        _unlockAudio: function() {
          var UU = this || gU;
          if (!UU._audioUnlocked && UU.ctx) {
            UU._audioUnlocked = !1, UU.autoUnlock = !1, UU._mobileUnloaded || 44100 === UU.ctx.sampleRate || (UU._mobileUnloaded = !0, UU.unload()), UU._scratchBuffer = UU.ctx.createBuffer(1, 1, 22050);
            var uU = function(FU) {
              for (; UU._html5AudioPool.length < UU.html5PoolSize;) try {
                var tU = new Audio;
                tU._unlocked = !0, UU._releaseHtml5Audio(tU)
              } catch (FU) {
                UU.noAudio = !0;
                break
              }
              for (var aU = 0; aU < UU._howls.length; aU++)
                if (!UU._howls[aU]._webAudio)
                  for (var gU = UU._howls[aU]._getSoundIds(), pU = 0; pU < gU.length; pU++) {
                    var nU = UU._howls[aU]._soundById(gU[pU]);
                    nU && nU._node && !nU._node._unlocked && (nU._node._unlocked = !0, nU._node.load())
                  }
              UU._autoResume();
              var NU = UU.ctx.createBufferSource();
              NU.buffer = UU._scratchBuffer, NU.connect(UU.ctx.destination), "undefined" === typeof NU.start ? NU.noteOn(0) : NU.start(0), "function" === typeof UU.ctx.resume && UU.ctx.resume(), NU.onended = function() {
                NU.disconnect(0), UU._audioUnlocked = !0, document.removeEventListener("touchstart", uU, !0), document.removeEventListener("touchend", uU, !0), document.removeEventListener("click", uU, !0), document.removeEventListener("keydown", uU, !0);
                for (var FU = 0; FU < UU._howls.length; FU++) UU._howls[FU]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", uU, !0), document.addEventListener("touchend", uU, !0), document.addEventListener("click", uU, !0), document.addEventListener("keydown", uU, !0), UU
          }
        },
        _obtainHtml5Audio: function() {
          var UU = this || gU;
          if (UU._html5AudioPool.length) return UU._html5AudioPool.pop();
          var uU = (new Audio).play();
          return uU && "undefined" !== typeof Promise && (uU instanceof Promise || "function" === typeof uU.then) && uU.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(UU) {
          var uU = this || gU;
          return UU._unlocked && uU._html5AudioPool.push(UU), uU
        },
        _autoSuspend: function() {
          var UU = this;
          if (UU.autoSuspend && UU.ctx && "undefined" !== typeof UU.ctx.suspend && gU.usingWebAudio) {
            for (var uU = 0; uU < UU._howls.length; uU++)
              if (UU._howls[uU]._webAudio)
                for (var FU = 0; FU < UU._howls[uU]._sounds.length; FU++)
                  if (!UU._howls[uU]._sounds[FU].ko) return UU;
            return UU._suspendTimer && clearTimeout(UU._suspendTimer), UU._suspendTimer = setTimeout((function() {
              if (UU.autoSuspend) {
                UU._suspendTimer = null, UU.state = "suspending";
                var uU = function() {
                  UU.state = "suspended", UU._resumeAfterSuspend && (delete UU._resumeAfterSuspend, UU._autoResume())
                };
                UU.ctx.suspend().then(uU, uU)
              }
            }), 3e4), UU
          }
        },
        _autoResume: function() {
          var UU = this;
          if (UU.ctx && "undefined" !== typeof UU.ctx.resume && gU.usingWebAudio) return "running" === UU.state && "interrupted" !== UU.ctx.state && UU._suspendTimer ? (clearTimeout(UU._suspendTimer), UU._suspendTimer = null) : "suspended" === UU.state || "running" === UU.state && "interrupted" === UU.ctx.state ? (UU.ctx.resume().then((function() {
            UU.state = "running";
            for (var uU = 0; uU < UU._howls.length; uU++) UU._howls[uU]._emit("resume")
          })), UU._suspendTimer && (clearTimeout(UU._suspendTimer), UU._suspendTimer = null)) : "suspending" === UU.state && (UU._resumeAfterSuspend = !0), UU
        }
      };
      var gU = new aU,
        pU = function(UU) {
          UU.src && 0 !== UU.src.length ? this.init(UU) : console.error("An array of source files must be passed with any new Howl.")
        };
      pU.prototype = {
        init: function(UU) {
          var uU = this;
          return gU.ctx || KU(), uU._autoplay = UU.autoplay || !1, uU._format = "string" !== typeof UU.format ? UU.format : [UU.format], uU._html5 = UU.html5 || !1, uU._muted = UU.mute || !1, uU._loop = UU.loop || !1, uU._pool = UU.pool || 5, uU._preload = "boolean" !== typeof UU.preload && "metadata" !== UU.preload || UU.preload, uU._rate = UU.rate || 1, uU._sprite = UU.sprite || {}, uU._src = "string" !== typeof UU.src ? UU.src : [UU.src], uU._volume = void 0 !== UU.volume ? UU.volume : 1, uU._xhr = {
            method: UU.xhr && UU.xhr.method ? UU.xhr.method : "GET",
            headers: UU.xhr && UU.xhr.headers ? UU.xhr.headers : null,
            withCredentials: !(!UU.xhr || !UU.xhr.withCredentials) && UU.xhr.withCredentials
          }, uU._duration = 0, uU._state = "unloaded", uU._sounds = [], uU._endTimers = {}, uU._queue = [], uU._playLock = !1, uU._onend = UU.onend ? [{
            eo: UU.onend
          }] : [], uU._onfade = UU.onfade ? [{
            eo: UU.onfade
          }] : [], uU._onload = UU.onload ? [{
            eo: UU.onload
          }] : [], uU._onloaderror = UU.onloaderror ? [{
            eo: UU.onloaderror
          }] : [], uU._onplayerror = UU.onplayerror ? [{
            eo: UU.onplayerror
          }] : [], uU._onpause = UU.onpause ? [{
            eo: UU.onpause
          }] : [], uU._onplay = UU.onplay ? [{
            eo: UU.onplay
          }] : [], uU._onstop = UU.onstop ? [{
            eo: UU.onstop
          }] : [], uU._onmute = UU.onmute ? [{
            eo: UU.onmute
          }] : [], uU._onvolume = UU.onvolume ? [{
            eo: UU.onvolume
          }] : [], uU._onrate = UU.onrate ? [{
            eo: UU.onrate
          }] : [], uU._onseek = UU.onseek ? [{
            eo: UU.onseek
          }] : [], uU._onunlock = UU.onunlock ? [{
            eo: UU.onunlock
          }] : [], uU._onresume = [], uU._webAudio = gU.usingWebAudio && !uU._html5, "undefined" !== typeof gU.ctx && gU.ctx && gU.autoUnlock && gU._unlockAudio(), gU._howls.push(uU), uU._autoplay && uU._queue.push({
            event: "play",
            action: function() {
              uU.play()
            }
          }), uU._preload && "none" !== uU._preload && uU.load(), uU
        },
        load: function() {
          var UU = this,
            uU = null;
          if (gU.noAudio) UU._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof UU._src && (UU._src = [UU._src]);
            for (var FU = 0; FU < UU._src.length; FU++) {
              var tU, aU;
              if (UU._format && UU._format[FU]) tU = UU._format[FU];
              else {
                if ("string" !== typeof(aU = UU._src[FU])) {
                  UU._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(tU = /^data:audio\/([^;,]+);/i.exec(aU)) || (tU = /\.([^.]+)$/.exec(aU.split("?", 1)[0])), tU && (tU = tU[1].toLowerCase())
              }
              if (tU || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), tU && gU.codecs(tU)) {
                uU = UU._src[FU];
                break
              }
            }
            if (uU) return UU._src = uU, UU._state = "loading", "https:" === window.location.protocol && "http:" === uU.slice(0, 5) && (UU._html5 = !0, UU._webAudio = !1), new nU(UU), UU._webAudio && dU(UU), UU;
            UU._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(UU, uU) {
          var FU = this,
            tU = null;
          if ("number" === typeof UU) tU = UU, UU = null;
          else {
            if ("string" === typeof UU && "loaded" === FU._state && !FU._sprite[UU]) return null;
            if ("undefined" === typeof UU && (UU = "__default", !FU._playLock)) {
              for (var aU = 0, pU = 0; pU < FU._sounds.length; pU++) FU._sounds[pU].ko && !FU._sounds[pU]._ended && (aU++, tU = FU._sounds[pU]._id);
              1 === aU ? UU = null : tU = null
            }
          }
          var nU = tU ? FU._soundById(tU) : FU._inactiveSound();
          if (!nU) return null;
          if (tU && !UU && (UU = nU._sprite || "__default"), "loaded" !== FU._state) {
            nU._sprite = UU, nU._ended = !1;
            var NU = nU._id;
            return FU._queue.push({
              event: "play",
              action: function() {
                FU.play(NU)
              }
            }), NU
          }
          if (tU && !nU.ko) return uU || FU._loadQueue("play"), nU._id;
          FU._webAudio && gU._autoResume();
          var dU = Math.max(0, nU._seek > 0 ? nU._seek : FU._sprite[UU][0] / 1e3),
            AU = Math.max(0, (FU._sprite[UU][0] + FU._sprite[UU][1]) / 1e3 - dU),
            oU = 1e3 * AU / Math.abs(nU._rate),
            WU = FU._sprite[UU][0] / 1e3,
            KU = (FU._sprite[UU][0] + FU._sprite[UU][1]) / 1e3;
          nU._sprite = UU, nU._ended = !1;
          var xU = function() {
            nU.ko = !1, nU._seek = dU, nU._start = WU, nU._stop = KU, nU._loop = !(!nU._loop && !FU._sprite[UU][2])
          };
          if (!(dU >= KU)) {
            var LU = nU._node;
            if (FU._webAudio) {
              var eU = function() {
                FU._playLock = !1, xU(), FU._refreshBuffer(nU);
                var UU = nU._muted || FU._muted ? 0 : nU._volume;
                LU.gain.setValueAtTime(UU, gU.ctx.currentTime), nU._playStart = gU.ctx.currentTime, "undefined" === typeof LU.bufferSource.start ? nU._loop ? LU.bufferSource.noteGrainOn(0, dU, 86400) : LU.bufferSource.noteGrainOn(0, dU, AU) : nU._loop ? LU.bufferSource.start(0, dU, 86400) : LU.bufferSource.start(0, dU, AU), oU !== 1 / 0 && (FU._endTimers[nU._id] = setTimeout(FU._ended.bind(FU, nU), oU)), uU || setTimeout((function() {
                  FU._emit("play", nU._id), FU._loadQueue()
                }), 0)
              };
              "running" === gU.state && "interrupted" !== gU.ctx.state ? eU() : (FU._playLock = !0, FU.once("resume", eU), FU._clearTimer(nU._id))
            } else {
              var bU = function() {
                LU.currentTime = dU, LU.muted = nU._muted || FU._muted || gU._muted || LU.muted, LU.volume = nU._volume * gU.volume(), LU.playbackRate = nU._rate;
                try {
                  var tU = LU.play();
                  if (tU && "undefined" !== typeof Promise && (tU instanceof Promise || "function" === typeof tU.then) ? (FU._playLock = !0, xU(), tU.then((function() {
                      FU._playLock = !1, LU._unlocked = !0, uU ? FU._loadQueue() : FU._emit("play", nU._id)
                    })).catch((function() {
                      FU._playLock = !1, FU._emit("playerror", nU._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), nU._ended = !0, nU.ko = !0
                    }))) : uU || (FU._playLock = !1, xU(), FU._emit("play", nU._id)), LU.playbackRate = nU._rate, LU.paused) return void FU._emit("playerror", nU._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== UU || nU._loop ? FU._endTimers[nU._id] = setTimeout(FU._ended.bind(FU, nU), oU) : (FU._endTimers[nU._id] = function() {
                    FU._ended(nU), LU.removeEventListener("ended", FU._endTimers[nU._id], !1)
                  }, LU.addEventListener("ended", FU._endTimers[nU._id], !1))
                } catch (aU) {
                  FU._emit("playerror", nU._id, aU)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === LU.src && (LU.src = FU._src, LU.load());
              var qU = window && window.ejecta || !LU.readyState && gU._navigator.isCocoonJS;
              if (LU.readyState >= 3 || qU) bU();
              else {
                FU._playLock = !0, FU._state = "loading";
                var CU = function() {
                  FU._state = "loaded", bU(), LU.removeEventListener(gU._canPlayEvent, CU, !1)
                };
                LU.addEventListener(gU._canPlayEvent, CU, !1), FU._clearTimer(nU._id)
              }
            }
            return nU._id
          }
          FU._ended(nU)
        },
        pause: function(UU) {
          var uU = this;
          if ("loaded" !== uU._state || uU._playLock) return uU._queue.push({
            event: "pause",
            action: function() {
              uU.pause(UU)
            }
          }), uU;
          for (var FU = uU._getSoundIds(UU), tU = 0; tU < FU.length; tU++) {
            uU._clearTimer(FU[tU]);
            var aU = uU._soundById(FU[tU]);
            if (aU && !aU.ko && (aU._seek = uU.seek(FU[tU]), aU._rateSeek = 0, aU.ko = !0, uU._stopFade(FU[tU]), aU._node))
              if (uU._webAudio) {
                if (!aU._node.bufferSource) continue;
                "undefined" === typeof aU._node.bufferSource.stop ? aU._node.bufferSource.noteOff(0) : aU._node.bufferSource.stop(0), uU._cleanBuffer(aU._node)
              } else isNaN(aU._node.duration) && aU._node.duration !== 1 / 0 || aU._node.pause();
            arguments[1] || uU._emit("pause", aU ? aU._id : null)
          }
          return uU
        },
        stop: function(UU, uU) {
          var FU = this;
          if ("loaded" !== FU._state || FU._playLock) return FU._queue.push({
            event: "stop",
            action: function() {
              FU.stop(UU)
            }
          }), FU;
          for (var tU = FU._getSoundIds(UU), aU = 0; aU < tU.length; aU++) {
            FU._clearTimer(tU[aU]);
            var gU = FU._soundById(tU[aU]);
            gU && (gU._seek = gU._start || 0, gU._rateSeek = 0, gU.ko = !0, gU._ended = !0, FU._stopFade(tU[aU]), gU._node && (FU._webAudio ? gU._node.bufferSource && ("undefined" === typeof gU._node.bufferSource.stop ? gU._node.bufferSource.noteOff(0) : gU._node.bufferSource.stop(0), FU._cleanBuffer(gU._node)) : isNaN(gU._node.duration) && gU._node.duration !== 1 / 0 || (gU._node.currentTime = gU._start || 0, gU._node.pause(), gU._node.duration === 1 / 0 && FU._clearSound(gU._node))), uU || FU._emit("stop", gU._id))
          }
          return FU
        },
        mute: function(UU, uU) {
          var FU = this;
          if ("loaded" !== FU._state || FU._playLock) return FU._queue.push({
            event: "mute",
            action: function() {
              FU.mute(UU, uU)
            }
          }), FU;
          if ("undefined" === typeof uU) {
            if ("boolean" !== typeof UU) return FU._muted;
            FU._muted = UU
          }
          for (var tU = FU._getSoundIds(uU), aU = 0; aU < tU.length; aU++) {
            var pU = FU._soundById(tU[aU]);
            pU && (pU._muted = UU, pU._interval && FU._stopFade(pU._id), FU._webAudio && pU._node ? pU._node.gain.setValueAtTime(UU ? 0 : pU._volume, gU.ctx.currentTime) : pU._node && (pU._node.muted = !!gU._muted || UU), FU._emit("mute", pU._id))
          }
          return FU
        },
        volume: function() {
          var UU, uU, FU, tU = this,
            aU = arguments;
          if (0 === aU.length) return tU._volume;
          if (1 === aU.length || 2 === aU.length && "undefined" === typeof aU[1] ? tU._getSoundIds().indexOf(aU[0]) >= 0 ? uU = parseInt(aU[0], 10) : UU = parseFloat(aU[0]) : aU.length >= 2 && (UU = parseFloat(aU[0]), uU = parseInt(aU[1], 10)), !("undefined" !== typeof UU && UU >= 0 && UU <= 1)) return (FU = uU ? tU._soundById(uU) : tU._sounds[0]) ? FU._volume : 0;
          if ("loaded" !== tU._state || tU._playLock) return tU._queue.push({
            event: "volume",
            action: function() {
              tU.volume.apply(tU, aU)
            }
          }), tU;
          "undefined" === typeof uU && (tU._volume = UU), uU = tU._getSoundIds(uU);
          for (var pU = 0; pU < uU.length; pU++)(FU = tU._soundById(uU[pU])) && (FU._volume = UU, aU[2] || tU._stopFade(uU[pU]), tU._webAudio && FU._node && !FU._muted ? FU._node.gain.setValueAtTime(UU, gU.ctx.currentTime) : FU._node && !FU._muted && (FU._node.volume = UU * gU.volume()), tU._emit("volume", FU._id));
          return tU
        },
        fade: function(UU, uU, FU, tU) {
          var aU = this;
          if ("loaded" !== aU._state || aU._playLock) return aU._queue.push({
            event: "fade",
            action: function() {
              aU.fade(UU, uU, FU, tU)
            }
          }), aU;
          UU = Math.min(Math.max(0, parseFloat(UU)), 1), uU = Math.min(Math.max(0, parseFloat(uU)), 1), FU = parseFloat(FU), aU.volume(UU, tU);
          for (var pU = aU._getSoundIds(tU), nU = 0; nU < pU.length; nU++) {
            var NU = aU._soundById(pU[nU]);
            if (NU) {
              if (tU || aU._stopFade(pU[nU]), aU._webAudio && !NU._muted) {
                var dU = gU.ctx.currentTime,
                  AU = dU + FU / 1e3;
                NU._volume = UU, NU._node.gain.setValueAtTime(UU, dU), NU._node.gain.linearRampToValueAtTime(uU, AU)
              }
              aU._startFadeInterval(NU, UU, uU, FU, pU[nU], "undefined" === typeof tU)
            }
          }
          return aU
        },
        _startFadeInterval: function(UU, uU, FU, tU, aU, gU) {
          var pU = this,
            nU = uU,
            NU = FU - uU,
            dU = Math.abs(NU / .01),
            AU = Math.max(4, dU > 0 ? tU / dU : tU),
            oU = Date.now();
          UU._fadeTo = FU, UU._interval = setInterval((function() {
            var aU = (Date.now() - oU) / tU;
            oU = Date.now(), nU += NU * aU, nU = Math.round(100 * nU) / 100, nU = NU < 0 ? Math.max(FU, nU) : Math.min(FU, nU), pU._webAudio ? UU._volume = nU : pU.volume(nU, UU._id, !0), gU && (pU._volume = nU), (FU < uU && nU <= FU || FU > uU && nU >= FU) && (clearInterval(UU._interval), UU._interval = null, UU._fadeTo = null, pU.volume(FU, UU._id), pU._emit("fade", UU._id))
          }), AU)
        },
        _stopFade: function(UU) {
          var uU = this,
            FU = uU._soundById(UU);
          return FU && FU._interval && (uU._webAudio && FU._node.gain.cancelScheduledValues(gU.ctx.currentTime), clearInterval(FU._interval), FU._interval = null, uU.volume(FU._fadeTo, UU), FU._fadeTo = null, uU._emit("fade", UU)), uU
        },
        loop: function() {
          var UU, uU, FU, tU = this,
            aU = arguments;
          if (0 === aU.length) return tU._loop;
          if (1 === aU.length) {
            if ("boolean" !== typeof aU[0]) return !!(FU = tU._soundById(parseInt(aU[0], 10))) && FU._loop;
            UU = aU[0], tU._loop = UU
          } else 2 === aU.length && (UU = aU[0], uU = parseInt(aU[1], 10));
          for (var gU = tU._getSoundIds(uU), pU = 0; pU < gU.length; pU++)(FU = tU._soundById(gU[pU])) && (FU._loop = UU, tU._webAudio && FU._node && FU._node.bufferSource && (FU._node.bufferSource.loop = UU, UU && (FU._node.bufferSource.loopStart = FU._start || 0, FU._node.bufferSource.loopEnd = FU._stop, tU.playing(gU[pU]) && (tU.pause(gU[pU], !0), tU.play(gU[pU], !0)))));
          return tU
        },
        rate: function() {
          var UU, uU, FU, tU = this,
            aU = arguments;
          if (0 === aU.length) uU = tU._sounds[0]._id;
          else if (1 === aU.length) {
            tU._getSoundIds().indexOf(aU[0]) >= 0 ? uU = parseInt(aU[0], 10) : UU = parseFloat(aU[0])
          } else 2 === aU.length && (UU = parseFloat(aU[0]), uU = parseInt(aU[1], 10));
          if ("number" !== typeof UU) return (FU = tU._soundById(uU)) ? FU._rate : tU._rate;
          if ("loaded" !== tU._state || tU._playLock) return tU._queue.push({
            event: "rate",
            action: function() {
              tU.rate.apply(tU, aU)
            }
          }), tU;
          "undefined" === typeof uU && (tU._rate = UU), uU = tU._getSoundIds(uU);
          for (var pU = 0; pU < uU.length; pU++)
            if (FU = tU._soundById(uU[pU])) {
              tU.playing(uU[pU]) && (FU._rateSeek = tU.seek(uU[pU]), FU._playStart = tU._webAudio ? gU.ctx.currentTime : FU._playStart), FU._rate = UU, tU._webAudio && FU._node && FU._node.bufferSource ? FU._node.bufferSource.playbackRate.setValueAtTime(UU, gU.ctx.currentTime) : FU._node && (FU._node.playbackRate = UU);
              var nU = tU.seek(uU[pU]),
                NU = 1e3 * ((tU._sprite[FU._sprite][0] + tU._sprite[FU._sprite][1]) / 1e3 - nU) / Math.abs(FU._rate);
              !tU._endTimers[uU[pU]] && FU.ko || (tU._clearTimer(uU[pU]), tU._endTimers[uU[pU]] = setTimeout(tU._ended.bind(tU, FU), NU)), tU._emit("rate", FU._id)
            } return tU
        },
        seek: function() {
          var UU, uU, FU = this,
            tU = arguments;
          if (0 === tU.length) FU._sounds.length && (uU = FU._sounds[0]._id);
          else if (1 === tU.length) {
            FU._getSoundIds().indexOf(tU[0]) >= 0 ? uU = parseInt(tU[0], 10) : FU._sounds.length && (uU = FU._sounds[0]._id, UU = parseFloat(tU[0]))
          } else 2 === tU.length && (UU = parseFloat(tU[0]), uU = parseInt(tU[1], 10));
          if ("undefined" === typeof uU) return 0;
          if ("number" === typeof UU && ("loaded" !== FU._state || FU._playLock)) return FU._queue.push({
            event: "seek",
            action: function() {
              FU.seek.apply(FU, tU)
            }
          }), FU;
          var aU = FU._soundById(uU);
          if (aU) {
            if (!("number" === typeof UU && UU >= 0)) {
              if (FU._webAudio) {
                var pU = FU.playing(uU) ? gU.ctx.currentTime - aU._playStart : 0,
                  nU = aU._rateSeek ? aU._rateSeek - aU._seek : 0;
                return aU._seek + (nU + pU * Math.abs(aU._rate))
              }
              return aU._node.currentTime
            }
            var NU = FU.playing(uU);
            NU && FU.pause(uU, !0), aU._seek = UU, aU._ended = !1, FU._clearTimer(uU), FU._webAudio || !aU._node || isNaN(aU._node.duration) || (aU._node.currentTime = UU);
            var dU = function() {
              NU && FU.play(uU, !0), FU._emit("seek", uU)
            };
            if (NU && !FU._webAudio) {
              var AU = function() {
                FU._playLock ? setTimeout(AU, 0) : dU()
              };
              setTimeout(AU, 0)
            } else dU()
          }
          return FU
        },
        playing: function(UU) {
          var uU = this;
          if ("number" === typeof UU) {
            var FU = uU._soundById(UU);
            return !!FU && !FU.ko
          }
          for (var tU = 0; tU < uU._sounds.length; tU++)
            if (!uU._sounds[tU].ko) return !0;
          return !1
        },
        duration: function(UU) {
          var uU = this,
            FU = uU._duration,
            tU = uU._soundById(UU);
          return tU && (FU = uU._sprite[tU._sprite][1] / 1e3), FU
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var UU = this, uU = UU._sounds, FU = 0; FU < uU.length; FU++) uU[FU].ko || UU.stop(uU[FU]._id), UU._webAudio || (UU._clearSound(uU[FU]._node), uU[FU]._node.removeEventListener("error", uU[FU]._errorFn, !1), uU[FU]._node.removeEventListener(gU._canPlayEvent, uU[FU]._loadFn, !1), uU[FU]._node.removeEventListener("ended", uU[FU]._endFn, !1), gU._releaseHtml5Audio(uU[FU]._node)), delete uU[FU]._node, UU._clearTimer(uU[FU]._id);
          var tU = gU._howls.indexOf(UU);
          tU >= 0 && gU._howls.splice(tU, 1);
          var aU = !0;
          for (FU = 0; FU < gU._howls.length; FU++)
            if (gU._howls[FU]._src === UU._src || UU._src.indexOf(gU._howls[FU]._src) >= 0) {
              aU = !1;
              break
            } return NU && aU && delete NU[UU._src], gU.noAudio = !1, UU._state = "unloaded", UU._sounds = [], UU = null, null
        },
        on: function(UU, uU, FU, tU) {
          var aU = this["_on" + UU];
          return "function" === typeof uU && aU.push(tU ? {
            id: FU,
            eo: uU,
            once: tU
          } : {
            id: FU,
            eo: uU
          }), this
        },
        off: function(UU, uU, FU) {
          var tU = this,
            aU = tU["_on" + UU],
            gU = 0;
          if ("number" === typeof uU && (FU = uU, uU = null), uU || FU)
            for (gU = 0; gU < aU.length; gU++) {
              var pU = FU === aU[gU].id;
              if (uU === aU[gU].eo && pU || !uU && pU) {
                aU.splice(gU, 1);
                break
              }
            } else if (UU) tU["_on" + UU] = [];
            else {
              var nU = Object.keys(tU);
              for (gU = 0; gU < nU.length; gU++) 0 === nU[gU].indexOf("_on") && Array.isArray(tU[nU[gU]]) && (tU[nU[gU]] = [])
            } return tU
        },
        once: function(UU, uU, FU) {
          return this.on(UU, uU, FU, 1), this
        },
        _emit: function(UU, uU, FU) {
          for (var tU = this, aU = tU["_on" + UU], gU = aU.length - 1; gU >= 0; gU--) aU[gU].id && aU[gU].id !== uU && "load" !== UU || (setTimeout(function(UU) {
            UU.call(this, uU, FU)
          }.bind(tU, aU[gU].eo), 0), aU[gU].once && tU.off(UU, aU[gU].eo, aU[gU].id));
          return tU._loadQueue(UU), tU
        },
        _loadQueue: function(UU) {
          var uU = this;
          if (uU._queue.length > 0) {
            var FU = uU._queue[0];
            FU.event === UU && (uU._queue.shift(), uU._loadQueue()), UU || FU.action()
          }
          return uU
        },
        _ended: function(UU) {
          var uU = this,
            FU = UU._sprite;
          if (!uU._webAudio && UU._node && !UU._node.paused && !UU._node.ended && UU._node.currentTime < UU._stop) return setTimeout(uU._ended.bind(uU, UU), 100), uU;
          var tU = !(!UU._loop && !uU._sprite[FU][2]);
          if (uU._emit("end", UU._id), !uU._webAudio && tU && uU.stop(UU._id, !0).play(UU._id), uU._webAudio && tU) {
            uU._emit("play", UU._id), UU._seek = UU._start || 0, UU._rateSeek = 0, UU._playStart = gU.ctx.currentTime;
            var aU = 1e3 * (UU._stop - UU._start) / Math.abs(UU._rate);
            uU._endTimers[UU._id] = setTimeout(uU._ended.bind(uU, UU), aU)
          }
          return uU._webAudio && !tU && (UU.ko = !0, UU._ended = !0, UU._seek = UU._start || 0, UU._rateSeek = 0, uU._clearTimer(UU._id), uU._cleanBuffer(UU._node), gU._autoSuspend()), uU._webAudio || tU || uU.stop(UU._id, !0), uU
        },
        _clearTimer: function(UU) {
          var uU = this;
          if (uU._endTimers[UU]) {
            if ("function" !== typeof uU._endTimers[UU]) clearTimeout(uU._endTimers[UU]);
            else {
              var FU = uU._soundById(UU);
              FU && FU._node && FU._node.removeEventListener("ended", uU._endTimers[UU], !1)
            }
            delete uU._endTimers[UU]
          }
          return uU
        },
        _soundById: function(UU) {
          for (var uU = this, FU = 0; FU < uU._sounds.length; FU++)
            if (UU === uU._sounds[FU]._id) return uU._sounds[FU];
          return null
        },
        _inactiveSound: function() {
          var UU = this;
          UU._drain();
          for (var uU = 0; uU < UU._sounds.length; uU++)
            if (UU._sounds[uU]._ended) return UU._sounds[uU].reset();
          return new nU(UU)
        },
        _drain: function() {
          var UU = this,
            uU = UU._pool,
            FU = 0,
            tU = 0;
          if (!(UU._sounds.length < uU)) {
            for (tU = 0; tU < UU._sounds.length; tU++) UU._sounds[tU]._ended && FU++;
            for (tU = UU._sounds.length - 1; tU >= 0; tU--) {
              if (FU <= uU) return;
              UU._sounds[tU]._ended && (UU._webAudio && UU._sounds[tU]._node && UU._sounds[tU]._node.disconnect(0), UU._sounds.splice(tU, 1), FU--)
            }
          }
        },
        _getSoundIds: function(UU) {
          if ("undefined" === typeof UU) {
            for (var uU = [], FU = 0; FU < this._sounds.length; FU++) uU.push(this._sounds[FU]._id);
            return uU
          }
          return [UU]
        },
        _refreshBuffer: function(UU) {
          return UU._node.bufferSource = gU.ctx.createBufferSource(), UU._node.bufferSource.buffer = NU[this._src], UU._panner ? UU._node.bufferSource.connect(UU._panner) : UU._node.bufferSource.connect(UU._node), UU._node.bufferSource.loop = UU._loop, UU._loop && (UU._node.bufferSource.loopStart = UU._start || 0, UU._node.bufferSource.loopEnd = UU._stop || 0), UU._node.bufferSource.playbackRate.setValueAtTime(UU._rate, gU.ctx.currentTime), this
        },
        _cleanBuffer: function(UU) {
          var uU = gU._navigator && gU._navigator.vendor.indexOf("Apple") >= 0;
          if (gU._scratchBuffer && UU.bufferSource && (UU.bufferSource.onended = null, UU.bufferSource.disconnect(0), uU)) try {
            UU.bufferSource.buffer = gU._scratchBuffer
          } catch (FU) {}
          return UU.bufferSource = null, this
        },
        _clearSound: function(UU) {
          /MSIE |Trident\//.test(gU._navigator && gU._navigator.userAgent) || (UU.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var nU = function(UU) {
        this._parent = UU, this.init()
      };
      nU.prototype = {
        init: function() {
          var UU = this,
            uU = UU._parent;
          return UU._muted = uU._muted, UU._loop = uU._loop, UU._volume = uU._volume, UU._rate = uU._rate, UU._seek = 0, UU.ko = !0, UU._ended = !0, UU._sprite = "__default", UU._id = ++gU._counter, uU._sounds.push(UU), UU.create(), UU
        },
        create: function() {
          var UU = this,
            uU = UU._parent,
            FU = gU._muted || UU._muted || UU._parent._muted ? 0 : UU._volume;
          return uU._webAudio ? (UU._node = "undefined" === typeof gU.ctx.createGain ? gU.ctx.createGainNode() : gU.ctx.createGain(), UU._node.gain.setValueAtTime(FU, gU.ctx.currentTime), UU._node.paused = !0, UU._node.connect(gU.masterGain)) : gU.noAudio || (UU._node = gU._obtainHtml5Audio(), UU._errorFn = UU._errorListener.bind(UU), UU._node.addEventListener("error", UU._errorFn, !1), UU._loadFn = UU._loadListener.bind(UU), UU._node.addEventListener(gU._canPlayEvent, UU._loadFn, !1), UU._endFn = UU._endListener.bind(UU), UU._node.addEventListener("ended", UU._endFn, !1), UU._node.src = uU._src, UU._node.preload = !0 === uU._preload ? "auto" : uU._preload, UU._node.volume = FU * gU.volume(), UU._node.load()), UU
        },
        reset: function() {
          var UU = this,
            uU = UU._parent;
          return UU._muted = uU._muted, UU._loop = uU._loop, UU._volume = uU._volume, UU._rate = uU._rate, UU._seek = 0, UU._rateSeek = 0, UU.ko = !0, UU._ended = !0, UU._sprite = "__default", UU._id = ++gU._counter, UU
        },
        _errorListener: function() {
          var UU = this;
          UU._parent._emit("loaderror", UU._id, UU._node.error ? UU._node.error.code : 0), UU._node.removeEventListener("error", UU._errorFn, !1)
        },
        _loadListener: function() {
          var UU = this,
            uU = UU._parent;
          uU._duration = Math.ceil(10 * UU._node.duration) / 10, 0 === Object.keys(uU._sprite).length && (uU._sprite = {
            __default: [0, 1e3 * uU._duration]
          }), "loaded" !== uU._state && (uU._state = "loaded", uU._emit("load"), uU._loadQueue()), UU._node.removeEventListener(gU._canPlayEvent, UU._loadFn, !1)
        },
        _endListener: function() {
          var UU = this,
            uU = UU._parent;
          uU._duration === 1 / 0 && (uU._duration = Math.ceil(10 * UU._node.duration) / 10, uU._sprite.__default[1] === 1 / 0 && (uU._sprite.__default[1] = 1e3 * uU._duration), uU._ended(UU)), UU._node.removeEventListener("ended", UU._endFn, !1)
        }
      };
      var NU = {},
        dU = function(UU) {
          var uU = UU._src;
          if (NU[uU]) return UU._duration = NU[uU].duration, void WU(UU);
          if (/^data:[^;]+;base64,/.test(uU)) {
            for (var FU = atob(uU.split(",")[1]), tU = new Uint8Array(FU.length), aU = 0; aU < FU.length; ++aU) tU[aU] = FU.charCodeAt(aU);
            oU(tU.buffer, UU)
          } else {
            var gU = new XMLHttpRequest;
            gU.open(UU._xhr.method, uU, !0), gU.withCredentials = UU._xhr.withCredentials, gU.responseType = "arraybuffer", UU._xhr.headers && Object.keys(UU._xhr.headers).forEach((function(uU) {
              gU.setRequestHeader(uU, UU._xhr.headers[uU])
            })), gU.onload = function() {
              var uU = (gU.status + "")[0];
              "0" === uU || "2" === uU || "3" === uU ? oU(gU.response, UU) : UU._emit("loaderror", null, "Failed loading audio file with status: " + gU.status + ".")
            }, gU.onerror = function() {
              UU._webAudio && (UU._html5 = !0, UU._webAudio = !1, UU._sounds = [], delete NU[uU], UU.load())
            }, AU(gU)
          }
        },
        AU = function(UU) {
          try {
            UU.send()
          } catch (uU) {
            UU.onerror()
          }
        },
        oU = function(UU, uU) {
          var FU = function() {
              uU._emit("loaderror", null, "Decoding audio data failed.")
            },
            tU = function(UU) {
              UU && uU._sounds.length > 0 ? (NU[uU._src] = UU, WU(uU, UU)) : FU()
            };
          "undefined" !== typeof Promise && 1 === gU.ctx.decodeAudioData.length ? gU.ctx.decodeAudioData(UU).then(tU).catch(FU) : gU.ctx.decodeAudioData(UU, tU, FU)
        },
        WU = function(UU, uU) {
          uU && !UU._duration && (UU._duration = uU.duration), 0 === Object.keys(UU._sprite).length && (UU._sprite = {
            __default: [0, 1e3 * UU._duration]
          }), "loaded" !== UU._state && (UU._state = "loaded", UU._emit("load"), UU._loadQueue())
        },
        KU = function() {
          if (gU.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? gU.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? gU.ctx = new webkitAudioContext : gU.usingWebAudio = !1
            } catch (aU) {
              gU.usingWebAudio = !1
            }
            gU.ctx || (gU.usingWebAudio = !1);
            var UU = /iP(hone|od|ad)/.test(gU._navigator && gU._navigator.platform),
              uU = gU._navigator && gU._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              FU = uU ? parseInt(uU[1], 10) : null;
            if (UU && FU && FU < 9) {
              var tU = /safari/.test(gU._navigator && gU._navigator.userAgent.toLowerCase());
              gU._navigator && !tU && (gU.usingWebAudio = !1)
            }
            gU.usingWebAudio && (gU.masterGain = "undefined" === typeof gU.ctx.createGain ? gU.ctx.createGainNode() : gU.ctx.createGain(), gU.masterGain.gain.setValueAtTime(gU._muted ? 0 : gU._volume, gU.ctx.currentTime), gU.masterGain.connect(gU.ctx.destination)), gU._setup()
          }
        };
      void 0 === (tU = function() {
        return {
          Howler: gU,
          Howl: pU
        }
      }.apply(uU, [])) || (UU.exports = tU), uU.Howler = gU, uU.Howl = pU, "undefined" !== typeof FU.g ? (FU.g.HowlerGlobal = aU, FU.g.Howler = gU, FU.g.Howl = pU, FU.g.Sound = nU) : "undefined" !== typeof window && (window.HowlerGlobal = aU, window.Howler = gU, window.Howl = pU, window.Sound = nU)
    }(),
    function() {
      var UU;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(UU) {
        var uU = this;
        if (!uU.ctx || !uU.ctx.listener) return uU;
        for (var FU = uU._howls.length - 1; FU >= 0; FU--) uU._howls[FU].stereo(UU);
        return uU
      }, HowlerGlobal.prototype.pos = function(UU, uU, FU) {
        var tU = this;
        return tU.ctx && tU.ctx.listener ? (uU = "number" !== typeof uU ? tU._pos[1] : uU, FU = "number" !== typeof FU ? tU._pos[2] : FU, "number" !== typeof UU ? tU._pos : (tU._pos = [UU, uU, FU], "undefined" !== typeof tU.ctx.listener.positionX ? (tU.ctx.listener.positionX.setTargetAtTime(tU._pos[0], Howler.ctx.currentTime, .1), tU.ctx.listener.positionY.setTargetAtTime(tU._pos[1], Howler.ctx.currentTime, .1), tU.ctx.listener.positionZ.setTargetAtTime(tU._pos[2], Howler.ctx.currentTime, .1)) : tU.ctx.listener.setPosition(tU._pos[0], tU._pos[1], tU._pos[2]), tU)) : tU
      }, HowlerGlobal.prototype.orientation = function(UU, uU, FU, tU, aU, gU) {
        var pU = this;
        if (!pU.ctx || !pU.ctx.listener) return pU;
        var nU = pU._orientation;
        return uU = "number" !== typeof uU ? nU[1] : uU, FU = "number" !== typeof FU ? nU[2] : FU, tU = "number" !== typeof tU ? nU[3] : tU, aU = "number" !== typeof aU ? nU[4] : aU, gU = "number" !== typeof gU ? nU[5] : gU, "number" !== typeof UU ? nU : (pU._orientation = [UU, uU, FU, tU, aU, gU], "undefined" !== typeof pU.ctx.listener.forwardX ? (pU.ctx.listener.forwardX.setTargetAtTime(UU, Howler.ctx.currentTime, .1), pU.ctx.listener.forwardY.setTargetAtTime(uU, Howler.ctx.currentTime, .1), pU.ctx.listener.forwardZ.setTargetAtTime(FU, Howler.ctx.currentTime, .1), pU.ctx.listener.upX.setTargetAtTime(tU, Howler.ctx.currentTime, .1), pU.ctx.listener.upY.setTargetAtTime(aU, Howler.ctx.currentTime, .1), pU.ctx.listener.upZ.setTargetAtTime(gU, Howler.ctx.currentTime, .1)) : pU.ctx.listener.setOrientation(UU, uU, FU, tU, aU, gU), pU)
      }, Howl.prototype.init = (UU = Howl.prototype.init, function(uU) {
        var FU = this;
        return FU._orientation = uU.orientation || [1, 0, 0], FU._stereo = uU.stereo || null, FU._pos = uU.pos || null, FU._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof uU.coneInnerAngle ? uU.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof uU.coneOuterAngle ? uU.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof uU.coneOuterGain ? uU.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof uU.distanceModel ? uU.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof uU.maxDistance ? uU.maxDistance : 1e4,
          panningModel: "undefined" !== typeof uU.panningModel ? uU.panningModel : "HRTF",
          refDistance: "undefined" !== typeof uU.refDistance ? uU.refDistance : 1,
          rolloffFactor: "undefined" !== typeof uU.rolloffFactor ? uU.rolloffFactor : 1
        }, FU._onstereo = uU.onstereo ? [{
          eo: uU.onstereo
        }] : [], FU._onpos = uU.onpos ? [{
          eo: uU.onpos
        }] : [], FU._onorientation = uU.onorientation ? [{
          eo: uU.onorientation
        }] : [], UU.call(this, uU)
      }), Howl.prototype.stereo = function(UU, FU) {
        var tU = this;
        if (!tU._webAudio) return tU;
        if ("loaded" !== tU._state) return tU._queue.push({
          event: "stereo",
          action: function() {
            tU.stereo(UU, FU)
          }
        }), tU;
        var aU = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof FU) {
          if ("number" !== typeof UU) return tU._stereo;
          tU._stereo = UU, tU._pos = [UU, 0, 0]
        }
        for (var gU = tU._getSoundIds(FU), pU = 0; pU < gU.length; pU++) {
          var nU = tU._soundById(gU[pU]);
          if (nU) {
            if ("number" !== typeof UU) return nU._stereo;
            nU._stereo = UU, nU._pos = [UU, 0, 0], nU._node && (nU._pannerAttr.panningModel = "equalpower", nU._panner && nU._panner.pan || uU(nU, aU), "spatial" === aU ? "undefined" !== typeof nU._panner.positionX ? (nU._panner.positionX.setValueAtTime(UU, Howler.ctx.currentTime), nU._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), nU._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : nU._panner.setPosition(UU, 0, 0) : nU._panner.pan.setValueAtTime(UU, Howler.ctx.currentTime)), tU._emit("stereo", nU._id)
          }
        }
        return tU
      }, Howl.prototype.pos = function(UU, FU, tU, aU) {
        var gU = this;
        if (!gU._webAudio) return gU;
        if ("loaded" !== gU._state) return gU._queue.push({
          event: "pos",
          action: function() {
            gU.pos(UU, FU, tU, aU)
          }
        }), gU;
        if (FU = "number" !== typeof FU ? 0 : FU, tU = "number" !== typeof tU ? -.5 : tU, "undefined" === typeof aU) {
          if ("number" !== typeof UU) return gU._pos;
          gU._pos = [UU, FU, tU]
        }
        for (var pU = gU._getSoundIds(aU), nU = 0; nU < pU.length; nU++) {
          var NU = gU._soundById(pU[nU]);
          if (NU) {
            if ("number" !== typeof UU) return NU._pos;
            NU._pos = [UU, FU, tU], NU._node && (NU._panner && !NU._panner.pan || uU(NU, "spatial"), "undefined" !== typeof NU._panner.positionX ? (NU._panner.positionX.setValueAtTime(UU, Howler.ctx.currentTime), NU._panner.positionY.setValueAtTime(FU, Howler.ctx.currentTime), NU._panner.positionZ.setValueAtTime(tU, Howler.ctx.currentTime)) : NU._panner.setPosition(UU, FU, tU)), gU._emit("pos", NU._id)
          }
        }
        return gU
      }, Howl.prototype.orientation = function(UU, FU, tU, aU) {
        var gU = this;
        if (!gU._webAudio) return gU;
        if ("loaded" !== gU._state) return gU._queue.push({
          event: "orientation",
          action: function() {
            gU.orientation(UU, FU, tU, aU)
          }
        }), gU;
        if (FU = "number" !== typeof FU ? gU._orientation[1] : FU, tU = "number" !== typeof tU ? gU._orientation[2] : tU, "undefined" === typeof aU) {
          if ("number" !== typeof UU) return gU._orientation;
          gU._orientation = [UU, FU, tU]
        }
        for (var pU = gU._getSoundIds(aU), nU = 0; nU < pU.length; nU++) {
          var NU = gU._soundById(pU[nU]);
          if (NU) {
            if ("number" !== typeof UU) return NU._orientation;
            NU._orientation = [UU, FU, tU], NU._node && (NU._panner || (NU._pos || (NU._pos = gU._pos || [0, 0, -.5]), uU(NU, "spatial")), "undefined" !== typeof NU._panner.orientationX ? (NU._panner.orientationX.setValueAtTime(UU, Howler.ctx.currentTime), NU._panner.orientationY.setValueAtTime(FU, Howler.ctx.currentTime), NU._panner.orientationZ.setValueAtTime(tU, Howler.ctx.currentTime)) : NU._panner.setOrientation(UU, FU, tU)), gU._emit("orientation", NU._id)
          }
        }
        return gU
      }, Howl.prototype.pannerAttr = function() {
        var UU, FU, tU, aU = this,
          gU = arguments;
        if (!aU._webAudio) return aU;
        if (0 === gU.length) return aU._pannerAttr;
        if (1 === gU.length) {
          if ("object" !== typeof gU[0]) return (tU = aU._soundById(parseInt(gU[0], 10))) ? tU._pannerAttr : aU._pannerAttr;
          UU = gU[0], "undefined" === typeof FU && (UU.pannerAttr || (UU.pannerAttr = {
            coneInnerAngle: UU.coneInnerAngle,
            coneOuterAngle: UU.coneOuterAngle,
            coneOuterGain: UU.coneOuterGain,
            distanceModel: UU.distanceModel,
            maxDistance: UU.maxDistance,
            refDistance: UU.refDistance,
            rolloffFactor: UU.rolloffFactor,
            panningModel: UU.panningModel
          }), aU._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof UU.pannerAttr.coneInnerAngle ? UU.pannerAttr.coneInnerAngle : aU._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof UU.pannerAttr.coneOuterAngle ? UU.pannerAttr.coneOuterAngle : aU._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof UU.pannerAttr.coneOuterGain ? UU.pannerAttr.coneOuterGain : aU._coneOuterGain,
            distanceModel: "undefined" !== typeof UU.pannerAttr.distanceModel ? UU.pannerAttr.distanceModel : aU._distanceModel,
            maxDistance: "undefined" !== typeof UU.pannerAttr.maxDistance ? UU.pannerAttr.maxDistance : aU._maxDistance,
            refDistance: "undefined" !== typeof UU.pannerAttr.refDistance ? UU.pannerAttr.refDistance : aU._refDistance,
            rolloffFactor: "undefined" !== typeof UU.pannerAttr.rolloffFactor ? UU.pannerAttr.rolloffFactor : aU._rolloffFactor,
            panningModel: "undefined" !== typeof UU.pannerAttr.panningModel ? UU.pannerAttr.panningModel : aU._panningModel
          })
        } else 2 === gU.length && (UU = gU[0], FU = parseInt(gU[1], 10));
        for (var pU = aU._getSoundIds(FU), nU = 0; nU < pU.length; nU++)
          if (tU = aU._soundById(pU[nU])) {
            var NU = tU._pannerAttr;
            NU = {
              coneInnerAngle: "undefined" !== typeof UU.coneInnerAngle ? UU.coneInnerAngle : NU.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof UU.coneOuterAngle ? UU.coneOuterAngle : NU.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof UU.coneOuterGain ? UU.coneOuterGain : NU.coneOuterGain,
              distanceModel: "undefined" !== typeof UU.distanceModel ? UU.distanceModel : NU.distanceModel,
              maxDistance: "undefined" !== typeof UU.maxDistance ? UU.maxDistance : NU.maxDistance,
              refDistance: "undefined" !== typeof UU.refDistance ? UU.refDistance : NU.refDistance,
              rolloffFactor: "undefined" !== typeof UU.rolloffFactor ? UU.rolloffFactor : NU.rolloffFactor,
              panningModel: "undefined" !== typeof UU.panningModel ? UU.panningModel : NU.panningModel
            };
            var dU = tU._panner;
            dU ? (dU.coneInnerAngle = NU.coneInnerAngle, dU.coneOuterAngle = NU.coneOuterAngle, dU.coneOuterGain = NU.coneOuterGain, dU.distanceModel = NU.distanceModel, dU.maxDistance = NU.maxDistance, dU.refDistance = NU.refDistance, dU.rolloffFactor = NU.rolloffFactor, dU.panningModel = NU.panningModel) : (tU._pos || (tU._pos = aU._pos || [0, 0, -.5]), uU(tU, "spatial"))
          } return aU
      }, Sound.prototype.init = function(UU) {
        return function() {
          var uU = this,
            FU = uU._parent;
          uU._orientation = FU._orientation, uU._stereo = FU._stereo, uU._pos = FU._pos, uU._pannerAttr = FU._pannerAttr, UU.call(this), uU._stereo ? FU.stereo(uU._stereo) : uU._pos && FU.pos(uU._pos[0], uU._pos[1], uU._pos[2], uU._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(UU) {
        return function() {
          var uU = this,
            FU = uU._parent;
          return uU._orientation = FU._orientation, uU._stereo = FU._stereo, uU._pos = FU._pos, uU._pannerAttr = FU._pannerAttr, uU._stereo ? FU.stereo(uU._stereo) : uU._pos ? FU.pos(uU._pos[0], uU._pos[1], uU._pos[2], uU._id) : uU._panner && (uU._panner.disconnect(0), uU._panner = void 0, FU._refreshBuffer(uU)), UU.call(this)
        }
      }(Sound.prototype.reset);
      var uU = function(UU, uU) {
        "spatial" === (uU = uU || "spatial") ? (UU._panner = Howler.ctx.createPanner(), UU._panner.coneInnerAngle = UU._pannerAttr.coneInnerAngle, UU._panner.coneOuterAngle = UU._pannerAttr.coneOuterAngle, UU._panner.coneOuterGain = UU._pannerAttr.coneOuterGain, UU._panner.distanceModel = UU._pannerAttr.distanceModel, UU._panner.maxDistance = UU._pannerAttr.maxDistance, UU._panner.refDistance = UU._pannerAttr.refDistance, UU._panner.rolloffFactor = UU._pannerAttr.rolloffFactor, UU._panner.panningModel = UU._pannerAttr.panningModel, "undefined" !== typeof UU._panner.positionX ? (UU._panner.positionX.setValueAtTime(UU._pos[0], Howler.ctx.currentTime), UU._panner.positionY.setValueAtTime(UU._pos[1], Howler.ctx.currentTime), UU._panner.positionZ.setValueAtTime(UU._pos[2], Howler.ctx.currentTime)) : UU._panner.setPosition(UU._pos[0], UU._pos[1], UU._pos[2]), "undefined" !== typeof UU._panner.orientationX ? (UU._panner.orientationX.setValueAtTime(UU._orientation[0], Howler.ctx.currentTime), UU._panner.orientationY.setValueAtTime(UU._orientation[1], Howler.ctx.currentTime), UU._panner.orientationZ.setValueAtTime(UU._orientation[2], Howler.ctx.currentTime)) : UU._panner.setOrientation(UU._orientation[0], UU._orientation[1], UU._orientation[2])) : (UU._panner = Howler.ctx.createStereoPanner(), UU._panner.pan.setValueAtTime(UU._stereo, Howler.ctx.currentTime)), UU._panner.connect(UU._node), UU.ko || UU._parent.pause(UU._id, !0).play(UU._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);