/*! For license information please see a7xjci.139.4a443748.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  8058: (UU, jU, eU) => {
    var nU;
    ! function() {
      var FU = function() {
        this.init()
      };
      FU.prototype = {
        init: function() {
          var UU = this || OU;
          return UU._counter = 1e3, UU._html5AudioPool = [], UU.html5PoolSize = 10, UU._codecs = {}, UU._howls = [], UU._muted = !1, UU._volume = 1, UU._canPlayEvent = "canplaythrough", UU._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, UU.masterGain = null, UU.noAudio = !1, UU.usingWebAudio = !0, UU.autoSuspend = !0, UU.ctx = null, UU.autoUnlock = !0, UU._setup(), UU
        },
        volume: function(UU) {
          var jU = this || OU;
          if (UU = parseFloat(UU), jU.ctx || lU(), "undefined" !== typeof UU && UU >= 0 && UU <= 1) {
            if (jU._volume = UU, jU._muted) return jU;
            jU.usingWebAudio && jU.masterGain.gain.setValueAtTime(UU, OU.ctx.currentTime);
            for (var eU = 0; eU < jU._howls.length; eU++)
              if (!jU._howls[eU]._webAudio)
                for (var nU = jU._howls[eU]._getSoundIds(), FU = 0; FU < nU.length; FU++) {
                  var pU = jU._howls[eU]._soundById(nU[FU]);
                  pU && pU._node && (pU._node.volume = pU._volume * UU)
                }
            return jU
          }
          return jU._volume
        },
        mute: function(UU) {
          var jU = this || OU;
          jU.ctx || lU(), jU._muted = UU, jU.usingWebAudio && jU.masterGain.gain.setValueAtTime(UU ? 0 : jU._volume, OU.ctx.currentTime);
          for (var eU = 0; eU < jU._howls.length; eU++)
            if (!jU._howls[eU]._webAudio)
              for (var nU = jU._howls[eU]._getSoundIds(), FU = 0; FU < nU.length; FU++) {
                var pU = jU._howls[eU]._soundById(nU[FU]);
                pU && pU._node && (pU._node.muted = !!UU || pU._muted)
              }
          return jU
        },
        stop: function() {
          for (var UU = this || OU, jU = 0; jU < UU._howls.length; jU++) UU._howls[jU].stop();
          return UU
        },
        unload: function() {
          for (var UU = this || OU, jU = UU._howls.length - 1; jU >= 0; jU--) UU._howls[jU].unload();
          return UU.usingWebAudio && UU.ctx && "undefined" !== typeof UU.ctx.close && (UU.ctx.close(), UU.ctx = null, lU()), UU
        },
        codecs: function(UU) {
          return (this || OU)._codecs[UU.replace(/^x-/, "")]
        },
        _setup: function() {
          var UU = this || OU;
          if (UU.state = UU.ctx && UU.ctx.state || "suspended", UU._autoSuspend(), !UU.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (UU._canPlayEvent = "canplay")
            } catch (jU) {
              UU.noAudio = !0
            } else UU.noAudio = !0;
          try {
            (new Audio).muted && (UU.noAudio = !0)
          } catch (jU) {}
          return UU.noAudio || UU._setupCodecs(), UU
        },
        _setupCodecs: function() {
          var UU = this || OU,
            jU = null;
          try {
            jU = "undefined" !== typeof Audio ? new Audio : null
          } catch (qU) {
            return UU
          }
          if (!jU || "function" !== typeof jU.canPlayType) return UU;
          var eU = jU.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            nU = UU._navigator ? UU._navigator.userAgent : "",
            FU = nU.match(/OPR\/([0-6].)/g),
            pU = FU && parseInt(FU[0].split("/")[1], 10) < 33,
            KU = -1 !== nU.indexOf("Safari") && -1 === nU.indexOf("Chrome"),
            TU = nU.match(/Version\/(.*?) /),
            wU = KU && TU && parseInt(TU[1], 10) < 15;
          return UU._codecs = {
            mp3: !(pU || !eU && !jU.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!eU,
            opus: !!jU.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!jU.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!jU.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(jU.canPlayType('audio/wav; codecs="1"') || jU.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!jU.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!jU.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(jU.canPlayType("audio/x-m4a;") || jU.canPlayType("audio/m4a;") || jU.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(jU.canPlayType("audio/x-m4b;") || jU.canPlayType("audio/m4b;") || jU.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(jU.canPlayType("audio/x-mp4;") || jU.canPlayType("audio/mp4;") || jU.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(wU || !jU.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(wU || !jU.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!jU.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(jU.canPlayType("audio/x-flac;") || jU.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, UU
        },
        _unlockAudio: function() {
          var UU = this || OU;
          if (!UU._audioUnlocked && UU.ctx) {
            UU._audioUnlocked = !1, UU.autoUnlock = !1, UU._mobileUnloaded || 44100 === UU.ctx.sampleRate || (UU._mobileUnloaded = !0, UU.unload()), UU._scratchBuffer = UU.ctx.createBuffer(1, 1, 22050);
            var jU = function(eU) {
              for (; UU._html5AudioPool.length < UU.html5PoolSize;) try {
                var nU = new Audio;
                nU._unlocked = !0, UU._releaseHtml5Audio(nU)
              } catch (eU) {
                UU.noAudio = !0;
                break
              }
              for (var FU = 0; FU < UU._howls.length; FU++)
                if (!UU._howls[FU]._webAudio)
                  for (var OU = UU._howls[FU]._getSoundIds(), pU = 0; pU < OU.length; pU++) {
                    var KU = UU._howls[FU]._soundById(OU[pU]);
                    KU && KU._node && !KU._node._unlocked && (KU._node._unlocked = !0, KU._node.load())
                  }
              UU._autoResume();
              var TU = UU.ctx.createBufferSource();
              TU.buffer = UU._scratchBuffer, TU.connect(UU.ctx.destination), "undefined" === typeof TU.start ? TU.noteOn(0) : TU.start(0), "function" === typeof UU.ctx.resume && UU.ctx.resume(), TU.onended = function() {
                TU.disconnect(0), UU._audioUnlocked = !0, document.removeEventListener("touchstart", jU, !0), document.removeEventListener("touchend", jU, !0), document.removeEventListener("click", jU, !0), document.removeEventListener("keydown", jU, !0);
                for (var eU = 0; eU < UU._howls.length; eU++) UU._howls[eU]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", jU, !0), document.addEventListener("touchend", jU, !0), document.addEventListener("click", jU, !0), document.addEventListener("keydown", jU, !0), UU
          }
        },
        _obtainHtml5Audio: function() {
          var UU = this || OU;
          if (UU._html5AudioPool.length) return UU._html5AudioPool.pop();
          var jU = (new Audio).play();
          return jU && "undefined" !== typeof Promise && (jU instanceof Promise || "function" === typeof jU.then) && jU.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(UU) {
          var jU = this || OU;
          return UU._unlocked && jU._html5AudioPool.push(UU), jU
        },
        _autoSuspend: function() {
          var UU = this;
          if (UU.autoSuspend && UU.ctx && "undefined" !== typeof UU.ctx.suspend && OU.usingWebAudio) {
            for (var jU = 0; jU < UU._howls.length; jU++)
              if (UU._howls[jU]._webAudio)
                for (var eU = 0; eU < UU._howls[jU]._sounds.length; eU++)
                  if (!UU._howls[jU]._sounds[eU].Vu) return UU;
            return UU._suspendTimer && clearTimeout(UU._suspendTimer), UU._suspendTimer = setTimeout((function() {
              if (UU.autoSuspend) {
                UU._suspendTimer = null, UU.state = "suspending";
                var jU = function() {
                  UU.state = "suspended", UU._resumeAfterSuspend && (delete UU._resumeAfterSuspend, UU._autoResume())
                };
                UU.ctx.suspend().then(jU, jU)
              }
            }), 3e4), UU
          }
        },
        _autoResume: function() {
          var UU = this;
          if (UU.ctx && "undefined" !== typeof UU.ctx.resume && OU.usingWebAudio) return "running" === UU.state && "interrupted" !== UU.ctx.state && UU._suspendTimer ? (clearTimeout(UU._suspendTimer), UU._suspendTimer = null) : "suspended" === UU.state || "running" === UU.state && "interrupted" === UU.ctx.state ? (UU.ctx.resume().then((function() {
            UU.state = "running";
            for (var jU = 0; jU < UU._howls.length; jU++) UU._howls[jU]._emit("resume")
          })), UU._suspendTimer && (clearTimeout(UU._suspendTimer), UU._suspendTimer = null)) : "suspending" === UU.state && (UU._resumeAfterSuspend = !0), UU
        }
      };
      var OU = new FU,
        pU = function(UU) {
          UU.src && 0 !== UU.src.length ? this.init(UU) : console.error("An array of source files must be passed with any new Howl.")
        };
      pU.prototype = {
        init: function(UU) {
          var jU = this;
          return OU.ctx || lU(), jU._autoplay = UU.autoplay || !1, jU._format = "string" !== typeof UU.format ? UU.format : [UU.format], jU._html5 = UU.html5 || !1, jU._muted = UU.mute || !1, jU._loop = UU.loop || !1, jU._pool = UU.pool || 5, jU._preload = "boolean" !== typeof UU.preload && "metadata" !== UU.preload || UU.preload, jU._rate = UU.rate || 1, jU._sprite = UU.sprite || {}, jU._src = "string" !== typeof UU.src ? UU.src : [UU.src], jU._volume = void 0 !== UU.volume ? UU.volume : 1, jU._xhr = {
            method: UU.xhr && UU.xhr.method ? UU.xhr.method : "GET",
            headers: UU.xhr && UU.xhr.headers ? UU.xhr.headers : null,
            withCredentials: !(!UU.xhr || !UU.xhr.withCredentials) && UU.xhr.withCredentials
          }, jU._duration = 0, jU._state = "unloaded", jU._sounds = [], jU._endTimers = {}, jU._queue = [], jU._playLock = !1, jU._onend = UU.onend ? [{
            tu: UU.onend
          }] : [], jU._onfade = UU.onfade ? [{
            tu: UU.onfade
          }] : [], jU._onload = UU.onload ? [{
            tu: UU.onload
          }] : [], jU._onloaderror = UU.onloaderror ? [{
            tu: UU.onloaderror
          }] : [], jU._onplayerror = UU.onplayerror ? [{
            tu: UU.onplayerror
          }] : [], jU._onpause = UU.onpause ? [{
            tu: UU.onpause
          }] : [], jU._onplay = UU.onplay ? [{
            tu: UU.onplay
          }] : [], jU._onstop = UU.onstop ? [{
            tu: UU.onstop
          }] : [], jU._onmute = UU.onmute ? [{
            tu: UU.onmute
          }] : [], jU._onvolume = UU.onvolume ? [{
            tu: UU.onvolume
          }] : [], jU._onrate = UU.onrate ? [{
            tu: UU.onrate
          }] : [], jU._onseek = UU.onseek ? [{
            tu: UU.onseek
          }] : [], jU._onunlock = UU.onunlock ? [{
            tu: UU.onunlock
          }] : [], jU._onresume = [], jU._webAudio = OU.usingWebAudio && !jU._html5, "undefined" !== typeof OU.ctx && OU.ctx && OU.autoUnlock && OU._unlockAudio(), OU._howls.push(jU), jU._autoplay && jU._queue.push({
            event: "play",
            action: function() {
              jU.play()
            }
          }), jU._preload && "none" !== jU._preload && jU.load(), jU
        },
        load: function() {
          var UU = this,
            jU = null;
          if (OU.noAudio) UU._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof UU._src && (UU._src = [UU._src]);
            for (var eU = 0; eU < UU._src.length; eU++) {
              var nU, FU;
              if (UU._format && UU._format[eU]) nU = UU._format[eU];
              else {
                if ("string" !== typeof(FU = UU._src[eU])) {
                  UU._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(nU = /^data:audio\/([^;,]+);/i.exec(FU)) || (nU = /\.([^.]+)$/.exec(FU.split("?", 1)[0])), nU && (nU = nU[1].toLowerCase())
              }
              if (nU || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), nU && OU.codecs(nU)) {
                jU = UU._src[eU];
                break
              }
            }
            if (jU) return UU._src = jU, UU._state = "loading", "https:" === window.location.protocol && "http:" === jU.slice(0, 5) && (UU._html5 = !0, UU._webAudio = !1), new KU(UU), UU._webAudio && wU(UU), UU;
            UU._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(UU, jU) {
          var eU = this,
            nU = null;
          if ("number" === typeof UU) nU = UU, UU = null;
          else {
            if ("string" === typeof UU && "loaded" === eU._state && !eU._sprite[UU]) return null;
            if ("undefined" === typeof UU && (UU = "__default", !eU._playLock)) {
              for (var FU = 0, pU = 0; pU < eU._sounds.length; pU++) eU._sounds[pU].Vu && !eU._sounds[pU]._ended && (FU++, nU = eU._sounds[pU]._id);
              1 === FU ? UU = null : nU = null
            }
          }
          var KU = nU ? eU._soundById(nU) : eU._inactiveSound();
          if (!KU) return null;
          if (nU && !UU && (UU = KU._sprite || "__default"), "loaded" !== eU._state) {
            KU._sprite = UU, KU._ended = !1;
            var TU = KU._id;
            return eU._queue.push({
              event: "play",
              action: function() {
                eU.play(TU)
              }
            }), TU
          }
          if (nU && !KU.Vu) return jU || eU._loadQueue("play"), KU._id;
          eU._webAudio && OU._autoResume();
          var wU = Math.max(0, KU._seek > 0 ? KU._seek : eU._sprite[UU][0] / 1e3),
            qU = Math.max(0, (eU._sprite[UU][0] + eU._sprite[UU][1]) / 1e3 - wU),
            uU = 1e3 * qU / Math.abs(KU._rate),
            AU = eU._sprite[UU][0] / 1e3,
            lU = (eU._sprite[UU][0] + eU._sprite[UU][1]) / 1e3;
          KU._sprite = UU, KU._ended = !1;
          var JU = function() {
            KU.Vu = !1, KU._seek = wU, KU._start = AU, KU._stop = lU, KU._loop = !(!KU._loop && !eU._sprite[UU][2])
          };
          if (!(wU >= lU)) {
            var WU = KU._node;
            if (eU._webAudio) {
              var aU = function() {
                eU._playLock = !1, JU(), eU._refreshBuffer(KU);
                var UU = KU._muted || eU._muted ? 0 : KU._volume;
                WU.gain.setValueAtTime(UU, OU.ctx.currentTime), KU._playStart = OU.ctx.currentTime, "undefined" === typeof WU.bufferSource.start ? KU._loop ? WU.bufferSource.noteGrainOn(0, wU, 86400) : WU.bufferSource.noteGrainOn(0, wU, qU) : KU._loop ? WU.bufferSource.start(0, wU, 86400) : WU.bufferSource.start(0, wU, qU), uU !== 1 / 0 && (eU._endTimers[KU._id] = setTimeout(eU._ended.bind(eU, KU), uU)), jU || setTimeout((function() {
                  eU._emit("play", KU._id), eU._loadQueue()
                }), 0)
              };
              "running" === OU.state && "interrupted" !== OU.ctx.state ? aU() : (eU._playLock = !0, eU.once("resume", aU), eU._clearTimer(KU._id))
            } else {
              var zU = function() {
                WU.currentTime = wU, WU.muted = KU._muted || eU._muted || OU._muted || WU.muted, WU.volume = KU._volume * OU.volume(), WU.playbackRate = KU._rate;
                try {
                  var nU = WU.play();
                  if (nU && "undefined" !== typeof Promise && (nU instanceof Promise || "function" === typeof nU.then) ? (eU._playLock = !0, JU(), nU.then((function() {
                      eU._playLock = !1, WU._unlocked = !0, jU ? eU._loadQueue() : eU._emit("play", KU._id)
                    })).catch((function() {
                      eU._playLock = !1, eU._emit("playerror", KU._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), KU._ended = !0, KU.Vu = !0
                    }))) : jU || (eU._playLock = !1, JU(), eU._emit("play", KU._id)), WU.playbackRate = KU._rate, WU.paused) return void eU._emit("playerror", KU._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== UU || KU._loop ? eU._endTimers[KU._id] = setTimeout(eU._ended.bind(eU, KU), uU) : (eU._endTimers[KU._id] = function() {
                    eU._ended(KU), WU.removeEventListener("ended", eU._endTimers[KU._id], !1)
                  }, WU.addEventListener("ended", eU._endTimers[KU._id], !1))
                } catch (FU) {
                  eU._emit("playerror", KU._id, FU)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === WU.src && (WU.src = eU._src, WU.load());
              var fU = window && window.ejecta || !WU.readyState && OU._navigator.isCocoonJS;
              if (WU.readyState >= 3 || fU) zU();
              else {
                eU._playLock = !0, eU._state = "loading";
                var tU = function() {
                  eU._state = "loaded", zU(), WU.removeEventListener(OU._canPlayEvent, tU, !1)
                };
                WU.addEventListener(OU._canPlayEvent, tU, !1), eU._clearTimer(KU._id)
              }
            }
            return KU._id
          }
          eU._ended(KU)
        },
        pause: function(UU) {
          var jU = this;
          if ("loaded" !== jU._state || jU._playLock) return jU._queue.push({
            event: "pause",
            action: function() {
              jU.pause(UU)
            }
          }), jU;
          for (var eU = jU._getSoundIds(UU), nU = 0; nU < eU.length; nU++) {
            jU._clearTimer(eU[nU]);
            var FU = jU._soundById(eU[nU]);
            if (FU && !FU.Vu && (FU._seek = jU.seek(eU[nU]), FU._rateSeek = 0, FU.Vu = !0, jU._stopFade(eU[nU]), FU._node))
              if (jU._webAudio) {
                if (!FU._node.bufferSource) continue;
                "undefined" === typeof FU._node.bufferSource.stop ? FU._node.bufferSource.noteOff(0) : FU._node.bufferSource.stop(0), jU._cleanBuffer(FU._node)
              } else isNaN(FU._node.duration) && FU._node.duration !== 1 / 0 || FU._node.pause();
            arguments[1] || jU._emit("pause", FU ? FU._id : null)
          }
          return jU
        },
        stop: function(UU, jU) {
          var eU = this;
          if ("loaded" !== eU._state || eU._playLock) return eU._queue.push({
            event: "stop",
            action: function() {
              eU.stop(UU)
            }
          }), eU;
          for (var nU = eU._getSoundIds(UU), FU = 0; FU < nU.length; FU++) {
            eU._clearTimer(nU[FU]);
            var OU = eU._soundById(nU[FU]);
            OU && (OU._seek = OU._start || 0, OU._rateSeek = 0, OU.Vu = !0, OU._ended = !0, eU._stopFade(nU[FU]), OU._node && (eU._webAudio ? OU._node.bufferSource && ("undefined" === typeof OU._node.bufferSource.stop ? OU._node.bufferSource.noteOff(0) : OU._node.bufferSource.stop(0), eU._cleanBuffer(OU._node)) : isNaN(OU._node.duration) && OU._node.duration !== 1 / 0 || (OU._node.currentTime = OU._start || 0, OU._node.pause(), OU._node.duration === 1 / 0 && eU._clearSound(OU._node))), jU || eU._emit("stop", OU._id))
          }
          return eU
        },
        mute: function(UU, jU) {
          var eU = this;
          if ("loaded" !== eU._state || eU._playLock) return eU._queue.push({
            event: "mute",
            action: function() {
              eU.mute(UU, jU)
            }
          }), eU;
          if ("undefined" === typeof jU) {
            if ("boolean" !== typeof UU) return eU._muted;
            eU._muted = UU
          }
          for (var nU = eU._getSoundIds(jU), FU = 0; FU < nU.length; FU++) {
            var pU = eU._soundById(nU[FU]);
            pU && (pU._muted = UU, pU._interval && eU._stopFade(pU._id), eU._webAudio && pU._node ? pU._node.gain.setValueAtTime(UU ? 0 : pU._volume, OU.ctx.currentTime) : pU._node && (pU._node.muted = !!OU._muted || UU), eU._emit("mute", pU._id))
          }
          return eU
        },
        volume: function() {
          var UU, jU, eU, nU = this,
            FU = arguments;
          if (0 === FU.length) return nU._volume;
          if (1 === FU.length || 2 === FU.length && "undefined" === typeof FU[1] ? nU._getSoundIds().indexOf(FU[0]) >= 0 ? jU = parseInt(FU[0], 10) : UU = parseFloat(FU[0]) : FU.length >= 2 && (UU = parseFloat(FU[0]), jU = parseInt(FU[1], 10)), !("undefined" !== typeof UU && UU >= 0 && UU <= 1)) return (eU = jU ? nU._soundById(jU) : nU._sounds[0]) ? eU._volume : 0;
          if ("loaded" !== nU._state || nU._playLock) return nU._queue.push({
            event: "volume",
            action: function() {
              nU.volume.apply(nU, FU)
            }
          }), nU;
          "undefined" === typeof jU && (nU._volume = UU), jU = nU._getSoundIds(jU);
          for (var pU = 0; pU < jU.length; pU++)(eU = nU._soundById(jU[pU])) && (eU._volume = UU, FU[2] || nU._stopFade(jU[pU]), nU._webAudio && eU._node && !eU._muted ? eU._node.gain.setValueAtTime(UU, OU.ctx.currentTime) : eU._node && !eU._muted && (eU._node.volume = UU * OU.volume()), nU._emit("volume", eU._id));
          return nU
        },
        fade: function(UU, jU, eU, nU) {
          var FU = this;
          if ("loaded" !== FU._state || FU._playLock) return FU._queue.push({
            event: "fade",
            action: function() {
              FU.fade(UU, jU, eU, nU)
            }
          }), FU;
          UU = Math.min(Math.max(0, parseFloat(UU)), 1), jU = Math.min(Math.max(0, parseFloat(jU)), 1), eU = parseFloat(eU), FU.volume(UU, nU);
          for (var pU = FU._getSoundIds(nU), KU = 0; KU < pU.length; KU++) {
            var TU = FU._soundById(pU[KU]);
            if (TU) {
              if (nU || FU._stopFade(pU[KU]), FU._webAudio && !TU._muted) {
                var wU = OU.ctx.currentTime,
                  qU = wU + eU / 1e3;
                TU._volume = UU, TU._node.gain.setValueAtTime(UU, wU), TU._node.gain.linearRampToValueAtTime(jU, qU)
              }
              FU._startFadeInterval(TU, UU, jU, eU, pU[KU], "undefined" === typeof nU)
            }
          }
          return FU
        },
        _startFadeInterval: function(UU, jU, eU, nU, FU, OU) {
          var pU = this,
            KU = jU,
            TU = eU - jU,
            wU = Math.abs(TU / .01),
            qU = Math.max(4, wU > 0 ? nU / wU : nU),
            uU = Date.now();
          UU._fadeTo = eU, UU._interval = setInterval((function() {
            var FU = (Date.now() - uU) / nU;
            uU = Date.now(), KU += TU * FU, KU = Math.round(100 * KU) / 100, KU = TU < 0 ? Math.max(eU, KU) : Math.min(eU, KU), pU._webAudio ? UU._volume = KU : pU.volume(KU, UU._id, !0), OU && (pU._volume = KU), (eU < jU && KU <= eU || eU > jU && KU >= eU) && (clearInterval(UU._interval), UU._interval = null, UU._fadeTo = null, pU.volume(eU, UU._id), pU._emit("fade", UU._id))
          }), qU)
        },
        _stopFade: function(UU) {
          var jU = this,
            eU = jU._soundById(UU);
          return eU && eU._interval && (jU._webAudio && eU._node.gain.cancelScheduledValues(OU.ctx.currentTime), clearInterval(eU._interval), eU._interval = null, jU.volume(eU._fadeTo, UU), eU._fadeTo = null, jU._emit("fade", UU)), jU
        },
        loop: function() {
          var UU, jU, eU, nU = this,
            FU = arguments;
          if (0 === FU.length) return nU._loop;
          if (1 === FU.length) {
            if ("boolean" !== typeof FU[0]) return !!(eU = nU._soundById(parseInt(FU[0], 10))) && eU._loop;
            UU = FU[0], nU._loop = UU
          } else 2 === FU.length && (UU = FU[0], jU = parseInt(FU[1], 10));
          for (var OU = nU._getSoundIds(jU), pU = 0; pU < OU.length; pU++)(eU = nU._soundById(OU[pU])) && (eU._loop = UU, nU._webAudio && eU._node && eU._node.bufferSource && (eU._node.bufferSource.loop = UU, UU && (eU._node.bufferSource.loopStart = eU._start || 0, eU._node.bufferSource.loopEnd = eU._stop, nU.playing(OU[pU]) && (nU.pause(OU[pU], !0), nU.play(OU[pU], !0)))));
          return nU
        },
        rate: function() {
          var UU, jU, eU, nU = this,
            FU = arguments;
          if (0 === FU.length) jU = nU._sounds[0]._id;
          else if (1 === FU.length) {
            nU._getSoundIds().indexOf(FU[0]) >= 0 ? jU = parseInt(FU[0], 10) : UU = parseFloat(FU[0])
          } else 2 === FU.length && (UU = parseFloat(FU[0]), jU = parseInt(FU[1], 10));
          if ("number" !== typeof UU) return (eU = nU._soundById(jU)) ? eU._rate : nU._rate;
          if ("loaded" !== nU._state || nU._playLock) return nU._queue.push({
            event: "rate",
            action: function() {
              nU.rate.apply(nU, FU)
            }
          }), nU;
          "undefined" === typeof jU && (nU._rate = UU), jU = nU._getSoundIds(jU);
          for (var pU = 0; pU < jU.length; pU++)
            if (eU = nU._soundById(jU[pU])) {
              nU.playing(jU[pU]) && (eU._rateSeek = nU.seek(jU[pU]), eU._playStart = nU._webAudio ? OU.ctx.currentTime : eU._playStart), eU._rate = UU, nU._webAudio && eU._node && eU._node.bufferSource ? eU._node.bufferSource.playbackRate.setValueAtTime(UU, OU.ctx.currentTime) : eU._node && (eU._node.playbackRate = UU);
              var KU = nU.seek(jU[pU]),
                TU = 1e3 * ((nU._sprite[eU._sprite][0] + nU._sprite[eU._sprite][1]) / 1e3 - KU) / Math.abs(eU._rate);
              !nU._endTimers[jU[pU]] && eU.Vu || (nU._clearTimer(jU[pU]), nU._endTimers[jU[pU]] = setTimeout(nU._ended.bind(nU, eU), TU)), nU._emit("rate", eU._id)
            } return nU
        },
        seek: function() {
          var UU, jU, eU = this,
            nU = arguments;
          if (0 === nU.length) eU._sounds.length && (jU = eU._sounds[0]._id);
          else if (1 === nU.length) {
            eU._getSoundIds().indexOf(nU[0]) >= 0 ? jU = parseInt(nU[0], 10) : eU._sounds.length && (jU = eU._sounds[0]._id, UU = parseFloat(nU[0]))
          } else 2 === nU.length && (UU = parseFloat(nU[0]), jU = parseInt(nU[1], 10));
          if ("undefined" === typeof jU) return 0;
          if ("number" === typeof UU && ("loaded" !== eU._state || eU._playLock)) return eU._queue.push({
            event: "seek",
            action: function() {
              eU.seek.apply(eU, nU)
            }
          }), eU;
          var FU = eU._soundById(jU);
          if (FU) {
            if (!("number" === typeof UU && UU >= 0)) {
              if (eU._webAudio) {
                var pU = eU.playing(jU) ? OU.ctx.currentTime - FU._playStart : 0,
                  KU = FU._rateSeek ? FU._rateSeek - FU._seek : 0;
                return FU._seek + (KU + pU * Math.abs(FU._rate))
              }
              return FU._node.currentTime
            }
            var TU = eU.playing(jU);
            TU && eU.pause(jU, !0), FU._seek = UU, FU._ended = !1, eU._clearTimer(jU), eU._webAudio || !FU._node || isNaN(FU._node.duration) || (FU._node.currentTime = UU);
            var wU = function() {
              TU && eU.play(jU, !0), eU._emit("seek", jU)
            };
            if (TU && !eU._webAudio) {
              var qU = function() {
                eU._playLock ? setTimeout(qU, 0) : wU()
              };
              setTimeout(qU, 0)
            } else wU()
          }
          return eU
        },
        playing: function(UU) {
          var jU = this;
          if ("number" === typeof UU) {
            var eU = jU._soundById(UU);
            return !!eU && !eU.Vu
          }
          for (var nU = 0; nU < jU._sounds.length; nU++)
            if (!jU._sounds[nU].Vu) return !0;
          return !1
        },
        duration: function(UU) {
          var jU = this,
            eU = jU._duration,
            nU = jU._soundById(UU);
          return nU && (eU = jU._sprite[nU._sprite][1] / 1e3), eU
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var UU = this, jU = UU._sounds, eU = 0; eU < jU.length; eU++) jU[eU].Vu || UU.stop(jU[eU]._id), UU._webAudio || (UU._clearSound(jU[eU]._node), jU[eU]._node.removeEventListener("error", jU[eU]._errorFn, !1), jU[eU]._node.removeEventListener(OU._canPlayEvent, jU[eU]._loadFn, !1), jU[eU]._node.removeEventListener("ended", jU[eU]._endFn, !1), OU._releaseHtml5Audio(jU[eU]._node)), delete jU[eU]._node, UU._clearTimer(jU[eU]._id);
          var nU = OU._howls.indexOf(UU);
          nU >= 0 && OU._howls.splice(nU, 1);
          var FU = !0;
          for (eU = 0; eU < OU._howls.length; eU++)
            if (OU._howls[eU]._src === UU._src || UU._src.indexOf(OU._howls[eU]._src) >= 0) {
              FU = !1;
              break
            } return TU && FU && delete TU[UU._src], OU.noAudio = !1, UU._state = "unloaded", UU._sounds = [], UU = null, null
        },
        on: function(UU, jU, eU, nU) {
          var FU = this["_on" + UU];
          return "function" === typeof jU && FU.push(nU ? {
            id: eU,
            tu: jU,
            once: nU
          } : {
            id: eU,
            tu: jU
          }), this
        },
        off: function(UU, jU, eU) {
          var nU = this,
            FU = nU["_on" + UU],
            OU = 0;
          if ("number" === typeof jU && (eU = jU, jU = null), jU || eU)
            for (OU = 0; OU < FU.length; OU++) {
              var pU = eU === FU[OU].id;
              if (jU === FU[OU].tu && pU || !jU && pU) {
                FU.splice(OU, 1);
                break
              }
            } else if (UU) nU["_on" + UU] = [];
            else {
              var KU = Object.keys(nU);
              for (OU = 0; OU < KU.length; OU++) 0 === KU[OU].indexOf("_on") && Array.isArray(nU[KU[OU]]) && (nU[KU[OU]] = [])
            } return nU
        },
        once: function(UU, jU, eU) {
          return this.on(UU, jU, eU, 1), this
        },
        _emit: function(UU, jU, eU) {
          for (var nU = this, FU = nU["_on" + UU], OU = FU.length - 1; OU >= 0; OU--) FU[OU].id && FU[OU].id !== jU && "load" !== UU || (setTimeout(function(UU) {
            UU.call(this, jU, eU)
          }.bind(nU, FU[OU].tu), 0), FU[OU].once && nU.off(UU, FU[OU].tu, FU[OU].id));
          return nU._loadQueue(UU), nU
        },
        _loadQueue: function(UU) {
          var jU = this;
          if (jU._queue.length > 0) {
            var eU = jU._queue[0];
            eU.event === UU && (jU._queue.shift(), jU._loadQueue()), UU || eU.action()
          }
          return jU
        },
        _ended: function(UU) {
          var jU = this,
            eU = UU._sprite;
          if (!jU._webAudio && UU._node && !UU._node.paused && !UU._node.ended && UU._node.currentTime < UU._stop) return setTimeout(jU._ended.bind(jU, UU), 100), jU;
          var nU = !(!UU._loop && !jU._sprite[eU][2]);
          if (jU._emit("end", UU._id), !jU._webAudio && nU && jU.stop(UU._id, !0).play(UU._id), jU._webAudio && nU) {
            jU._emit("play", UU._id), UU._seek = UU._start || 0, UU._rateSeek = 0, UU._playStart = OU.ctx.currentTime;
            var FU = 1e3 * (UU._stop - UU._start) / Math.abs(UU._rate);
            jU._endTimers[UU._id] = setTimeout(jU._ended.bind(jU, UU), FU)
          }
          return jU._webAudio && !nU && (UU.Vu = !0, UU._ended = !0, UU._seek = UU._start || 0, UU._rateSeek = 0, jU._clearTimer(UU._id), jU._cleanBuffer(UU._node), OU._autoSuspend()), jU._webAudio || nU || jU.stop(UU._id, !0), jU
        },
        _clearTimer: function(UU) {
          var jU = this;
          if (jU._endTimers[UU]) {
            if ("function" !== typeof jU._endTimers[UU]) clearTimeout(jU._endTimers[UU]);
            else {
              var eU = jU._soundById(UU);
              eU && eU._node && eU._node.removeEventListener("ended", jU._endTimers[UU], !1)
            }
            delete jU._endTimers[UU]
          }
          return jU
        },
        _soundById: function(UU) {
          for (var jU = this, eU = 0; eU < jU._sounds.length; eU++)
            if (UU === jU._sounds[eU]._id) return jU._sounds[eU];
          return null
        },
        _inactiveSound: function() {
          var UU = this;
          UU._drain();
          for (var jU = 0; jU < UU._sounds.length; jU++)
            if (UU._sounds[jU]._ended) return UU._sounds[jU].reset();
          return new KU(UU)
        },
        _drain: function() {
          var UU = this,
            jU = UU._pool,
            eU = 0,
            nU = 0;
          if (!(UU._sounds.length < jU)) {
            for (nU = 0; nU < UU._sounds.length; nU++) UU._sounds[nU]._ended && eU++;
            for (nU = UU._sounds.length - 1; nU >= 0; nU--) {
              if (eU <= jU) return;
              UU._sounds[nU]._ended && (UU._webAudio && UU._sounds[nU]._node && UU._sounds[nU]._node.disconnect(0), UU._sounds.splice(nU, 1), eU--)
            }
          }
        },
        _getSoundIds: function(UU) {
          if ("undefined" === typeof UU) {
            for (var jU = [], eU = 0; eU < this._sounds.length; eU++) jU.push(this._sounds[eU]._id);
            return jU
          }
          return [UU]
        },
        _refreshBuffer: function(UU) {
          return UU._node.bufferSource = OU.ctx.createBufferSource(), UU._node.bufferSource.buffer = TU[this._src], UU._panner ? UU._node.bufferSource.connect(UU._panner) : UU._node.bufferSource.connect(UU._node), UU._node.bufferSource.loop = UU._loop, UU._loop && (UU._node.bufferSource.loopStart = UU._start || 0, UU._node.bufferSource.loopEnd = UU._stop || 0), UU._node.bufferSource.playbackRate.setValueAtTime(UU._rate, OU.ctx.currentTime), this
        },
        _cleanBuffer: function(UU) {
          var jU = OU._navigator && OU._navigator.vendor.indexOf("Apple") >= 0;
          if (OU._scratchBuffer && UU.bufferSource && (UU.bufferSource.onended = null, UU.bufferSource.disconnect(0), jU)) try {
            UU.bufferSource.buffer = OU._scratchBuffer
          } catch (eU) {}
          return UU.bufferSource = null, this
        },
        _clearSound: function(UU) {
          /MSIE |Trident\//.test(OU._navigator && OU._navigator.userAgent) || (UU.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var KU = function(UU) {
        this._parent = UU, this.init()
      };
      KU.prototype = {
        init: function() {
          var UU = this,
            jU = UU._parent;
          return UU._muted = jU._muted, UU._loop = jU._loop, UU._volume = jU._volume, UU._rate = jU._rate, UU._seek = 0, UU.Vu = !0, UU._ended = !0, UU._sprite = "__default", UU._id = ++OU._counter, jU._sounds.push(UU), UU.create(), UU
        },
        create: function() {
          var UU = this,
            jU = UU._parent,
            eU = OU._muted || UU._muted || UU._parent._muted ? 0 : UU._volume;
          return jU._webAudio ? (UU._node = "undefined" === typeof OU.ctx.createGain ? OU.ctx.createGainNode() : OU.ctx.createGain(), UU._node.gain.setValueAtTime(eU, OU.ctx.currentTime), UU._node.paused = !0, UU._node.connect(OU.masterGain)) : OU.noAudio || (UU._node = OU._obtainHtml5Audio(), UU._errorFn = UU._errorListener.bind(UU), UU._node.addEventListener("error", UU._errorFn, !1), UU._loadFn = UU._loadListener.bind(UU), UU._node.addEventListener(OU._canPlayEvent, UU._loadFn, !1), UU._endFn = UU._endListener.bind(UU), UU._node.addEventListener("ended", UU._endFn, !1), UU._node.src = jU._src, UU._node.preload = !0 === jU._preload ? "auto" : jU._preload, UU._node.volume = eU * OU.volume(), UU._node.load()), UU
        },
        reset: function() {
          var UU = this,
            jU = UU._parent;
          return UU._muted = jU._muted, UU._loop = jU._loop, UU._volume = jU._volume, UU._rate = jU._rate, UU._seek = 0, UU._rateSeek = 0, UU.Vu = !0, UU._ended = !0, UU._sprite = "__default", UU._id = ++OU._counter, UU
        },
        _errorListener: function() {
          var UU = this;
          UU._parent._emit("loaderror", UU._id, UU._node.error ? UU._node.error.code : 0), UU._node.removeEventListener("error", UU._errorFn, !1)
        },
        _loadListener: function() {
          var UU = this,
            jU = UU._parent;
          jU._duration = Math.ceil(10 * UU._node.duration) / 10, 0 === Object.keys(jU._sprite).length && (jU._sprite = {
            __default: [0, 1e3 * jU._duration]
          }), "loaded" !== jU._state && (jU._state = "loaded", jU._emit("load"), jU._loadQueue()), UU._node.removeEventListener(OU._canPlayEvent, UU._loadFn, !1)
        },
        _endListener: function() {
          var UU = this,
            jU = UU._parent;
          jU._duration === 1 / 0 && (jU._duration = Math.ceil(10 * UU._node.duration) / 10, jU._sprite.__default[1] === 1 / 0 && (jU._sprite.__default[1] = 1e3 * jU._duration), jU._ended(UU)), UU._node.removeEventListener("ended", UU._endFn, !1)
        }
      };
      var TU = {},
        wU = function(UU) {
          var jU = UU._src;
          if (TU[jU]) return UU._duration = TU[jU].duration, void AU(UU);
          if (/^data:[^;]+;base64,/.test(jU)) {
            for (var eU = atob(jU.split(",")[1]), nU = new Uint8Array(eU.length), FU = 0; FU < eU.length; ++FU) nU[FU] = eU.charCodeAt(FU);
            uU(nU.buffer, UU)
          } else {
            var OU = new XMLHttpRequest;
            OU.open(UU._xhr.method, jU, !0), OU.withCredentials = UU._xhr.withCredentials, OU.responseType = "arraybuffer", UU._xhr.headers && Object.keys(UU._xhr.headers).forEach((function(jU) {
              OU.setRequestHeader(jU, UU._xhr.headers[jU])
            })), OU.onload = function() {
              var jU = (OU.status + "")[0];
              "0" === jU || "2" === jU || "3" === jU ? uU(OU.response, UU) : UU._emit("loaderror", null, "Failed loading audio file with status: " + OU.status + ".")
            }, OU.onerror = function() {
              UU._webAudio && (UU._html5 = !0, UU._webAudio = !1, UU._sounds = [], delete TU[jU], UU.load())
            }, qU(OU)
          }
        },
        qU = function(UU) {
          try {
            UU.send()
          } catch (jU) {
            UU.onerror()
          }
        },
        uU = function(UU, jU) {
          var eU = function() {
              jU._emit("loaderror", null, "Decoding audio data failed.")
            },
            nU = function(UU) {
              UU && jU._sounds.length > 0 ? (TU[jU._src] = UU, AU(jU, UU)) : eU()
            };
          "undefined" !== typeof Promise && 1 === OU.ctx.decodeAudioData.length ? OU.ctx.decodeAudioData(UU).then(nU).catch(eU) : OU.ctx.decodeAudioData(UU, nU, eU)
        },
        AU = function(UU, jU) {
          jU && !UU._duration && (UU._duration = jU.duration), 0 === Object.keys(UU._sprite).length && (UU._sprite = {
            __default: [0, 1e3 * UU._duration]
          }), "loaded" !== UU._state && (UU._state = "loaded", UU._emit("load"), UU._loadQueue())
        },
        lU = function() {
          if (OU.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? OU.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? OU.ctx = new webkitAudioContext : OU.usingWebAudio = !1
            } catch (FU) {
              OU.usingWebAudio = !1
            }
            OU.ctx || (OU.usingWebAudio = !1);
            var UU = /iP(hone|od|ad)/.test(OU._navigator && OU._navigator.platform),
              jU = OU._navigator && OU._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              eU = jU ? parseInt(jU[1], 10) : null;
            if (UU && eU && eU < 9) {
              var nU = /safari/.test(OU._navigator && OU._navigator.userAgent.toLowerCase());
              OU._navigator && !nU && (OU.usingWebAudio = !1)
            }
            OU.usingWebAudio && (OU.masterGain = "undefined" === typeof OU.ctx.createGain ? OU.ctx.createGainNode() : OU.ctx.createGain(), OU.masterGain.gain.setValueAtTime(OU._muted ? 0 : OU._volume, OU.ctx.currentTime), OU.masterGain.connect(OU.ctx.destination)), OU._setup()
          }
        };
      void 0 === (nU = function() {
        return {
          Howler: OU,
          Howl: pU
        }
      }.apply(jU, [])) || (UU.exports = nU), jU.Howler = OU, jU.Howl = pU, "undefined" !== typeof eU.g ? (eU.g.HowlerGlobal = FU, eU.g.Howler = OU, eU.g.Howl = pU, eU.g.Sound = KU) : "undefined" !== typeof window && (window.HowlerGlobal = FU, window.Howler = OU, window.Howl = pU, window.Sound = KU)
    }(),
    function() {
      var UU;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(UU) {
        var jU = this;
        if (!jU.ctx || !jU.ctx.listener) return jU;
        for (var eU = jU._howls.length - 1; eU >= 0; eU--) jU._howls[eU].stereo(UU);
        return jU
      }, HowlerGlobal.prototype.pos = function(UU, jU, eU) {
        var nU = this;
        return nU.ctx && nU.ctx.listener ? (jU = "number" !== typeof jU ? nU._pos[1] : jU, eU = "number" !== typeof eU ? nU._pos[2] : eU, "number" !== typeof UU ? nU._pos : (nU._pos = [UU, jU, eU], "undefined" !== typeof nU.ctx.listener.positionX ? (nU.ctx.listener.positionX.setTargetAtTime(nU._pos[0], Howler.ctx.currentTime, .1), nU.ctx.listener.positionY.setTargetAtTime(nU._pos[1], Howler.ctx.currentTime, .1), nU.ctx.listener.positionZ.setTargetAtTime(nU._pos[2], Howler.ctx.currentTime, .1)) : nU.ctx.listener.setPosition(nU._pos[0], nU._pos[1], nU._pos[2]), nU)) : nU
      }, HowlerGlobal.prototype.orientation = function(UU, jU, eU, nU, FU, OU) {
        var pU = this;
        if (!pU.ctx || !pU.ctx.listener) return pU;
        var KU = pU._orientation;
        return jU = "number" !== typeof jU ? KU[1] : jU, eU = "number" !== typeof eU ? KU[2] : eU, nU = "number" !== typeof nU ? KU[3] : nU, FU = "number" !== typeof FU ? KU[4] : FU, OU = "number" !== typeof OU ? KU[5] : OU, "number" !== typeof UU ? KU : (pU._orientation = [UU, jU, eU, nU, FU, OU], "undefined" !== typeof pU.ctx.listener.forwardX ? (pU.ctx.listener.forwardX.setTargetAtTime(UU, Howler.ctx.currentTime, .1), pU.ctx.listener.forwardY.setTargetAtTime(jU, Howler.ctx.currentTime, .1), pU.ctx.listener.forwardZ.setTargetAtTime(eU, Howler.ctx.currentTime, .1), pU.ctx.listener.upX.setTargetAtTime(nU, Howler.ctx.currentTime, .1), pU.ctx.listener.upY.setTargetAtTime(FU, Howler.ctx.currentTime, .1), pU.ctx.listener.upZ.setTargetAtTime(OU, Howler.ctx.currentTime, .1)) : pU.ctx.listener.setOrientation(UU, jU, eU, nU, FU, OU), pU)
      }, Howl.prototype.init = (UU = Howl.prototype.init, function(jU) {
        var eU = this;
        return eU._orientation = jU.orientation || [1, 0, 0], eU._stereo = jU.stereo || null, eU._pos = jU.pos || null, eU._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof jU.coneInnerAngle ? jU.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof jU.coneOuterAngle ? jU.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof jU.coneOuterGain ? jU.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof jU.distanceModel ? jU.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof jU.maxDistance ? jU.maxDistance : 1e4,
          panningModel: "undefined" !== typeof jU.panningModel ? jU.panningModel : "HRTF",
          refDistance: "undefined" !== typeof jU.refDistance ? jU.refDistance : 1,
          rolloffFactor: "undefined" !== typeof jU.rolloffFactor ? jU.rolloffFactor : 1
        }, eU._onstereo = jU.onstereo ? [{
          tu: jU.onstereo
        }] : [], eU._onpos = jU.onpos ? [{
          tu: jU.onpos
        }] : [], eU._onorientation = jU.onorientation ? [{
          tu: jU.onorientation
        }] : [], UU.call(this, jU)
      }), Howl.prototype.stereo = function(UU, eU) {
        var nU = this;
        if (!nU._webAudio) return nU;
        if ("loaded" !== nU._state) return nU._queue.push({
          event: "stereo",
          action: function() {
            nU.stereo(UU, eU)
          }
        }), nU;
        var FU = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof eU) {
          if ("number" !== typeof UU) return nU._stereo;
          nU._stereo = UU, nU._pos = [UU, 0, 0]
        }
        for (var OU = nU._getSoundIds(eU), pU = 0; pU < OU.length; pU++) {
          var KU = nU._soundById(OU[pU]);
          if (KU) {
            if ("number" !== typeof UU) return KU._stereo;
            KU._stereo = UU, KU._pos = [UU, 0, 0], KU._node && (KU._pannerAttr.panningModel = "equalpower", KU._panner && KU._panner.pan || jU(KU, FU), "spatial" === FU ? "undefined" !== typeof KU._panner.positionX ? (KU._panner.positionX.setValueAtTime(UU, Howler.ctx.currentTime), KU._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), KU._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : KU._panner.setPosition(UU, 0, 0) : KU._panner.pan.setValueAtTime(UU, Howler.ctx.currentTime)), nU._emit("stereo", KU._id)
          }
        }
        return nU
      }, Howl.prototype.pos = function(UU, eU, nU, FU) {
        var OU = this;
        if (!OU._webAudio) return OU;
        if ("loaded" !== OU._state) return OU._queue.push({
          event: "pos",
          action: function() {
            OU.pos(UU, eU, nU, FU)
          }
        }), OU;
        if (eU = "number" !== typeof eU ? 0 : eU, nU = "number" !== typeof nU ? -.5 : nU, "undefined" === typeof FU) {
          if ("number" !== typeof UU) return OU._pos;
          OU._pos = [UU, eU, nU]
        }
        for (var pU = OU._getSoundIds(FU), KU = 0; KU < pU.length; KU++) {
          var TU = OU._soundById(pU[KU]);
          if (TU) {
            if ("number" !== typeof UU) return TU._pos;
            TU._pos = [UU, eU, nU], TU._node && (TU._panner && !TU._panner.pan || jU(TU, "spatial"), "undefined" !== typeof TU._panner.positionX ? (TU._panner.positionX.setValueAtTime(UU, Howler.ctx.currentTime), TU._panner.positionY.setValueAtTime(eU, Howler.ctx.currentTime), TU._panner.positionZ.setValueAtTime(nU, Howler.ctx.currentTime)) : TU._panner.setPosition(UU, eU, nU)), OU._emit("pos", TU._id)
          }
        }
        return OU
      }, Howl.prototype.orientation = function(UU, eU, nU, FU) {
        var OU = this;
        if (!OU._webAudio) return OU;
        if ("loaded" !== OU._state) return OU._queue.push({
          event: "orientation",
          action: function() {
            OU.orientation(UU, eU, nU, FU)
          }
        }), OU;
        if (eU = "number" !== typeof eU ? OU._orientation[1] : eU, nU = "number" !== typeof nU ? OU._orientation[2] : nU, "undefined" === typeof FU) {
          if ("number" !== typeof UU) return OU._orientation;
          OU._orientation = [UU, eU, nU]
        }
        for (var pU = OU._getSoundIds(FU), KU = 0; KU < pU.length; KU++) {
          var TU = OU._soundById(pU[KU]);
          if (TU) {
            if ("number" !== typeof UU) return TU._orientation;
            TU._orientation = [UU, eU, nU], TU._node && (TU._panner || (TU._pos || (TU._pos = OU._pos || [0, 0, -.5]), jU(TU, "spatial")), "undefined" !== typeof TU._panner.orientationX ? (TU._panner.orientationX.setValueAtTime(UU, Howler.ctx.currentTime), TU._panner.orientationY.setValueAtTime(eU, Howler.ctx.currentTime), TU._panner.orientationZ.setValueAtTime(nU, Howler.ctx.currentTime)) : TU._panner.setOrientation(UU, eU, nU)), OU._emit("orientation", TU._id)
          }
        }
        return OU
      }, Howl.prototype.pannerAttr = function() {
        var UU, eU, nU, FU = this,
          OU = arguments;
        if (!FU._webAudio) return FU;
        if (0 === OU.length) return FU._pannerAttr;
        if (1 === OU.length) {
          if ("object" !== typeof OU[0]) return (nU = FU._soundById(parseInt(OU[0], 10))) ? nU._pannerAttr : FU._pannerAttr;
          UU = OU[0], "undefined" === typeof eU && (UU.pannerAttr || (UU.pannerAttr = {
            coneInnerAngle: UU.coneInnerAngle,
            coneOuterAngle: UU.coneOuterAngle,
            coneOuterGain: UU.coneOuterGain,
            distanceModel: UU.distanceModel,
            maxDistance: UU.maxDistance,
            refDistance: UU.refDistance,
            rolloffFactor: UU.rolloffFactor,
            panningModel: UU.panningModel
          }), FU._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof UU.pannerAttr.coneInnerAngle ? UU.pannerAttr.coneInnerAngle : FU._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof UU.pannerAttr.coneOuterAngle ? UU.pannerAttr.coneOuterAngle : FU._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof UU.pannerAttr.coneOuterGain ? UU.pannerAttr.coneOuterGain : FU._coneOuterGain,
            distanceModel: "undefined" !== typeof UU.pannerAttr.distanceModel ? UU.pannerAttr.distanceModel : FU._distanceModel,
            maxDistance: "undefined" !== typeof UU.pannerAttr.maxDistance ? UU.pannerAttr.maxDistance : FU._maxDistance,
            refDistance: "undefined" !== typeof UU.pannerAttr.refDistance ? UU.pannerAttr.refDistance : FU._refDistance,
            rolloffFactor: "undefined" !== typeof UU.pannerAttr.rolloffFactor ? UU.pannerAttr.rolloffFactor : FU._rolloffFactor,
            panningModel: "undefined" !== typeof UU.pannerAttr.panningModel ? UU.pannerAttr.panningModel : FU._panningModel
          })
        } else 2 === OU.length && (UU = OU[0], eU = parseInt(OU[1], 10));
        for (var pU = FU._getSoundIds(eU), KU = 0; KU < pU.length; KU++)
          if (nU = FU._soundById(pU[KU])) {
            var TU = nU._pannerAttr;
            TU = {
              coneInnerAngle: "undefined" !== typeof UU.coneInnerAngle ? UU.coneInnerAngle : TU.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof UU.coneOuterAngle ? UU.coneOuterAngle : TU.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof UU.coneOuterGain ? UU.coneOuterGain : TU.coneOuterGain,
              distanceModel: "undefined" !== typeof UU.distanceModel ? UU.distanceModel : TU.distanceModel,
              maxDistance: "undefined" !== typeof UU.maxDistance ? UU.maxDistance : TU.maxDistance,
              refDistance: "undefined" !== typeof UU.refDistance ? UU.refDistance : TU.refDistance,
              rolloffFactor: "undefined" !== typeof UU.rolloffFactor ? UU.rolloffFactor : TU.rolloffFactor,
              panningModel: "undefined" !== typeof UU.panningModel ? UU.panningModel : TU.panningModel
            };
            var wU = nU._panner;
            wU ? (wU.coneInnerAngle = TU.coneInnerAngle, wU.coneOuterAngle = TU.coneOuterAngle, wU.coneOuterGain = TU.coneOuterGain, wU.distanceModel = TU.distanceModel, wU.maxDistance = TU.maxDistance, wU.refDistance = TU.refDistance, wU.rolloffFactor = TU.rolloffFactor, wU.panningModel = TU.panningModel) : (nU._pos || (nU._pos = FU._pos || [0, 0, -.5]), jU(nU, "spatial"))
          } return FU
      }, Sound.prototype.init = function(UU) {
        return function() {
          var jU = this,
            eU = jU._parent;
          jU._orientation = eU._orientation, jU._stereo = eU._stereo, jU._pos = eU._pos, jU._pannerAttr = eU._pannerAttr, UU.call(this), jU._stereo ? eU.stereo(jU._stereo) : jU._pos && eU.pos(jU._pos[0], jU._pos[1], jU._pos[2], jU._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(UU) {
        return function() {
          var jU = this,
            eU = jU._parent;
          return jU._orientation = eU._orientation, jU._stereo = eU._stereo, jU._pos = eU._pos, jU._pannerAttr = eU._pannerAttr, jU._stereo ? eU.stereo(jU._stereo) : jU._pos ? eU.pos(jU._pos[0], jU._pos[1], jU._pos[2], jU._id) : jU._panner && (jU._panner.disconnect(0), jU._panner = void 0, eU._refreshBuffer(jU)), UU.call(this)
        }
      }(Sound.prototype.reset);
      var jU = function(UU, jU) {
        "spatial" === (jU = jU || "spatial") ? (UU._panner = Howler.ctx.createPanner(), UU._panner.coneInnerAngle = UU._pannerAttr.coneInnerAngle, UU._panner.coneOuterAngle = UU._pannerAttr.coneOuterAngle, UU._panner.coneOuterGain = UU._pannerAttr.coneOuterGain, UU._panner.distanceModel = UU._pannerAttr.distanceModel, UU._panner.maxDistance = UU._pannerAttr.maxDistance, UU._panner.refDistance = UU._pannerAttr.refDistance, UU._panner.rolloffFactor = UU._pannerAttr.rolloffFactor, UU._panner.panningModel = UU._pannerAttr.panningModel, "undefined" !== typeof UU._panner.positionX ? (UU._panner.positionX.setValueAtTime(UU._pos[0], Howler.ctx.currentTime), UU._panner.positionY.setValueAtTime(UU._pos[1], Howler.ctx.currentTime), UU._panner.positionZ.setValueAtTime(UU._pos[2], Howler.ctx.currentTime)) : UU._panner.setPosition(UU._pos[0], UU._pos[1], UU._pos[2]), "undefined" !== typeof UU._panner.orientationX ? (UU._panner.orientationX.setValueAtTime(UU._orientation[0], Howler.ctx.currentTime), UU._panner.orientationY.setValueAtTime(UU._orientation[1], Howler.ctx.currentTime), UU._panner.orientationZ.setValueAtTime(UU._orientation[2], Howler.ctx.currentTime)) : UU._panner.setOrientation(UU._orientation[0], UU._orientation[1], UU._orientation[2])) : (UU._panner = Howler.ctx.createStereoPanner(), UU._panner.pan.setValueAtTime(UU._stereo, Howler.ctx.currentTime)), UU._panner.connect(UU._node), UU.Vu || UU._parent.pause(UU._id, !0).play(UU._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);